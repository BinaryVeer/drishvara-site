export const ARTICLE_VISUAL_VERSION = "drishvara.article-visual.v1";
export const ARTICLE_VISUAL_STANDARD = Object.freeze({
  version: ARTICLE_VISUAL_VERSION,
  brandOwner: "assets/css/drishvara-v2-tokens.css",
  readingWidth: 760, wideWidth: 1040, figureGap: 32, radius: 4,
  labelSize: 16, captionSize: 14, tableCellPadding: 12,
  maxObjectsPerParagraph: 1, maxTableColumns: 6,
  palette: Object.freeze({ ink: "#111721", muted: "#445061", gold: "#d7ad45", link: "#244f83", leaf: "#60735d", blue: "#5b7fa8" })
});

export function articleVisualDesignBrief() {
  return `DRISHVARA ARTICLE VISUAL STANDARD ${ARTICLE_VISUAL_VERSION}
Use the existing Drishvara ink, muted ink, gold, blue and leaf palette; white is the reading surface. Gold is a restrained rule/accent, not small body text. One controlled topic accent only. Never recolour factual photographs to force a palette.
Plan for a 760px reading column, at most 1040px for genuinely detailed wide objects. Labels must remain at least 16px at actual display size and captions 14px; redesign dense objects for narrow screens rather than shrinking text. No cropped diagram labels or connectors through text.
No decorative orbs, gradients, heavy shadows, nested frames or card-based page sections. One title outside the asset, one short caption, compact source markers and credit; retain all required attribution and full private provenance. Do not bake headlines, slogans, source banners or tiny text into generated bitmap images.
Choose the visual grammar before illustration: a connected process for a sequence, a return path for a feedback loop, a comparison table for trade-offs, and a chart only for sourced quantities. Use consistent semantic pictograms for actors/actions, not generic silhouettes, decorative dashboards or repeated rectangles. Stock references guide composition and information density only; do not copy their artwork, placeholder text, palettes or example numbers. Use the licensed local Lucide Article icons when appropriate.
Keep a four/five-step process compact in the reading column, approximately 240-360px high on desktop including its title and caption, without enforcing a poster-shaped canvas. Use one aligned icon/label/detail hierarchy, consistent strokes, a restrained topic accent and connectors that never cross text. On mobile reflow to a vertical sequence; never scale a desktop poster down until its labels become unreadable. Preserve meaningful white space, but remove empty canvas, duplicate explanation and competing frames. A small information block must not occupy a whole screen merely because the image export is large.
Use semantic responsive HTML for tables and relationship diagrams. Tables need scoped headers, readable wrapping, aligned numeric cells and a keyboard-accessible overflow region. Charts need real units, an honest scale, exact values and accessible data; text-frequency counts are not outcome statistics and belong in an optional methodology disclosure unless central to the argument.
Place at most one object at each paragraph anchor and use prose between objects. Each object must answer a reader question; do not add an object merely to meet a quota. Verify the complete Article at 390px and 1366px, including text bounds, legibility, contrast, sources and reading rhythm. Mechanical checks never grant source, rights, editorial or publisher approval.`;
}

export function articleVisualPlacementBlocker(payload) {
  const anchors = new Set();
  for (const object of payload.layout?.objects ?? []) {
    if (anchors.has(object.after_paragraph)) return "article_visual_spacing_pending";
    anchors.add(object.after_paragraph);
  }
  return null;
}

const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const sequenceIcons = new Set(["user-round", "hospital", "database", "message-circle", "list-checks", "clipboard-check", "shield-check"]);
export function renderEditorialSequence(nodes, { cycle = false, icons = null } = {}) {
  const validNode = node => node !== null && typeof node === "object" && !Array.isArray(node) &&
    Object.keys(node).length === 2 && Object.hasOwn(node, "label") && Object.hasOwn(node, "detail") &&
    typeof node.label === "string" && node.label.trim().length > 0 && node.label.length <= 100 &&
    typeof node.detail === "string" && node.detail.length <= 500;
  // Array.from exposes holes as undefined, preventing partially rendered numbered flows.
  if (!Array.isArray(nodes) || nodes.length < 2 || nodes.length > 8 || Array.from(nodes).some(node => !validNode(node))) {
    throw Error("invalid_editorial_sequence");
  }
  if (icons !== null) {
    if (nodes.length > 5 || !Array.isArray(icons) || icons.length !== nodes.length || Array.from(icons).some(icon => !sequenceIcons.has(icon))) throw Error("invalid_editorial_sequence");
    return `<ol class="avs-flow avs-process${cycle ? " avs-cycle" : ""}" style="--avs-columns:${Math.min(nodes.length, 5)}">${nodes.map((node, i) => `<li><span class="avs-symbol"><img class="avs-node-icon" src="/assets/icons/lucide-article/${icons[i]}.svg" width="28" height="28" alt="" aria-hidden="true"></span><span class="avs-step" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><div class="avs-step-copy"><strong>${escape(node.label)}</strong><p>${escape(node.detail)}</p></div></li>`).join("")}</ol>`;
  }
  return `<ol class="avs-flow${cycle ? " avs-cycle" : ""}">${nodes.map((node, i) => `<li><span class="avs-step" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><strong>${escape(node.label)}</strong><p>${escape(node.detail)}</p></li>`).join("")}</ol>`;
}

export const ARTICLE_VISUAL_CSS = `
.reviewed-article{--avs-ink:var(--dv2-ink,#111721);--avs-muted:var(--dv2-ink-muted,#445061);--avs-gold:var(--dv2-gold,#d7ad45);--avs-link:var(--dv2-link,#244f83);--avs-leaf:var(--dv2-leaf,#60735d);color:var(--avs-ink);letter-spacing:0;background:#fff}
.reviewed-article .article-object{max-width:760px;margin:32px auto;padding:0;border:0;border-radius:0;box-shadow:none;background:none;break-inside:avoid}
.reviewed-article .article-object.wide{max-width:1040px}
.reviewed-article h1,.reviewed-article h2{color:var(--avs-ink)}
.reviewed-article .article-object h3{font:700 21px/1.35 Cambria,Georgia,serif;color:var(--avs-ink);margin:0 0 16px;letter-spacing:0}
.reviewed-article .article-object img{border-radius:4px;box-shadow:none;max-height:480px;object-fit:contain}
.reviewed-article figcaption{font:14px/1.6 Arial,Helvetica,sans-serif;color:var(--avs-muted);margin-top:12px;text-align:left}
.reviewed-article figcaption p{margin:4px 0}.reviewed-article .article-image-credit{font-size:13px}
.reviewed-article .table-scroll{max-width:100%;overflow-x:auto;overscroll-behavior-inline:contain;border-top-width:2px;border-top-style:solid;border-top-color:var(--avs-gold);border-radius:0}
.reviewed-article table{width:100%;border:0;border-collapse:collapse;font:16px/1.6 Arial,Helvetica,sans-serif;table-layout:auto}
.reviewed-article th,.reviewed-article td{padding:12px;text-align:left;vertical-align:top;white-space:normal;overflow-wrap:anywhere;border:0;border-bottom:1px solid #d8d3c8;color:var(--avs-ink)}
.reviewed-article th{background:#f4f5f4;font-weight:700}.reviewed-article th[scope=row]{background:transparent}
.reviewed-article td.avs-numeric{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.reviewed-article meter{display:block;width:100%;min-width:80px;height:18px;accent-color:var(--avs-leaf)}
.reviewed-article meter::-webkit-meter-bar{background:#eceeea;border:0;border-radius:2px}.reviewed-article meter::-webkit-meter-optimum-value{background:#60735d;border-radius:2px}
.reviewed-article .avs-flow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 32px;margin:0;padding:0;list-style:none}
.reviewed-article .avs-flow li{min-width:0;border-top:1px solid #d8d3c8;padding:14px 0 0;position:relative}
.reviewed-article .avs-step{display:block;color:var(--avs-leaf);font:700 13px/1.4 Arial,sans-serif;margin-bottom:8px}
.reviewed-article .avs-flow strong{display:block;font:700 16px/1.45 Arial,sans-serif}.reviewed-article .avs-flow p{font:16px/1.6 Arial,sans-serif;color:var(--avs-muted);margin:6px 0 0}
.reviewed-article .avs-process{grid-template-columns:repeat(var(--avs-columns,4),minmax(0,1fr));gap:20px;align-items:start}
.reviewed-article .avs-process li{border:0;padding:0;min-width:0}
.reviewed-article .avs-process .avs-symbol{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border:1px solid #bcc8bb;border-radius:50%;background:#fff;position:relative;z-index:1}
.reviewed-article .avs-process .avs-node-icon{width:28px;height:28px;max-height:28px;object-fit:contain;border:0;border-radius:0;margin:0;box-shadow:none}
.reviewed-article .avs-process .avs-step{margin:8px 0;font:700 13px/1.4 Arial,sans-serif}
.reviewed-article .avs-process li:not(:last-child)::after{content:'\\2192';position:absolute;right:0;top:12px;font:20px/1 Arial,sans-serif;color:var(--avs-leaf)}
.reviewed-article .avs-process.avs-cycle li:last-child::after{content:'\\21b6';position:absolute;right:0;top:12px;font:20px/1 Arial,sans-serif;color:var(--avs-leaf)}
.reviewed-article .avs-cycle{counter-reset:step}.reviewed-article .avs-cycle li:not(:last-child)::after{content:'\\2192';position:absolute;right:4px;top:10px;color:var(--avs-leaf)}
.reviewed-article .avs-method{max-width:760px;margin:24px auto;border-top:1px solid #d8d3c8;padding-top:12px;font:14px/1.6 Arial,sans-serif;color:var(--avs-muted)}
.reviewed-article .avs-method summary{cursor:pointer;color:var(--avs-ink);font-weight:700}.reviewed-article .avs-method .article-object{margin:20px 0}
.reviewed-article blockquote{max-width:760px;margin:32px auto;padding:0 0 0 16px;font:24px/1.5 Cambria,Georgia,serif;color:var(--avs-ink);border:0;border-left-width:2px;border-left-style:solid;border-left-color:var(--avs-gold);background:none;border-radius:0;box-shadow:none}
.reviewed-article .article-sources{background:none;padding:0;border:0;border-top-width:1px;border-top-style:solid;border-top-color:var(--avs-gold);border-radius:0;box-shadow:none}
.reviewed-article a{color:var(--avs-link)}.reviewed-article :focus-visible{outline-width:2px;outline-style:solid;outline-color:var(--avs-link);outline-offset:4px}
@media(max-width:600px){.reviewed-article .article-object{margin:28px auto}.reviewed-article .article-object h3{font-size:20px}.reviewed-article .avs-flow{grid-template-columns:minmax(0,1fr);gap:18px}.reviewed-article .avs-process li{display:grid;grid-template-columns:48px minmax(0,1fr);column-gap:16px}.reviewed-article .avs-process .avs-symbol{grid-column:1;grid-row:1}.reviewed-article .avs-process .avs-step{grid-column:1;grid-row:2;text-align:center}.reviewed-article .avs-process .avs-step-copy{grid-column:2;grid-row:1 / span 2}.reviewed-article .avs-process li:not(:last-child)::after{content:'\\2193';left:17px;right:auto;top:auto;bottom:-18px}.reviewed-article .avs-process.avs-cycle li:last-child::after{top:auto;bottom:0}.reviewed-article th,.reviewed-article td{padding:10px}.reviewed-article .avs-data-table{min-width:600px}.reviewed-article .avs-data-table.avs-compact-table{min-width:0}}
`;
