import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { retrieveRelevantLessons } from "../../drishvara_phase01_scaffold/core/learning/retrieval/lessonRetriever.js";
import { retrieveTopicPlaybook } from "../../drishvara_phase01_scaffold/core/learning/playbooks/topicPlaybookRetriever.js";
import { articleLayoutError, articleLayoutReleaseBlocker } from "./editorial-article-layout.mjs";
import { articleVisualDesignBrief } from "./editorial-visual-standard.mjs";
import { ARTICLE_VISUAL_PLAN_VERSION, articleVisualCapabilities, articleVisualPlanBlocker, articleMaterializedAssetBlocker } from "./editorial-visual-assets.mjs";

export const LONG_FORM_PROFILE = "drishvara.long-form-review.v1";
export const LONG_FORM_STANDARD_PATH = "data/content-intelligence/quality-reviews/long-form-article-standard.json";
export const ARTICLE_EDITORIAL_REVIEW = "drishvara.article-editorial-review.v1";
const root = new URL("../../", import.meta.url);
const scaffold = new URL("drishvara_phase01_scaffold/", root);
const read = path => readFileSync(new URL(path, root), "utf8");

export function longFormRequirements() {
  const standard = JSON.parse(readFileSync(new URL("../../data/content-intelligence/quality-reviews/long-form-article-standard.json", import.meta.url), "utf8"));
  const { minimum_words: min, maximum_words: max, ideal_band_words: target } = standard.article_length_standard;
  const references = standard.reference_standard;
  if (!Number.isInteger(min) || min < 1500 || !Number.isInteger(max) || max < min ||
      !Number.isInteger(references.minimum_verified_references) || references.minimum_verified_references < 2 ||
      !Number.isInteger(references.maximum_verified_references) || references.maximum_verified_references < references.minimum_verified_references ||
      !Number.isInteger(standard.quality_scoring.publish_ready_minimum) || standard.quality_scoring.publish_ready_minimum < 85 || standard.quality_scoring.publish_ready_minimum > 100 ||
      !Number.isInteger(standard.visitor_value_scoring.publish_ready_minimum) || standard.visitor_value_scoring.publish_ready_minimum < 80 || standard.visitor_value_scoring.publish_ready_minimum > 100) throw Error("article_standard_unavailable");
  return { profile: LONG_FORM_PROFILE, standard_ref: LONG_FORM_STANDARD_PATH, min, max, target,
    reference_min: references.minimum_verified_references, reference_max: references.maximum_verified_references,
    primary_visual_required: standard.visual_and_data_standard.primary_visual_required,
    enrichment_types: standard.visual_and_data_standard.accepted_data_enrichment_units,
    quality_min: standard.quality_scoring.publish_ready_minimum, visitor_value_min: standard.visitor_value_scoring.publish_ready_minimum };
}

const sourceUrl = value => {
  try {
    const u = new URL(typeof value === "string" ? value : value?.url);
    if (u.protocol !== "https:" || u.username || u.password) return null;
    u.hash = ""; return u.href;
  } catch { return null; }
};

// These are structural gates. Effective factual/rights/media decisions remain independently required.
export function articleProductionBlockers(payload) {
  const p = payload, requirements = longFormRequirements(), blockers = [];
  const length = articleLengthBlocker(p?.body); if (length) blockers.push(length);
  const sources = Array.isArray(p?.sources) ? p.sources.map(sourceUrl) : [];
  if (sources.some(v => v === null) || new Set(sources).size !== sources.length ||
      sources.length < requirements.reference_min || sources.length > requirements.reference_max)
    blockers.push("article_sources_pending");
  const layout = articleLayoutError(p);
  if (layout) blockers.push(layout);
  else if (!p?.layout) blockers.push("article_layout_required");
  else {
    const visual = articleLayoutReleaseBlocker(p); if (visual) blockers.push(visual);
    if (p.research_refs?.includes("visual_asset_policy:" + ARTICLE_VISUAL_PLAN_VERSION)) {
      const coverage = articleMaterializedAssetBlocker(p); if (coverage) blockers.push(coverage);
    }
    if (p.layout.sections.length < 3) blockers.push("article_outline_pending");
  }
  return [...new Set(blockers)];
}

// Scores are an actual human editorial decision, never values supplied by generated content.
export function articleQualityReviewBlocker({ version, decisions, decisionRefs }) {
  const review = Array.isArray(decisions) && Array.isArray(decisionRefs) ? decisions.filter(d =>
    decisionRefs.includes(d.id) && d.scope === "editorial" && d.decision === "approve" &&
    d.version_id === version?.id && d.content_hash === version?.content_hash) : [];
  if (review.length !== 1) return "article_quality_review_pending";
  let note;
  try { note = JSON.parse(review[0].note); } catch { return "article_quality_review_pending"; }
  const keys = ["contract_version", "rationale", "quality_score", "visitor_value_score"];
  if (!note || typeof note !== "object" || Array.isArray(note) || Object.keys(note).length !== keys.length ||
      !keys.every(k => Object.hasOwn(note, k)) || note.contract_version !== ARTICLE_EDITORIAL_REVIEW ||
      typeof note.rationale !== "string" || !note.rationale.trim() ||
      ![note.quality_score, note.visitor_value_score].every(v => Number.isInteger(v) && v >= 0 && v <= 100)) return "article_quality_review_pending";
  const requirements = longFormRequirements();
  return note.quality_score < requirements.quality_min || note.visitor_value_score < requirements.visitor_value_min ? "article_quality_threshold_pending" : null;
}

export const articleWordCount = text => typeof text === "string" ? text.trim().split(/\s+/u).filter(Boolean).length : 0;
export function articleLengthBlocker(body) {
  const { min, max } = longFormRequirements(), words = articleWordCount(body);
  return words < min || words > max ? "article_long_form_length_pending" : null;
}

export function longFormPlanningContext(candidate, desk) {
  const input = { topic: candidate.title, contentType: "article", audience: desk === "public_programmes" ? "government and implementation stakeholders" : "general readers" };
  const projectRoot = fileURLToPath(scaffold);
  return {
    story_guidance: read("drishvara_phase01_scaffold/core/agents/story-drafter/prompt.md"),
    visual_guidance: read("drishvara_phase01_scaffold/core/agents/visual-intelligence/prompt.md"),
    topic_playbook: retrieveTopicPlaybook({ projectRoot, ...input }),
    story_lessons: retrieveRelevantLessons({ projectRoot, stageName: "story-drafter", input }),
    visual_lessons: retrieveRelevantLessons({ projectRoot, stageName: "visual-intelligence", input })
  };
}

export function buildLongFormReviewPrompt({ today, categoryKey, categoryMeta, candidate, plannerBlock, requirements, planning }) {
  return `Write one full Drishvara long-form Article for ${categoryMeta.label}.
Date: ${today}. Desk: ${categoryKey}.
Selected topic, angle and summary: ${JSON.stringify(candidate)}
EDITORIAL PLANNER DIRECTIVE\n${plannerBlock}
EXISTING LONG-FORM STANDARD\n${JSON.stringify(requirements)}
EXISTING STORY AND VISUAL PLANNING GUIDANCE (planning input, not alternative output schemas)\n${JSON.stringify(planning)}
Preserve the planner's depth, width, theme, writing mode, special-edition and closing directives.
Write ${requirements.min}-${requirements.max} words of substantive Article prose; aim for ${requirements.target}. No padding or repeated conclusions.
The minimum is inclusive: exactly ${requirements.min} body words passes the length check. Do not count the title, source URLs, image credits or metadata towards that minimum. Length validation never grants review approval or publication permission.
Use coherent titled sections, context, explanation, original analysis and a useful reflective or practical conclusion. Do not fabricate quotations, statistics, events or sources.
Provide ${requirements.reference_min}-${requirements.reference_max} distinct, specific HTTPS reference pointers. These are unverified research proposals, not authenticated evidence. Never invent a URL to fill a quota.
Provide an executable visual plan: one primary image plus at least two distinct useful supporting objects, including a conceptual/process infographic or a source-backed chart. Do not use tables/takeaways alone to satisfy graphic coverage. No padding or decorative quota fillers.
SUPPORTED EXECUTION CAPABILITIES\n${JSON.stringify(articleVisualCapabilities())}
Return visual_plan_version: "${ARTICLE_VISUAL_PLAN_VERSION}" and 3-8 visual_plan entries. Every entry has id, type, after_paragraph (0 for the hero, otherwise the 1-based prose paragraph after which it belongs), width (reading or wide), title, caption, source_refs (1-based indices into the ordered reference list), purpose and prompt.
The single image entry also has media_index:0 and visual_kind (photograph, infographic, diagram, chart or map). It uses the existing proposed-media workflow; do not claim an image is already generated.
Supporting entries use: table with columns and rows; sequence with nodes:[{label,detail}], kind (concept/process/cycle), icons (null or one licensed icon name per node); bar_chart with unit, labels, values and data_basis:{source_ref,locator}; or takeaways with items. Sequence icons may only be user-round, hospital, database, message-circle, list-checks, clipboard-check or shield-check. Use 2-6 concise nodes.
Use separate paragraph anchors at least two paragraphs apart, including prose after the hero. At least two supporting types must differ. Choose from implemented capabilities only; other catalog entries are planning-only and must not be silently substituted. When numerical evidence is absent, use a meaningful conceptual diagram rather than inventing graph values. Chart source/data mapping remains proposed until real factual review.
No quality scores, human reviews, source clearance or publication approvals may be invented.
${articleVisualDesignBrief()}
Return only a JSON object with title, slug, subtitle, summary, article_html, reference_links, official_link, supporting_link, image, image_credit, image_source_url, image_alt, image_prompt, generated_image_path,
topic_intent (string), reader_value_promise (string), long_form_outline (array of section titles),
visual_plan_version and visual_plan (the executable objects specified above).
article_html must contain only h2/h3 headings and p paragraphs, with strong/em/b/i/a/br inline elements. No scripts, inline images, tables, styles or event handlers.
Keep all supporting objects separate from article_html; preparation materializes every valid plan entry at its exact paragraph anchor, outside the body word count.
Leave unavailable image paths and credits empty. Supply a story-aligned image_prompt for the existing visual workflow, not a claim that an image has already been generated.`;
}

// Mechanical completeness only. Source authentication, rights, scores and human decisions stay pending.
export function assessLongFormDraft({ generated, body, media }) {
  const standard = longFormRequirements(), blockers = [];
  const words = articleWordCount(body), length = articleLengthBlocker(body);
  if (length) blockers.push(length);
  const urls = [...new Set([...(Array.isArray(generated.reference_links) ? generated.reference_links : []), generated.official_link, generated.supporting_link].filter(Boolean))];
  const validUrl = value => { try { const u = new URL(value); return u.protocol === "https:" && !u.username && !u.password; } catch { return false; } };
  if (urls.length < standard.reference_min || urls.length > standard.reference_max || urls.some(u => !validUrl(u))) blockers.push("article_reference_evidence_pending");
  const text = v => typeof v === "string" && v.trim();
  if (!text(generated.topic_intent) || !text(generated.reader_value_promise) || !Array.isArray(generated.long_form_outline) ||
      generated.long_form_outline.length < 3 || generated.long_form_outline.some(v => !text(v))) blockers.push("article_outline_pending");
  if (generated.visual_plan_version !== undefined) {
    const visual = articleVisualPlanBlocker({ generated, body, media, sources: urls.map(url => ({url})) });
    if (visual) blockers.push(visual);
  } else {
  if (!Array.isArray(generated.visual_plan) || !generated.visual_plan.length ||
      generated.visual_plan.some(v => !v || ["type", "placement", "purpose", "prompt"].some(k => !text(v[k])))) blockers.push("article_visual_plan_pending");
  const unit = generated.data_enrichment;
  if (unit?.type !== "structured_key_takeaways_box" || !text(unit.heading) || !Array.isArray(unit.items) ||
      unit.items.length < 3 || unit.items.length > 8 || unit.items.some(v => !text(v))) blockers.push("article_data_enrichment_pending");
  }
  if (!media?.image_path || !text(media.image_alt) || !text(media.image_credit) || !validUrl(media.image_source_url)) blockers.push("article_primary_visual_pending");
  return { profile: standard.profile, standard_ref: standard.standard_ref, words, word_count_min: standard.min, word_count_max: standard.max,
    mechanical_checks_complete: blockers.length === 0, blockers, source_authentication: "pending", source_use: "pending",
    quality_review: "pending", visitor_value_review: "pending", editorial_review: "pending", public_output_allowed: false, runtime_activation: false };
}
