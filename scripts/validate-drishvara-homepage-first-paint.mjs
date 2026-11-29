import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync("index.html", "utf8");
const home = fs.readFileSync("assets/js/drishvara-v2-home.js", "utf8");
let checks = 0;
function check(name, run) {
  run(); checks++;
  console.log("PASS " + name);
}

check("V2 activation is declarative, before any body content", () => {
  assert.match(html, /^<!DOCTYPE html>\n<html lang="en" data-drishvara-v2="active">/);
  assert.match(html, /<body class="drishvara-v2-active">/);
});
check("critical quarantine precedes scripts and external stylesheets", () => {
  const start = html.indexOf('<style data-dv2-home-prepaint="true">');
  assert(start > 0 && start < html.indexOf("<script"));
  assert(start < html.indexOf('<link rel="stylesheet"'));
  const css = html.slice(start, html.indexOf("</style>", start));
  assert(css.includes("body.drishvara-v2-active > header:not(.dv2-header)"));
  assert(css.includes('body.drishvara-v2-active > .page[data-drishvara-v2-legacy-shell="true"]'));
  assert(css.includes("display: none !important"));
  assert(!/body\s*\{[^}]*display:\s*none/s.test(css));
});
check("legacy runtime DOM starts hidden without deleting its inputs", () => {
  assert(html.includes('<div class="page" data-drishvara-v2-legacy-shell="true" hidden aria-hidden="true">'));
  for (const id of ["panchang-festival-card", "panchang-date-picker", "star-reflection-dob"]) {
    assert(html.includes('id="' + id + '"'), id);
  }
});
check("failed or disabled scripts retain usable static navigation", () => {
  const startup = html.slice(html.indexOf('<section id="dv2-home-startup"'), html.indexOf("</section>", html.indexOf('<section id="dv2-home-startup"')));
  for (const path of ["insights.html", "panchang.html", "what-stars-say.html"]) {
    assert(startup.includes('href="' + path + '"'));
  }
  assert(startup.includes("<noscript>"));
  assert(!/\bhidden\b|aria-hidden|onclick=/.test(startup));
  assert.equal((html.match(/id="dv2-home-startup"/g) || []).length, 1);
});
check("original quarantine stylesheet and renderer remain in place", () => {
  assert(html.includes("assets/css/drishvara-v2-shell.css?v=20261105-sports-nav"));
  assert(home.includes('page.setAttribute("data-drishvara-v2-legacy-shell", "true")'));
  assert(home.includes("window.DrishvaraV2Homepage.markup()"));
  assert(html.includes("drishvara-v2-home.js?v=20261121-first-paint"));
});

const render = home.slice(home.indexOf("  function renderShell()"), home.indexOf("  function quarantineLegacyShell()"));
function fixture({ missingStartup = false, existing = false, failMarkup = false } = {}) {
  const events = [], surfaces = { time: {}, reflect: {} };
  for (const surface of Object.values(surfaces)) surface.setAttribute = () => {};
  const app = {}, oldApp = {}, document = {
    getElementById(id) {
      if (id === "drishvara-v2-app") return existing ? oldApp : null;
      if (id === "dv2-home-startup") return missingStartup ? null : { remove: () => events.push("remove-startup") };
      return surfaces[id];
    },
    createElement() { return app; }
  };
  const context = { document, Shell: { ensureHeader() {
    events.push("ensure-header");
    return { insertAdjacentElement(position, element) {
      assert.equal(position, "afterend"); assert.equal(element, app); events.push("insert-app");
    } };
  } }, section: () => "", window: { DrishvaraV2Homepage: { markup() {
    if (failMarkup) throw Error("markup unavailable");
    return "<section>Existing F2 markup</section>";
  } } } };
  vm.runInNewContext(render + "\nthis.mount = renderShell;", context);
  return { mount: context.mount, events, app, oldApp, surfaces };
}
check("successful renderer removes fallback only after mounting the app", () => {
  const f = fixture();
  assert.equal(f.mount(), f.app);
  assert.deepEqual(f.events, ["ensure-header", "insert-app", "remove-startup"]);
  assert(f.app.innerHTML.includes("Existing F2 markup"));
  for (const surface of Object.values(f.surfaces)) assert(surface.hidden && surface.inert);
});
check("existing app is not mounted twice", () => {
  const f = fixture({ existing: true });
  assert.equal(f.mount(), f.oldApp); assert.deepEqual(f.events, []);
});
check("missing fallback is compatible with existing renderer consumers", () => {
  const f = fixture({ missingStartup: true });
  assert.equal(f.mount(), f.app);
  assert.deepEqual(f.events, ["ensure-header", "insert-app"]);
});
check("failed markup does not remove the fallback", () => {
  const f = fixture({ failMarkup: true });
  assert.throws(() => f.mount(), /markup unavailable/);
  assert.deepEqual(f.events, ["ensure-header"]);
});

console.log("First-paint validation passed: " + checks + " checks. Browser loading/failure checks are separate.");
