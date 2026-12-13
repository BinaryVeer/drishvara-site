import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ARTICLE_VISUAL_PLAN_VERSION, articleVisualCapabilities, articleVisualPlanBlocker, materializeArticleVisualPlan, articleMaterializedAssetBlocker } from "./lib/editorial-visual-assets.mjs";
import { articleLayoutError, renderReviewedArticle } from "./lib/editorial-article-layout.mjs";
import { assessLongFormDraft, articleProductionBlockers } from "./lib/editorial-article-qualification.mjs";
let checks = 0;
const check = (name, run) => {run();checks++;console.log("PASS visual assets: " + name);};
const body = Array.from({length:8}, (_,i)=>Array(200).fill("synthetic"+i).join(" ")).join("\n\n");
const common = (id, type, after_paragraph) => ({id,type,after_paragraph,width:"reading",title:"Synthetic "+id,caption:"Synthetic test only, not factual evidence.",source_refs:[1,2],purpose:"Synthetic reader question for "+id,prompt:"Synthetic deterministic test specification."});
const hero = {...common("hero","image",0),media_index:0,visual_kind:"photograph"};
const flow = {...common("steps","sequence",2),kind:"process",icons:["user-round","list-checks","shield-check"],nodes:[{label:"Test one",detail:"Synthetic first stage."},{label:"Test two",detail:"Synthetic second stage."},{label:"Test three",detail:"Synthetic third stage."}]};
const table = {...common("comparison","table",5),columns:["Test label","Test meaning"],rows:[["A","Synthetic first"],["B","Synthetic second"]]};
const generated = {topic_intent:"Synthetic intent",reader_value_promise:"Synthetic value",long_form_outline:["One","Two","Three"],reference_links:["https://example.invalid/one","https://example.invalid/two"],visual_plan_version:ARTICLE_VISUAL_PLAN_VERSION,visual_plan:[hero,flow,table]};
const media = {image_path:"https://example.invalid/test-only.png",image_alt:"Synthetic image fixture",image_credit:"Synthetic fixture, not real rights evidence",image_source_url:"https://example.invalid/image-source"};
const input = {generated,body,sources:generated.reference_links.map(url=>({url})),media};
const clone = ()=>structuredClone(input);
const materialized = materializeArticleVisualPlan(input);
check("three actual planned objects include hero and two distinct supporting types",()=>{
  assert.equal(materialized.objects.length,3);assert.equal(materialized.manifest.primary_count,1);assert.equal(materialized.manifest.supporting_count,2);
});
check("all valid plan entries survive, rather than collapsing into takeaways",()=>assert.deepEqual(materialized.objects.map(o=>o.type),["image","sequence","table"]));
check("preparation does not mutate generated plans or media",()=>{const before=JSON.stringify(input);materializeArticleVisualPlan(input);assert.equal(JSON.stringify(input),before);});
check("asset manifests retain purpose/data references and pending human gates",()=>{
  assert(materialized.manifest.objects.every(o=>o.purpose&&o.source_authentication==="pending"));assert.equal(materialized.manifest.public_output_allowed,false);assert.equal(materialized.manifest.human_approval_granted,false);
});
const payload={desk:"spirituality",body,sources:input.sources,media:materialized.media,layout:{contract_version:"drishvara.article-layout.v1",sections:[],objects:materialized.objects}};
check("new native diagram passes existing layout validation",()=>assert.equal(articleLayoutError(payload),null));
const html=renderReviewedArticle(payload,{title:"Synthetic three-asset test"});
check("all three objects render at exact paragraph anchors",()=>{
  assert.equal((html.match(/<figure id="object-/g)||[]).length,3);assert(html.indexOf('id="object-hero"')<html.indexOf('data-paragraph="1"'));assert(html.indexOf('id="object-steps"')>html.indexOf('data-paragraph="2"'));assert(html.indexOf('id="object-steps"')<html.indexOf('data-paragraph="3"'));assert(html.includes('class="avs-flow avs-process"'));
});
for(const [name,mutate,code] of [
  ["legacy prose-only visual plans require re-planning",p=>delete p.generated.visual_plan_version,"article_visual_plan_upgrade_pending"],
  ["unknown plan version",p=>p.generated.visual_plan_version="future","article_visual_plan_upgrade_pending"],
  ["one/two assets cannot count as complete",p=>p.generated.visual_plan.pop(),"article_visual_asset_count_pending"],
  ["unsupported chart family is not silently substituted",p=>p.generated.visual_plan[1].type="pie_chart","article_visual_type_unsupported"],
  ["generic missing purpose",p=>p.generated.visual_plan[1].purpose="","article_visual_plan_pending"],
  ["hero cannot be missing",p=>p.generated.visual_plan[0].after_paragraph=7,"article_primary_visual_plan_pending"],
  ["missing real primary media",p=>p.media=null,"article_primary_visual_pending"],
  ["two same-type supporting assets do not provide variety",p=>p.generated.visual_plan[2]={...p.generated.visual_plan[1],id:"second",after_paragraph:5},"article_visual_asset_variety_pending"],
  ["tables and takeaways alone cannot replace a graphic",p=>{p.generated.visual_plan[1]={...common("summary","takeaways",2),items:["First","Second","Third"]};},"article_visual_graphic_pending"],
  ["objects need intervening prose",p=>p.generated.visual_plan[2].after_paragraph=3,"article_visual_spacing_pending"],
  ["no stacked objects at one anchor",p=>p.generated.visual_plan[2].after_paragraph=2,"article_visual_spacing_pending"],
  ["invented source references rejected",p=>p.generated.visual_plan[1].source_refs=[3],"article_visual_plan_invalid"],
  ["raw markup field is not an executable visual",p=>p.generated.visual_plan[1].html="<script>bad()</script>","article_visual_plan_invalid"],
  ["arbitrary icon URLs rejected",p=>p.generated.visual_plan[1].icons[0]="https://example.invalid/icon.svg","article_visual_plan_invalid"],
  ["oversized diagram labels rejected",p=>p.generated.visual_plan[1].nodes[0].label="x".repeat(500),"article_visual_plan_invalid"],
  ["unsupported diagram kind rejected",p=>p.generated.visual_plan[1].kind="unimplemented-network","article_visual_plan_invalid"],
  ["out-of-range placement rejected",p=>p.generated.visual_plan[2].after_paragraph=99,"article_visual_plan_invalid"]
])check(name,()=>{const p=clone();mutate(p);assert.equal(articleVisualPlanBlocker(p),code);});
check("concept and cycle diagrams render without inventing data",()=>{
  for(const kind of ["concept","cycle"]){const p=structuredClone(payload);Object.assign(p.layout.objects[1],{kind,icons:null});assert.equal(articleLayoutError(p),null);assert(renderReviewedArticle(p,{title:"Synthetic"}).includes('class="avs-flow'));}
});
check("diagram text is escaped",()=>{const p=structuredClone(payload);p.layout.objects[1].nodes[0].label="<script>bad()</script>";const result=renderReviewedArticle(p,{title:"Synthetic"});assert(!result.includes("<script>"));assert(result.includes("&lt;script&gt;"));});
const chart={...common("counts","bar_chart",2),unit:"Synthetic units, not real statistics",labels:["Test A","Test B"],values:[2,4],data_basis:{source_ref:1,locator:"Synthetic fixture table, not a verified source"}};
check("chart values require explicit source/data mapping",()=>{const p=clone();p.generated.visual_plan[1]=structuredClone(chart);assert.equal(articleVisualPlanBlocker(p),null);delete p.generated.visual_plan[1].data_basis;assert.equal(articleVisualPlanBlocker(p),"article_chart_data_basis_pending");});
check("non-finite or fabricated-shaped graph values fail schema",()=>{for(const values of [[NaN,2],[-1,2],[null,2],[0,0]]){const p=clone();p.generated.visual_plan[1]={...chart,values};assert.equal(articleVisualPlanBlocker(p),"article_visual_plan_invalid");}});
check("mechanical asset completeness still grants no review/publication",()=>{const r=assessLongFormDraft({generated,body,media});assert.equal(r.mechanical_checks_complete,true);for(const k of ["source_authentication","source_use","editorial_review","quality_review"])assert.equal(r[k],"pending");assert.equal(r.public_output_allowed,false);});
check("incomplete versioned plan blocks mechanical completeness",()=>{const p=clone();p.generated.visual_plan.pop();const r=assessLongFormDraft(p);assert.equal(r.mechanical_checks_complete,false);assert(r.blockers.includes("article_visual_asset_count_pending"));});
check("capabilities distinguish implemented catalog formats from planning-only formats",()=>{const c=articleVisualCapabilities();assert(c.implemented_catalog_types.includes("process_figure"));assert(c.planned_not_implemented_catalog_types.includes("pie_chart"));assert(c.native_types.includes("sequence"));});
check("operator preparation uses materialization and writes rendered asset manifests",()=>{const s=readFileSync(new URL("./prepare-editorial-review.mjs",import.meta.url),"utf8");assert(s.includes("materializeArticleVisualPlan({"));assert(s.includes('save("visual-assets.json", visualAssets)'));assert(s.includes('article_browser_launch_context_pending'));assert(s.indexOf('throw Error("article_browser_launch_context_pending")')<s.indexOf('const batch ='));assert(!s.includes('objects.push({ id: "key-takeaways"'));});
check("versioned packet coverage is rechecked after preparation",()=>{const p=structuredClone(payload);p.layout.sections=[{heading:"One",before_paragraph:1},{heading:"Two",before_paragraph:4},{heading:"Three",before_paragraph:7}];p.research_refs=["visual_asset_policy:"+ARTICLE_VISUAL_PLAN_VERSION];assert.deepEqual(articleProductionBlockers(p),[]);p.layout.objects.splice(1,1);assert(articleProductionBlockers(p).includes("article_visual_asset_count_pending"));delete p.research_refs;assert.deepEqual(articleProductionBlockers(p),[]);});
check("dropped or duplicated supporting assets stay pending",()=>{const p=structuredClone(payload);p.layout.objects.push({...p.layout.objects[2],id:"duplicate-table",after_paragraph:7});assert.equal(articleMaterializedAssetBlocker(p),"article_visual_duplicate_pending");});
console.log(`Visual assets: ${checks} synthetic checks passed; no real provider, browser, review or production writes.`);
