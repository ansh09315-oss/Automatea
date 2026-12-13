export type EngagementModel =
  | "Targeted Solution"
  | "Growth Partner"
  | "Paid Tech Audit";

export type SupportedCurrency = "USD" | "INR";

export interface AuditInput {
  websiteUrl: string;
  email: string;
}

export interface LeadInput {
  name: string;
  email: string;
  company: string;
  bottleneck: string;
  model: EngagementModel;
  budget: string;
  currency: SupportedCurrency;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^0\.0\.0\.0$/,
  /^\[?::1\]?$/,
];

const VALID_MODELS = new Set<EngagementModel>([
  "Targeted Solution",
  "Growth Partner",
  "Paid Tech Audit",
]);

const VALID_CURRENCIES = new Set<SupportedCurrency>(["USD", "INR"]);

export function deriveModelFromBudget(budget: string): EngagementModel {
  if (/5,?999|blueprint|\$75\b/i.test(budget)) return "Paid Tech Audit";
  if (/2,00,000|2,400|growth partner/i.test(budget)) return "Growth Partner";
  return "Targeted Solution";
}

export function validateEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().toLowerCase();
  if (trimmed.length < 5 || trimmed.length > 254) return null;
  if (!EMAIL_REGEX.test(trimmed)) return null;
  return trimmed;
}

export function validatePublicWebsiteUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2048) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (!hostname || !hostname.includes(".")) {
      return null;
    }
    if (PRIVATE_HOST_PATTERNS.some((pattern) => pattern.test(hostname))) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function validateAuditPayload(
  body: unknown
): { ok: true; data: AuditInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const websiteUrl = validatePublicWebsiteUrl(record.websiteUrl);
  if (!websiteUrl) {
    return {
      ok: false,
      error: "Please enter a valid public website URL (e.g., https://yourcompany.com).",
    };
  }

  const email = validateEmail(record.email);
  if (!email) {
    return {
      ok: false,
      error: "Please enter a valid work email address.",
    };
  }

  return { ok: true, data: { websiteUrl, email } };
}

function cleanText(raw: unknown, min: number, max: number): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (trimmed.length < min || trimmed.length > max) return null;
  return trimmed;
}

export function validateLeadPayload(
  body: unknown
): { ok: true; data: LeadInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const name = cleanText(record.name, 2, 120);
  if (!name) {
    return { ok: false, error: "Please enter your full name." };
  }

  const email = validateEmail(record.email);
  if (!email) {
    return { ok: false, error: "Please enter a valid work email address." };
  }

  const company = cleanText(record.company, 1, 150);
  if (!company) {
    return { ok: false, error: "Please enter your company or organization name." };
  }

  const bottleneck = cleanText(record.bottleneck, 5, 2000);
  if (!bottleneck) {
    return {
      ok: false,
      error:
        "Please describe your primary operational bottleneck (at least 5 characters).",
    };
  }

  const budget = cleanText(record.budget, 2, 120);
  if (!budget) {
    return { ok: false, error: "Please select an allocated budget range." };
  }

  let model: EngagementModel;
  if (record.model === undefined || record.model === null || record.model === "") {
    model = deriveModelFromBudget(budget);
  } else if (VALID_MODELS.has(record.model as EngagementModel)) {
    model = record.model as EngagementModel;
  } else {
    return { ok: false, error: "Please select a valid engagement model." };
  }

  const currency = record.currency as SupportedCurrency;
  if (!VALID_CURRENCIES.has(currency)) {
    return { ok: false, error: "Invalid currency code." };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      company,
      bottleneck,
      model,
      budget,
      currency,
    },
  };
}

export function isConfiguredWebhookUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.includes("your-n8n-instance.com")) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function forwardToWebhook(
  webhookUrl: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; status?: number }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "AUTOMATEA-Web/1.0",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return { ok: response.ok, status: response.status };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}
