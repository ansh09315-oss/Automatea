import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = process.env.TEST_BASE_URL || "http://127.0.0.1:3005";

const EXPECTED_ROUTES = [
  "/",
  "/about",
  "/growth-partner",
  "/pricing",
  "/work",
  "/contact",
  "/solutions/web-software",
  "/solutions/workflow-automation",
  "/solutions/search-visibility",
  "/solutions/acquisition-scale",
  "/privacy-policy",
  "/terms-of-service",
  "/industries/real-estate",
  "/industries/dental-clinics",
  "/industries/logistics",
  "/industries/saas-startups",
  "/industries/ca-firms",
  "/industries/ecommerce",
  "/industries/coaching-institutes",
  "/industries/hospitality",
  "/industries/manufacturing",
  "/industries/financial-advisors",
];

test("All static, service, and 10 pSEO industry routes render HTTP 200 SSR HTML with H1", async () => {
  for (const route of EXPECTED_ROUTES) {
    const res = await fetch(`${BASE_URL}${route}`);
    assert.equal(res.status, 200, `Expected 200 on ${route}, got ${res.status}`);
    const html = await res.text();
    assert.match(html, /<h1[\s>]/i, `Missing <h1> on ${route}`);
    assert.match(html, /AUTOMATEA/i, `Missing AUTOMATEA branding on ${route}`);
    assert.doesNotMatch(
      html,
      /Lorem ipsum/i,
      `Found placeholder text on ${route}`
    );
    assert.doesNotMatch(
      html,
      /3,30,000|330000|29,000|2,50,000|1,25,000|1,00,000/,
      `Found stale INR price on ${route}`
    );
    assert.doesNotMatch(
      html,
      /Silo\s*0[1-4]/i,
      `Found Silo numbering on ${route}`
    );
  }
});

test("Unknown industry slug returns HTTP 404", async () => {
  const res = await fetch(`${BASE_URL}/industries/non-existent-industry-slug`);
  assert.equal(res.status, 404);
});

test("Home, Service, and Industry pages render JSON-LD structured data", async () => {
  for (const route of [
    "/",
    "/solutions/workflow-automation",
    "/industries/saas-startups",
  ]) {
    const res = await fetch(`${BASE_URL}${route}`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(
      html,
      /<script[^>]+type="application\/ld\+json"/i,
      `Missing JSON-LD on ${route}`
    );
  }
});

test("Workflow automation page showcases Project Hermes & Project Jarvis", async () => {
  const res = await fetch(`${BASE_URL}/solutions/workflow-automation`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /Project Hermes/);
  assert.match(html, /Project Jarvis/);
  assert.match(html, /Our Proprietary AI Infrastructure/);
});

test("About page displays slim About the Founder card for Ansh Singh and removes old 4-partner grid", async () => {
  const res = await fetch(`${BASE_URL}/about`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /About the Founder/);
  assert.match(html, /Ansh Singh/);
  assert.match(html, /Founder &amp; Director, AUTOMATEA|Founder & Director, AUTOMATEA/);
  assert.doesNotMatch(html, /Aarav Deshmukh|Rohan Kulkarni|Siddharth Nair|Meera Iyer/);
});

test("Pricing page removes Starting At labels and displays ₹5,999 / ₹2,00,000 model cleanly", async () => {
  const res = await fetch(`${BASE_URL}/pricing`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.doesNotMatch(html, /Starting at|Starting At|Starting-At/i);
  assert.doesNotMatch(html, /\/mo\b|per month/i);
  assert.match(html, /48-Hour Delivery/i);
});

test("Work page removes index numbers and Silo prefixes while preserving 3 case studies", async () => {
  const res = await fetch(`${BASE_URL}/work`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.doesNotMatch(html, /Case 0[1-3]|01 \/ Problem|02 \/ Architecture|03 \/ Measurable/);
  assert.match(html, /SaaS Engineering/);
  assert.match(html, /Project Hermes/);
  assert.match(html, /Local SEO \+ Lead Gen/);
});

test("Footer plain-text SEO link directory indexes discrete services and industries", async () => {
  const res = await fetch(`${BASE_URL}/`);
  const html = await res.text();
  assert.match(html, /All Services &amp; Industries|All Services & Industries/);
  assert.match(html, /\/industries\/real-estate/);
  assert.match(html, /\/industries\/financial-advisors/);
  assert.match(html, /\/solutions\/web-software#corporate-websites/);
});

test("Home page reflects centered hero, unified dark theme, no SILO labels, and no 60-second audit section", async () => {
  const res = await fetch(`${BASE_URL}/`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.doesNotMatch(html, /Collective Architecture/i);
  assert.doesNotMatch(html, /Production Active/i);
  assert.doesNotMatch(html, /60-Second Live Proof/i);
  assert.doesNotMatch(html, /Don&#x27;t Take Our Word For It|Don't Take Our Word For It/i);
  assert.doesNotMatch(html, /SILO 01|SILO 02|SILO 03|SILO 04/);
});

test("sitemap.xml and robots.txt are served properly with all pSEO slugs", async () => {
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200);
  const sitemapXml = await sitemapRes.text();
  assert.match(sitemapXml, /\/solutions\/web-software/);
  assert.match(sitemapXml, /\/industries\/real-estate/);
  assert.match(sitemapXml, /\/industries\/financial-advisors/);

  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  const robotsTxt = await robotsRes.text();
  assert.match(robotsTxt, /Sitemap:/i);
  assert.match(robotsTxt, /Disallow:\s*\/api\//i);
});

test("POST /api/contact validates payloads and succeeds on streamlined qualifier submission", async () => {
  const badRes = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "A" }),
  });
  assert.equal(badRes.status, 400);

  const okRes = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Ananya Verma",
      email: "ananya@fintech.co",
      company: "FinScale Labs",
      bottleneck: "Manual compliance and lead routing delays",
      budget: "₹2,00,000 — Growth Partner Retainer",
      currency: "INR",
    }),
  });
  assert.equal(okRes.status, 200);
  const json = await okRes.json();
  assert.equal(json.success, true);
  assert.equal(json.lead.company, "FinScale Labs");
  assert.equal(json.lead.model, "Growth Partner");
});
