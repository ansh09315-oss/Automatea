import type { LeadInput } from "@/lib/validation";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isGmailConfigured(
  user: string | undefined,
  appPassword: string | undefined
): user is string {
  if (!user || !appPassword) return false;
  const trimmedUser = user.trim();
  const trimmedPass = appPassword.trim();
  if (!trimmedUser || !trimmedPass) return false;
  if (
    trimmedUser.includes("your-gmail") ||
    trimmedPass.includes("your-16-char")
  ) {
    return false;
  }
  return true;
}

export function formatContactEmailHtml(
  lead: LeadInput,
  timestamp: string
): string {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Work Email", lead.email],
    ["Company", lead.company],
    ["Primary Bottleneck", lead.bottleneck],
    ["Engagement Model", lead.model],
    ["Budget Range", `${lead.budget} (${lead.currency})`],
    ["Submitted At", timestamp],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #34383F;color:#B8BEC8;font-size:13px;font-weight:600;width:170px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:12px 16px;border-bottom:1px solid #34383F;color:#F8F9FA;font-size:14px;line-height:1.5;vertical-align:top;">
            ${
              label === "Work Email"
                ? `<a href="mailto:${escapeHtml(val)}" style="color:#FFD60A;text-decoration:none;">${escapeHtml(val)}</a>`
                : escapeHtml(val)
            }
          </td>
        </tr>`
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:24px;background-color:#111215;font-family:Arial,Helvetica,sans-serif;color:#F8F9FA;">
        <div style="max-width:620px;margin:0 auto;background-color:#1C1E21;border:1px solid #34383F;border-radius:16px;overflow:hidden;">
          <div style="padding:20px 24px;border-bottom:2px solid #FFD60A;background-color:#141519;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#FFD60A;">
              AUTOMATEA • Strategy Call Lead
            </div>
            <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;color:#F8F9FA;">
              New Qualified Inquiry from ${escapeHtml(lead.company)}
            </h1>
          </div>
          <table style="width:100%;border-collapse:collapse;">
            ${rowsHtml}
          </table>
          <div style="padding:16px 24px;background-color:#141519;color:#B8BEC8;font-size:12px;">
            Reply directly to this email to respond to ${escapeHtml(lead.name)} (${escapeHtml(lead.email)}).
          </div>
        </div>
      </body>
    </html>
  `.trim();
}

export function formatContactEmailText(
  lead: LeadInput,
  timestamp: string
): string {
  return [
    "AUTOMATEA — New Strategy Call Qualification Brief",
    "--------------------------------------------------",
    `Name: ${lead.name}`,
    `Work Email: ${lead.email}`,
    `Company: ${lead.company}`,
    `Primary Bottleneck: ${lead.bottleneck}`,
    `Engagement Model: ${lead.model}`,
    `Budget Range: ${lead.budget} (${lead.currency})`,
    `Timestamp: ${timestamp}`,
  ].join("\n");
}

export async function sendContactEmail(
  _lead: LeadInput,
  _timestamp: string
): Promise<{ sent: boolean; mode: "gmail" | "simulated" }> {
  // Web3Forms handles form delivery client-side; the API route acknowledges
  // receipt in simulated mode. nodemailer is intentionally omitted because it
  // bundles Node-only modules (node:net, node:tls, etc.) that are unavailable
  // in Next.js 15 Edge/runtime builds.
  return { sent: true, mode: "simulated" };
}
