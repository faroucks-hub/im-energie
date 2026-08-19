const assert = require("assert");
const fs = require("fs");
const vm = require("vm");

function runtime(snapshot) {
  const calls = [];
  const storage = {};
  const context = {
    console,
    location: { href: "https://im-energie.com/index.html", pathname: "/index.html" },
    document: {
      readyState: "complete",
      querySelector: () => null,
      querySelectorAll: () => [],
    },
    localStorage: {
      getItem: (key) => storage[key] || null,
      setItem: (key, value) => { storage[key] = value; },
    },
    crypto: { randomUUID: () => "10000000-0000-4000-8000-000000000001" },
    fetch: async (url, options) => {
      calls.push({ url, options });
      return { ok: true, json: async () => ({ status: "ok", score: 100 }) };
    },
    btoa,
    unescape,
    encodeURIComponent,
  };
  context.window = context;
  context.IME_SUPABASE = { url: "https://example.supabase.co", anonKey: "anon-test-key" };
  context.LancinetIA = { getLeadSnapshot: () => snapshot };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync("js/ime-leads.js", "utf8"), context);
  return { context, calls };
}

(async () => {
  const qualified = runtime({
    score: 100,
    lead_type: "Project",
    project_type: "project",
    besoin: "Je recherche un UPS de 10 kVA",
    famille: "UPS",
    precision: "Non communiqué",
    company: "Société Atlas",
    country: "Côte d’Ivoire",
    name: "Amadou Koné",
    email: "amadou@example.com",
    phone: "Non communiqué",
    message: "Projet UPS 10 kVA",
  });
  const sent = await qualified.context.IMELeadCapture.captureLancinetMessage("confirm_lead", "Transmission", []);
  assert.equal(sent.ok, true);
  assert.equal(qualified.calls.length, 1);
  assert.equal(qualified.calls[0].url.endsWith("/rest/v1/rpc/submit_lead"), true);
  const rpcBody = JSON.parse(qualified.calls[0].options.body);
  assert.equal(rpcBody.p.source, "lancinet");
  assert.equal(rpcBody.p.email, "amadou@example.com");
  assert.equal(rpcBody.p.besoin, "Je recherche un UPS de 10 kVA");
  assert.equal(rpcBody.p.famille, "UPS");

  const incomplete = runtime({ score: 0, company: "", name: "", email: "" });
  const rejected = await incomplete.context.IMELeadCapture.captureLancinetMessage("bonjour", "Bonjour", []);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.reason, "incomplete");
  assert.equal(incomplete.calls.length, 0);

  console.log("Lancinet CRM lead contract: tests OK");
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
