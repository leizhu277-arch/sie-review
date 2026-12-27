// Standalone, dependency-free reading drills. Shares the SIE question bank, not its scores.
window.SIEGrammar = (() => {
  "use strict";

  const patterns = window.SIE_GRAMMAR_PATTERNS;
  const lessons = window.SIE_GRAMMAR_LESSONS;
  const clean = (s) => String(s || "").replace(/\*\*|\x60/g, "").replace(/\s+/g, " ").trim();

  function buildIndex(questions, base) {
    const original = new Map(base.map((q) => [q.id, q]));
    const byId = new Map(questions.map((q) => [q.id, q]));
    const matches = new Map(patterns.map((p) => [p.id, []]));
    const drills = [];
    for (const q of questions) {
      const stem = clean(q.qEn);
      // Test options individually so no phrase can straddle two choices.
      const options = (q.options || []).map((o) => clean(o.en));
      for (const p of patterns) {
        const text = p.id === "neg-extreme" ? stem.replace(/\bat (least|most)\b/gi, " ") : stem;
        if (p.rx.test(text) || (p.scope === "all" && options.some((s) => p.rx.test(s)))) {
          matches.get(p.id).push(q.id);
        }
      }
    }
    for (const p of patterns) {
      const ids = matches.get(p.id);
      for (const note of lessons[p.id]) {
        const q = byId.get(note.id);
        if (!q || q !== original.get(note.id) || !ids.includes(q.id)) continue;
        if (!note.cues.every((cue) => clean(q.qEn).includes(cue))) continue;
        drills.push({ ...note, q, p });
      }
    }
    return { matches, byId, drills, byQuestion: new Map(drills.map((d) => [d.id, d])) };
  }

  function create({ esc, escRich, progress, grade, practice, clearSearch }) {
    let index, query = "", mode = "cards", group = "", current = "", picked = null;
    let review = null;
    const result = (d) => progress()?.[d.id];
    const contains = (...parts) => parts.join(" ").toLowerCase().includes(query);
    const matchesPattern = (p) => contains(p.title, ...p.cues, ...p.items, p.hack);
    const matchesDrill = (d) => contains(d.id, d.q.qEn, d.zh || d.q.qZh, d.main, d.modifier, d.limit, d.ask);
    const inSearch = (d) => matchesPattern(d.p) || matchesDrill(d);
    const groupTitle = (p) => p.title.replace(/^\d+\.\s*/, "");
    const missed = () => index.drills.filter((d) => result(d) === false);

    function setBank(questions, base) {
      index = buildIndex(questions, base);
      current = group = "";
      picked = review = null;
    }

    // Highlight authored spans only. Escape every fragment, including any imported text.
    function stem(d) {
      const text = clean(d.q.qEn);
      let html = "", from = 0;
      for (const cue of d.cues) {
        const at = text.indexOf(cue, from);
        if (at < 0) continue;
        html += esc(text.slice(from, at)) + `<mark>${esc(cue)}</mark>`;
        from = at + cue.length;
      }
      return html + esc(text.slice(from));
    }

    function analysis(d) {
      return `<dl class="gr-notes">
        <dt>主干</dt><dd lang="en">${esc(d.main)}</dd>
        <dt>修饰语</dt><dd>${esc(d.modifier)}</dd>
        <dt>解题条件</dt><dd>${esc(d.limit)}</dd>
        <dt>中文对照</dt><dd>${escRich(d.zh || d.q.qZh)}</dd>
      </dl>`;
    }

    function practiceNote(q) {
      const d = index.byQuestion.get(q.id);
      return d ? `<details class="gr-more gr-practice">
        <summary>英文拆句 · ${esc(groupTitle(d.p))}</summary>
        <p class="gr-stem" lang="en">${stem(d)}</p>${analysis(d)}
      </details>` : "";
    }

    function empty(message) {
      return `<div class="card empty-state"><p>${esc(message)}</p>
        <button type="button" class="btn btn-secondary" data-gr="reset">查看全部句式</button></div>`;
    }

    function card(p) {
      const ids = index.matches.get(p.id);
      const examples = index.drills.filter((d) => d.p === p && inSearch(d));
      const d = examples.find((x) => x.id === p.sampleId) || examples[0];
      const q = d?.q || index.byId.get(ids[0]);
      if (!matchesPattern(p) && !examples.length && !(q && contains(q.id, q.qEn, q.qZh))) return "";
      return `<article class="card grammar-card">
        <div class="grammar-card-head">
          <h3 class="grammar-card-title">${esc(p.title)}</h3>
          ${ids.length ? `<button type="button" class="glossary-hit-btn no-print" data-gr="practice" data-group="${p.id}"
            title="练习${p.scope === "stem" ? "题干" : "题干或选项"}含相关词句的题目">练 ${ids.length} 题 →</button>` : ""}
        </div>
        <div class="grammar-cues">${p.cues.map(c => `<span class="grammar-cue">${esc(c)}</span>`).join("")}</div>
        <ul class="grammar-items">${p.items.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
        <div class="grammar-hack">${esc(p.hack)}</div>
        ${q ? `<div class="grammar-ex-box">
          <button type="button" class="gr-example" data-gr="practice" data-group="${p.id}" data-id="${esc(q.id)}">
            <span class="gr-caption"><span class="tag tag-id">${esc(q.id)}</span><span class="no-print">做原题 →</span></span>
            <span class="gr-stem" lang="en">${d ? stem(d) : escRich(q.qEn)}</span>
          </button>
          ${d ? `<details class="gr-more"><summary>查看拆句与中文对照</summary>${analysis(d)}</details>` : `<div>${escRich(q.qZh)}</div>`}
        </div>` : ""}
        ${examples.length ? `<button type="button" class="btn btn-secondary btn-sm no-print" data-gr="group" data-group="${p.id}">练习本组拆句 · ${examples.length} 句</button>` : ""}
      </article>`;
    }

    function cards() {
      const body = patterns.map(card).join("");
      if (!body) return empty("没有匹配的句式。试试 EXCEPT、may not 或题号 S3-198。");
      const count = [...index.byId.values()].filter((q) => /\bexcept\b/i.test(q.qEn || "")).length;
      return `<div class="grammar-steps-box">
        <div class="grammar-step"><strong>01　读完主问句</strong>先找要选的对象。注意大小写两种形式的 not 和 except。</div>
        <div class="grammar-step"><strong>02　带回条件</strong>圈出 if、unless 和 who 引出的内容，确认否定词修饰什么。</div>
        <div class="grammar-step"><strong>03　核对单位</strong>检查上限、下限、起算日和频率，再确认按每股、每张还是总额作答。</div>
      </div>
      <div class="grammar-callout">题库中有 ${count} 道题干含 EXCEPT。遇到 TRUE EXCEPT，选唯一不成立的一项。句式按词语匹配，同一题可归入多类。</div>
      <div class="grammar-grid">${body}</div>`;
    }

    function queue() {
      return index.drills.filter((d) => (!group || group === d.p.id) && (!review || review.has(d.id)) && inSearch(d));
    }

    function select(id) {
      current = id || "";
      picked = null;
    }

    function lesson() {
      const list = queue();
      const filters = `<div class="gr-line no-print">
        <select class="select-ctrl" data-gr-group aria-label="按句式筛选">
          <option value="">全部句式</option>
          ${patterns.map((p) => `<option value="${p.id}" ${p.id === group ? "selected" : ""}>${esc(p.title)}</option>`).join("")}
        </select>
        ${review ? `<button type="button" class="btn btn-ghost btn-sm" data-gr="drill">退出错句复习</button>` : ""}
      </div>`;
      if (!list.length) return filters + empty("当前筛选下暂无拆句，可换一个句式或清空搜索。");
      if (!list.some((d) => d.id === current)) select(list.find((d) => result(d) !== true)?.id || list[0].id);
      const pos = list.findIndex((d) => d.id === current);
      const d = list[pos];
      const answered = picked !== null;
      const correct = picked === d.answer;
      const choices = d.options.map((opt, i) => {
        const ok = answered && d.answer === i;
        const wrong = answered && !ok && i === picked;
        return `<button type="button" class="gr-choice ${ok ? "is-right" : wrong ? "is-wrong" : ""}"
          data-gr="pick" data-i="${i}" ${answered ? "disabled" : ""}>
          <b>${ok ? "✓" : wrong ? "✕" : "AB"[i]}</b>${esc(opt)}</button>`;
      }).join("");
      const solved = list.filter((x) => result(x) === true).length;
      return `<div class="gr-layout">
        <article class="card gr-task">
          <div class="gr-line"><span class="tag tag-id">${esc(d.id)}</span><strong>${esc(groupTitle(d.p))}</strong>
            <span class="gr-index">${pos + 1} / ${list.length}</span></div>
          <p class="gr-stem" lang="en">${answered ? stem(d) : esc(clean(d.q.qEn))}</p>
          <h3 class="gr-prompt">${esc(d.ask)}</h3>
          <div class="gr-choices">${choices}</div>
          ${answered ? `<div class="gr-feedback ${correct ? "is-right" : "is-wrong"}" role="status" tabindex="-1">
            ${correct ? "读对了" : "再看一下高亮部分"} · ${esc(d.options[d.answer])}
          </div>${analysis(d)}` : `<p class="gr-hint">选出你的理解，再看关键词、主干和中文对照。这里只记录读题结果。</p>`}
          <div class="gr-controls no-print">
            <button type="button" class="btn btn-secondary btn-sm" data-gr="move" data-id="${list[pos - 1]?.id || ""}" ${pos ? "" : "disabled"}>上一句</button>
            <button type="button" class="btn btn-ghost btn-sm" data-gr="practice" data-group="${d.p.id}" data-id="${d.id}">做原题 ↗</button>
            ${answered ? `<button type="button" class="btn btn-secondary btn-sm" data-gr="move" data-id="${d.id}">重试</button>` : ""}
            ${pos + 1 < list.length ? `<button type="button" class="btn btn-primary btn-sm" data-gr="move" data-id="${list[pos + 1].id}">下一句 →</button>` :
              `<button type="button" class="btn btn-primary btn-sm" data-gr="finish">本组小结</button>`}
          </div>
        </article>
        <aside class="card gr-list no-print">${filters}
          <div class="gr-line"><strong>${review ? "本轮错句" : "本组进度"}</strong><span>答对 ${solved} / ${list.length}</span></div>
          <progress value="${solved}" max="${list.length}" aria-label="本组答对"></progress>
          <div class="gr-dots">${list.map((x,i) => {
            const r = result(x);
            const label = r === true ? "答对" : r === false ? "待复习" : "未答";
            return `<button type="button" data-gr="move" data-id="${x.id}" aria-label="${x.id} ${label}" title="${x.id} · ${label}"
              aria-current="${x === d}" class="${r === true ? "is-right" : r === false ? "is-wrong" : ""}">${i + 1}${r === true ? "✓" : r === false ? "×" : ""}</button>`;
          }).join("")}</div>
          <p class="gr-hint">✓ 已答对　× 待复习　数字为本组序号</p>
        </aside>
      </div>`;
    }

    function summary() {
      const list = queue();
      const right = list.filter((d) => result(d) === true).length;
      const wrong = list.filter((d) => result(d) === false);
      const left = list.filter((d) => result(d) == null);
      return `<div class="card gr-summary">
        <h3>${right === list.length && right > 0 ? "本组全部答对" : "本组小结"}</h3>
        <p>答对 ${right} 句　待复习 ${wrong.length} 句　未答 ${left.length} 句</p>
        <div class="btn-group">
          ${left.length ? `<button type="button" class="btn btn-primary" data-gr="move" data-id="${left[0].id}">继续未答</button>` : ""}
          ${wrong.length ? `<button type="button" class="btn btn-secondary" data-gr="retry">重练本组错句</button>` : ""}
          <button type="button" class="btn btn-secondary" data-gr="reset">返回速记卡</button>
        </div></div>`;
    }

    function content() {
      const total = index.drills.length;
      const right = index.drills.filter((d) => result(d) === true).length;
      const wrong = missed().length;
      return `<div class="gr-toolbar no-print">
        <div class="btn-group" role="group" aria-label="语法学习方式">
          <button type="button" class="chip-tab ${mode === "cards" ? "active" : ""}" aria-pressed="${mode === "cards"}" data-gr="cards">句式速记</button>
          <button type="button" class="chip-tab ${mode !== "cards" && !review ? "active" : ""}" aria-pressed="${mode !== "cards" && !review}" data-gr="drill" ${total ? "" : "disabled"}>拆句训练 · ${total}</button>
          <button type="button" class="chip-tab ${review ? "active" : ""}" aria-pressed="${!!review}" data-gr="review" ${wrong ? "" : "disabled"}>复习错句 · ${wrong}</button>
        </div>
        <span class="gr-tally">已答对 <strong>${right} / ${total}</strong> 句</span>
      </div>${mode === "cards" ? cards() : mode === "summary" ? summary() : lesson()}`;
    }

    function render(keyword) {
      if (keyword !== query) {
        query = keyword;
        if (mode !== "cards") mode = "drill";
        select("");
      }
      return `<section id="grammarPanel" aria-label="英文语法与句式" tabindex="-1">${content()}</section>`;
    }

    function bind(panel) {
      if (!panel) return;
      function refresh(feedback = false) {
        panel.innerHTML = content();
        const focus = feedback && panel.querySelector(".gr-feedback") || panel;
        focus.focus({ preventScroll: true });
        if (!feedback || focus.getBoundingClientRect().bottom > window.innerHeight - 70) {
          focus.scrollIntoView({ block: feedback ? "nearest" : "start" });
        }
      }

      panel.addEventListener("change", (e) => {
        if (!e.target.matches("[data-gr-group]")) return;
        group = e.target.value;
        select("");
        refresh();
      });
      panel.addEventListener("click", (e) => {
        const button = e.target.closest("button[data-gr]");
        if (!button || button.disabled) return;
        const { gr, id, group: pid, i } = button.dataset;
        if (gr === "practice") {
          const ids = index.matches.get(pid);
          if (!ids?.length || (id && !ids.includes(id))) return;
          practice(ids, groupTitle(patterns.find((p) => p.id === pid)), id);
          return;
        }
        if (gr === "pick") {
          const d = index.byQuestion.get(current);
          if (!d || picked !== null || !["0", "1"].includes(i)) return;
          picked = Number(i);
          grade(d.id, picked === d.answer);
          refresh(true);
          return;
        }
        if (gr === "finish") {
          mode = "summary";
        } else if (gr === "move") {
          mode = "drill";
          select(id);
        } else {
          // Freeze the review queue so grading a sentence cannot remove it mid-explanation.
          const retry = gr === "retry" ? queue().filter((d) => result(d) === false) : missed();
          review = (gr === "review" || gr === "retry") ? new Set(retry.map((d) => d.id)) : null;
          group = pid || "";
          mode = (gr === "cards" || gr === "reset") ? "cards" : "drill";
          if (gr === "reset" || review) {
            clearSearch();
            query = "";
          }
          select("");
        }
        refresh();
      });
    }

    return { setBank, render, bind, practiceNote };
  }
  return { create, buildIndex };
})();
