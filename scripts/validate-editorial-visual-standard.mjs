import assert from "node:assert/strict";
import fs from "node:fs";
import { ARTICLE_VISUAL_STANDARD as standard, ARTICLE_VISUAL_CSS, articleVisualPlacementBlocker, articleVisualDesignBrief, renderEditorialSequence } from "./lib/editorial-visual-standard.mjs";
import { articleLayoutReleaseBlocker, reviewedArticlePage } from "./lib/editorial-article-layout.mjs";
import { syntheticArticleLayout } from "./lib/editorial-review-test-fixtures.mjs";
const tokens = fs.readFileSync("assets/css/drishvara-v2-tokens.css", "utf8");
let checks = 0;
function check(name, run) { run(); checks++; console.log("PASS visual standard: " + name); }
check("palette values derive from the existing brand owner", () => { for (const colour of Object.values(standard.palette)) assert(tokens.includes(colour)); });
check("reading width matches the existing brand token", () => assert(tokens.includes(standard.readingWidth + "px")));
check("design brief includes exact contract, bounds and no fabricated evidence", () => { const brief = articleVisualDesignBrief(); for (const term of [standard.version, "760px", "16px", "390px", "1366px", "not outcome statistics", "publisher approval"]) assert(brief.includes(term)); });
check("same paragraph cannot become a stack of unrelated visual objects", () => { const p=syntheticArticleLayout();p.layout.objects[2].after_paragraph=2;assert.equal(articleVisualPlacementBlocker(p),"article_visual_spacing_pending"); });
check("existing sourced layout remains eligible for its separate human gates", () => assert.equal(articleLayoutReleaseBlocker(syntheticArticleLayout()),null));
check("diagram text is escaped and cannot supply markup or styles", () => { const s=renderEditorialSequence([{label:"<script>",detail:"<img onerror=bad()>"},{label:"Safe",detail:"Text"}]);assert(!s.includes("<script>"));assert(s.includes("&lt;script&gt;")); });
check("empty or overlong diagram labels fail closed", () => { for(const label of ["", "x".repeat(101)])assert.throws(()=>renderEditorialSequence([{label,detail:""},{label:"B",detail:""}]),/invalid_editorial_sequence/); });
for (const [name, node] of [
  ["null", null], ["undefined", undefined], ["string", "Synthetic"], ["number", 42], ["array", []],
  ["missing label", { detail: "Synthetic" }], ["missing detail", { label: "Synthetic" }],
  ["non-string label", { label: 42, detail: "Synthetic" }], ["non-string detail", { label: "Synthetic", detail: null }],
  ["caller-supplied style", { label: "Synthetic", detail: "Test only", style: "position:fixed" }]
]) check(name + " node rejects with the contract error", () => {
  assert.throws(() => renderEditorialSequence([node, { label: "Valid", detail: "Test only" }]),
    error => error.constructor === Error && error.message === "invalid_editorial_sequence");
});
check("sparse arrays cannot silently omit numbered nodes", () => {
  const nodes = new Array(2); nodes[1] = { label: "Valid", detail: "Test only" };
  assert.throws(() => renderEditorialSequence(nodes), /^Error: invalid_editorial_sequence$/);
  assert.throws(() => renderEditorialSequence(new Array(2)), /^Error: invalid_editorial_sequence$/);
});
check("valid boundary-sized sequences preserve exact numbering without mutation", () => {
  for (const count of [2, 8]) {
    const nodes = Array.from({ length: count }, (_, i) => ({ label: "Synthetic " + i, detail: "" }));
    const before = JSON.stringify(nodes), html = renderEditorialSequence(nodes);
    assert.equal((html.match(/<li>/g) || []).length, count);
    assert(html.includes(String(count).padStart(2, "0") + "</span>"));
    assert.equal(JSON.stringify(nodes), before);
  }
});
check("responsive diagram remains semantic ordered text", () => { const html=renderEditorialSequence([{label:"A",detail:"First"},{label:"B",detail:"Second"}],{cycle:true});assert(html.startsWith('<ol class="avs-flow avs-cycle">'));assert.equal((html.match(/<li>/g)||[]).length,2); });
check("shared renderer includes the same visual CSS for preview and delivery", () => { const p=syntheticArticleLayout();for(const preview of [true,false])assert(reviewedArticlePage(p,{title:"Synthetic",preview}).includes(ARTICLE_VISUAL_CSS)); });
check("numeric cells align without changing source values", () => {const s=reviewedArticlePage(syntheticArticleLayout(),{title:"Synthetic"});assert(s.includes('class="avs-numeric">2</td>'));assert(s.includes('scope="col"'));assert(s.includes('role="region"'));});
check("no decorative gradients or shadows in the shared standard", () => {assert(!/gradient\(/.test(ARTICLE_VISUAL_CSS));assert(!/box-shadow:(?!none)/.test(ARTICLE_VISUAL_CSS));});
check("semantic icons use only licensed local assets without hiding the text",()=>{const html=renderEditorialSequence([{label:"Citizen",detail:"Access"},{label:"Facility",detail:"Response"}],{icons:["user-round","hospital"]});assert(html.includes("avs-process"));assert.equal((html.match(/aria-hidden=\"true\"/g)||[]).length,4);assert(html.includes('/assets/icons/lucide-article/hospital.svg'));assert(html.includes('<strong>Citizen</strong>'));});
check("icon input cannot inject URLs, sparse entries or excessive steps",()=>{const nodes=[{label:"A",detail:""},{label:"B",detail:""}];for(const icons of [["user-round"],["user-round","https://bad.test/x.svg"],new Array(2)])assert.throws(()=>renderEditorialSequence(nodes,{icons}),/invalid_editorial_sequence/);assert.throws(()=>renderEditorialSequence(Array.from({length:6},()=>({label:"A",detail:""})),{icons:Array(6).fill("hospital")}),/invalid_editorial_sequence/);});
check("reference-inspired generation brief preserves data and compact reading constraints",()=>{const brief=articleVisualDesignBrief();for(const term of ["composition and information density only","example numbers","240-360px","vertical sequence","semantic pictograms"])assert(brief.includes(term));});
console.log(`Article Visual Standard: ${checks} checks passed; no human approval or production action.`);
