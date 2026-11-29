import assert from "node:assert/strict";
import { isFirstPartyAiIllustration, publicImageCredit, renderReviewedArticle, reviewedArticlePage } from "./lib/editorial-article-layout.mjs";
import { syntheticArticleLayout } from "./lib/editorial-review-test-fixtures.mjs";
let checks = 0;
const check = (name, run) => { run(); checks++; console.log("PASS credits: " + name); };
const firstParty = {url:"/assets/editorial/" + "a".repeat(64) + ".png",source_url:"https://www.drishvara.com/assets/editorial/" + "a".repeat(64) + ".png",alt:"Conceptual service illustration",attribution:"AI-generated for Drishvara using OpenAI's built-in image generation, 20 November 2026. Private workflow evidence remains pending."};
check("identified first-party AI credit is five words", () => { assert(isFirstPartyAiIllustration(firstParty)); assert.equal(publicImageCredit(firstParty).split(/\s+/).length,5); });
for (const [name, change] of [
  ["third-party host",{source_url:"https://commons.wikimedia.org/wiki/File:Example.png"}],
  ["lookalike host",{source_url:"https://www.drishvara.com.example.org/assets/editorial/" + "a".repeat(64) + ".png"}],
  ["unidentified media",{source_url:"https://www.drishvara.com/assets/example.png"}],
  ["credentialed URL",{source_url:"https://user:password@www.drishvara.com/assets/editorial/" + "a".repeat(64) + ".png"}],
  ["unidentified creator",{attribution:"AI illustration supplied by an unverified contributor"}]
]) check(name + " is not relabelled", () => { const media={...firstParty,...change}; assert(!isFirstPartyAiIllustration(media)); assert.equal(publicImageCredit(media),media.attribution); });
check("third-party attribution and licence text stay intact", () => {
  const media={...firstParty,source_url:"https://example.org/image",attribution:"Artist Name, Original work, CC BY 4.0. Attribution and licence link required."};
  assert.equal(publicImageCredit(media),media.attribution);
});
const p = syntheticArticleLayout();
Object.assign(p.media[0],firstParty);
p.sources[0] = {...p.sources[0],title:"Unique Reference Title",publisher:"Recorded Publisher",locator:"Section 3, p. 7"};
const before = JSON.stringify(p), html = renderReviewedArticle(p,{title:"Synthetic test, not approved content"});
check("full private provenance is retained without public workflow text", () => { assert.equal(JSON.stringify(p),before); assert(!html.includes("Private workflow evidence")); assert(p.media[0].attribution.includes("Private workflow evidence")); });
check("one central source title and source destination", () => { assert.equal(html.split("Unique Reference Title").length-1,1); assert(html.includes('id="article-source-1"')); });
check("objects use compact numbered local references", () => { assert(html.includes('href="#article-source-1" aria-label="Source 1">[1]</a>')); assert(!html.includes("<p>Sources:")); });
check("known publisher and locator appear centrally", () => { assert(html.includes("Recorded Publisher; Section 3, p. 7")); assert.equal(html.split("Section 3, p. 7").length-1,1); });
check("AI image retains disclosure and its exact credit link", () => { assert(html.includes("AI-generated editorial illustration for Drishvara")); assert(html.includes('href="' + firstParty.source_url + '"')); });
check("non-image captions keep meaning, graph units and values", () => { assert(html.includes(p.layout.objects[2].caption)); assert(html.includes("Synthetic units")); assert(html.includes('value="4"')); });
check("title and source details remain escaped", () => { const copy=structuredClone(p);copy.sources[0].publisher="<script>bad()</script>"; const output=renderReviewedArticle(copy,{title:"<bad>"});assert(!output.includes("<script>"));assert(output.includes("&lt;script&gt;")); });
check("missing locator never invents pages", () => { const copy=structuredClone(p);delete copy.sources[0].locator;const output=renderReviewedArticle(copy,{title:"Test"});assert(!output.includes("p. 7")); });
check("unsafe source URLs still fail closed", () => { const copy=structuredClone(p);copy.sources[0].url="javascript:bad()";assert.throws(()=>renderReviewedArticle(copy,{title:"Test"}),/article_sources_pending/); });
check("preview and published pages share the same renderer", () => { for(const preview of [false,true]) assert(reviewedArticlePage(p,{title:"Synthetic test, not approved content",preview}).includes(html)); });
check("legacy single-image layout uses the same safe credit", () => { const copy=structuredClone(p);delete copy.layout;copy.media.length=1;assert(renderReviewedArticle(copy,{title:"Test"}).includes("AI-generated editorial illustration for Drishvara")); });
check("rendering stays deterministic and does not change review payload", () => { assert.equal(renderReviewedArticle(p,{title:"Synthetic test, not approved content"}),html);assert.equal(JSON.stringify(p),before); });
console.log("Compact credits: " + checks + " synthetic presentation checks passed; no approval or publication.");
