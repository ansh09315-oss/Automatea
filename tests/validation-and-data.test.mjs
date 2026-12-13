import test from "node:test";
import assert from "node:assert/strict";

import {
  deriveModelFromBudget,
  isConfiguredWebhookUrl,
  validateAuditPayload,
  validateEmail,
  validateLeadPayload,
  validatePublicWebsiteUrl,
} from "../src/lib/validation.ts";
import {
  escapeHtml,
  formatContactEmailHtml,
  formatContactEmailText,
  isGmailConfigured,
} from "../src/lib/mailer.ts";
import { INDUSTRIES } from "../src/data/industries.ts";
import { FOUNDER_PROFILE, TRACK_RECORD_METRICS } from "../src/data/team.ts";
import { CASE_STUDIES } from "../src/data/case-studies.ts";

test("validateEmail accepts valid corporate emails and rejects malformed ones", () => {
  assert.equal(validateEmail(" Founder@Automatea.in "), "founder@automatea.in");
  assert.equal(validateEmail("not-an-email"), null);
  assert.equal(validateEmail("missing@tld"), null);
  assert.equal(validateEmail(""), null);
  assert.equal(validateEmail(null), null);
});

test("validatePublicWebsiteUrl normalizes public domains and blocks SSRF/local addresses", () => {
  assert.equal(
    validatePublicWebsiteUrl("automatea.in"),
    "https://automatea.in/"
  );
  assert.equal(
    validatePublicWebsiteUrl("https://acme.example.com/path"),
    "https://acme.example.com/path"
  );
  assert.equal(validatePublicWebsiteUrl("http://localhost:3000"), null);
  assert.equal(validatePublicWebsiteUrl("http://127.0.0.1/admin"), null);
  assert.equal(validatePublicWebsiteUrl("http://169.254.169.254/latest"), null);
  assert.equal(validatePublicWebsiteUrl("http://192.168.1.1"), null);
  assert.equal(validatePublicWebsiteUrl("javascript:alert(1)"), null);
});

test("validateAuditPayload enforces both valid URL and email", () => {
  const valid = validateAuditPayload({
    websiteUrl: "example.com",
    email: "cto@example.com",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.websiteUrl, "https://example.com/");
    assert.equal(valid.data.email, "cto@example.com");
  }

  const badUrl = validateAuditPayload({
    websiteUrl: "http://127.0.0.1",
    email: "cto@example.com",
  });
  assert.equal(badUrl.ok, false);

  const badEmail = validateAuditPayload({
    websiteUrl: "https://example.com",
    email: "bad",
  });
  assert.equal(badEmail.ok, false);
});

test("deriveModelFromBudget maps updated INR/USD budget tiers accurately", () => {
  assert.equal(
    deriveModelFromBudget("₹5,999 — 48-Hour Paid Tech Blueprint"),
    "Paid Tech Audit"
  );
  assert.equal(
    deriveModelFromBudget("$75 — 48-Hour Paid Tech Blueprint"),
    "Paid Tech Audit"
  );
  assert.equal(
    deriveModelFromBudget("₹2,00,000 — Growth Partner Retainer"),
    "Growth Partner"
  );
  assert.equal(
    deriveModelFromBudget("$2,400 — Growth Partner Retainer"),
    "Growth Partner"
  );
  assert.equal(
    deriveModelFromBudget("₹20,000 – ₹50,000 — SEO, Workflow Automation, or Web Sprint"),
    "Targeted Solution"
  );
});

test("validateLeadPayload handles both explicit and inferred models", () => {
  const streamlined = validateLeadPayload({
    name: "Vikram Rao",
    email: "vikram@logistics.in",
    company: "Velocity Cold Chain",
    bottleneck: "Manual POD reconciliation across 14 Excel trackers",
    budget: "₹2,00,000 — Growth Partner Retainer",
    currency: "INR",
  });
  assert.equal(streamlined.ok, true);
  if (streamlined.ok) {
    assert.equal(streamlined.data.model, "Growth Partner");
  }

  const invalidModel = validateLeadPayload({
    name: "Vikram Rao",
    email: "vikram@logistics.in",
    company: "Velocity Cold Chain",
    bottleneck: "Manual POD reconciliation",
    model: "Free Consulting",
    budget: "$2,400",
    currency: "USD",
  });
  assert.equal(invalidModel.ok, false);

  const invalidCurrency = validateLeadPayload({
    name: "Vikram Rao",
    email: "vikram@logistics.in",
    company: "Velocity Cold Chain",
    bottleneck: "Manual POD reconciliation",
    model: "Targeted Solution",
    budget: "€3,000",
    currency: "EUR",
  });
  assert.equal(invalidCurrency.ok, false);
});

test("Mailer helpers escape HTML safely and detect configured Gmail credentials", () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script>'),
    "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
  );

  assert.equal(isGmailConfigured(undefined, undefined), false);
  assert.equal(
    isGmailConfigured("your-gmail@gmail.com", "your-16-char-app-password"),
    false
  );
  assert.equal(
    isGmailConfigured("founder@automatea.in", "abcdefghijklmnop"),
    true
  );

  const html = formatContactEmailHtml(
    {
      name: "Ananya <CEO>",
      email: "ananya@acme.in",
      company: "Acme Corp",
      bottleneck: "Manual CRM lead routing",
      model: "Growth Partner",
      budget: "₹2,00,000 — Growth Partner Retainer",
      currency: "INR",
    },
    "2026-12-13T14:00:00.000Z"
  );
  assert.match(html, /Ananya &lt;CEO&gt;/);
  assert.doesNotMatch(html, /Ananya <CEO>/);
  assert.match(html, /₹2,00,000 — Growth Partner Retainer/);

  const text = formatContactEmailText(
    {
      name: "Ananya",
      email: "ananya@acme.in",
      company: "Acme Corp",
      bottleneck: "Manual CRM lead routing",
      model: "Growth Partner",
      budget: "₹2,00,000 — Growth Partner Retainer",
      currency: "INR",
    },
    "2026-12-13T14:00:00.000Z"
  );
  assert.match(text, /Company: Acme Corp/);
});

test("isConfiguredWebhookUrl ignores placeholder example URLs", () => {
  assert.equal(isConfiguredWebhookUrl(undefined), false);
  assert.equal(
    isConfiguredWebhookUrl("https://your-n8n-instance.com/webhook/seo-audit"),
    false
  );
  assert.equal(
    isConfiguredWebhookUrl("https://n8n.automatea.in/webhook/seo-audit"),
    true
  );
});

test("pSEO industries dataset contains all 10 required B2B slugs with workflows", () => {
  const expectedSlugs = [
    "real-estate",
    "dental-clinics",
    "logistics",
    "saas-startups",
    "ca-firms",
    "ecommerce",
    "coaching-institutes",
    "hospitality",
    "manufacturing",
    "financial-advisors",
  ];

  assert.equal(INDUSTRIES.length, 10);
  const actualSlugs = INDUSTRIES.map((i) => i.slug);
  for (const slug of expectedSlugs) {
    assert.ok(actualSlugs.includes(slug), `Missing industry slug: ${slug}`);
  }

  for (const industry of INDUSTRIES) {
    assert.ok(industry.painPoints.length >= 3);
    assert.ok(industry.n8nWorkflows.length >= 3);
    assert.ok(industry.seoTitle.length > 10);
    assert.ok(industry.seoDescription.length > 40);
  }
});

test("Collective track record, founder profile, and 3 case studies match updated spec", () => {
  assert.deepEqual(
    TRACK_RECORD_METRICS.map((m) => m.value),
    ["200+", "150+", "10+", "8"]
  );
  assert.equal(FOUNDER_PROFILE.name, "Ansh Singh");
  assert.equal(FOUNDER_PROFILE.title, "Founder & Director, AUTOMATEA");
  assert.match(FOUNDER_PROFILE.linkedinUrl, /^https:\/\/www\.linkedin\.com\//);

  assert.equal(CASE_STUDIES.length, 3);
  for (const study of CASE_STUDIES) {
    assert.ok(study.problem.summary.length > 20);
    assert.ok(study.architectureSolution.stack.length >= 3);
    assert.ok(study.measurableImpact.metricsAfter.length >= 3);
    assert.doesNotMatch(study.siloTag, /Silo\s+0/i);
  }
});
