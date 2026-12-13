import { readFileSync } from "node:fs";
import { articleLayoutError, articleParagraphs, ARTICLE_LAYOUT_VERSION } from "./editorial-article-layout.mjs";

export const ARTICLE_VISUAL_PLAN_VERSION = "drishvara.article-visual-plan.v1";
export const ARTICLE_ASSET_POLICY = Object.freeze({ primary: 1, supportingMin: 2, totalMax: 8, paragraphGap: 2 });
const supported = new Set(["image", "table", "takeaways", "bar_chart", "sequence"]);
const text = (v, max = 1000) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
const fail = code => { throw Error(code); };

function assertCoverage(objects) {
  if (!Array.isArray(objects) || objects.length < 3 || objects.length > ARTICLE_ASSET_POLICY.totalMax) fail("article_visual_asset_count_pending");
  const primary = objects.filter(o => o.type === "image" && o.after_paragraph === 0);
  const supporting = objects.filter(o => o.after_paragraph > 0);
  if (primary.length !== 1 || primary[0].media_index !== 0 || objects.filter(o => o.type === "image").length !== 1) fail("article_primary_visual_plan_pending");
  if (supporting.length < ARTICLE_ASSET_POLICY.supportingMin || new Set(supporting.map(o => o.type)).size < 2) fail("article_visual_asset_variety_pending");
  if (!supporting.some(o => ["sequence", "bar_chart"].includes(o.type))) fail("article_visual_graphic_pending");
  const anchors = objects.map(o => o.after_paragraph).sort((a, b) => a - b);
  if (anchors.some((n, i) => i > 0 && n - anchors[i - 1] < ARTICLE_ASSET_POLICY.paragraphGap)) fail("article_visual_spacing_pending");
  const fingerprints = supporting.map(o => JSON.stringify([o.type, o.nodes || o.rows || o.items || [o.labels, o.values]]));
  if (new Set(fingerprints).size !== fingerprints.length) fail("article_visual_duplicate_pending");
  return { primary, supporting };
}

export function articleMaterializedAssetBlocker(payload) {
  try {
    if (!payload?.layout || articleLayoutError(payload)) fail("article_visual_plan_invalid");
    assertCoverage(payload.layout.objects); return null;
  } catch (error) { return /^article_[a-z_]+$/.test(error.message) ? error.message : "article_visual_plan_invalid"; }
}

export function articleVisualCapabilities() {
  const read = name => JSON.parse(readFileSync(new URL("../../data/content-intelligence/object-registry/" + name, import.meta.url), "utf8"));
  const charts = read("ag10c-chart-family-data-schema-registry.json").chart_families.flatMap(f => f.chart_types);
  const diagrams = read("ag10e-figure-diagram-family-structure-registry.json").figure_diagram_families.flatMap(f => f.figure_diagram_types);
  const implemented = ["bar_chart", "concept_diagram", "process_figure"];
  if (!implemented.every(t => [...charts, ...diagrams].includes(t))) throw Error("article_visual_catalog_unavailable");
  return { contract_version: ARTICLE_VISUAL_PLAN_VERSION, policy: ARTICLE_ASSET_POLICY,
    native_types: ["table", "takeaways", "bar_chart", "sequence"], sequence_kinds: ["concept", "process", "cycle"],
    implemented_catalog_types: implemented,
    planned_not_implemented_catalog_types: [...charts, ...diagrams].filter(t => !implemented.includes(t)) };
}

export function materializeArticleVisualPlan({ generated, body, sources, media }) {
  if (generated?.visual_plan_version !== ARTICLE_VISUAL_PLAN_VERSION) fail("article_visual_plan_upgrade_pending");
  const plan = generated.visual_plan;
  if (!Array.isArray(plan) || plan.length < 3 || plan.length > ARTICLE_ASSET_POLICY.totalMax) fail("article_visual_asset_count_pending");
  const objects = [], records = [];
  for (const entry of plan) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry) || !supported.has(entry.type)) fail("article_visual_type_unsupported");
    if (!text(entry.purpose, 600) || !text(entry.prompt, 2000)) fail("article_visual_plan_pending");
    const { purpose, prompt, data_basis, ...object } = entry;
    if (object.type === "bar_chart") {
      if (!data_basis || Object.keys(data_basis).sort().join(",") !== "locator,source_ref" ||
          !Number.isSafeInteger(data_basis.source_ref) || !object.source_refs?.includes(data_basis.source_ref) || !text(data_basis.locator, 600)) fail("article_chart_data_basis_pending");
    } else if (data_basis !== undefined) fail("article_visual_plan_invalid");
    objects.push(structuredClone(object));
    records.push({ id: object.id, type: object.type, after_paragraph: object.after_paragraph, purpose,
      source_refs: object.source_refs, ...(data_basis ? { data_basis } : {}), review_status: "pending", source_authentication: "pending" });
  }
  const { primary, supporting } = assertCoverage(objects);
  if (!media?.image_path || !text(media.image_alt, 2000) || !text(media.image_credit, 2000) || !text(media.image_source_url, 2000)) fail("article_primary_visual_pending");
  const payload = { body, sources, media: [{ url: media.image_path, alt: media.image_alt, attribution: media.image_credit, source_url: media.image_source_url }],
    layout: { contract_version: ARTICLE_LAYOUT_VERSION, sections: [], objects } };
  if (!articleParagraphs(body).length || articleLayoutError(payload)) fail("article_visual_plan_invalid");
  return { media: payload.media, objects, manifest: { contract_version: ARTICLE_VISUAL_PLAN_VERSION,
    primary_count: primary.length, supporting_count: supporting.length, object_count: objects.length, objects: records,
    source_authentication: "pending", rights_review: "pending", editorial_review: "pending", human_approval_granted: false, public_output_allowed: false } };
}

export function articleVisualPlanBlocker(input) {
  try { materializeArticleVisualPlan(input); return null; }
  catch (error) { return /^article_[a-z_]+$/.test(error.message) ? error.message : "article_visual_plan_invalid"; }
}
