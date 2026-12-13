import { NextResponse } from "next/server";
import {
  forwardToWebhook,
  isConfiguredWebhookUrl,
  validateAuditPayload,
} from "@/lib/validation";

export const runtime = "edge";

const AUDIT_SUCCESS_MESSAGE =
  "Audit triggered! Your 60-second SEO & Speed Report is being generated and sent to your inbox.";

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

  const parsed = validateAuditPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { success: false, error: parsed.error },
      { status: 400 }
    );
  }

  const payload = {
    websiteUrl: parsed.data.websiteUrl,
    email: parsed.data.email,
    timestamp: new Date().toISOString(),
    source: "AUTOMATEA_WEB",
  };

  const webhookUrl = process.env.N8N_AUDIT_WEBHOOK_URL;
  if (isConfiguredWebhookUrl(webhookUrl)) {
    const result = await forwardToWebhook(webhookUrl, payload);
    if (!result.ok) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unable to reach the automated audit pipeline right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        mode: "webhook",
        message: AUDIT_SUCCESS_MESSAGE,
        auditedUrl: parsed.data.websiteUrl,
      },
      { status: 200 }
    );
  }

  // Graceful local development fallback (1.2s simulated pipeline processing)
  await delay(1200);

  return NextResponse.json(
    {
      success: true,
      mode: "simulated",
      message: AUDIT_SUCCESS_MESSAGE,
      auditedUrl: parsed.data.websiteUrl,
    },
    { status: 200 }
  );
}

