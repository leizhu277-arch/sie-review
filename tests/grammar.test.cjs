/* Run from the repository root with node --test tests/grammar.test.cjs */
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");
const read = (path) => readFileSync(join(__dirname, "..", path), "utf8");
const scripts = [...read("index.html").matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const ctx = vm.createContext({ window: { SIE_QUESTIONS: [] } });
for (const src of scripts) {
  const file = src.split("?")[0];
  if (file === "app.js") break;
  vm.runInContext(read(file), ctx, { filename: file });
}
const { SIEGrammar, SIE_QUESTIONS: bank, SIE_GRAMMAR_PATTERNS: patterns,
  SIE_GRAMMAR_LESSONS: lessons } = ctx.window;
const index = SIEGrammar.buildIndex(bank, bank);
const hit = (group, id) => index.matches.get(group).includes(id);

test("every lesson has an ordered set of highlights and a reachable question", () => {
  assert.equal(index.byId.size, bank.length);
  const all = Object.values(lessons).flat();
  assert.equal(index.drills.length, all.length);
  assert.equal(index.byQuestion.size, all.length);
  for (const p of patterns) {
    assert.ok(lessons[p.id].length >= 4);
    assert.ok(hit(p.id, p.sampleId), p.sampleId);
    assert.ok(index.byQuestion.has(p.sampleId));
    for (const d of lessons[p.id]) {
      assert.ok(hit(p.id, d.id), d.id);
      assert.ok(d.options.length === 2 && d.options[d.answer] && d.options[0] !== d.options[1]);
      const q = index.byId.get(d.id);
      assert.ok(d.main && d.ask && d.limit && d.modifier && (d.zh || q.qZh));
      let from = 0;
      for (const cue of d.cues) {
        const at = q.qEn.indexOf(cue, from);
        assert.ok(at >= 0, d.id + " • " + cue);
        from = at + cue.length;
      }
    }
  }
});

test("bounds, genuine negatives, modals, dates, and frequency variants", () => {
  for (const id of ["S1-104", "S2-277", "S4-059", "S2-061", "S2-173", "S3-198"]) {
    assert.ok(hit("neg-extreme", id), id);
  }
  assert.ok(hit("modal-passive", "S2-013"));
  assert.ok(!hit("modal-passive", "S3-001")); // May 28
  assert.ok(!hit("freq-unit", "S1-008")); // each other
  for (const q of bank.filter(q => /\bat least\b/i.test(q.qEn))) assert.ok(hit("only-bounds", q.id));
  const extra = ["at least", "at most", "at least one is NOT true", "semi-annual", "semiannually",
    "semiannual", "semi-annually", "may not", "backed ONLY by", "vs. a bond", "no fewer than",
    "must not", "not required to", "only if", "provided that", "would most likely result in"]
    .map((qEn, id) => ({ id, qEn }));
  extra.push({ id: 16, qEn: "a", options: [{ en: "at" }, { en: "least" }] });
  const m = SIEGrammar.buildIndex(extra, []).matches;
  assert.deepEqual([...m.get("only-bounds")], [0, 1, 2, 8, 10, 13]);
  assert.deepEqual([...m.get("neg-extreme")], [2, 7, 11, 12, 15]);
  assert.deepEqual([...m.get("freq-unit")], [3, 4, 5, 6]);
  assert.deepEqual([...m.get("modal-passive")], [7, 8, 11, 12]);
  assert.ok(m.get("under-context").includes(14));
  assert.ok(m.get("time-contrast").includes(9));
});

test("custom overrides cannot inherit authored analysis or break example navigation", () => {
  const merged = bank.map(q => q.id === "S2-013" ? { ...q, qEn: "How long?", options: [] } : q);
  const custom = SIEGrammar.buildIndex(merged, bank);
  assert.ok(!custom.byQuestion.has("S2-013"));
  assert.ok(!custom.matches.get("modal-passive").includes("S2-013"));
  assert.ok(custom.matches.get("stem-template").includes("S2-013"));
});

test("reading, retry, original question, completion and search", () => {
  const progress = {}, listeners = {};
  let target;
  const ui = SIEGrammar.create({
    esc: String, escRich: String, progress: () => progress,
    grade: (id, ok) => { progress[id] = ok; },
    practice: (ids, title, id) => { assert.ok(ids.includes(id)); target = id; },
    clearSearch() {}
  });
  ui.setBank(bank, bank);
  const panel = {
    addEventListener: (k, fn) => { listeners[k] = fn; },
    querySelector: () => null, getBoundingClientRect: () => ({ bottom: 0 }), focus() {}, scrollIntoView() {}
  };
  const click = (gr, data = {}) => listeners.click({ target: { closest: () => ({ dataset: { gr, ...data } }) } });
  ui.bind(panel);
  assert.equal((ui.render("").match(/class="gr-example"/g) || []).length, patterns.length);
  assert.match(ui.render("s3-198"), /S3-198/);
  ui.render("");
  click("drill");
  for (const d of index.drills) {
    click("move", { id: d.id });
    assert.ok(!panel.innerHTML.includes(d.main + "</dd>"));
    click("pick", { i: String(d.answer) });
    assert.equal(progress[d.id], true);
    assert.ok(panel.innerHTML.includes(d.main + "</dd>"));
    for (const cue of d.cues) assert.ok(panel.innerHTML.includes("<mark>" + cue + "</mark>"));
    click("practice", { group: d.p.id, id: d.id });
    assert.equal(target, d.id);
  }
  click("finish");
  assert.match(panel.innerHTML, /本组全部答对/);
  click("move", { id: "S3-198" });
  click("pick", { i: "1" });
  assert.equal(progress["S3-198"], false);
  click("review");
  assert.match(panel.innerHTML, /1 \/ 1/);
  click("pick", { i: "0" });
  assert.equal(progress["S3-198"], true);
  assert.match(panel.innerHTML, /读对了/);
  assert.match(panel.innerHTML, /复习错句 · 0/);
});

test("the offline cache covers the exact URLs used in the document", () => {
  const sw = read("sw.js");
  for (const src of scripts) assert.ok(sw.includes('"./' + src + '"'), src);
  const css = read("index.html").match(/stylesheet" href="([^"]+)/)[1];
  assert.ok(sw.includes('"./' + css + '"'));
});
