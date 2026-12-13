const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export interface SubmitToWeb3FormsOptions {
  accessKey: string;
  subject: string;
  fromName?: string;
  /** All form fields to forward to Web3Forms. */
  fields: Record<string, string | number | boolean>;
  /** Honeypot value — must be left empty by real users. */
  botcheck?: string;
}

export interface Web3FormsResult {
  ok: boolean;
  error?: string;
}

/**
 * Submits a form payload directly to Web3Forms (JSON endpoint).
 * Intended for client-side form submission from the browser.
 */
export async function submitToWeb3Forms(
  options: SubmitToWeb3FormsOptions,
): Promise<Web3FormsResult> {
  const { accessKey, subject, fields, botcheck = "" } = options;

  const payload = {
    access_key: accessKey,
    subject,
    from_name: options.fromName ?? "AUTOMATEA (automat.in)",
    ...fields,
    botcheck,
  };

  let response: Response;
  try {
    response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Network error while submitting.",
    };
  }

  if (!response.ok) {
    let detail: string | undefined;
    try {
      const json = await response.json();
      detail = typeof json.message === "string" ? json.message : undefined;
    } catch {
      /* ignore non-JSON error bodies */
    }
    return { ok: false, error: detail || `Submission failed (${response.status}).` };
  }

  return { ok: true };
}
