const assert = require("assert");
const fs = require("fs");

const pages = ["index", "about", "solutions", "expertise", "projects", "catalogue", "contact"];
pages.forEach((page) => {
  const html = fs.readFileSync(page + ".html", "utf8");
  assert.strictEqual((html.match(/global-search\.js\?v=527/g) || []).length, 1);
});

const source = fs.readFileSync("global-search.js", "utf8");
assert(source.includes(".slice(0,5)"));
assert(source.includes("clearResults();"));
assert(source.includes("results.hidden=true"));
assert(source.includes("placePanel(toggle,panel)"));
assert(source.includes("normalize(query).length<2"));
assert(source.includes("inputIcon.remove()"));
assert(!source.includes("renderStart"));

const css = fs.readFileSync("css/components/search-compact.css", "utf8");
assert(css.includes(".ime-global-search-head{display:none}"));
assert(css.includes(".ime-global-search-results[hidden]{display:none}"));

console.log("Global search compact V527: tests OK");
