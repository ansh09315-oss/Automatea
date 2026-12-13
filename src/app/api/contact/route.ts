import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/mailer";

export const runtime = "edge";
import {
  forwardToWebhook,
  isConfiguredWebhookUrl,
  validateLeadPayload,
} from "@/lib/validation";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed JSON request body." },
      { status: 400 }
    );
  }

  const parsed = validateLeadPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { success: false, error: parsed.error },
      { status: 400 }
    );
  }

  const timestamp = new Date().toISOString();

  try {
    const mailResult = await sendContactEmail(parsed.data, timestamp);

    // Optional secondary n8n webhook forwarding if configured
    const webhookUrl = process.env.N8N_LEAD_WEBHOOK_URL;
    if (isConfiguredWebhookUrl(webhookUrl)) {
      await forwardToWebhook(webhookUrl, {
        ...parsed.data,
        timestamp,
        source: "AUTOMATEA_WEB",
      });
    }

    if (mailResult.mode === "simulated") {
      await delay(450);
    }

    return NextResponse.json(
      {
        success: true,
        mode: mailResult.mode,
        message:
          "Qualification brief sent. Select your preferred strategy call slot below.",
        lead: {
          name: parsed.data.name,
          company: parsed.data.company,
          model: parsed.data.model,
          budget: parsed.data.budget,
          currency: parsed.data.currency,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send strategy call notification email:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to send your strategy brief right now. Please try again or email hello@automatea.in directly.",
      },
      { status: 502 }
    );
  }
}
