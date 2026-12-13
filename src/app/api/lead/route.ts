import { NextResponse } from "next/server";
import {
  forwardToWebhook,
  isConfiguredWebhookUrl,
  validateLeadPayload,
} from "@/lib/validation";

export const runtime = "edge";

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

  const payload = {
    ...parsed.data,
    timestamp: new Date().toISOString(),
    source: "AUTOMATEA_WEB",
  };

  const webhookUrl = process.env.N8N_LEAD_WEBHOOK_URL;
  if (isConfiguredWebhookUrl(webhookUrl)) {
    const result = await forwardToWebhook(webhookUrl, payload);
    if (!result.ok) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Could not forward your qualification brief. Please retry or email us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        mode: "webhook",
        message:
          "Qualification brief received. Select your preferred strategy call slot below.",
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
  }

  // Graceful local development fallback
  await delay(650);

  return NextResponse.json(
    {
      success: true,
      mode: "simulated",
      message:
        "Qualification brief captured. Select your preferred strategy call slot below.",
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
}

