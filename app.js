(function () {
  "use strict";

  const STORAGE_KEY = "sie_review_state_v1";
  const CUSTOM_Q_KEY = "sie_custom_questions_v1";

  const META = window.SIE_META;
  const BANK_KEY = "sie_private_75_v1";
  const MODE_KEY = "sie_private_active";
  const personal = JSON.parse(localStorage.getItem(BANK_KEY) || "[]");
  const privateMode = personal.length === 75 && localStorage.getItem(MODE_KEY) === "1";
  const BASE_QUESTIONS = privateMode ? personal : window.SIE_QUESTIONS;
  if (privateMode) {
    for (const key of ["full", "official80"]) {
      Object.assign(META.mockConfig[key], {counts:{1:16,2:32,3:20,4:7},total:75,pretest:0});
    }
  }

  function loadCustomQuestions() {
    try {
      const raw = localStorage.getItem(CUSTOM_Q_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  let customQuestions = loadCustomQuestions();
  let ALL_QUESTIONS = privateMode ? personal : mergeQuestions(BASE_QUESTIONS, customQuestions);
  function savedQuestion(id) {
    return customQuestions.find(q => q.id === id)
      || window.SIE_QUESTIONS.find(q => q.id === id)
      || personal.find(q => q.id === id);
  }
  function reviewPool() {
    const active = new Map(ALL_QUESTIONS.map(q => [q.id, q]));
    const saved = new Set([...state.wrongBank, ...state.bookmarks]);
    for (const q of [...personal, ...window.SIE_QUESTIONS, ...customQuestions]) {
      if (saved.has(q.id)) active.set(q.id, q);
    }
    return [...active.values()];
  }

  function mergeQuestions(base, custom) {
    const map = new Map();
    base.forEach((q) => map.set(q.id, q));
    custom.forEach((q) => map.set(q.id, q));
    return Array.from(map.values());
  }

  const defaultState = {
    theme: "light",
    examDate: META.defaultExamDate,
    langMode: "bilingual", // bilingual | en | zh
    practiceMode: "quiz", // quiz | study
    answers: {}, // { [qId]: { choice, correct, ts } }
    bookmarks: [], // [qId]
    wrongBank: [], // [qId]
    lastQuestionId: null,
    mockHistory: [], // [{ date, mode, score, total, passed, bySection }]
    mockSeenIds: [], // [qId] current rotation cycle ONLY for official80 deduplication
    seenQuestionIds: [], // [qId] lifetime record across practice (quiz/study), all mocks & aborted blind mocks
    wrongCounts: {}, // { [qId]: number } cumulative wrong count for personal cram prioritization
    proctorChecks: [], // [checkId] pre-exam room/ID/LEP checklist
    grammarProgress: {}, // Latest reading check per question ID. Independent of SIE scoring.
    knownWords: [], // [term]
    wordProgress: {}, // { [term]: { level: 0|1|2, due: ms, reviews: n } }
    lastFlashTerm: null,
    masteredCards: [] // [cardId]
  };

  let visualSection = "all"; // all | S1 | S2 | S3 | S4
  let visualHideMastered = false;
  let lastVisualList = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        answers: parsed.answers || {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        wrongBank: Array.isArray(parsed.wrongBank) ? parsed.wrongBank : [],
        mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
        mockSeenIds: Array.isArray(parsed.mockSeenIds) ? parsed.mockSeenIds : [],
        seenQuestionIds: Array.isArray(parsed.seenQuestionIds) ? parsed.seenQuestionIds : [],
        wrongCounts: parsed.wrongCounts && typeof parsed.wrongCounts === "object" ? parsed.wrongCounts : {},
        proctorChecks: Array.isArray(parsed.proctorChecks) ? parsed.proctorChecks : [],
        knownWords: Array.isArray(parsed.knownWords) ? parsed.knownWords : [],
        wordProgress: parsed.wordProgress && typeof parsed.wordProgress === "object" ? parsed.wordProgress : {},
        lastFlashTerm: typeof parsed.lastFlashTerm === "string" ? parsed.lastFlashTerm : null,
        masteredCards: Array.isArray(parsed.masteredCards) ? parsed.masteredCards : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("本地存储空间已满，请先导出备份");
    }
    updateBadges();
  }

  // Runtime UI state
  let currentView = "dashboard";
  let practiceFilters = {
    section: "all", // all | 1..4
    difficulty: "all", // all | high-yield | core | tricky
    status: "all", // all | unanswered | wrong | bookmarked
    search: "",
    qIds: null, // optional string[] when jumping from a glossary term
    qIdsLabel: ""
  };
  let filteredList = [];
  let practiceIdx = 0;
  let revealZhTemp = false;
  let showPalette = true;

  let reviewTab = "wrong"; // wrong | bookmark
  let cheatTab = "mustknow"; // mustknow | visuals | formulas | grammar | numbers | bonds | options | agencies | acts | prohibited | munis
  const numberTopics = [
    ["交收与融资", [1,2,7,8,9,29], "交易 T → 交收 T+1 → Reg T 付款 T+3", "首次买入　全款 → $2,000 → 50%"],
    ["金额与保障", [3,4,5,6,28], "SIPC 总额 $500,000 ⊃ 现金 $250,000", "FDIC $250,000 看人、银行、类别"],
    ["门槛与等号", [10,11,12,18,19], "不含等号　CTR > $10,000 · 持股 > 5% / > 10%", "含等号　SAR ≥ $5,000 · 受益所有权 ≥ 25%"],
    ["基金与发行", [13,14,15,16,17], "分销 0.75% ＋ 服务 0.25% → 合计 1%", "Reg CF → A1 → A2　$5M → $20M → $75M"],
    ["注册与监管", [22,23,24,25,26,27], "获悉变更 → U4 通常 30 天 · 法定失格 10 天", "离职 → U5 30 天　｜　转户 → 1 + 3 营业日"],
    ["限售与熔断", [20,21], "上市股限卖　1% 与 4 周平均周成交量取大", "标普跌幅　7% → 13% → 20% 停至收盘"],
    ["债券与计息", [30], "公司/市政 30/360　→　国债 Actual/Actual", "应计利息 = 年票息 × 已计息天数 ÷ 360"]
  ];
  let numberTopic = -1, numberMode = "学习";
  function numberCards(items, query) {
    const normalize = s => s.normalize("NFKC").toLowerCase().replace(/(\d),(?=\d{3})/g,"$1").replace(/[\s$]/g,"").replace(/(\d+)k\b/g,(_,n)=>n+"000");
    const term = normalize(query);
    const quiz = numberMode === "自测", quick = numberMode === "5 分钟冲刺";
    const tabs = (list, active, key) => list.map((name,i) =>
      `<button type="button" data-n${key}="${i}" aria-pressed="${active===i}">${name}</button>`).join("");
    let count = 0;
    const sections = numberTopics.map(([name,ids,line1,line2],index) => {
      if(numberTopic !== -1 && numberTopic !== index) return "";
      const cards = ids.map(id => {
        const {label,value,note,example} = items[id-1];
        const hay = normalize([label,value,note,example].join("|"));
        if(term && !(/^\d+$/.test(term) ? new RegExp("(^|[^0-9])"+term+"([^0-9]|$)").test(hay) : hay.includes(term))) return "";
        count++;
        const answer = `<strong>${esc(value)}</strong><p>${esc(example)}</p>`;
        const detail = `<details ${term && !quiz ? "open" : ""}><summary>适用条件与易错点</summary>${esc(note)}</details>`;
        return `<article><h4>${esc(label)}</h4>${quiz ? `<details><summary>揭晓答案</summary>${answer}${detail}</details>` : quick ? `<strong>${esc(value)}</strong><details ${term?"open":""}><summary>查看例子与条件</summary><p>${esc(example)}</p>${esc(note)}</details>` : answer+detail}</article>`;
      }).join("");
      return cards ? `<section><h3>0${index+1}　${name}</h3>${quiz||term?"":`<div class="num-map"><span>${line1}</span><span>${line2}</span></div>`}<div class="num-deck">${cards}</div></section>` : "";
    }).join("");
    return `<div class="num-study">
      <div class="num-row">${tabs(["学习","自测","5 分钟冲刺"],["学习","自测","5 分钟冲刺"].indexOf(numberMode),"mode")}</div>
      <div class="num-row">${tabs(["全部",...numberTopics.map(t=>t[0])],numberTopic+1,"topic")}</div>
      <small aria-live="polite">${count} / ${items.length} 张　${quiz?"先回忆数字和起算点，再逐张揭晓":quick?"每张约 10 秒，拿不准再展开":"先看对比，再看例题。T 表示交易日。"}</small>
      ${sections || "<p>没有匹配项，请切换到全部或更换关键词。</p>"}</div>`;
  }
  let cheatSearch = "";
  let formulaCat = "all"; // all | bonds | equity | funds | options | margin | tax

  // Glossary state
  let GLOSSARY = Array.isArray(window.SIE_GLOSSARY) ? window.SIE_GLOSSARY : [];
  let GLOSSARY_CATS = Array.isArray(window.SIE_GLOSSARY_CATS) ? window.SIE_GLOSSARY_CATS : [];
  let study75 = false;
  const studyCategories = [
    {id:"all", label:"全部重点词"}, {id:"freq75", label:"高频 · ≥3 题"},
    {id:"read", label:"读题英语"}, {id:"hard75", label:"疑难词"},
    {id:"finance", label:"金融基础"}
  ];
  function setWordScope(enabled) {
    if (enabled === study75) return;
    study75 = enabled;
    GLOSSARY = enabled ? window.SIE_WORDS75 : window.SIE_GLOSSARY;
    GLOSSARY_CATS = enabled ? studyCategories : window.SIE_GLOSSARY_CATS;
    glossaryCat = "all";
    glossarySort = "freq";
    glossarySearch = "";
    glossaryOnlyHard = glossaryOnlyWrong = glossaryOnlyDue = false;
    glossaryOnlyAbbr = glossaryOnlyPair = glossaryHideKnown = false;
    flashIdx = 0;
    flashFlipped = flashShuffle = false;
    gQuizSession = null;
    glossaryRevealedTerms.clear();
    rebuildGlossaryIndex();
  }
  let glossaryCat = "all";
  let glossarySearch = "";
  let glossaryOnlyHard = false;
  let glossaryOnlyWrong = false;
  let glossaryOnlyDue = false;
  let glossaryOnlyAbbr = false;
  let glossaryOnlyPair = false;
  let glossaryHideKnown = false;
  let glossaryMaskZh = false;
  let glossaryRevealedTerms = new Set();
  let glossaryMode = "list"; // list | flashcard | quiz
  let glossarySort = "freq"; // freq | default | top50
  let flashDir = "en2zh"; // en2zh | zh2en | cloze
  let flashShuffle = false;
  let flashShuffleOrder = [];
  let flashIdx = 0;
  let flashFlipped = false;
  let gQuizSession = null; // { mode: "en2zh"|"cloze", items: [{ w, choices, answer, prompt, picked }], idx, finished }

  // Precompute accurate word-boundary term -> matching question IDs index
  const GLOSSARY_COUNTS = new Map();
  const GLOSSARY_LAYERED = new Map(); // { stem, opt, expOnly, total, optOnlyWrong }
  const GLOSSARY_MATCHES = new Map();
  const GLOSSARY_MATCHERS = new Map();

  // Explicit disambiguation rules for multi-sense terms (avoid false positives like Private Placement -> AML Placement!)
  const GLOSSARY_EXACT_RULES = {
    "Placement / Layering / Integration": {
      rx: [/money laundering/i, /\bplacement\b.*\blayering\b|\blayering\b.*\bintegration\b|\bintegration\b.*\bplacement\b/i, /\bthree stages\b/i]
    },
    "Principal (capacity)": {
      rx: [/\bas (?:a )?principal\b|\bprincipal capacity\b|\bacts as principal\b|\bmarkup\b|\bmarkdown\b/i]
    },
    "Margin / Leverage": {
      rx: [/\bmargin\b|\bleverag(?:e|ed|ing)\b/i]
    },
    "Cash Settlement (T+0)": {
      rx: [/\bcash settlement\b|\bsame[- ]day settlement\b|\bT\+0\b/i]
    },
    "Indication of Interest (IOI)": {
      rx: [/\bindications? of interest\b|\bIOIs?\b/i]
    },
    "Greenshoe Option": {
      rx: [/\bgreenshoe\b|\bover[- ]allotment\b/i]
    },
    "WORM Format": {
      rx: [/\bWORM\b|\bwrite[- ]once,? read[- ]many\b/i]
    },
    "Buy-In": {
      rx: [/\bbuy[- ]?ins?\b/i]
    },
    "Qualified Institutional Buyer (QIB)": {
      rx: [/\bqualified institutional buyers?\b|\bQIBs?\b/i]
    },
    "Load / No-Load": {
      rx: [/\bno[- ]load\b|\bfront[- ]end load\b|\bback[- ]end load\b/i]
    }
  };

  const KEEP_ALT_PAREN = /^(smurfing|nominal yield|offer|repurchase agreement|exchange-traded fund|exercise price|flow-through|sell-out)$/i;
  const SKIP_ACRONYM_PAREN = /^(IRS|FINRA|SEC|MSRB|CBOE|OCC|NYSE|FED|US|U\.S\.)$/;
  const SHARED_TAIL_PREFIX = /^(statutory|premium|discount|prepayment|extension|intrinsic|sponsored|leading|coincident|stock|limit|market|call|put|long|short|cash|margin|open|closed|fixed|variable|traditional|roth|limited|full|formal|informal|primary|secondary|general|specific|simple|compound)$/i;

  function escapeRegex(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function buildTermMatchers(term) {
    const matchers = [];
    const seen = new Set();
    const add = (tok, caseSensitive = false, allowPlural = false) => {
      const key = `${caseSensitive ? "CS" : "CI"}:${tok}`;
      if (!tok || seen.has(key)) return;
      seen.add(key);
      const escTok = escapeRegex(tok);
      const suffix = allowPlural && /^[a-z][a-z\s\-]*[a-z]$/i.test(tok) && tok.length >= 4 && !tok.endsWith("s") ? "(?:s|es)?" : "";
      matchers.push(new RegExp(`(?:^|[^A-Za-z0-9])${escTok}${suffix}(?![A-Za-z0-9])`, caseSensitive ? "" : "i"));
    };

    for (const m of term.matchAll(/\(([^)]+)\)/g)) {
      const p = m[1].trim();
      if (KEEP_ALT_PAREN.test(p)) {
        add(p, false, true);
      } else if (/^[A-Z0-9][A-Z0-9+/&-]*$/.test(p) && p.length >= 2 && p.length <= 8 && !SKIP_ACRONYM_PAREN.test(p)) {
        add(p, true, false);
      } else if (/^Rule\s+\d+[A-Za-z]*$/i.test(p) || p === "bp" || p === "bps") {
        add(p, false, p === "bp");
      }
    }

    const base = term.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
    if (base.includes("/")) {
      const parts = base.split("/").map((t) => t.trim()).filter(Boolean);
      if (/Out-of-the-Money/i.test(base)) {
        add("in-the-money");
        add("at-the-money");
        add("out-of-the-money");
      } else if (base === "Short / Long-Term Capital Gain") {
        add("short-term capital gain", false, true);
        add("long-term capital gain", false, true);
      } else if (base === "Current / Quick Ratio") {
        add("current ratio", false, true);
        add("quick ratio", false, true);
      } else if (base === "Defined Benefit / Contribution") {
        add("defined benefit", false, false);
        add("defined contribution", false, false);
      } else if (parts.every((p) => /^[A-Z0-9]{2,5}$/.test(p))) {
        for (const p of parts) add(p, true, false);
      } else {
        const lastWords = parts[parts.length - 1].split(/\s+/);
        const tail = lastWords.length >= 2 ? lastWords[lastWords.length - 1] : null;
        const firstSingleWord = parts[0].split(/\s+/).length === 1;
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          if (i < parts.length - 1 && tail && part.split(/\s+/).length === 1 && (!firstSingleWord || SHARED_TAIL_PREFIX.test(part))) {
            add(`${part} ${tail}`, false, true);
          } else if (part.length >= 3) {
            const isShortUpper = /^[A-Z]{2,5}$/.test(part);
            add(part, isShortUpper, !isShortUpper);
          }
        }
      }
    } else if (base.length >= 2) {
      const isShortUpper = /^[A-Z]{2,5}$/.test(base);
      add(base, isShortUpper, !isShortUpper);
    }
    return matchers;
  }

  function rebuildGlossaryIndex() {
    GLOSSARY_COUNTS.clear();
    GLOSSARY_LAYERED.clear();
    GLOSSARY_MATCHES.clear();
    if (study75) {
      for (const w of GLOSSARY) {
        // One hit per question, even when both the stem and choices match.
        const ids = [...new Set([...w.stems, ...w.opts])];
        GLOSSARY_MATCHES.set(w.term, ids);
        GLOSSARY_COUNTS.set(w.term, ids.length);
        GLOSSARY_LAYERED.set(w.term, {stem:w.stems.length, opt:w.opts.length, expOnly:0, total:ids.length});
      }
      return;
    }
    const corpus = ALL_QUESTIONS.map((q) => {
      const stem = q.qEn || "";
      const opt = (q.options || []).map((o) => o.en || "").join(" ");
      const ansOpt = ((q.options || []).find((o) => o.key === q.answer) || {}).en || "";
      const wrongOpt = (q.options || []).filter((o) => o.key !== q.answer).map((o) => o.en || "").join(" ");
      const exp = q.expEn || "";
      return { id: q.id, stem, opt, ansOpt, wrongOpt, exp };
    });
    GLOSSARY.forEach((w) => {
      let matchers = GLOSSARY_MATCHERS.get(w.term);
      if (!matchers) {
        matchers = buildTermMatchers(w.term);
        GLOSSARY_MATCHERS.set(w.term, matchers);
      }
      const override = GLOSSARY_EXACT_RULES[w.term];
      const activeRx = override ? override.rx : matchers;
      const ids = [];
      let stemHits = 0, optHits = 0, expOnlyHits = 0, wrongOnlyHits = 0;
      if (activeRx.length) {
        for (const c of corpus) {
          const inStem = activeRx.some((rx) => rx.test(c.stem));
          const inOpt = activeRx.some((rx) => rx.test(c.opt));
          const inAns = activeRx.some((rx) => rx.test(c.ansOpt));
          const inExp = activeRx.some((rx) => rx.test(c.exp));
          if (inStem || inOpt || inExp) {
            ids.push(c.id);
            if (inStem) stemHits++;
            if (inOpt) optHits++;
            if (!inStem && !inOpt && inExp) expOnlyHits++;
            if (!inStem && inOpt && !inAns && !inExp) wrongOnlyHits++;
          }
        }
      }
      GLOSSARY_MATCHES.set(w.term, ids);
      GLOSSARY_COUNTS.set(w.term, ids.length);
      GLOSSARY_LAYERED.set(w.term, { stem: stemHits, opt: optHits, expOnly: expOnlyHits, wrongOnly: wrongOnlyHits, total: ids.length });
    });
  }
  rebuildGlossaryIndex();

  // Grammar has its own reading checks. Opening an SIE question uses normal practice.
  const grammar = window.SIEGrammar.create({
    esc, escRich,
    progress: () => state.grammarProgress,
    grade(id, correct) {
      state.grammarProgress = { ...state.grammarProgress, [id]: correct };
      saveState();
    },
    practice(ids, title, id) {
      jumpToPractice({ qIds: ids, qIdsLabel: "句式：" + title, originLabel: "英文语法与句式" }, id);
    },
    clearSearch() {
      cheatSearch = "";
      const input = $("#cheatSearchInput");
      if (input) input.value = "";
    }
  });
  grammar.setBank(ALL_QUESTIONS, BASE_QUESTIONS);

  // High-yield SIE calculation formulas, each paired with a concrete worked case
  const FORMULA_CATS = [
    { id: "all", label: "全部 (27)" },
    { id: "bonds", label: "债券与固收" },
    { id: "equity", label: "股票与财报" },
    { id: "funds", label: "共同基金" },
    { id: "options", label: "期权" },
    { id: "margin", label: "保证金与卖空" },
    { id: "tax", label: "税务与成本" }
  ];

  const SIE_FORMULAS = [
    // ===== 债券与固收 (7) =====
    {
      id: "bond-cy",
      cat: "bonds",
      title: "当期收益率（Current Yield）",
      expr: "CY = 年利息 ÷ 当前市价",
      caseText: "面值 $1,000、票面 5%（年息 $50）的债券，折价按 $900 买入 → CY = $50 ÷ $900 = 5.56%（高于票面 5%）。",
      trap: "分母是「当前市价」，不是面值 $1,000！",
      qIds: ["S2-016", "S2-142"]
    },
    {
      id: "bond-ytm-ytc",
      cat: "bonds",
      title: "YTM / YTC 近似公式",
      expr: "≈ [年息 + (面值或赎回价 − 市价) ÷ 年数] ÷ [(面值或赎回价 + 市价) ÷ 2]",
      caseText: "$1,000 面值、5% 票面、5 年到期、$900 买入 → ($50 + $100 ÷ 5) ÷ ($1,900 ÷ 2) = $70 ÷ $950 ≈ 7.37%。",
      trap: "仅在「固定票息、到期/提前均按面值赎回」假设下才适用常见排序（折价 NY < CY < YTM < YTC；溢价 NY > CY > YTM > YTC）。若提前溢价赎回（如按 110），YTC 未必最低！",
      qIds: ["S2-015", "S2-094", "S2-142", "S2-209"]
    },
    {
      id: "bond-bp",
      cat: "bonds",
      title: "基点（Basis Point, bp）换算",
      expr: "1 bp = 0.01%（100 bps = 1%）· $1,000 面值上 1 bp = $0.10/年",
      caseText: "某债券收益率上调 50 bps，即上升 0.50%。若票面利率多 50 bps，每年利息多 $1,000 × 0.005 = $5.00。",
      trap: "别把 50 bps 错看成 5%（差了 10 倍）。",
      qIds: ["S2-039"]
    },
    {
      id: "bond-quote-corp",
      cat: "bonds",
      title: "公司债 / 市政债报价（1/8 点）",
      expr: "价格 = (整数 + 分数) × $10（最小 1/8 点 = $1.25）",
      caseText: "某公司债报价 102¾（102.75）→ 102 × $10 + 0.75 × $10 = $1,020 + $7.50 = $1,027.50。",
      trap: "公司债与市政债按 1/8 点报价，别跟国债的 1/32 点搞混。",
      qIds: ["S2-017", "S2-180"]
    },
    {
      id: "bond-accrued",
      cat: "bonds",
      title: "应计利息（Accrued Interest）",
      expr: "应计利息 = 年票息 × 已计息天数 ÷ 360（公司债/市政债）",
      caseText: "面值 $1,000、票面 6% → 年票息 $60；上次付息后 30 天：$60 × 30 ÷ 360 = $5。",
      trap: "普通公司债/市政债按 30/360；美国中长期国债按 Actual/Actual。T-Bill 的 Actual/360 是贴现收益率口径，别和普通债券应计利息混淆；计息止于交收日（不含）。",
      qIds: ["FINRA-037", "S2-181", "S2-030"]
    },
    {
      id: "bond-quote-tsy",
      cat: "bonds",
      title: "美国国债报价（1/32 点）",
      expr: "价格 = (整数 + 分子 ÷ 32) × $10（最小 1/32 点 = $0.3125）",
      caseText: "T-Note 报价 99:16 → 99 + 16/32 = 99.5 点 → 99.5 × $10 = $995.00。",
      trap: "「:16」不是 0.16 点，而是 16/32 = 0.5 点（$5.00）！",
      qIds: ["S2-122", "S2-249"]
    },
    {
      id: "bond-tey",
      cat: "bonds",
      title: "市政债税前等效收益率（TEY）",
      expr: "TEY = 免税收益率 ÷ (1 − 联邦边际税率)",
      caseText: "客户联邦税率 35%，市政债免税收益率 3.9% → TEY = 3.9% ÷ (1 − 0.35) = 3.9% ÷ 0.65 = 6.0%。只有收益率 > 6% 的应税债才更划算。",
      trap: "是除以 (1 − 税率)，绝不是乘以 (1 + 税率)。",
      qIds: ["S2-026"]
    },
    {
      id: "bond-conv",
      cat: "bonds",
      title: "可转债转股比率 & 平价（Parity）",
      expr: "转股比率 = 面值 ÷ 转股价 · Bond Parity（债券转换价值） = 股价 × 转股比率 · Stock Parity（股票平价） = 债价 ÷ 转股比率",
      caseText: "面值 $1,000、转股价 $50 → 转股比率 = $1,000 ÷ $50 = 20 股。若正股现价 $60，债券转换价值（Bond Parity）= 20 × $60 = $1,200；若债价 $1,240，股票平价（Stock Parity）= $1,240 ÷ 20 = $62。",
      trap: "先看单位！求整张债值用乘法（股价 × 比率），求每股平价用除法（债价 ÷ 比率）；转股比率永远用发行面值 $1,000。",
      qIds: ["S2-020", "S2-131", "S2-244"]
    },
    // ===== 股票与财报 (6) =====
    {
      id: "eq-outstanding",
      cat: "equity",
      title: "流通股数（Outstanding Shares）",
      expr: "Outstanding = 已发行（Issued） − 库藏股（Treasury）",
      caseText: "公司授权 1,000 万股，已发行 600 万股，回购 100 万股作为库藏股 → 流通股 = 600 − 100 = 500 万股。",
      trap: "Authorized（授权上限）不参与计算；库藏股无投票权、无股息。",
      qIds: ["S1-088", "S2-002", "S2-004"]
    },
    {
      id: "eq-split",
      cat: "equity",
      title: "拆股 / 合股 / 股票股利调整",
      expr: "新股数 = 旧股数 × 比例 · 新股价 = 旧股价 ÷ 比例",
      caseText: "① 2-for-1 拆股：100 股 × $80 → 200 股 × $40，总值仍 $8,000。② 10% 股票股利：100 股 × $80 → 110 股 × $72.73，总值仍 $8,000。",
      trap: "拆股/合股/股票股利前后总市值不变，且当期不征税。",
      qIds: ["S2-012", "S2-089", "S2-090", "S3-163"]
    },
    {
      id: "eq-div-yield",
      cat: "equity",
      title: "股息率（Dividend Yield）",
      expr: "Dividend Yield = 年化每股股息 ÷ 当前股价",
      caseText: "某股现价 $40，每季度分红 $0.50（年化 = $0.50 × 4 = $2.00）→ 股息率 = $2.00 ÷ $40 = 5.0%。",
      trap: "题干若给季度股息（quarterly），务必先 × 4 年化！",
      qIds: ["S1-060"]
    },
    {
      id: "eq-eps-pe",
      cat: "equity",
      title: "每股收益（EPS）& 市盈率（P/E）",
      expr: "EPS = (净利润 − 优先股股息) ÷ 流通普通股数 · P/E = 股价 ÷ EPS",
      caseText: "净利润 $1,100 万，优先股股息 $100 万，流通普通股 500 万股 → EPS = ($1,100 − $100) ÷ 500 = $2.00。若股价 $36 → P/E = $36 ÷ $2 = 18 倍。",
      trap: "算 EPS 必须先扣除优先股股息（普通股排在优先股之后）。",
      qIds: ["S1-042", "S2-034"]
    },
    {
      id: "eq-liquidity",
      cat: "equity",
      title: "营运资金 / 流动比率 / 速动比率",
      expr: "营运资金 = CA − CL · 流动比率 = CA ÷ CL · 速动比率 = (CA − 存货) ÷ CL",
      caseText: "流动资产 CA = $500K（含存货 $100K），流动负债 CL = $250K → 营运资金 $250K、流动比率 2.0x、速动比率 ($500K − $100K) ÷ $250K = 1.6x。",
      trap: "速动比率（Quick Ratio）必须剔除变现最慢的存货（Inventory）。",
      qIds: ["S1-041", "S1-089"]
    },
    {
      id: "eq-mcap",
      cat: "equity",
      title: "总市值（Market Capitalization）",
      expr: "Market Cap = 流通普通股数 × 当前股价",
      caseText: "流通股 5,000 万股、当前股价 $30 → 总市值 = $1.5B（小盘股）；2 亿股 × $60 = $12B（大盘股）。",
      trap: "常见参考分档：小盘 < $2B · 中盘 $2B–$10B · 大盘 > $10B（各机构边界惯例略有差异）。",
      qIds: ["S2-172"]
    },
    // ===== 共同基金 (2) =====
    {
      id: "mf-nav",
      cat: "funds",
      title: "共同基金单位净值（NAV）",
      expr: "NAV = (总资产 − 总负债) ÷ 总发行份额",
      caseText: "基金总资产 $1.05 亿，负债 $500 万，总份额 500 万份 → NAV = ($10,500万 − $500万) ÷ 500万 = $20.00/份。",
      trap: "开放式基金每天 4:00 PM ET 计算一次，适用 Forward Pricing（前瞻定价）。",
      qIds: ["S2-121", "S2-189", "S2-218", "S2-231"]
    },
    {
      id: "mf-sc",
      cat: "funds",
      title: "前端销售费率（Sales Charge %）& POP",
      expr: "SC% = (POP − NAV) ÷ POP · POP = NAV ÷ (1 − SC%)",
      caseText: "基金 NAV = $19.00，POP = $20.00 → SC% = ($20 − $19) ÷ $20 = 5.0%（不是 $1 ÷ $19 = 5.26%！）。反推：NAV $19、费率 5% → POP = $19 ÷ 0.95 = $20.00。",
      trap: "分母永远是 POP（买价），且 FINRA 法定上限 8.5%。",
      qIds: ["S2-049", "S2-084", "S2-193", "S2-231"]
    },
    // ===== 期权 (3) =====
    {
      id: "opt-iv",
      cat: "options",
      title: "权利金总价 & 内在价值拆解",
      expr: "总价 = 每股报价 P × 100 · P = IV + TV（Call IV = max(0, S − K)；Put IV = max(0, K − S)）",
      caseText: "股价 S = $104，1 张 100 Call 报价 6.00 → 实付 $600。其中内在价值 IV = $104 − $100 = $4/股，时间价值 TV = $6 − $4 = $2/股。",
      trap: "平值（ATM）与虚值（OTM）期权 IV = 0，权利金全是时间价值。",
      qIds: ["S2-064", "S2-109", "S2-157", "S2-211"]
    },
    {
      id: "opt-bep",
      cat: "options",
      title: "Call / Put 盈亏平衡点（BEP）",
      expr: "Call BEP = K + P · Put BEP = K − P（K、P 均为每股价格）",
      caseText: "100 Call 权利金 $5 → 无论买方还是卖方，BEP 都是 $105。100 Put 权利金 $5 → 无论买方还是卖方，BEP 都是 $95。",
      trap: "BEP 不分买/卖（Long/Short 相同）！口诀：Call Up（加），Put Down（减）。",
      qIds: ["S2-055", "S2-057", "S2-085", "S2-195"]
    },
    {
      id: "opt-maxgl",
      cat: "options",
      title: "期权最大收益与最大亏损（统一每股单位）",
      expr: "买方最大亏 = P（×100/张） · 裸卖 Call 最大亏 = 无限 · 买/卖 Put 最大赚/亏 = K − P（×100/张）",
      caseText: "K=$100、P=$5（$500/张）买 1 张 Put：最多亏 $5/股（$500/张）；跌至 $0 最多赚 $95/股（$9,500/张）。Short Put 相反。",
      trap: "在「四种基本单腿股票期权头寸」中，唯一理论亏损无限的是 Short Call（裸卖看涨）。",
      qIds: ["S2-055", "S2-056", "S2-057", "S2-085", "S2-195", "S2-212"]
    },
    // ===== 保证金与卖空 (3) =====
    {
      id: "mgn-long",
      cat: "margin",
      title: "多头保证金 & 追保线（Margin Call）",
      expr: "LMV − DR = Equity · 单笔 25% 追保线 LMV = DR ÷ 0.75",
      caseText: "买 $10,000 股票，Reg T 首付 50%（出 $5,000，借 DR = $5,000）。市值跌到 $5,000 ÷ 0.75 = $6,666.67 时权益仅剩 $1,666.67（恰好 25%），再跌即追保。",
      trap: "借款 DR 不会随股价下跌而变少！新开户买额 $2K–$4K 时最低初始权益须 $2,000。",
      qIds: ["S3-009", "S3-074", "S3-099", "S3-194"]
    },
    {
      id: "mgn-short",
      cat: "margin",
      title: "空头保证金 & 追保线（FINRA 4210）",
      expr: "CR − SMV = Equity · 仅在 30% 约束生效时 SMV = CR ÷ 1.30",
      caseText: "卖空 $10,000 股票（如高价股）存 $5,000 保证金 → CR = $15,000。若股价涨至 SMV = $15,000 ÷ 1.30 = $11,538.46，权益剩 30%，再涨追保。若股价仅 $10，每股最低 $5（50%），高于 30% 的 $3！",
      trap: "空头最低维持须核对每股下限：≥$5 取 max($5/股, 30%)；<$5 取 max($2.50/股, 100%)。",
      qIds: ["S3-010", "S3-101"]
    },
    {
      id: "mgn-sma",
      cat: "margin",
      title: "SMA（特别备忘账户 · 补充材料）",
      expr: "SMA 新增 = 超出 Reg T 50% 要求的新增净权益（购买力 = SMA × 2）",
      caseText: "初始市值 $10,000、借款 $5,000（SMA = $0）。涨到 $12,000 后净权益 $7,000，高于所需 $6,000 → 产生 SMA = $1,000（可再买 $2,000）；之后股价跌回 $10,000 不会自动冲减既有 SMA，仍为 $1,000。",
      trap: "市价下跌不会自动冲减既有 SMA；但动用额度买入或提现仍会让 SMA 下降！",
      supplementary: true,
      qIds: []
    },
    // ===== 税务与成本 (2) =====
    {
      id: "tax-capgain",
      cat: "tax",
      title: "资本利得亏损互抵 & $3,000 上限",
      expr: "净利得/亏 = 卖出净额 − 调整后成本 · 净亏损每年最多抵 $3,000 普通收入",
      caseText: "今年卖股 A 亏 $8,000，卖股 B 赚 $2,000 → 净亏 $6,000。今年先抵普通收入 $3,000，剩下 $3,000 无限期结转到明年继续抵。",
      trap: "持有「超过 1 年（> 365 天）」才是长期资本利得；未卖出属未实现收益，暂不交税。",
      qIds: ["S3-061", "S3-121", "S3-198"]
    },
    {
      id: "tax-wash",
      cat: "tax",
      title: "Wash Sale（±30 天买回）成本调整",
      expr: "新股成本基础 = 新买价 + 被禁止抵扣的亏损",
      caseText: "每股 $100 买入，$80 卖出（亏 $20），10 天后又以 $85 买回同一股票 → $20 亏损当期不能抵税，新股成本基础调高为 $85 + $20 = $105。",
      trap: "窗口为卖出日前后各 30 天（共 61 天），仅限「亏钱卖出」触发。",
      qIds: ["S3-060"]
    },
    {
      id: "bond-semiannual-coupon",
      cat: "bonds",
      title: "债券单次半年付息额（Coupon Payment）",
      expr: "单次付息 = ($1,000 × 票面利率) ÷ 2（TIPS 先乘每日 CPI 指数比率）",
      caseText: "面值 $1,000、票面利率 6% 的公司债，全年利息 $60 → 半年付息（semi-annually）每次发 $30。",
      trap: "考场最爱把「年息」混进选项里诱你选错，看到 semi-annual 一定要 ÷ 2！",
      qIds: ["S2-095", "S2-278"]
    },
    {
      id: "equity-cumulative-voting",
      cat: "equity",
      title: "累积投票总票数（Cumulative Voting）",
      expr: "总票数 = 持股数 × 每股表决权 × 待选董事席位数",
      caseText: "示例（假设每股 1 票）：持有 100 股、本次选 3 位董事 → 累积投票制共 100 × 3 = 300 票，可全投 1 人。",
      trap: "累积投票保护小股东；法定投票（Statutory）下该示例为每席最多投 100 票，不能合并。",
      qIds: ["S2-003", "S2-178"]
    },
    {
      id: "equity-total-real-return",
      cat: "equity",
      title: "总回报率 & 真实回报率（Total / Real Return）",
      expr: "Total Return = (股息/利息 + 价差) ÷ 买入成本 ； Real Return ≈ 名义回报率 − 通胀率 (CPI)",
      caseText: "股票 $50 买入，一年收股息 $2、涨到 $53 卖出 → 总回报率 = ($2 + $3) ÷ $50 = 10%；若当年通胀 3%，真实回报率 ≈ 7%。",
      trap: "问「扣除通胀后的实际购买力收益」就是 Real Return，近似减 CPI。",
      qIds: ["S2-081"]
    }
  ];

  const FORMULA_MATCHES = new Map();
  function rebuildFormulaIndex() {
    FORMULA_MATCHES.clear();
    const validIds = new Set(ALL_QUESTIONS.map((q) => q.id));
    SIE_FORMULAS.forEach((f) => {
      const ids = Array.isArray(f.qIds) ? f.qIds.filter((id) => validIds.has(id)) : [];
      FORMULA_MATCHES.set(f.id, ids);
    });
  }
  rebuildFormulaIndex();

  // Mock Exam state
  let mockSession = null;
  let mockTimerId = null;

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escRich(str) {
    return esc(str)
      .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`\n]+)`/g, "<code class=\"inline-code\">$1</code>");
  }

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("#themeIcon").textContent = state.theme === "dark" ? "☀" : "☾";
  }

  function updateCountdown() {
    const pill = $("#countdownPill");
    if (!state.examDate) { pill.textContent = "未设考试日"; return; }
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const [y, m, d] = state.examDate.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    if (diff > 0) {
      pill.textContent = `距考试还有 ${diff} 天`;
    } else if (diff === 0) {
      pill.textContent = "今天考试，稳住！";
    } else {
      pill.textContent = `考试日 ${state.examDate}`;
    }
  }

  function updateBadges() {
    const badge = $("#wrongBadge");
    const mBadge = $("#mobileWrongBadge");
    const count = state.wrongBank.length;
    badge.textContent = count;
    badge.hidden = count === 0;
    if (mBadge) {
      mBadge.textContent = count;
      mBadge.hidden = count === 0;
    }
  }

  function sectionInfo(id) {
    return META.sections.find((s) => s.id === Number(id)) || META.sections[0];
  }

  function getStats() {
    const total = ALL_QUESTIONS.length;
    let answered = 0;
    let correct = 0;
    const bySec = {};
    META.sections.forEach((s) => {
      bySec[s.id] = { total: 0, answered: 0, correct: 0 };
    });
    ALL_QUESTIONS.forEach((q) => {
      const s = bySec[q.section];
      if (s) s.total++;
      const a = state.answers[q.id];
      if (a) {
        answered++;
        if (s) s.answered++;
        if (a.correct) {
          correct++;
          if (s) s.correct++;
        }
      }
    });
    const accuracy = answered ? Math.round((correct / answered) * 100) : 0;
    return { total, answered, correct, accuracy, bySec };
  }

  function computeFilteredList() {
    const kw = practiceFilters.search.trim().toLowerCase();
    const idSet = Array.isArray(practiceFilters.qIds) && practiceFilters.qIds.length ? new Set(practiceFilters.qIds) : null;
    filteredList = (idSet || ["wrong","bookmarked"].includes(practiceFilters.status) ? reviewPool() : ALL_QUESTIONS).filter((q) => {
      if (idSet && !idSet.has(q.id)) return false;
      if (practiceFilters.section !== "all" && String(q.section) !== String(practiceFilters.section)) return false;
      if (practiceFilters.difficulty !== "all" && q.difficulty !== practiceFilters.difficulty) return false;
      if (practiceFilters.status === "unanswered" && state.answers[q.id]) return false;
      if (practiceFilters.status === "wrong" && !state.wrongBank.includes(q.id)) return false;
      if (practiceFilters.status === "bookmarked" && !state.bookmarks.includes(q.id)) return false;
      if (kw) {
        const hay = `${q.id} ${q.topic} ${q.topicZh} ${q.qEn} ${q.qZh} ${q.corePoint} ${q.tip}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    if (practiceIdx >= filteredList.length) practiceIdx = Math.max(0, filteredList.length - 1);
  }

  function stopMockTimer() {
    if (mockTimerId) {
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
  }

  let returnOrigin = null; // { view, cheatTab, glossaryMode, label }
  let isApplyingHash = false;

  const VIEW_LABELS = {
    dashboard: "总览",
    practice: "刷题",
    mock: "仿真模考",
    review: "错题与收藏",
    cheatsheet: "考前速记",
    glossary: "高频词汇"
  };

  function buildRouteHash() {
    if (currentView === "cheatsheet") return `#cheatsheet/${cheatTab}`;
    if (currentView === "glossary") return `#glossary/${glossaryMode}${study75 ? "/75" : ""}`;
    if (currentView === "practice") {
      const q = filteredList[practiceIdx];
      return q ? `#practice?q=${encodeURIComponent(q.id)}` : "#practice";
    }
    return `#${currentView}`;
  }

  function syncUrlHash(replace = false) {
    if (isApplyingHash) return;
    const h = buildRouteHash();
    try { localStorage.setItem("sie_review_last_hash_v1", h); } catch {}
    if (location.hash === h) return;
    try {
      if (replace) history.replaceState(null, "", h);
      else history.pushState(null, "", h);
    } catch {
      location.hash = h;
    }
  }

  function applyHashRoute(rawHash) {
    const h = (rawHash || "").replace(/^#/, "").trim();
    if (!h) return false;
    const [pathPart, queryPart] = h.split("?");
    const segs = pathPart.split("/").filter(Boolean);
    const validViews = ["dashboard", "practice", "mock", "review", "cheatsheet", "glossary"];
    const view = validViews.includes(segs[0]) ? segs[0] : "dashboard";
    isApplyingHash = true;
    currentView = view;
    const reviewId = new URLSearchParams(queryPart).get("add");
    if (view === "review" && reviewId && ALL_QUESTIONS.some(q => q.id === reviewId)) {
      reviewTab = "wrong";
      if (!state.wrongBank.includes(reviewId)) {
        state.wrongBank.unshift(reviewId);
        saveState();
      }
      history.replaceState(null, "", "#review");
    }
    if (view === "cheatsheet" && segs[1]) {
      cheatTab = segs[1];
    } else if (view === "glossary" && segs[1] && ["list", "flashcard", "quiz"].includes(segs[1])) {
      setWordScope(segs[2] === "75");
      glossaryMode = segs[1];
    } else if (view === "practice" && queryPart) {
      const params = new URLSearchParams(queryPart);
      const qid = params.get("q");
      if (qid) {
        if (!ALL_QUESTIONS.some(q=>q.id===qid)) {
          if(state.wrongBank.includes(qid)) practiceFilters.status="wrong";
          else if(state.bookmarks.includes(qid)) practiceFilters.status="bookmarked";
        }
        computeFilteredList();
        const idx = filteredList.findIndex((x) => x.id === qid);
        if (idx >= 0) practiceIdx = idx;
      }
    }
    $$(".nav-btn, .mtab-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === currentView));
    isApplyingHash = false;
    return true;
  }

  const ACTIVE_MOCK_KEY = privateMode ? "SIE_PRIVATE_MOCK_V1" : "SIE_ACTIVE_MOCK_V1";

  function markSeenIds(ids) {
    if (!ids || !ids.length) return;
    if (!Array.isArray(state.seenQuestionIds)) state.seenQuestionIds = [];
    const set = new Set(state.seenQuestionIds);
    let changed = false;
    ids.forEach((id) => {
      if (id && !set.has(id)) { set.add(id); changed = true; }
    });
    if (changed) {
      state.seenQuestionIds = Array.from(set);
      saveState();
    }
  }

  function saveActiveMockSnapshot() {
    try {
      if (!mockSession || mockSession.finished) { sessionStorage.removeItem(ACTIVE_MOCK_KEY); return; }
      sessionStorage.setItem(ACTIVE_MOCK_KEY, JSON.stringify({
        type: mockSession.type,
        blind: !!mockSession.blind,
        title: mockSession.title,
        questionIds: mockSession.questions.map((q) => q.id),
        pretestIds: Array.from(mockSession.pretestIds || []),
        freshCount: mockSession.freshCount || 0,
        seenUnansweredCount: mockSession.seenUnansweredCount || 0,
        practicedCount: mockSession.practicedCount || 0,
        idx: mockSession.idx,
        answers: mockSession.answers,
        flagged: Array.from(mockSession.flagged || []),
        endsAt: mockSession.endsAt,
        totalSeconds: mockSession.totalSeconds,
        lang: mockSession.lang
      }));
    } catch {}
  }

  function restoreActiveMockSnapshot() {
    try {
      const raw = sessionStorage.getItem(ACTIVE_MOCK_KEY);
      if (!raw) return;
      const snap = JSON.parse(raw);
      const qMap = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
      const questions = (snap.questionIds || []).map((id) => qMap.get(id)).filter(Boolean);
      if (!questions.length || !snap.endsAt) { sessionStorage.removeItem(ACTIVE_MOCK_KEY); return; }
      mockSession = {
        type: snap.type,
        blind: !!snap.blind,
        title: snap.title || "模拟考试",
        questions,
        pretestIds: new Set(snap.pretestIds || []),
        freshCount: snap.freshCount || 0,
        seenUnansweredCount: snap.seenUnansweredCount || 0,
        practicedCount: snap.practicedCount || 0,
        idx: Math.max(0, Math.min(snap.idx || 0, questions.length - 1)),
        answers: snap.answers || {},
        flagged: new Set(snap.flagged || []),
        endsAt: snap.endsAt,
        secondsLeft: Math.max(0, Math.ceil((snap.endsAt - Date.now()) / 1000)),
        totalSeconds: snap.totalSeconds || 105 * 60,
        lang: snap.blind ? "en" : (snap.lang || "en"),
        finished: false
      };
      if (mockSession.secondsLeft <= 0) {
        finishMock(true);
      }
    } catch {
      try { sessionStorage.removeItem(ACTIVE_MOCK_KEY); } catch {}
    }
  }

  function navigate(view, opts = {}) {
    if (view !== "mock" && mockSession && !mockSession.finished) {
      const warn = mockSession.blind
        ? "盲测倒计时按截止时间持续走表（切走不会暂停），确定暂时离开吗？"
        : "仿真模考正在进行中（按截止时间持续计表），确定暂时离开吗？";
      if (!confirm(warn)) return;
      saveActiveMockSnapshot();
    }
    if (view !== "practice") returnOrigin = null;
    currentView = view;
    $$(".nav-btn, .mtab-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    window.scrollTo({ top: 0, behavior: "instant" });
    syncUrlHash(!!opts.replace);
    if (view === "mock" && mockSession && !mockSession.finished) {
      syncMockClock();
      if (mockSession && !mockSession.finished) startMockTimer();
    } else if (view !== "mock") {
      stopMockTimer();
    }
    render();
  }

  function returnToOrigin() {
    if (!returnOrigin) {
      if (history.length > 1) { history.back(); return; }
      navigate("dashboard");
      return;
    }
    const orig = returnOrigin;
    returnOrigin = null;
    if (orig.view === "cheatsheet" && orig.cheatTab) cheatTab = orig.cheatTab;
    if (orig.view === "glossary" && orig.glossaryMode) glossaryMode = orig.glossaryMode;
    navigate(orig.view);
  }

  function jumpToPractice(opts = {}, targetQId = null) {
    if (currentView !== "practice") {
      returnOrigin = {
        view: currentView,
        cheatTab,
        glossaryMode,
        label: opts.originLabel || VIEW_LABELS[currentView] || "上一页"
      };
    }
    practiceFilters = {
      section: opts.section !== undefined ? opts.section : "all",
      difficulty: opts.difficulty || "all",
      status: opts.status || "all",
      search: opts.search || "",
      qIds: Array.isArray(opts.qIds) && opts.qIds.length ? opts.qIds : null,
      qIdsLabel: opts.qIdsLabel || ""
    };
    if (targetQId && !ALL_QUESTIONS.some(q=>q.id===targetQId) && state.wrongBank.includes(targetQId)) practiceFilters.status="wrong";
    else if (targetQId && !ALL_QUESTIONS.some(q=>q.id===targetQId) && state.bookmarks.includes(targetQId)) practiceFilters.status="bookmarked";
    if (opts.practiceMode) state.practiceMode = opts.practiceMode;
    computeFilteredList();
    if (targetQId) {
      const idx = filteredList.findIndex((q) => q.id === targetQId);
      practiceIdx = idx >= 0 ? idx : 0;
    } else if (opts.startAtLast && state.lastQuestionId) {
      const idx = filteredList.findIndex((q) => q.id === state.lastQuestionId);
      practiceIdx = idx >= 0 ? idx : 0;
    } else {
      practiceIdx = 0;
    }
    revealZhTemp = false;
    navigate("practice");
  }

  function toggleBookmark(qId) {
    const i = state.bookmarks.indexOf(qId);
    if (i >= 0) {
      state.bookmarks.splice(i, 1);
      showToast("已取消收藏");
    } else {
      state.bookmarks.push(qId);
      showToast("已加入收藏夹");
    }
    saveState();
    render();
  }

  function recordAnswer(q, choice) {
    const isCorrect = choice === q.answer;
    state.answers[q.id] = { choice, correct: isCorrect, ts: Date.now() };
    state.lastQuestionId = q.id;
    markSeenIds([q.id]);
    if (!state.wrongCounts || typeof state.wrongCounts !== "object") state.wrongCounts = {};
    const wi = state.wrongBank.indexOf(q.id);
    if (!isCorrect) {
      state.wrongCounts[q.id] = (state.wrongCounts[q.id] || 0) + 1;
      if (wi === -1) state.wrongBank.push(q.id);
    }
    if (!personal.length && isCorrect && wi >= 0) {
      // Auto-clear from active wrong bank once corrected in practice
      state.wrongBank.splice(wi, 1);
    }
    saveState();
  }

  // Renderers
  function render() {
    const root = $("#mainContent");
    if (currentView === "dashboard") root.innerHTML = renderDashboard();
    else if (currentView === "practice") root.innerHTML = renderPractice();
    else if (currentView === "mock") root.innerHTML = renderMock();
    else if (currentView === "review") root.innerHTML = renderReview();
    else if (currentView === "cheatsheet") root.innerHTML = renderCheatSheet();
    else if (currentView === "glossary") root.innerHTML = renderGlossary();
    bindViewEvents();
  }

  function renderDashboard() {
    const stats = getStats();
    const pctDone = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;
    const highYieldCount = ALL_QUESTIONS.filter((q) => q.difficulty === "high-yield").length;
    const lastQ = state.lastQuestionId ? ALL_QUESTIONS.find((q) => q.id === state.lastQuestionId) : null;

    const domainCards = META.sections.map((s) => {
      const ds = stats.bySec[s.id];
      const donePct = ds.total ? Math.round((ds.answered / ds.total) * 100) : 0;
      const acc = ds.answered ? Math.round((ds.correct / ds.answered) * 100) : null;
      return `
        <div class="card domain-card" data-jump-sec="${s.id}">
          <div class="domain-top">
            <div>
              <div class="domain-title">
                <span class="domain-code" style="background:${s.color}">${s.code}</span>${esc(s.titleZh)}
              </div>
              <div class="domain-en">${esc(s.titleEn)}</div>
            </div>
            <span class="weight-pill">考纲权重 ${s.weight}%</span>
          </div>
          <p class="domain-desc">${esc(s.desc)}</p>
          <div class="progress-track">
            <div class="progress-fill" style="width:${donePct}%;background:${s.color}"></div>
          </div>
          <div class="domain-foot">
            <span>已做 ${ds.answered} / ${ds.total} 题 (${donePct}%)</span>
            <span>${acc === null ? "未作答" : `正确率 ${acc}%`}</span>
          </div>
        </div>
      `;
    }).join("");

    const mockSummary = state.mockHistory.length
      ? `最近模考：${state.mockHistory[0].score}% (${state.mockHistory[0].passed ? "通过 ✓" : "未达 70%"})`
      : "75 题 / 105 分钟 · 70 分及格";

    return `
      <div class="card hero-card">
        <div>
          <div class="hero-eyebrow">FINRA Securities Industry Essentials · Plan A</div>
          <h1 class="hero-title">SIE 考前双语冲刺复习站</h1>
          <p class="hero-desc">
${privateMode ? `            本地个人练习 · 75 道英文题及答案 © FINRA，中文翻译与双语解析为独立编写。错题和收藏跨题库保留。` : `            精选 ${stats.total} 道严格按官方考纲权重（16% / 44% / 31% / 9%）编排的中英双语高频核心题，遵循现行 <strong>T+1 交收</strong> 与 <strong>Reg T (T+3)</strong> 规则。每题均附核心考点与解题技巧，并支持 JSON 持续扩展至 1080+ 题。`}
          </p>
          <div class="btn-group hero-actions">
            <button class="btn btn-hero-light btn-lg" id="heroStartBtn">${lastQ ? `继续刷题 (${lastQ.id})` : "开始高频刷题"}</button>
            <button class="btn btn-hero-outline btn-lg" id="heroMockBtn">进入仿真模考</button>
          </div>
        </div>
        <div class="hero-stats-box">
          <div>
            <div class="hero-stat-num">${stats.answered}/${stats.total}</div>
            <div class="hero-stat-label">累计刷题进度 (${pctDone}%)</div>
          </div>
          <div>
            <div class="hero-stat-num">${stats.answered ? stats.accuracy + "%" : "—"}</div>
            <div class="hero-stat-label">当前总正确率</div>
          </div>
          <div>
            <div class="hero-stat-num">${state.wrongBank.length}</div>
            <div class="hero-stat-label">错题待攻克</div>
          </div>
          <div>
            <div class="hero-stat-num">${state.bookmarks.length}</div>
            <div class="hero-stat-label">收藏题数</div>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="card stat-card">
          <div class="stat-label">题库总量</div>
          <div class="stat-val">${stats.total}</div>
          <div class="stat-sub">已含 ${highYieldCount} 道高频必考题${customQuestions.length ? `（含扩展 ${customQuestions.length} 题）` : ""}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">目标及格线</div>
          <div class="stat-val">70%</div>
          <div class="stat-sub">正式考 75 计分题 + 5 试验题</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">考试时长</div>
          <div class="stat-val">105 min</div>
          <div class="stat-sub">平均每题约 1 分 18 秒</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">已模拟次数</div>
          <div class="stat-val">${state.mockHistory.length}</div>
          <div class="stat-sub">${esc(mockSummary)}</div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h2 class="page-title" style="font-size:19px">四大考试模块掌握度</h2>
          <p class="page-sub">点击任意模块卡片即可定向开刷（S2 占 44%，S3 占 31%，二者合计占 75%！）</p>
        </div>
      </div>
      <div class="domain-grid">${domainCards}</div>

      <div class="quick-strip">
        <button class="quick-tile" id="quickHighYield">
          <div>
            <strong>🔥 高频必考冲刺</strong>
            <span>集中攻克 ${highYieldCount} 道最易出题的核心考点</span>
          </div>
          <span>→</span>
        </button>
        <button class="quick-tile" id="quickStudyMode">
          <div>
            <strong>📖 考前背题速过</strong>
            <span>直接显示答案、核心考点与避坑技巧</span>
          </div>
          <span>→</span>
        </button>
        <button class="quick-tile" id="quickCheat">
          <div>
            <strong>⚡ 核心数字速记表</strong>
            <span>T+1 / SIPC / 12b-1 / 期权矩阵 / 法案</span>
          </div>
          <span>→</span>
        </button>
      </div>
    `;
  }

  function renderPractice() {
    if (!filteredList.length && ALL_QUESTIONS.length) computeFilteredList();
    const q = filteredList[practiceIdx];
    if (q && !(state.seenQuestionIds || []).includes(q.id)) {
      markSeenIds([q.id]);
    }
    const answered = q ? state.answers[q.id] : null;
    const isBookmarked = q ? state.bookmarks.includes(q.id) : false;

    const toolbar = `
      ${privateMode ? '<p class="page-sub">个人练习 · 75 题 · 仅保存在本浏览器</p>' : ""}
      <div class="practice-toolbar">
        <select class="select-ctrl" id="filterSection" aria-label="模块筛选">
          <option value="all" ${practiceFilters.section === "all" ? "selected" : ""}>全部模块 (${ALL_QUESTIONS.length})</option>
          ${META.sections.map((s) => `<option value="${s.id}" ${String(practiceFilters.section) === String(s.id) ? "selected" : ""}>${s.code} ${esc(s.titleZh)} (${s.weight}%)</option>`).join("")}
        </select>

        <select class="select-ctrl" id="filterDifficulty" aria-label="难度筛选">
          <option value="all" ${practiceFilters.difficulty === "all" ? "selected" : ""}>全部难度</option>
          <option value="high-yield" ${practiceFilters.difficulty === "high-yield" ? "selected" : ""}>🔥 高频必考</option>
          <option value="tricky" ${practiceFilters.difficulty === "tricky" ? "selected" : ""}>⚠️ 易错陷阱</option>
          <option value="core" ${practiceFilters.difficulty === "core" ? "selected" : ""}>基础核心</option>
        </select>

        <select class="select-ctrl" id="filterStatus" aria-label="状态筛选">
          <option value="all" ${practiceFilters.status === "all" ? "selected" : ""}>全部状态</option>
          <option value="unanswered" ${practiceFilters.status === "unanswered" ? "selected" : ""}>未作答</option>
          <option value="wrong" ${practiceFilters.status === "wrong" ? "selected" : ""}>错题本</option>
          <option value="bookmarked" ${practiceFilters.status === "bookmarked" ? "selected" : ""}>已收藏</option>
        </select>

        <input type="search" class="input-ctrl search-input" id="filterSearch" placeholder="搜索题干 / 考点（中英均可）..." value="${esc(practiceFilters.search)}" />

        <div class="segmented" title="学习模式">
          <button class="seg-btn ${state.practiceMode === "quiz" ? "active" : ""}" data-pmode="quiz">刷题</button>
          <button class="seg-btn ${state.practiceMode === "study" ? "active" : ""}" data-pmode="study">背题</button>
        </div>

        <div class="segmented" title="语言模式">
          <button class="seg-btn ${state.langMode === "bilingual" ? "active" : ""}" data-lang="bilingual">双语</button>
          <button class="seg-btn ${state.langMode === "en" ? "active" : ""}" data-lang="en">全英</button>
          <button class="seg-btn ${state.langMode === "zh" ? "active" : ""}" data-lang="zh">中文</button>
        </div>

        <button class="btn btn-ghost btn-sm" id="togglePaletteBtn">${showPalette ? "隐藏题卡" : "显示题卡"}</button>
      </div>
      ${(practiceFilters.qIds && practiceFilters.qIds.length) || returnOrigin ? `
        <div class="practice-term-banner">
          <span>${practiceFilters.qIds && practiceFilters.qIds.length ? `🔗 当前正在练习 <strong>${esc(practiceFilters.qIdsLabel || "关联真题")}</strong> 的 <strong>${filteredList.length}</strong> 道题` : `📍 从「<strong>${esc(returnOrigin?.label || "上一页")}</strong>」跳转进入刷题`}</span>
          <div class="btn-group">
            ${returnOrigin ? `<button class="btn btn-primary btn-sm" id="returnOriginBtn">← 返回${esc(returnOrigin.label)}</button>` : ""}
            ${practiceFilters.qIds && practiceFilters.qIds.length ? `<button class="btn btn-ghost btn-sm" id="clearTermFilterBtn">退出筛选</button>` : ""}
          </div>
        </div>
      ` : ""}
    `;

    if (!q) {
      return toolbar + `
        <div class="card empty-state">
          <h3>当前筛选条件下没有题目</h3>
          <p>请调整模块、状态筛选或清空搜索关键词。</p>
          <button class="btn btn-primary" id="clearFiltersBtn">重置全部筛选</button>
        </div>
      `;
    }

    const sec = sectionInfo(q.section);
    const showEn = state.langMode === "bilingual" || state.langMode === "en";
    const showZh = state.langMode === "bilingual" || state.langMode === "zh" || revealZhTemp;
    const isRevealed = state.practiceMode === "study" || !!answered;

    const diffTag = q.difficulty === "high-yield"
      ? `<span class="tag tag-high-yield">🔥 高频必考</span>`
      : q.difficulty === "tricky"
        ? `<span class="tag tag-tricky">⚠️ 易错陷阱</span>`
        : `<span class="tag">基础核心</span>`;

    const optsHtml = q.options.map((opt) => {
      let cls = "option-item";
      if (isRevealed) {
        if (opt.key === q.answer) cls += " correct";
        else if (answered && answered.choice === opt.key && !answered.correct) cls += " wrong";
      }
      const body = `
        ${showEn ? `<div class="opt-en">${esc(opt.en)}</div>` : ""}
        ${showZh ? `<div class="opt-zh ${!showEn ? "solo" : ""}">${esc(opt.zh)}</div>` : ""}
      `;
      return `
        <button class="${cls}" data-opt="${opt.key}" ${state.practiceMode === "study" ? "disabled" : ""}>
          <span class="opt-key">${opt.key}</span>
          <div class="opt-body">${body}</div>
        </button>
      `;
    }).join("");

    let expHtml = "";
    if (isRevealed) {
      const bannerCls = state.practiceMode === "study"
        ? "is-study"
        : answered.correct ? "is-correct" : "is-wrong";
      const bannerText = state.practiceMode === "study"
        ? `背题模式 · 正确答案：${q.answer}`
        : answered.correct
          ? `✓ 回答正确！正确答案：${q.answer}`
          : `✕ 回答错误（你的选择：${answered.choice} · 正确答案：${q.answer}）`;

      expHtml = `
        <div class="explanation-box">
          <div class="exp-banner ${bannerCls}">
            <span>${bannerText}</span>
            ${answered && state.practiceMode === "quiz" ? `<button class="btn btn-ghost btn-sm" id="redoQBtn" style="color:inherit;padding:2px 8px">重做此题</button>` : ""}
          </div>
          <div class="exp-content">
            ${showEn ? `<p class="exp-rationale-en"><strong>Rationale:</strong> ${escRich(q.expEn)}</p>` : ""}
            <p class="exp-rationale-zh"><strong>解析：</strong>${escRich(q.expZh)}</p>
            <div class="insight-grid">
              <div class="insight-card insight-core">
                <strong>📌 核心考点 Core Point</strong>
                ${esc(q.corePoint)}
              </div>
              <div class="insight-card insight-tip">
                <strong>💡 解题技巧 Exam Tip</strong>
                ${esc(q.tip)}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const palHtml = showPalette ? `
      <aside class="card palette-card">
        <div class="palette-title">
          <span>题号导航 (${filteredList.length})</span>
          <span style="color:var(--text-muted)">${practiceIdx + 1}/${filteredList.length}</span>
        </div>
        <div class="palette-grid">
          ${filteredList.map((item, idx) => {
            const a = state.answers[item.id];
            const cls = [
              "pal-dot",
              idx === practiceIdx ? "current" : "",
              a ? (a.correct ? "correct" : "wrong") : "",
              state.bookmarks.includes(item.id) ? "flagged" : ""
            ].filter(Boolean).join(" ");
            return `<button class="${cls}" data-jump-idx="${idx}" title="${item.id} ${esc(item.topicZh)}">${idx + 1}</button>`;
          }).join("")}
        </div>
        <div class="palette-legend">
          <span>绿=已对</span>
          <span>红=已错</span>
          <span>黄点=收藏</span>
        </div>
      </aside>
    ` : "";

    return toolbar + `
      <div class="practice-layout ${showPalette ? "" : "no-sidebar"}">
        <article class="card question-card">
          <div class="q-meta">
            <div class="q-tags">
              <span class="tag tag-id">${esc(q.id)}</span>
              <span class="tag" style="color:${sec.color};font-weight:700">${sec.code} · ${esc(sec.titleZh)}</span>
              <span class="tag">${esc(q.topicZh)} / ${esc(q.topic)}</span>
              ${diffTag}
            </div>
            <div class="q-actions">
              <button class="btn btn-secondary btn-sm" id="bookmarkBtn">${isBookmarked ? "★ 已收藏" : "☆ 收藏"}</button>
            </div>
          </div>

          ${showEn ? `<h2 class="q-stem-en">${escRich(q.qEn)}</h2>` : ""}
          ${state.langMode === "en" && !revealZhTemp
            ? `<button class="btn btn-secondary zh-reveal-btn" id="revealZhBtn">查看中文对照 (快捷键 Z)</button>`
            : ""}
          ${showZh ? `<p class="q-stem-zh ${!showEn ? "solo" : ""}">${escRich(q.qZh)}</p>` : ""}

          <div class="options-list">${optsHtml}</div>

          ${expHtml}
          ${isRevealed && showEn && showZh ? grammar.practiceNote(q) : ""}

          <div class="q-nav-bar">
            <button class="btn btn-secondary" id="prevQBtn" ${practiceIdx === 0 ? "disabled" : ""}>← 上一题</button>
            <span class="kbd-hint">快捷键：<kbd>A–D</kbd> 作答 · <kbd>←/→</kbd> 切题 · <kbd>Z</kbd> 中文 · <kbd>F</kbd> 收藏</span>
            <button class="btn btn-primary" id="nextQBtn" ${practiceIdx >= filteredList.length - 1 ? "disabled" : ""}>下一题 →</button>
          </div>
        </article>
        ${palHtml}
      </div>
    `;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickPrioritized(pool, want, preferUnseen) {
    if (!preferUnseen) return shuffle(pool).slice(0, Math.min(want, pool.length));
    const lifetimeSeen = new Set(state.seenQuestionIds || []);
    const cycleSeen = new Set(state.mockSeenIds || []);
    // Strictly prefer lifetime-unseen questions first, then seen-unanswered not in current cycle, etc.
    const tier1 = shuffle(pool.filter((q) => !lifetimeSeen.has(q.id) && !state.answers[q.id]));
    const tier2 = shuffle(pool.filter((q) => lifetimeSeen.has(q.id) && !state.answers[q.id] && !cycleSeen.has(q.id)));
    const tier3 = shuffle(pool.filter((q) => lifetimeSeen.has(q.id) && !state.answers[q.id] && cycleSeen.has(q.id)));
    const tier4 = shuffle(pool.filter((q) => !!state.answers[q.id] && !cycleSeen.has(q.id)));
    const tier5 = shuffle(pool.filter((q) => !!state.answers[q.id] && cycleSeen.has(q.id)));
    return [...tier1, ...tier2, ...tier3, ...tier4, ...tier5].slice(0, Math.min(want, pool.length));
  }

  function startMock(type) {
    const cfg = META.mockConfig[type];
    const isBlind = !!cfg.blind;
    const pretestTarget = cfg.pretest || 0;
    let scoredPicked = [];
    META.sections.forEach((s) => {
      const pool = ALL_QUESTIONS.filter((q) => q.section === s.id);
      const want = Math.min(cfg.counts[s.id], pool.length);
      scoredPicked = scoredPicked.concat(pickPrioritized(pool, want, isBlind));
    });
    const usedIds = new Set(scoredPicked.map((q) => q.id));
    let pretestPicked = [];
    if (pretestTarget > 0) {
      const remPool = ALL_QUESTIONS.filter((q) => !usedIds.has(q.id));
      pretestPicked = pickPrioritized(remPool, pretestTarget, isBlind);
    }
    const pretestIds = new Set(pretestPicked.map((q) => q.id));
    const allPicked = shuffle([...scoredPicked, ...pretestPicked]);
    // Measure TRUE lifetime freshness BEFORE marking these drawn items as seen
    const lifetimeSeen = new Set(state.seenQuestionIds || []);
    const freshCount = allPicked.filter((q) => !lifetimeSeen.has(q.id) && !state.answers[q.id]).length;
    const seenUnansweredCount = allPicked.filter((q) => lifetimeSeen.has(q.id) && !state.answers[q.id]).length;
    const practicedCount = allPicked.filter((q) => !!state.answers[q.id]).length;
    // Record ALL drawn questions (including full/mini/aborted blind mocks) into lifetime seen set
    markSeenIds(allPicked.map((q) => q.id));

    const totalSeconds = cfg.minutes * 60;
    const endsAt = Date.now() + totalSeconds * 1000;
    const titles = {
      official80: privateMode ? "个人盲测 (75 题)" : "全真盲测模拟考 (80 题 · 75 计分 + 5 隐藏试验题)",
      full: "标准模拟考 (75 题)",
      mini: "迷你速测卷 (25 题)"
    };
    mockSession = {
      type,
      blind: isBlind,
      title: titles[type] || "模拟考试",
      questions: allPicked,
      pretestIds,
      freshCount,
      seenUnansweredCount,
      practicedCount,
      idx: 0,
      answers: {}, // { [qId]: 'A'..'D' }
      flagged: new Set(),
      endsAt,
      secondsLeft: totalSeconds,
      totalSeconds,
      lang: "en", // default exam English
      finished: false
    };
    saveActiveMockSnapshot();
    startMockTimer();
    render();
  }

  function syncMockClock() {
    if (!mockSession || mockSession.finished) return;
    const left = Math.max(0, Math.ceil((mockSession.endsAt - Date.now()) / 1000));
    mockSession.secondsLeft = left;
    const tEl = $("#mockTimerDisplay");
    if (tEl) {
      tEl.textContent = formatClock(left);
      tEl.classList.toggle("urgent", left <= 300);
    }
    if (left <= 0) {
      finishMock(true);
    }
  }

  function startMockTimer() {
    stopMockTimer();
    if (!mockSession || mockSession.finished) return;
    syncMockClock();
    if (!mockSession || mockSession.finished) return;
    mockTimerId = setInterval(syncMockClock, 1000);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && mockSession && !mockSession.finished) {
      syncMockClock();
      if (currentView === "mock" && !mockSession.finished) startMockTimer();
    }
  });
  window.addEventListener("focus", () => {
    if (mockSession && !mockSession.finished) syncMockClock();
  });

  function formatClock(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
  }

  function finishMock(autoSubmitted = false) {
    if (!mockSession || mockSession.finished) return;
    stopMockTimer();
    mockSession.secondsLeft = Math.max(0, Math.ceil((mockSession.endsAt - Date.now()) / 1000));
    mockSession.finished = true;
    try { sessionStorage.removeItem(ACTIVE_MOCK_KEY); } catch {}
    let correct = 0;
    let scoredTotal = 0;
    const bySec = {};
    META.sections.forEach((s) => { bySec[s.id] = { total: 0, correct: 0 }; });
    const pretestIds = mockSession.pretestIds || new Set();
    if (!state.wrongCounts || typeof state.wrongCounts !== "object") state.wrongCounts = {};
    mockSession.questions.forEach((q) => {
      const isPretest = pretestIds.has(q.id);
      const ch = mockSession.answers[q.id];
      const ok = ch === q.answer;
      if (isPretest) return; // hidden unscored pretest items do NOT affect score
      scoredTotal++;
      bySec[q.section].total++;
      if (ok) { correct++; bySec[q.section].correct++; }
      if (!ok) {
        state.wrongCounts[q.id] = (state.wrongCounts[q.id] || 0) + 1;
        if (!state.wrongBank.includes(q.id)) state.wrongBank.push(q.id);
      }
    });
    const total = scoredTotal;
    const pretestCount = pretestIds.size;
    const score = total ? Math.round((correct / total) * 100) : 0;
    const passed = score >= 70;
    mockSession.result = { correct, total, pretestCount, score, passed, bySec, autoSubmitted };
    state.mockHistory.unshift({
      date: new Date().toLocaleDateString("zh-CN"),
      mode: mockSession.type,
      score,
      correct,
      total,
      passed
    });
    // Cycle-only dedup set (NEVER touches lifetime state.seenQuestionIds!)
    if (mockSession.blind) {
      const nextCycle = new Set(state.mockSeenIds || []);
      mockSession.questions.forEach((q) => nextCycle.add(q.id));
      state.mockSeenIds = nextCycle.size >= ALL_QUESTIONS.length
        ? mockSession.questions.map((q) => q.id)
        : Array.from(nextCycle);
    }
    if (state.mockHistory.length > 10) state.mockHistory = state.mockHistory.slice(0, 10);
    saveState();
    render();
  }

  function renderMock() {
    if (!mockSession) {
      const lifetimeSeen = new Set(state.seenQuestionIds || []);
      const neverSeenCount = ALL_QUESTIONS.filter((q) => !lifetimeSeen.has(q.id) && !state.answers[q.id]).length;
      const seenUnansCount = ALL_QUESTIONS.filter((q) => lifetimeSeen.has(q.id) && !state.answers[q.id]).length;
      const practicedAllCount = ALL_QUESTIONS.filter((q) => !!state.answers[q.id]).length;
      const modeLabel = (m) => m === "official80" ? "盲测 80 题 (75 计分)" : m === "full" ? "标准 75 题" : "迷你 25 题";
      const historyRows = state.mockHistory.length
        ? `<div class="card" style="margin-top:16px">
            <h3 style="margin:0 0 12px;font-size:16px">历史模考记录</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>日期</th><th>试卷类型</th><th>答对/计分</th><th>原始得分</th><th>本站练习目标</th></tr></thead>
                <tbody>
                  ${state.mockHistory.map((h) => `
                    <tr>
                      <td>${esc(h.date)}</td>
                      <td>${modeLabel(h.mode)}</td>
                      <td>${h.correct} / ${h.total}</td>
                      <td><strong>${h.score}%</strong></td>
                      <td style="color:${h.passed ? "var(--correct)" : "var(--wrong)"};font-weight:700">${h.passed ? "达标 (≥70%)" : "未达 70%"}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>`
        : "";

      return `
        <div class="section-header">
          <div>
            <h1 class="page-title">仿真模拟考试</h1>
            <p class="page-sub">严格按 FINRA SIE 考纲权重组卷（S1 16% / S2 44% / S3 31% / S4 9%）。计时按绝对截止时间运行，切页/锁屏/刷新不中断</p>
          </div>
        </div>
        <div class="mock-setup-grid">
${privateMode ? `          <div class="card mock-option-card featured">
            <div class="tag tag-high-yield" style="align-self:flex-start">★ 本地练习</div>
            <h3>🎯 75 题全真盲测模考</h3>
            <p class="page-sub">全英文作答，隐藏模块提示</p>
            <ul class="mock-spec-list">
              <li>共 <strong>75 题</strong> = <strong>75 道计分题</strong>（16/32/20/7）</li>
              <li>倒计时 <strong>105 分钟</strong>（按绝对截止时间计表，切走不暂停）</li>
              <li><strong>全程强制英文</strong>：关闭中文辅助、隐藏章节/考点/难度标签</li>
              <li><strong>终身见题统计</strong>：从未见过 <strong>${neverSeenCount}</strong> · 已见未答 <strong>${seenUnansCount}</strong> · 已答过 <strong>${practicedAllCount}</strong>（刷完后轮换但绝不清零终身记录）</li>
              <li>交卷后才统一评分（按 75 题原始正确率 <strong>≥70% / 53 题</strong> 为本站练习目标）</li>
            </ul>
            <button class="btn btn-primary btn-lg" id="startOfficial80Btn">开始 75 题全真盲测</button>
          </div>
          <div class="card mock-option-card">
            <h3>🏆 标准模考（75 题练习版）</h3>
            <p class="page-sub">适合复习中期练手，可按需切看中文</p>
            <ul class="mock-spec-list">
              <li>共 <strong>75 道计分题</strong>（S1: 16 · S2: 32 · S3: 20 · S4: 7）</li>
              <li>倒计时 <strong>105 分钟</strong>（1 小时 45 分钟）</li>
              <li>练习目标：<strong>70%（≥ 53 题原始分）</strong></li>
              <li>考中可标记 Flag、可随时切换中英双语提示</li>
            </ul>
            <button class="btn btn-secondary btn-lg" id="startFullMockBtn">开始 75 题标准模考</button>
          </div>
` : `          <div class="card mock-option-card featured">
            <div class="tag tag-high-yield" style="align-self:flex-start">★ 对标正式考制 · 强烈推荐</div>
            <h3>🎯 80 题全真盲测模考</h3>
            <p class="page-sub">隐藏 5 道不计分试验题，全程锁死全英文与模块提示</p>
            <ul class="mock-spec-list">
              <li>共 <strong>80 题</strong> = <strong>75 道计分题</strong>（12/33/23/7）+ <strong>5 道随机混入的隐藏试验题</strong></li>
              <li>倒计时 <strong>105 分钟</strong>（按绝对截止时间计表，切走不暂停）</li>
              <li><strong>全程强制英文</strong>：关闭中文辅助、隐藏章节/考点/难度标签与试验题标识</li>
              <li><strong>终身见题统计</strong>：从未见过 <strong>${neverSeenCount}</strong> · 已见未答 <strong>${seenUnansCount}</strong> · 已答过 <strong>${practicedAllCount}</strong>（刷完后轮换但绝不清零终身记录）</li>
              <li>交卷后才统一评分（按 75 题原始正确率 <strong>≥70% / 53 题</strong> 为本站练习目标）并揭晓 5 道试验题</li>
            </ul>
            <button class="btn btn-primary btn-lg" id="startOfficial80Btn">开始 80 题全真盲测</button>
          </div>
          <div class="card mock-option-card">
            <h3>🏆 标准模考（75 题练习版）</h3>
            <p class="page-sub">适合复习中期练手，可按需切看中文</p>
            <ul class="mock-spec-list">
              <li>共 <strong>75 道计分题</strong>（S1: 12 · S2: 33 · S3: 23 · S4: 7）</li>
              <li>倒计时 <strong>105 分钟</strong>（1 小时 45 分钟）</li>
              <li>练习目标：<strong>70%（≥ 53 题原始分）</strong></li>
              <li>考中可标记 Flag、可随时切换中英双语提示</li>
            </ul>
            <button class="btn btn-secondary btn-lg" id="startFullMockBtn">开始 75 题标准模考</button>
          </div>
`}          <div class="card mock-option-card">
            <h3>⚡ 迷你速测卷（25 题）</h3>
            <p class="page-sub">碎片时间检验掌握情况与答题节奏</p>
            <ul class="mock-spec-list">
              <li>共 <strong>25 题</strong>（S1: 4 · S2: 11 · S3: 8 · S4: 2）</li>
              <li>倒计时 <strong>35 分钟</strong></li>
              <li>练习目标：<strong>70%（≥ 18 题原始分）</strong></li>
              <li>交卷后即刻查看四大模块得分诊断</li>
            </ul>
            <button class="btn btn-secondary btn-lg" id="startMiniMockBtn">开始 25 题速测</button>
          </div>
        </div>
        <div class="card" style="padding:14px 18px;font-size:13px;color:var(--text-secondary)">
          <strong>校准提示：</strong>本站点 70%（53/75）仅为<strong>本站原始分练习目标</strong>，不能等同于正式考试必过；FINRA 正式考试采用等值调整后的 scaled score。临考前请务必独立完成一次
          <a href="https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam/practice-test" target="_blank" rel="noopener">FINRA 官方 75 题模拟测试</a>
          交叉校准真实水平。
        </div>
        ${historyRows}
      `;
    }

    if (mockSession.finished) {
      const r = mockSession.result;
      const usedSec = mockSession.totalSeconds - Math.max(0, mockSession.secondsLeft);
      const pretestIds = mockSession.pretestIds || new Set();
      const breakdown = META.sections.map((s) => {
        const bs = r.bySec[s.id];
        const pct = bs.total ? Math.round((bs.correct / bs.total) * 100) : 0;
        return `
          <tr>
            <td><span class="domain-code" style="background:${s.color}">${s.code}</span>${esc(s.titleZh)}</td>
            <td>${s.weight}%</td>
            <td>${bs.correct} / ${bs.total}</td>
            <td style="font-weight:700;color:${pct >= 70 ? "var(--correct)" : "var(--wrong)"}">${pct}%</td>
          </tr>
        `;
      }).join("");

      const wrongItems = mockSession.questions.filter((q) => !pretestIds.has(q.id) && mockSession.answers[q.id] !== q.answer);
      const pretestItems = mockSession.questions
        .map((q, idx) => ({ q, num: idx + 1 }))
        .filter(({ q }) => pretestIds.has(q.id));

      return `
        <div class="card result-hero">
          <div class="page-sub" style="margin-bottom:8px">${esc(mockSession.title)}${r.autoSubmitted ? " · 时间到自动交卷" : ""} · 用时 ${formatClock(usedSec)}</div>
          <div class="result-score ${r.passed ? "result-pass" : "result-fail"}">${r.score}%</div>
          <h2 style="margin:10px 0 6px">${r.passed ? "✓ 达到本站练习目标（≥70% 原始分）" : "未达本站 70% 练习目标，再巩固一下错题！"}</h2>
          <p class="page-sub">
            计分题答对 <strong>${r.correct} / ${r.total}</strong> 题${r.pretestCount ? `（另 ${r.pretestCount} 道隐藏试验题已剔除不计分）` : ""}
            · 计分错题 ${wrongItems.length} 道已同步至「错题本」
          </p>
          <p class="page-sub" style="font-size:12.5px;margin-top:6px">
            本卷新鲜度构成：从未见过 <strong>${mockSession.freshCount || 0}</strong> 题 · 已见未答 <strong>${mockSession.seenUnansweredCount || 0}</strong> 题 · 已答过 <strong>${mockSession.practicedCount || 0}</strong> 题。
            注：正式 SIE 采用等值处理后的 scaled score，固定答对 53 题不等同正式必过。
          </p>
          <div class="btn-group" style="justify-content:center;margin-top:18px">
            <button class="btn btn-primary" id="exitMockBtn">返回模考大厅</button>
            <button class="btn btn-secondary" id="goWrongAfterMockBtn">去刷错题本</button>
          </div>
        </div>

        <div class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 12px">四大模块得分诊断（仅计分题）</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>模块</th><th>官方权重</th><th>答对/计分</th><th>正确率</th></tr></thead>
              <tbody>${breakdown}</tbody>
            </table>
          </div>
        </div>

        ${pretestItems.length ? `
          <div class="card" style="margin-bottom:16px">
            <h3 style="margin:0 0 8px">🧪 本场揭晓：5 道隐藏非计分试验题（Unscored Pretest Items）</h3>
            <p class="page-sub" style="margin-bottom:12px">这些题在考场内无法识别，且不影响最终分数或及格判断，仅供参考复盘。</p>
            ${pretestItems.map(({ q, num }) => {
              const userPick = mockSession.answers[q.id] || "未作答";
              const ok = userPick === q.answer;
              return `
                <div class="review-item" style="flex-direction:column;gap:8px">
                  <div class="q-tags">
                    <span class="tag tag-id">原卷第 ${num} 题 · ${esc(q.id)}</span>
                    <span class="tag">不计分试验题</span>
                    <span class="tag ${ok ? "" : "tag-tricky"}">你的答案：${esc(userPick)} · 参考答案：${q.answer}</span>
                  </div>
                  <div class="review-q-title">${escRich(q.qEn)}</div>
                  <div class="review-q-sub">${escRich(q.qZh)}</div>
                  <div style="font-size:13.5px;line-height:1.55">${escRich(q.expZh)}</div>
                </div>
              `;
            }).join("")}
          </div>
        ` : ""}

        ${wrongItems.length ? `
          <div class="card">
            <h3 style="margin:0 0 12px">本场计分错题 / 未答题逐题复盘（${wrongItems.length} 题）</h3>
            ${wrongItems.map((q) => {
              const userPick = mockSession.answers[q.id] || "未作答";
              return `
                <div class="review-item" style="flex-direction:column;gap:8px">
                  <div class="q-tags">
                    <span class="tag tag-id">${esc(q.id)}</span>
                    <span class="tag tag-tricky">你的答案：${esc(userPick)} · 正确答案：${q.answer}</span>
                  </div>
                  <div class="review-q-title">${escRich(q.qEn)}</div>
                  <div class="review-q-sub">${escRich(q.qZh)}</div>
                  <div style="font-size:13.5px;line-height:1.55">${escRich(q.expZh)}</div>
                  <div class="review-core">📌 ${esc(q.corePoint)}</div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="card empty-state"><h3>计分题满分通关！无错题！</h3></div>`}
      `;
    }

    // Active Mock Session
    const q = mockSession.questions[mockSession.idx];
    const picked = mockSession.answers[q.id];
    const isFlagged = mockSession.flagged.has(q.id);
    const doneCount = Object.keys(mockSession.answers).length;
    const isBlind = !!mockSession.blind;
    const showZh = !isBlind && mockSession.lang === "bilingual";

    return `
      <div class="mock-topbar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <strong>${isBlind ? "FINRA SIE Blind Exam (80 Questions)" : esc(mockSession.title)}</strong>
          <span class="tag">${isBlind ? `Answered ${doneCount} / ${mockSession.questions.length}` : `已答 ${doneCount} / ${mockSession.questions.length}`}</span>
          <span class="tag">${isBlind ? `Flagged ${mockSession.flagged.size}` : `已标记 ${mockSession.flagged.size}`}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          ${isBlind
            ? `<span class="tag">English-Only Blind Mode</span>`
            : `<button class="btn btn-secondary btn-sm" id="mockToggleLangBtn">${showZh ? "切回全英考场" : "显示中文辅助"}</button>`}
          <span class="timer-badge ${mockSession.secondsLeft <= 300 ? "urgent" : ""}" id="mockTimerDisplay">${formatClock(mockSession.secondsLeft)}</span>
          <button class="btn btn-primary btn-sm" id="submitMockBtn">${isBlind ? "Submit Exam" : "交卷评分"}</button>
        </div>
      </div>

      <div class="practice-layout">
        <article class="card question-card">
          <div class="q-meta">
            <div class="q-tags">
              <span class="tag tag-id">${isBlind ? `Question ${mockSession.idx + 1} of ${mockSession.questions.length}` : `第 ${mockSession.idx + 1} / ${mockSession.questions.length} 题`}</span>
              ${isBlind ? "" : `<span class="tag">S${q.section}</span>`}
            </div>
            <button class="btn ${isFlagged ? "btn-danger" : "btn-secondary"} btn-sm" id="mockFlagBtn">${isFlagged ? (isBlind ? "⚑ Marked for Review" : "⚑ 已标记复查") : (isBlind ? "⚐ Mark for Review" : "⚐ 标记复查")}</button>
          </div>

          <h2 class="q-stem-en">${escRich(q.qEn)}</h2>
          ${showZh ? `<p class="q-stem-zh">${escRich(q.qZh)}</p>` : ""}

          <div class="options-list">
            ${q.options.map((opt) => `
              <button class="option-item ${picked === opt.key ? "selected" : ""}" data-mock-opt="${opt.key}">
                <span class="opt-key">${opt.key}</span>
                <div class="opt-body">
                  <div class="opt-en">${esc(opt.en)}</div>
                  ${showZh ? `<div class="opt-zh">${esc(opt.zh)}</div>` : ""}
                </div>
              </button>
            `).join("")}
          </div>

          <div class="q-nav-bar">
            <button class="btn btn-secondary" id="mockPrevBtn" ${mockSession.idx === 0 ? "disabled" : ""}>${isBlind ? "← Previous" : "← 上一题"}</button>
            <button class="btn btn-ghost btn-sm" id="mockAbortBtn">${isBlind ? "End Without Saving" : "放弃本次模考"}</button>
            <button class="btn btn-primary" id="mockNextBtn" ${mockSession.idx >= mockSession.questions.length - 1 ? "disabled" : ""}>${isBlind ? "Next →" : "下一题 →"}</button>
          </div>
        </article>

        <aside class="card palette-card">
          <div class="palette-title">
            <span>${isBlind ? "Item Map" : "答题卡"}</span>
            <span>${doneCount}/${mockSession.questions.length}</span>
          </div>
          <div class="palette-grid ${mockSession.questions.length >= 75 ? "compact" : ""}">
            ${mockSession.questions.map((item, idx) => {
              const cls = [
                "pal-dot",
                idx === mockSession.idx ? "current" : "",
                mockSession.answers[item.id] ? "answered" : "",
                mockSession.flagged.has(item.id) ? "flagged" : ""
              ].filter(Boolean).join(" ");
              return `<button class="${cls}" data-mock-jump="${idx}">${idx + 1}</button>`;
            }).join("")}
          </div>
          <div class="palette-legend">
            <span>${isBlind ? "Blue = Answered" : "蓝=已选"}</span>
            <span>${isBlind ? "Amber = Flagged" : "黄点=Flag"}</span>
            <span>${isBlind ? "Gray = Unanswered" : "灰=未答"}</span>
          </div>
        </aside>
      </div>
    `;
  }

  function renderReview() {
    const ids = reviewTab === "wrong" ? state.wrongBank : state.bookmarks;
    const list = ids.map((id) => savedQuestion(id)).filter(Boolean);

    const body = list.length
      ? list.map((q) => {
          const sec = sectionInfo(q.section);
          return `
            <div class="review-item">
              <div class="review-item-main">
                <div class="q-tags">
                  <span class="tag tag-id">${esc(q.id)}</span>
                  <span class="tag" style="color:${sec.color};font-weight:700">${sec.code} ${esc(sec.titleZh)}</span>
                  <span class="tag">答案：${q.answer}</span>
                </div>
                <div class="review-q-title">${escRich(q.qZh)}</div>
                <div class="review-q-sub">${escRich(q.qEn)}</div>
                <div class="review-core">📌 ${esc(q.corePoint)}</div>
              </div>
              <div class="btn-group" style="flex-direction:column;align-items:flex-end">
                <button class="btn btn-primary btn-sm" data-open-q="${esc(q.id)}">重做</button>
                <button class="btn btn-ghost btn-sm" data-remove-q="${esc(q.id)}">${reviewTab === "wrong" ? "移除" : "取消收藏"}</button>
              </div>
            </div>
          `;
        }).join("")
      : `<div class="card empty-state">
          <h3>${reviewTab === "wrong" ? "太棒了！错题本目前是空的" : "收藏夹还没有题目"}</h3>
          <p>${reviewTab === "wrong" ? "刷题或模考中答错的题目会自动收录到这里。" : "刷题时点击「收藏」或按快捷键 F 即可加入。"}</p>
          <button class="btn btn-primary" id="reviewGoPractice">去刷题</button>
        </div>`;

    return `
      <div class="section-header">
        <div>
          <h1 class="page-title">错题本与收藏夹</h1>
          <p class="page-sub">考前最后一轮聚焦攻克这里的题目，提分最快！</p>
        </div>
        <div class="btn-group">
          ${reviewTab === "wrong" && list.length ? `<button class="btn btn-secondary btn-sm" id="practiceAllWrongBtn">集中重刷全部错题</button>` : ""}
          ${reviewTab === "wrong" && list.length ? `<button class="btn btn-danger btn-sm" id="clearWrongBtn">清空错题本</button>` : ""}
        </div>
      </div>

      <div class="review-tabs">
        <button class="chip-tab ${reviewTab === "wrong" ? "active" : ""}" data-rtab="wrong">错题本 (${state.wrongBank.length})</button>
        <button class="chip-tab ${reviewTab === "bookmark" ? "active" : ""}" data-rtab="bookmark">收藏夹 (${state.bookmarks.length})</button>
      </div>

      ${body}
    `;
  }

  const VISUAL_SECTIONS = [
    { id: "S1", label: "S1 资本市场", weight: "16%", desc: "宏观经济、发行与交易市场、监管法案与投资者保护" },
    { id: "S2", label: "S2 产品与风险", weight: "44%", desc: "股票、债券、基金、ETF/ETN、期权与年金核心对比" },
    { id: "S3", label: "S3 交易与账户", weight: "31%", desc: "账户类型、授权、Margin/Reg T、订单与违禁红线" },
    { id: "S4", label: "S4 监管框架", weight: "9%", desc: "从业注册 U4/U5、继续教育、仲裁与调解" }
  ];

  const VISUAL_CARDS = [
    // S1 资本市场 (13)
    {
      id: "primary-vs-secondary-market",
      section: "S1",
      title: "一级市场 vs 二级市场（+Broker/Dealer）",
      tag: "市场结构 · S1",
      img: "images/primary-vs-secondary-market.svg",
      summary: "一级 IPO/APO 包销 vs 代销（AON 托管）；二级 Auction vs Dealer、第三 OTC 与第四 ECN；Broker 佣金 vs Dealer 价差。"
    },
    {
      id: "fed-monetary-vs-fiscal",
      section: "S1",
      title: "货币政策（Fed）vs 财政政策（政府）",
      tag: "宏观经济 · S1",
      img: "images/fed-monetary-vs-fiscal.svg",
      summary: "货币归 Fed（OMO 买放卖收、贴现率/IORB、准备金率 2020 起为 0%、Reg T）；财政归国会和总统（税收与支出扩张/紧缩）。"
    },
    {
      id: "four-interest-rates",
      section: "S1",
      title: "利率 4 兄弟（Discount / Fed Funds / Prime / Call）",
      tag: "利率基准 · S1",
      img: "images/four-interest-rates.svg",
      summary: "4 个传统利率中贴现率由 FRB 直接设定（理事会另定 IORB）；联邦基金利率银行间隔夜拆借、波动最剧烈；Call 管 Margin 融资。"
    },
    {
      id: "economic-cycle-indicators",
      section: "S1",
      title: "经济周期与三大宏观指标",
      tag: "宏观经济 · S1",
      img: "images/economic-cycle-indicators.svg",
      summary: "扩张/顶峰/收缩/谷底；标普 500 与初请失业金领先，GDP 同步，失业率滞后；实际 GDP 连跌 2 季是经验法则（官方由 NBER 判定）。"
    },
    {
      id: "act-1933-vs-1934",
      section: "S1",
      title: "1933 法案 vs 1934 法案",
      tag: "监管法规 · S1/S4",
      img: "images/act-1933-vs-1934.svg",
      summary: "33 年 Paper Act 管新股发行与招股书（冷静期至少 20 天，SEC 只审披露不背书）；34 年 People Act 建 SEC 管二级与反欺诈。"
    },
    {
      id: "sipc-vs-fdic",
      section: "S1",
      title: "SIPC vs FDIC（两大兜底保险）",
      tag: "市场保护 · S1",
      img: "images/sipc-vs-fdic.svg",
      summary: "SIPC 保券商倒闭 $500K（含 $250K 现金，现金+保证金合并按净权益算，含 MMF 不保亏损/现货加密）；FDIC 保银行存款 $250K。"
    },
    {
      id: "regulators-and-platforms",
      section: "S1",
      title: "核心监管机构 & 4 大查询平台",
      tag: "监管体系 · S1",
      img: "images/regulators-and-platforms.svg",
      summary: "SEC/FINRA/MSRB（由 FINRA/SEC/银行监管执法）/OCC/DTCC/NASAA 速辨；TRACE 查公司债、EMMA 查市政债、EDGAR 查财报、BrokerCheck 查人。"
    },
    {
      id: "exempt-offerings-rule144",
      section: "S1",
      title: "豁免发行全家桶（Reg D / A+ / 147 / Reg S）",
      tag: "发行豁免 · S1",
      img: "images/exempt-offerings-rule144.svg",
      summary: "Reg D 506(b) 禁招揽限 35 老练非合格 vs 506(c) 全员核验；Reg A+ ($20M/$75M)；Rule 147/147A 本州 80% 三选一；Reg S 限非美国人士。"
    },
    {
      id: "rule144-144a-restricted",
      section: "S1",
      title: "Rule 144 受限股与控制股 · Rule 144A（QIB）",
      tag: "发行豁免 · S1",
      img: "images/rule144-144a-restricted.svg",
      summary: "受限股看来源，控制股看卖方身份，两者可重叠。关联人公开买入的非受限股无持有期，仍有限卖条件。非关联人须现在及过去 3 个月均无关联。报告义务已满 90 天的发行人，其受限股通常须持有 6 个月，非关联人持满半年未满一年还需最新公开信息。其他发行人通常须满 1 年。144A 看买方是否为 QIB。"
    },
    {
      id: "financial-statements-ratios",
      section: "S1",
      title: "财报三表与核心财务比率",
      tag: "财报分析 · S1",
      img: "images/financial-statements-ratios.svg",
      summary: "资产负债表(照片) vs 利润表(视频) vs 现金流表；营运资金、流动/速动比率、P/E；10-K 审计、10-Q 未审计、8-K 4 营业日。"
    },
    {
      id: "underwriting-process-timeline",
      section: "S1",
      title: "承销发行流程与价差构成",
      tag: "承销发行 · S1",
      img: "images/underwriting-process-timeline.svg",
      summary: "IPO 注册三阶段（冷静期至少 20 日历日可发红鲱鱼与墓碑广告）；承销团 vs 分销团；价差以 Concession 最大；绿鞋 15%、415 限 S-3/WKSI。"
    },
    {
      id: "macro-inflation-fx-bop",
      section: "S1",
      title: "通胀 · 美元强弱 · 国际收支",
      tag: "宏观经济 · S1",
      img: "images/macro-inflation-fx-bop.svg",
      summary: "CPI/PPI、Disinflation vs Deflation、滞胀；强美元利进口、弱美元利出口/ADR；资本与金融账户；凯恩斯/供应学派/货币主义。"
    },
    {
      id: "market-participants-roles",
      section: "S1",
      title: "市场参与角色（一站分清）",
      tag: "市场角色 · S1",
      img: "images/market-participants-roles.svg",
      summary: "Introducing vs Clearing、IA(Fiduciary/ABC 测试) vs BD(Reg BI)、投行信息墙、Transfer Agent(名册发息) vs Registrar(防超发)、托管行、暗池。"
    },
    // S2 产品与风险 (28)
    {
      id: "etf-vs-etn",
      section: "S2",
      title: "ETF vs ETN（真资产篮子 vs 银行欠条）",
      tag: "金融产品 · S2",
      img: "images/etf-vs-etn.jpg",
      summary: "ETF 持有隔离托管的一篮子真资产（仍承担市场/衍生品风险）；ETN 是银行无担保欠条，几乎 0 追踪误差但要扛雷曼式发行银行违约风险。"
    },
    {
      id: "fixed-vs-variable-annuity",
      section: "S2",
      title: "Fixed vs Variable Annuity（固定 vs 变额年金）",
      tag: "保险年金 · S2",
      img: "images/fixed-vs-variable-annuity.svg",
      summary: "固定非证券怕通胀；变额是证券抗通胀但高费（CDSC/M&E）自扛波动；无 FDIC/SIPC，收益无论是否满 59½ 岁均交普通税（早取加罚 10%）。"
    },
    {
      id: "annuity-advanced-1035-payout",
      section: "S2",
      title: "年金进阶（单位 · 领取方式 · 1035 交换）",
      tag: "保险年金 · S2",
      img: "images/annuity-advanced-1035-payout.svg",
      summary: "积累单位变、年金单位定；终身类 Life Only 月领最高；非合格年金 LIFO 与除外比率（本金领完 100% 应税）；AIR 案例；1035 可换 LTC 禁年金换寿险。"
    },
    {
      id: "bond-seesaw-yields",
      section: "S2",
      title: "债券价格与收益率跷跷板",
      tag: "债券核心 · S2",
      img: "images/bond-seesaw-yields.svg",
      summary: "利率与价格反向；固定票息按面值可赎回时溢价 NY>CY>YTM>YTC；含 CY 案例与 Rule 10b-10 确认单 YTW（较低收益率）披露。"
    },
    {
      id: "zero-coupon-phantom-income",
      section: "S2",
      title: "零息公司债与幽灵收入 Phantom Income",
      tag: "债券税务 · S2",
      img: "images/zero-coupon-phantom-income.svg",
      summary: "Corporate Zero-Coupon Bond 在应税账户中虽不付票息，原始发行折价（Original Issue Discount，OID）仍逐年计入普通利息收入，并增加计税成本（Accretion）。$600 发行、$1,000 到期，累计申报 $400 利息，到期按面值赎回无额外资本利得。另见 STRIPS 与 TIPS 幻影税。",
    },
    {
      id: "treasuries-comparison",
      section: "S2",
      title: "美国国债全家桶（Bill/Note/Bond/STRIPS/TIPS）",
      tag: "国债 · S2",
      img: "images/treasuries-comparison.svg",
      summary: "Bill 现行 7 档（4/6/8/13/17/26/52 周）无票息贴现买；Note 2–10 年；Bond 20/30 年；STRIPS 零息有幻影税；交联邦免州税（另配 TIPS 专卡）。"
    },
    {
      id: "tips-inflation-protected",
      section: "S2",
      title: "TIPS（通胀保值国债 · 抗通胀神器）",
      tag: "国债进阶 · S2",
      img: "images/tips-inflation-protected.svg",
      summary: "票息率固定、本金按每日 CPI 指数调整；到期享 $1,000 面值通缩保底（Deflation Floor）；年度本金增值有幻影税（宜放 IRA），仍有实际利率风险。"
    },
    {
      id: "go-vs-revenue-muni",
      section: "S2",
      title: "GO Bond vs Revenue Bond（市政债对比）",
      tag: "债券 · S2",
      img: "images/go-vs-revenue-muni.svg",
      summary: "按还款来源分：GO 靠税源信用（地方多为房产税，常需投票）；Revenue 靠项目收费契约；属地债三重免税，另有应税及 AMT 品种。"
    },
    {
      id: "muni-advanced-tey-os",
      section: "S2",
      title: "市政债进阶（TEY · OS · 特殊债）",
      tag: "市政债 · S2",
      img: "images/muni-advanced-tey-os.svg",
      summary: "TEY = 免税收益率 ÷ (1−税率)；官方声明 OS 与法律意见书；预再融资托管美债信用极高（2026 非自动 AAA）；IDR 可能触发 AMT。"
    },
    {
      id: "vrdn-able-lgip-esa",
      section: "S2",
      title: "VRDN 与市政基金证券（ABLE 2026 / LGIP / ESA）",
      tag: "市政基金 · S2",
      img: "images/vrdn-able-lgip-esa.svg",
      summary: "VRDN 利率重置+Put 稳贴面值；529A ABLE 2026 起致残年龄放宽至 46 岁前（~$20K/年、≤$100K 保 SSI）；LGIP 限地方政府；ESA $2K/18 存/30 用。"
    },
    {
      id: "bonds-advanced-curve-agency-mbs",
      section: "S2",
      title: "机构债 / MBS / CMO 与应计利息（Flat）",
      tag: "固定收益 · S2",
      img: "images/bonds-advanced-curve-agency-mbs.svg",
      summary: "GNMA 政府直保 vs FNMA/FHLMC 全应税 vs FHLB/FFCB 半年付息免州税；CMO（PAC 最稳/Companion/Z）；提前还贷风险；30/360 vs Actual/Actual 与 Flat 交易。"
    },
    {
      id: "yield-curve-inverted-vivid",
      section: "S2",
      title: "为什么「收益率曲线倒挂」预示衰退？",
      tag: "宏观/债券 · S2",
      img: "images/yield-curve-inverted-vivid.svg",
      summary: "加息推高短端 + 市场预期未来降息疯抢长债压低长端 = 短>长倒挂，历史上常预示经济放缓或衰退。"
    },
    {
      id: "corporate-debt-seniority",
      section: "S2",
      title: "公司债类型与破产清偿顺位",
      tag: "公司债 · S2",
      img: "images/corporate-debt-seniority.svg",
      summary: "证券持有人顺位 Secured → Debenture → Subordinated → 优先股 → 普通股（行政费/税款/欠薪优先）；可转/可赎回/可回售/收益债（Trades Flat）。"
    },
    {
      id: "bond-ratings-ig-vs-junk",
      section: "S2",
      title: "债券信用评级与「垃圾债及格线」",
      tag: "债券评级 · S2",
      img: "images/bond-ratings-ig-vs-junk.svg",
      summary: "B 档生死线：3 个 B（BBB/Baa）守投资级底线，2 个 B（BB/Ba）及以下变垃圾债；信用评级只衡量违约风险，不衡量利率风险。"
    },
    {
      id: "common-vs-preferred-stock",
      section: "S2",
      title: "普通股 vs 优先股（权益与清算）",
      tag: "股票 · S2",
      img: "images/common-vs-preferred-stock.svg",
      summary: "普通股有投票权、有限责任、清算第 5 垫底；优先股无投票权、股息须董事会宣告不保证（企业享 50% DRD）、清算第 4 顺位。"
    },
    {
      id: "shareholder-rights-equity-terms",
      section: "S2",
      title: "股本术语、投票权与可转债平价公式",
      tag: "股票进阶 · S2",
      img: "images/shareholder-rights-equity-terms.svg",
      summary: "Authorized ≥ Issued 且 Issued − Treasury = Outstanding；法定 vs 累积投票；优先股变体；转换比率与 Bond Parity / Stock Parity 平价公式。"
    },
    {
      id: "derp-dividend-dates",
      section: "S2",
      title: "分红四日 DERP（T+1 现行）",
      tag: "股票分红 · S2",
      img: "images/derp-dividend-dates.svg",
      summary: "D→E→R→P：普通 <25% 及时通知且为营业日时 E=R 同天；≥25% 大额在 P 日后首营业日除息（Rule 11140）；附基金除息与 Cash Settlement 例外。"
    },
    {
      id: "stock-splits-rights-warrants",
      section: "S2",
      title: "Rights vs Warrants 与拆股合股",
      tag: "股票工具 · S2",
      img: "images/stock-splits-rights-warrants.svg",
      summary: "Right 短期折价防稀释，Warrant 长期溢价做促销；2-for-1 / 3-for-2 / 合股总市值不变无税；拆股需股东批准，股票股利仅需董事会。"
    },
    {
      id: "options-four-quadrants",
      section: "S2",
      title: "期权四象限（Options 盈亏与 100 股换算）",
      tag: "期权 · S2",
      img: "images/options-four-quadrants.svg",
      summary: "1 张合约 = 100 股！Call 上加、Put 下减；买方亏门票，裸卖 Call（Uncovered）是四基本单腿期权中唯一理论无限亏（区分每股 BEP 与整张 ×100）。"
    },
    {
      id: "options-mechanics-strategies",
      section: "S2",
      title: "期权机制、价值与常用策略",
      tag: "期权进阶 · S2",
      img: "images/options-mechanics-strategies.svg",
      summary: "Premium = IV + TV（含数字例）；OCC 随机→会员→随机/FIFO 客户；ODD 与 15 天未签回仅限平仓；美式 vs 欧式；四大组合策略。"
    },
    {
      id: "open-closed-uit",
      section: "S2",
      title: "开放式基金 vs 封闭式基金 vs UIT",
      tag: "投资公司 · S2",
      img: "images/open-closed-uit.svg",
      summary: "开放式随时按 NAV 申赎（只发普通股，可分 A/B/C 类）；封闭式上市交易可溢折价；UIT 篮子不调仓但份额可向发起人赎回；附 FACC。"
    },
    {
      id: "mutual-fund-abc",
      section: "S2",
      title: "共同基金 A / B / C 类份额",
      tag: "基金 · S2",
      img: "images/mutual-fund-abc.svg",
      summary: "A 大额长持享断点折扣，B 小额长持递减转 A（大额买 B 违规），C 短期持有高 12b-1（0.75% 分销+0.25% 服务）；严禁 Breakpoint Sale。"
    },
    {
      id: "mutual-fund-roa-loi-fees",
      section: "S2",
      title: "共同基金 ROA vs LOI & 费率红线",
      tag: "基金进阶 · S2",
      img: "images/mutual-fund-roa-loi-fees.svg",
      summary: "ROA 涨价算数无期限 vs LOI 13 月（回溯 90 天向前剩 10 月）；SC%=(POP−NAV)÷POP、POP=NAV÷(1−SC%)、Rule 2341 上限 8.5%。"
    },
    {
      id: "mutual-fund-operations-etf-ap",
      section: "S2",
      title: "共同基金运作、前瞻定价与 Subchapter M 管道税",
      tag: "基金运作 · S2",
      img: "images/mutual-fund-operations-etf-ap.svg",
      summary: "4 PM 前瞻定价 NAV；Rule 498 招股书/SAI 3 日；75-5-10 仅约束 75% 篮子；Subchapter M 分 ≥90% 免已分配部分企业税，无论股东持多久按基金长期利得征税。"
    },
    {
      id: "etf-ap-leveraged-active",
      section: "S2",
      title: "ETF 申赎机制（AP）、杠杆损耗与主动 ETF",
      tag: "ETF 进阶 · S2",
      img: "images/etf-ap-leveraged-active.svg",
      summary: "AP 实物申赎套利稳 NAV；ETF 盘中可融资融券更省税；2x/-1x 每日重置复利损耗（100→110→100 却净亏）仅适短线；被动 vs 主动 ETF。"
    },
    {
      id: "investment-risks-prime",
      section: "S2",
      title: "系统性风险（PRIME）vs 非系统性风险",
      tag: "投资风险 · S2",
      img: "images/investment-risks-prime.svg",
      summary: "PRIME（通胀/再投资/利率/市场 Beta/汇率）靠资产配置/Put/TIPS 应对；经营/违约/流动性/赎回/提前还贷风险可分散（注：立法风险有时具系统性）。"
    },
    {
      id: "reits-dpps-money-market",
      section: "S2",
      title: "REITs vs DPPs vs 货币市场工具",
      tag: "另类与现金 · S2",
      img: "images/reits-dpps-money-market.svg",
      summary: "REITs 分红≥90%/房产资产与收入≥75% 不传亏损；DPP 用 K-1 被动亏损抵被动盈利；商业票据无担保 ≤270 天免注册；Negotiable CD 有 FDIC、货币基金无。"
    },
    {
      id: "hedge-fund-pe-reit-tiers",
      section: "S2",
      title: "对冲基金 vs 私募股权 + 三类 REIT 流动性",
      tag: "另类投资 · S2",
      img: "images/hedge-fund-pe-reit-tiers.svg",
      summary: "对冲（杠杆/卖空/1–2 年锁+Gate）vs PE（非上市/7–10 年锁/Capital Call），经典 2%+20% 费；REIT 分上市、公开非上市、私募三档流动性。"
    },
    // S3 交易与账户 (19)
    {
      id: "jtwros-vs-tic",
      section: "S3",
      title: "JTWROS vs TIC（联名账户对比）",
      tag: "账户类型 · S3",
      img: "images/jtwros-vs-tic.jpg",
      summary: "WROS 均分且去世自动归生还者（绕开遗嘱认证 Probate，但不免联邦遗产税 Estate Tax）；TIC 比例自由，去世归死者遗产。"
    },
    {
      id: "accounts-types-kyc-suitability",
      section: "S3",
      title: "账户类型全家桶 & 适当性 2111",
      tag: "开户合规 · S3",
      img: "images/accounts-types-kyc-suitability.svg",
      summary: "公司决议/合伙/信托/遗产/TOD（适用于个人与 JTWROS）；受托账户禁混放与无授权投机；Rule 2111.08（零售归 Reg BI，2111 主管机构/非零售）。"
    },
    {
      id: "limited-vs-full-poa",
      section: "S3",
      title: "Limited POA vs Full POA（授权书对比）",
      tag: "账户授权 · S3",
      img: "images/limited-vs-full-poa.svg",
      summary: "须书面授权：Limited 只下单不取钱，Full 下单+取钱，均不可代改受益人；Durable 失能有效，人一去世全部 POA 自动作废。"
    },
    {
      id: "traditional-vs-roth-ira",
      section: "S3",
      title: "Traditional IRA vs Roth IRA（退休账户税务）",
      tag: "退休账户 · S3",
      img: "images/traditional-vs-roth-ira.svg",
      summary: "传统 RMD 73/75 岁（首年可延至次年 4/1，漏取罚 25%/10%）；Roth 生前无 RMD，盈利免税看 5 年+4 条件；配偶 IRA；IRA 间接滚存每滚动 12 月限 1 次。"
    },
    {
      id: "retirement-401k-ira-annuity",
      section: "S3",
      title: "美国退休计划全家桶（401k / DB / DC / SEP）",
      tag: "退休计划 · S3",
      img: "images/retirement-401k-ira-annuity.svg",
      summary: "401(k)/403(b)、DB vs DC、SEP vs SIMPLE；Qualified(ERISA) vs Non-Qualified；IRA → IRA 间接转存（Indirect Rollover）通常限 60 个自然日，所有 IRA 合计每 12 个月 1 次。机构直转（Trustee-to-Trustee Transfer）不限次、不预扣。401(k) → IRA 和 Roth Conversion 不受次数限制。401(k) 可转存款项付给本人通常预扣应税部分的 20%，直接滚存不预扣。"
    },
    {
      id: "fee-based-vs-commission-457b",
      section: "S3",
      title: "Fee-Based vs Commission（反向刷佣）+ 457(b)",
      tag: "账户与退休 · S3",
      img: "images/fee-based-vs-commission-457b.svg",
      summary: "Reg BI 选户看交易频率、服务需求和总成本。长期持有且无需持续建议，按次付佣通常更省，但可能另有账户费。交易少却持续收费、未提供相应服务，才需警惕 Reverse Churning。为赚佣金而过度交易则是 Churning。政府 457(b) 离职早取免 10% 罚金，非政府 457(b) 面临雇主债权人风险且不可直转 IRA。"
    },
    {
      id: "ugma-utma-vs-529",
      section: "S3",
      title: "UGMA/UTMA vs 529（教育与托管 · 2026）",
      tag: "家庭账户 · S3",
      img: "images/ugma-utma-vs-529.svg",
      summary: "UGMA/UTMA 不可撤销成年归娃；529 家长掌控可换受益人，2026 起 K-12 合格支出上限提至 $20,000/年，满 15 年可限量转 Roth（终身 $35,000）。"
    },
    {
      id: "cash-vs-margin-reg-t",
      section: "S3",
      title: "现金账户 vs 保证金账户（Reg T）",
      tag: "账户与杠杆 · S3",
      img: "images/cash-vs-margin-reg-t.svg",
      summary: "现金 T+1 交收、Reg T T+3 付款宽限（Freeriding 90 天须备足已结算现金）；空账户首次买可融资普通股（无额外要求），初始保证金按 Reg T 和 FINRA 4210 分三档：不超过 $2,000 付全款，超过 $2,000 但不足 $4,000 存 $2,000，$4,000 及以上存 50%。Credit/Hypothecation 必签、Loan Consent 可选。"
    },
    {
      id: "margin-calculations-short-selling",
      section: "S3",
      title: "多头保证金计算、SMA 与 PDT 新旧制",
      tag: "保证金 · S3",
      img: "images/margin-calculations-short-selling.svg",
      summary: "空账户首次买可融资普通股（无额外要求），初始保证金按 Reg T 和 FINRA 4210 分三档：不超过 $2,000 付全款，超过 $2,000 但不足 $4,000 存 $2,000，$4,000 及以上存 50%。买 $3,600 须存 $2,000，可借 $1,600。LMV−DR=Equity，按 25% 维持要求，追保线 LMV=DR÷0.75。买 $10,000 借 $5,000，市值跌至 $6,000 时，补交现金（Maintenance Call）= 最低权益 $1,500 − 实际权益 $1,000 = $500；SMA 1:2 买力且市价跌不自动冲减；140% 再质押；FINRA 26-10 PDT 新旧制过渡。"
    },
    {
      id: "short-selling-profit",
      section: "S3",
      title: "卖空入门 · 股价涨跌与盈亏",
      tag: "卖空盈亏 · S3",
      img: "images/short-selling-profit.svg",
      summary: "卖空看跌（Bearish）。保证金账户借股卖出，再买回归还。盈亏＝（卖价－回补价）× 股数，忽略费用和股息。股价归零时利润最大，亏损理论上无限。卖空者向出借人补偿股息，可用市价上方的 Buy Stop 控制风险。"
    },
    {
      id: "short-selling-4210-sho",
      section: "S3",
      title: "卖空机制、Rule 4210 空头保证金与 Reg SHO",
      tag: "卖空规则 · S3",
      img: "images/short-selling-4210-sho.svg",
      summary: "空头 150% Rule（无 <$2K 豁免）；Rule 4210 分档（≥$5 取 max($5, 30%)，<$5 取 max($2.50, 100%)）；Reg SHO 203(b) 接单前确认券源并留档。普通美股卖空交收失败，Rule 204 通常要求清算参与者最迟在 T+2 开盘时买入或借入补券。"
    },
    {
      id: "orders-types-slobs-bliss",
      section: "S3",
      title: "挂单位置 SLoBS / BLiSS 与四大订单",
      tag: "交易订单 · S3",
      img: "images/orders-types-slobs-bliss.svg",
      summary: "现价 $50 上方 SLoBS（$55 Sell Limit/Buy Stop），下方 BLiSS（$45 Buy Limit/Sell Stop）；Rule 5330 OBaLoSS 除息调价、DNR vs DNI、合股自动撤单。"
    },
    {
      id: "order-tif-nbbo-circuit-breakers",
      section: "S3",
      title: "订单有效期、NBBO 报价与熔断",
      tag: "交易执行 · S3",
      img: "images/order-tif-nbbo-circuit-breakers.svg",
      summary: "1,000 vs 600 案例秒懂 FOK/IOC/AON；NBBO 案例与 2025-11 SEC 分层 Round Lot（100/40/10/1）；标普熔断 7%/13%/20%（3:25 PM 止）+ LULD 5 分钟。"
    },
    {
      id: "settlement-corporate-actions-adr",
      section: "S3",
      title: "交收周期、公司行动与 ADR",
      tag: "交收与行动 · S3",
      img: "images/settlement-corporate-actions-adr.svg",
      summary: "常规 T+1、Reg T 付款 T+3；要约 ≥20 营业日（变动自通知起再开 ≥10 日，2026 SEC 有豁免令）；Merger 需投票 vs Spin-off 仅需董事会且常免税；ADR 怕汇率。"
    },
    {
      id: "prohibited-activities",
      section: "S3",
      title: "7 种交易违规行为速辨",
      tag: "合规红线 · S3",
      img: "images/prohibited-activities.svg",
      summary: "Churning 刷佣、Front Running（5270）利用大宗交易的重大非公开信息抢跑、Manning Rule（5320）客户订单优先：同股同向，自营价满足客户单时须立即按自营价或更优价成交相应数量、Freeriding 冻 90 天、Selling Away 卖飞单、Breakpoint Sale 卡折扣、Insider Trading（信义违背+私利+知情，民事最高罚 3 倍）。"
    },
    {
      id: "prohibited-advanced-sho-penny",
      section: "S3",
      title: "高危违规补集（伪造签字 · 私聊 · 低价股 15g-9）",
      tag: "合规补集 · S3",
      img: "images/prohibited-advanced-sho-penny.svg",
      summary: "客户同意也禁代签与预签空白表；严禁个人微信/短信谈业务；低价股 <$5 非主板（Established Customer 满 1 年或 3 只不同发行人）；Spoofing/Marking/Backing Away。"
    },
    {
      id: "aml-bsa-ctr-sar",
      section: "S3",
      title: "反洗钱 AML / BSA 核心流程",
      tag: "反洗钱 · S3",
      img: "images/aml-bsa-ctr-sar.svg",
      summary: "P-L-I 三阶段；CTR 单日同人同方向纯现金 >$10K 15 日历日报；SAR 可疑 ≥$5K 30 天报绝不漏风；OFAC 排误报后冻结 10 营业日报；AML 测试年 1 次（例外 2 年）。"
    },
    {
      id: "communications-rule-2210",
      section: "S3",
      title: "客户沟通分类（Rule 2210）& 招股书交付",
      tag: "客户沟通 · S3",
      img: "images/communications-rule-2210.svg",
      summary: "30 天 ≤25 零售 Correspondence、>25 Retail（社交媒体静态批/互动免事前批）；机构含银行/险企/投顾/基金/≥$50M；招股书 25/90/40/0；TCPA 内部 DNC 30 天执行。"
    },
    {
      id: "investment-tax-pairs",
      section: "S3",
      title: "投资税务四大易混对",
      tag: "税务基础 · S3",
      img: "images/investment-tax-pairs.svg",
      summary: "赠与 Gift 沿用原成本（Carryover Basis）时承接持有期。双重成本 Dual Basis：赠与时跌价，按原成本算盈利，按赠与日市价算亏损，卖价居中无盈亏。继承 Inherited 通常按身故日市价重置（Step-Up / Step-Down），盈亏算长期；卖股 FIFO vs 年金 LIFO；Wash Sale 61 天窗口（含 Call/可转债/IRA）；年抵 $3K。"
    },
    {
      id: "discretionary-3a",
      section: "S3",
      title: "全权委托 · 3A 还是 Time / Price？",
      tag: "客户指令 · S3",
      img: "images/discretionary-3a.svg",
      summary: "客户让经纪人决定 Asset、Action、Amount 中任何一项，都需事先书面授权及券商书面接受账户。只定时间或价格，默认至当天营业结束，普通零售客户跨日须签名并注明日期的明确书面指示。"
    },
    {
      id: "discretionary-regbi-seniors",
      section: "S3",
      title: "全权 3A vs Time/Price & 客户保护",
      tag: "合规保护 · S3",
      img: "images/discretionary-regbi-seniors.svg",
      summary: "动 3A 须客户事先书面授权、券商书面接受账户。只定时间或价格默认当天有效，普通零售客户跨日须明确书面指示并签名、注明日期；Reg BI：向零售客户作证券推荐（含账户类型）时，客户利益优先。D-C-C-C（披露、勤勉、利益冲突、合规）。仅披露冲突不够，须考虑成本但不必选最低费用产品，规则本身不要求持续监控账户；Trusted Contact 拒填仍可开户且无交易权；Rule 2165 暂缓符合条件可按 15+10+30 营业日延长，须在 2 个营业日内口头或书面通知相关方并说明原因（有例外）。"
    },
    // S4 监管框架 (4)
    {
      id: "u4-u5-arbitration-mediation",
      section: "S4",
      title: "从业注册 U4/U5 与仲裁 vs 调解",
      tag: "监管框架 · S4",
      img: "images/u4-u5-arbitration-mediation.svg",
      summary: "U4 常规 30 天/法定禁业 10 营业日，Rule 3110(e) 30 天背调；U5 30 天同步副本；2026 送礼 $300（球票例）；仲裁终局 30 天赔付/≤$50K 书审/6 年时效。"
    },
    {
      id: "sd-vs-u4",
      section: "S4",
      title: "法定失格 SD 与 Form U4 披露",
      tag: "监管框架 · S4",
      img: "images/sd-vs-u4.svg",
      summary: "Statutory Disqualification：任何重罪或法定特定轻罪自定罪日起算 10 年。U4 刑事问题问曾经（EVER），个人破产问近 10 年。仅被指控或破产本身不导致失格。"
    },
    {
      id: "employee-rules-oba-pst-records",
      section: "S4",
      title: "员工行为红线与档案保存（S4）",
      tag: "员工合规 · S4",
      img: "images/employee-rules-oba-pst-records.svg?v=50",
      summary: "OBA 与 PST 均须事先书面通知。无报酬 PST 须由券商及时书面确认收到（Acknowledgment），可附条件。已获或可能获得销售报酬（含介绍费、股票、期权、相关费用报销）须事先获书面批准（Approval），券商须入账并监督。未经批准私下销售可能构成卖飞单（Selling Away）。5130/5131；G-37 Pay-to-Play：MFP 有权投给该候选人时，每次选举累计 ≤$250 可享豁免，初选与大选分开算。超额捐款，或无投票权时仅捐 $1，均可能触发所在券商对该发行人的 2 年协商承销禁令，竞争性投标不受限。Negotiated Underwriting vs Competitive Bidding；2341 非现金报酬；档案 3-4-6-终身：业务邮件、广告、订单 Order Ticket 和确认单 3 年，FINRA 书面投诉 4 年，MSRB 市政证券投诉、交易流水 Blotter、总账和客户分类账 6 年。公司章程、会议记录簿 Minute Books、股票证书登记簿 Stock Certificate Books、Form BD 终身保存。U4/U5 离职后 3 年，WORM/审计轨迹。"
    },
    {
      id: "s4-enforcement-supervision",
      section: "S4",
      title: "FINRA 调查与纪律程序、MQP 与监督",
      tag: "纪律监督 · S4",
      img: "images/s4-enforcement-supervision.svg?v=48",
      summary: "Rule 8210：FINRA 无政府传票权（Subpoena Power），会员公司和关联人员仍须按要求提供记录及证词。拒绝配合本身违规，可被暂停或永久禁业。注册终止后通常保留 2 年管辖权，可追查在职期间的行为。个人禁业 Bar，开除公司会员资格 Expulsion。调查→听证/AWC（既不承认也不否认）→NAC(25 天)→SEC(30 天)；MQP 延 5 年；OSJ 年检/非 OSJ 3 年检；Rule 4530 $15K/$25K 30 天报（U4/U5 已报免重报）。"
    }
  ];

  function toggleMasteredCard(id) {
    const i = state.masteredCards.indexOf(id);
    if (i >= 0) state.masteredCards.splice(i, 1);
    else state.masteredCards.push(id);
    saveState();
    return i < 0;
  }

  function openImageLightbox(cardList, startIndex) {
    if (!Array.isArray(cardList) || !cardList.length) return;
    document.getElementById("visualLightbox")?.remove();
    let idx = Math.max(0, Math.min(startIndex, cardList.length - 1));
    let touchStartX = 0;
    let touchStartY = 0;
    let lastTapTs = 0;
    let isRotated = false;
    let isZoomed = false;

    document.body.classList.add("modal-open");
    const el = document.createElement("div");
    el.id = "visualLightbox";
    el.className = "visual-lightbox";

    const renderContent = () => {
      const c = cardList[idx];
      const isDone = state.masteredCards.includes(c.id);
      const hasMany = cardList.length > 1;
      el.classList.toggle("is-rotated", isRotated);
      el.classList.toggle("is-zoomed", isZoomed);
      el.innerHTML = `
        <button type="button" class="visual-lightbox-close" aria-label="关闭大图">✕</button>
        <button type="button" class="visual-lightbox-rotate ${isRotated ? "active" : ""}" data-vlb-action="rotate" aria-label="横屏旋转图卡">${isRotated ? "↩ 竖看" : "🔄 横屏看"}</button>
        ${hasMany ? `<button type="button" class="visual-lightbox-nav prev" aria-label="上一张">‹</button>` : ""}
        ${hasMany ? `<button type="button" class="visual-lightbox-nav next" aria-label="下一张">›</button>` : ""}
        <div class="visual-lightbox-stage">
          <img src="${esc(c.img)}" alt="${esc(c.title)}" />
        </div>
        <div class="visual-lightbox-footer">
          <div class="visual-lightbox-meta">
            <span class="visual-lightbox-counter">${idx + 1} / ${cardList.length}</span>
            <span class="visual-lightbox-tag">${esc(c.tag)}</span>
            <strong>${esc(c.title)}</strong>
          </div>
          <div class="visual-lightbox-summary">${esc(c.summary)}</div>
          <div class="visual-lightbox-actions">
            <button type="button" class="vlb-btn ${isDone ? "done" : ""}" data-vlb-action="master">
              ${isDone ? "✅ 已掌握" : "☆ 标记已掌握"}
            </button>
            <button type="button" class="vlb-btn" data-vlb-action="rotate">${isRotated ? "↩ 还原竖屏" : "🔄 横屏旋转"}</button>
            <button type="button" class="vlb-btn" data-vlb-action="zoom">${isZoomed ? "🔍 还原 1x" : "🔍 放大 2x"}</button>
            <button type="button" class="vlb-btn" data-vlb-action="copy">📋 复制摘要</button>
            <a class="vlb-btn" href="${esc(c.img)}" download>⬇ 下载图卡</a>
          </div>
          <div class="visual-lightbox-hint">快捷键：← / → 切换 · R 旋转 · ESC 关闭 · 手机双击放大 / 左右滑动切换</div>
        </div>
      `;
    };

    const go = (delta) => {
      if (cardList.length <= 1) return;
      isZoomed = false;
      idx = (idx + delta + cardList.length) % cardList.length;
      renderContent();
    };

    const close = () => {
      document.body.classList.remove("modal-open");
      el.remove();
      document.removeEventListener("keydown", onKey);
      render(); // sync mastered badges in grid
    };

    const onKey = (ev) => {
      if (ev.key === "Escape") close();
      else if (ev.key === "ArrowLeft") go(-1);
      else if (ev.key === "ArrowRight") go(1);
      else if (ev.key === "r" || ev.key === "R") { isRotated = !isRotated; isZoomed = false; renderContent(); }
    };

    el.addEventListener("click", (ev) => {
      if (ev.target === el || ev.target.closest(".visual-lightbox-close")) { close(); return; }
      if (ev.target.closest(".visual-lightbox-nav.prev")) { go(-1); return; }
      if (ev.target.closest(".visual-lightbox-nav.next")) { go(1); return; }
      const actionBtn = ev.target.closest("[data-vlb-action]");
      if (actionBtn) {
        const c = cardList[idx];
        if (actionBtn.dataset.vlbAction === "rotate") {
          isRotated = !isRotated;
          isZoomed = false;
          renderContent();
        } else if (actionBtn.dataset.vlbAction === "zoom") {
          isZoomed = !isZoomed;
          renderContent();
        } else if (actionBtn.dataset.vlbAction === "master") {
          const added = toggleMasteredCard(c.id);
          showToast(added ? "已标记为已掌握 ✅" : "已取消已掌握标记");
          renderContent();
        } else if (actionBtn.dataset.vlbAction === "copy") {
          const text = `【${c.title}】(${c.tag})\n${c.summary}`;
          navigator.clipboard?.writeText(text).then(() => showToast("摘要已复制到剪贴板 📋")).catch(() => showToast("复制失败，请手动选中"));
        }
      }
    });

    el.addEventListener("dblclick", (ev) => {
      if (ev.target.tagName === "IMG") {
        isZoomed = !isZoomed;
        renderContent();
      }
    });

    el.addEventListener("touchstart", (ev) => {
      touchStartX = ev.changedTouches[0]?.screenX || 0;
      touchStartY = ev.changedTouches[0]?.screenY || 0;
    }, { passive: true });
    el.addEventListener("touchend", (ev) => {
      const dx = (ev.changedTouches[0]?.screenX || 0) - touchStartX;
      const dy = (ev.changedTouches[0]?.screenY || 0) - touchStartY;
      // Double-tap on image to toggle 2x zoom
      if (ev.target.tagName === "IMG" && Math.abs(dx) < 12 && Math.abs(dy) < 12) {
        const now = Date.now();
        if (now - lastTapTs < 280) {
          isZoomed = !isZoomed;
          renderContent();
          lastTapTs = 0;
          return;
        }
        lastTapTs = now;
        return;
      }
      if (isZoomed) return; // allow panning when zoomed
      if (isRotated && Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx)) {
        go(dy < 0 ? 1 : -1);
      } else if (Math.abs(dx) > 48 && Math.abs(dx) >= Math.abs(dy)) {
        go(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    document.addEventListener("keydown", onKey);
    document.body.appendChild(el);
    renderContent();
  }

  function renderVisualCardItem(c, indexInList) {
    const isDone = state.masteredCards.includes(c.id);
    return `
      <article class="visual-card ${isDone ? "is-mastered" : ""}">
        <div class="visual-card-img-wrap" data-zoom-idx="${indexInList}" role="button" tabindex="0" aria-label="点击放大查看 ${esc(c.title)}">
          <img src="${esc(c.img)}" alt="${esc(c.title)}" loading="lazy" />
          <span class="visual-card-zoom-hint">点击放大 · 可切换</span>
        </div>
        <div class="visual-card-body">
          <div class="visual-card-head">
            <div class="visual-card-title">${esc(c.title)}</div>
            <span class="visual-card-tag">${esc(c.tag)}</span>
          </div>
          <div class="visual-card-summary">${esc(c.summary)}</div>
          <div class="visual-card-foot">
            <button type="button" class="visual-mini-btn ${isDone ? "done" : ""}" data-master-card="${esc(c.id)}">
              ${isDone ? "✅ 已掌握" : "☆ 标记掌握"}
            </button>
            <a class="visual-mini-btn" href="${esc(c.img)}" download>⬇ 下载</a>
          </div>
        </div>
      </article>
    `;
  }

  const PROCTOR_STAGES = [
    {
      title: "阶段 1：开场与音视频测试",
      desc: "先接入的可能是签到核验员（Readiness Agent），正式监考可能是另一人",
      lines: [
        { en: "Hello, I am your readiness agent today. Can you hear me clearly?", zh: "你好，我是你今天的考前核验员。你能听清我说话吗？", kw: "hear clearly", action: "点头并回答 Yes, I can hear you clearly.", tip: "先接入的可能是 Readiness Agent，之后再转交正式监考。" },
        { en: "Am I comfortable communicating with you? Are you willing to let me check the environment for you?", zh: "沟通是否顺畅？是否同意我为你检查考试环境？", kw: "willing to check / chat yes", action: "必须在 Chat 框里打字输入 \"yes\"，不要只靠开口说话。", tip: "仅嘴巴说 Yes 不会进入下一步，一定要在聊天框输入文字！" },
        { en: "Can you please make sure your camera, microphone, and speakers are turned on?", zh: "请确认你的摄像头、麦克风和扬声器都已开启。", kw: "camera / speakers", action: "确认音视频正常，注意不能用手机充当摄像头。", tip: "答：Yes, they are on. 右侧正式考试按钮 \"Take my exam\" 约在考前 45 分钟开放。" },
        { en: "Please close all other applications and browser windows on your computer.", zh: "请关闭电脑上所有其他应用程序和浏览器窗口。", kw: "close applications", action: "彻底退出微信、聊天、翻译、远程协助、公司代理及 VPN 工具。", tip: "ProProctor 与 VPN/公司防火墙代理不兼容，否则易报 Unable to Connect the Exam。" }
      ]
    },
    {
      title: "阶段 2：身份核验与系统自拍（姓名 · 证件 · 邮箱地址）",
      desc: "可能先由电脑引导你自行拍摄本人照和证件照，再连线核验员确认",
      lines: [
        { en: "Can you please state your full legal name and spell your last name?", zh: "请说出你的法定全名，并拼写一下你的姓氏。", kw: "last name / spell", action: "先拆清姓（Family/Last）和名（Given/First），再逐字母拼写。", tip: "例（WANG XIAOYU）：My family name is Wang, W-A-N-G. My given name is Xiaoyu, X-I-A-O-Y-U." },
        { en: "What type of ID are you using today, and is it valid and unexpired?", zh: "你今天使用的是哪种证件？它在有效期内吗？", kw: "type of ID / unexpired", action: "出示政府签发、未过期、带本人照片和签名的原件。", tip: "大陆居民身份证法定项目无本人签名，单独使用有拒考风险，优先用有效护照！" },
        { en: "What do you like me to call you? Where is your ID from, and what is its expiration date?", zh: "你想让我怎么称呼你？证件签发地和过期日期是什么？", kw: "call you / expiration date", action: "报出英文名/拼音名、签发国（China）及护照有效期。", tip: "提前把过期日期英文读法备好，例：It expires on March 15, 2032." },
        { en: "Can you shake your ID slightly?", zh: "请拿住证件边缘轻轻甩动一下。", kw: "shake your ID", action: "捏住护照封面或卡片边缘轻甩，证明没有夹带小抄纸条。", tip: "非常高频的实操动作！" },
        { en: "What device are you using—laptop or desktop? Is your camera inside or external?", zh: "你用的是笔记本还是台式机？摄像头是内置还是外置？", kw: "laptop / internal camera", action: "如实回答设备与摄像头类型（内置摄像头通常最稳）。", tip: "例：I am using a laptop with an internal camera." },
        { en: "Which exam are you scheduled to take today, and can you confirm your email address?", zh: "你今天预约的是哪一场考试？请确认你的报名邮箱。", kw: "exam / email / address", action: "报出 FINRA SIE 及报名邮箱/通讯地址。", tip: "听不清要哪一项可问：Do you mean my email address or my mailing address?" },
        { en: "Please hold your government-issued photo ID within the frame.", zh: "请把政府签发的带照片证件放进取景框内。", kw: "within the frame", action: "对准画面框线，保证文字清晰可读。", tip: "部分场次由系统引导考生自行触发拍照。" },
        { en: "Please hold your passport open to the photo and signature page.", zh: "请把护照翻到有照片和签名的那一页举到镜头前。", kw: "passport / signature", action: "若照片页与签名页分开，按提示分别展示。", tip: "提前确认护照已亲笔签名且未过期。" },
        { en: "Please bring it a little closer and hold it still until it is clear.", zh: "请拿近一点并保持不动，直到画面清晰。", kw: "closer / hold still", action: "避免抖动，有反光时微调角度等待对方确认。", tip: "可反问：Is there any glare? Can you see my signature clearly?" },
        { en: "If the back of your ID has information, please turn it over. Otherwise we can move on.", zh: "如果你的证件背面有信息，请翻面展示；若是护照可跳过。", kw: "turn over / back", action: "带背面信息的卡片按要求翻面。", tip: "此步常见于驾照等双面卡片，不代表大陆居民身份证可单独代替护照。" },
        { en: "Please position your face within the frame and take your selfie photo. If it is blurry, please retake it.", zh: "请把脸放入取景框内拍摄本人照片；若模糊请重新拍摄。", kw: "frame / blurry / retake", action: "摘掉帽子、避开逆光，模糊或反光时点 Retake 重拍。", tip: "高频自拍词：Retake（重拍）、Glare（反光）、Blurry（模糊）、Within the frame（框内）。" }
      ]
    },
    {
      title: "阶段 3：360° 房间环境扫描",
      desc: "动作放慢，听到什么关键词就照什么角落；外接可移动摄像头也可直接转动",
      lines: [
        { en: "Please slowly pan your camera around the room for a 360-degree scan.", zh: "请慢慢转动摄像头，环绕房间 360 度扫描一圈。", kw: "360-degree scan", action: "端起笔记本或移动外接摄像头，按同一方向（顺/逆时针）缓慢环拍。", tip: "考试系统取景框较小，每面墙和角落慢慢移、等对方说 OK 再转下一处；空旷小房间/独立自习室包间最省时。" },
        { en: "Please show me your desk surface, underneath your desk, and the back and bottom of your chair.", zh: "请展示桌面、桌下，以及椅背和椅底。", kw: "underneath / chair", action: "依次照桌面、桌下、椅面、椅背、椅底。", tip: "可确认：Would you like to see the back of my chair or underneath it?" },
        { en: "If asked, please lift up your keyboard and show underneath it, as well as any desk drawers.", zh: "（可能的追加检查）请抬起键盘展示底部，以及桌子抽屉。", kw: "keyboard / drawers", action: "仅在核验员要求时抬起键盘或拉开抽屉。", tip: "属可能的追加动作，非所有人必查。" },
        { en: "Please show me the floor around your chair, nearby shelves, and the walls behind your monitor.", zh: "请展示椅子周围地面、附近书架以及显示器后面的墙。", kw: "floor / walls", action: "照清地面、书架、墙面张贴物及周边。", tip: "提前撕掉或移走墙上有文字的便签/海报。" },
        { en: "Please show me the closed door, the ceiling, and confirm you are alone in the room.", zh: "请展示关好的房门和天花板，并确认房间内只有你一人。", kw: "closed door / alone", action: "照门锁/天花板，确认无他人及宠物。", tip: "答：Yes, I am alone in the room.（天花板属可能追加项）" },
        { en: "Please unplug any secondary monitor or TV and show me the unplugged power cord.", zh: "（若房间有副屏）请断开外接显示器或电视，并按要求展示拔下的电源线。", kw: "unplug / monitor", action: "保持单屏配置，按提示展示已拔插头。", tip: "避免双屏配置；展示电源线按实际要求配合。" },
        { en: "Please remove all food and drinks; only a clear plastic container of water is permitted.", zh: "请移走所有食物及其他饮料；仅允许使用透明塑料容器装水。", kw: "clear plastic / water", action: "移除食物/咖啡/不透明杯，透明无标塑料水瓶按要求展示。", tip: "依据 Prometric 的 FINRA 中文专项说明：允许透明塑料容器装水！" },
        { en: "Please show me both sides of your empty hands and roll up your sleeves above your wrists.", zh: "请展示双手正反面，并将袖口卷至手腕上方。", kw: "hands / sleeves", action: "摊开双手翻面，卷起衣袖。", tip: "关键词：both sides / roll up your sleeves。" },
        { en: "Are there any phones, smartwatches, notes, or other devices inside the testing room?", zh: "考试房间内还有手机、智能手表、笔记或其他电子设备吗？", kw: "inside testing room", action: "如实回答！开考前已放房间外则答 No；若有遗漏先说明等指示。", tip: "切勿隐瞒！已开始安检才发现遗漏，先告知核验员并等待许可。" },
        { en: "Please place your phone outside the testing room before we proceed.", zh: "在继续之前，请将手机放到考试房间外面。", kw: "outside the room", action: "把手机、手表、笔记全部放到房门外，不要放在床上或桌上。", tip: "FINRA 官方规则要求个人物品放【房间外】，如厕期间也不能看手机！" }
      ]
    },
    {
      title: "阶段 4：眼镜、耳朵与衣物检查",
      desc: "核实没有蓝牙耳机、智能手表、小抄或违规电子配件",
      lines: [
        { en: "If you are wearing glasses, please remove them and hold them up to show both sides.", zh: "如果你戴眼镜，请摘下并举到镜头前 360° 旋转展示。", kw: "glasses / 360 rotate", action: "摘镜缓慢旋转展示正反与镜腿。", tip: "带电子/拍摄功能的眼镜受禁；获批便利措施另论。" },
        { en: "Please pull your pockets inside out to show they are empty.", zh: "请把口袋翻出来，证明里面是空的。", kw: "pockets inside out", action: "提前清空，将裤子/外套所有口袋翻出展示（含牛仔裤右侧小表袋 coin pocket）。", tip: "关键词：inside out（翻出来）；穿牛仔裤时小口袋也会被查！" },
        { en: "Please stand up and pull up your pant legs to show your ankles.", zh: "请站起来把裤脚往上拉，展示你的脚踝。", kw: "pant legs / ankles", action: "听到指令再起身，露出双侧脚踝。", tip: "关键词：pant legs / ankles。" },
        { en: "Please move your hair aside so I can check both ears and behind your ears.", zh: "请拨开头发，让我检查双耳及耳后。", kw: "behind your ears", action: "左右转头，拨开头发露耳。", tip: "提前摘掉所有蓝牙耳机与耳挂。" },
        { en: "Please remove watches, hats, or bulky jewelry; remove your hoodie or lower your hood as requested.", zh: "请摘下手表、帽子或显眼首饰；按要求脱掉连帽衫（remove a hoodie）或放下帽子（lower your hood）。", kw: "remove hoodie / lower hood", action: "区分脱衣（remove）vs 放帽（lower）；穿无帽贴身上衣最省事。", tip: "宗教服装或获批便利用品按官方实际流程处理。" }
      ]
    },
    {
      title: "阶段 5：考场规则与启动考试",
      desc: "核验通过后按屏幕确认规则与教程即可开始",
      lines: [
        { en: "Please stay within the camera frame at all times during the exam.", zh: "考试期间请始终保持在摄像头画面内。", kw: "stay within frame", action: "坐姿端正，不要低头离开镜头或遮挡摄像头。", tip: "未经许可不要擅自离座。" },
        { en: "Please read silently, keep your face visible, and do not leave your seat without permission.", zh: "请安静默读、保持脸部可见，未经许可不要离开座位。", kw: "read silently / permission", action: "安静默读并避免用手捂嘴。", tip: "默读最稳妥，离座前必须先获许可。" },
        { en: "No scrap paper or physical calculator is allowed. Please use the on-screen scratch pad and calculator.", zh: "禁止使用纸笔、白板或实体计算器，请使用屏幕草稿板和计算器。", kw: "on-screen calculator", action: "考前熟悉屏幕计算器与电子草稿。", tip: "线上考试全程无实体草稿。" },
        { en: "If you need procedural or technical help, use the chat box. You may ask permission for a restroom break only.", zh: "如需流程或技术帮助请使用聊天框；临时离座仅限去洗手间且须先获许可。", kw: "chat box / restroom", action: "不能请监考翻译或解释试题；离座前先申请。", tip: "询问：I need to use the restroom. May I leave my seat now?" },
        { en: "If you leave for a restroom break, you must complete a security check again when you return. Exam time continues.", zh: "如厕返回后必须重新进行安检，离开及重新安检都占用考试时间。", kw: "security check / time", action: "返回后说 I'm back. I'm ready for the security check.", tip: "开考前先去洗手间！离开期间倒计时不会暂停。" },
        { en: "Everything looks good. Please review the on-screen agreements to launch your exam. Good luck!", zh: "核验完毕，请确认屏幕协议后开始考试，祝好运！", kw: "launch exam / Exit", action: "按屏幕完成协议与教程。", tip: "交卷时二次确认按钮英文叫 \"Exit\"，那就是正式交卷提交（不是重考！），提交后当场显示结果。" }
      ]
    },
    {
      title: "阶段 6：考中常见提醒",
      desc: "看到提示别慌，按要求调整后继续答题",
      lines: [
        { en: "Please stop reading the questions out loud and keep your eyes on the screen.", zh: "请停止出声读题，保持眼睛看屏幕。", kw: "stop reading aloud", action: "立刻停止出声，回到屏幕继续答题。", tip: "冷静照做即可继续。" },
        { en: "Please adjust your camera so your face is fully visible.", zh: "请调整一下摄像头，让你的整张脸都清楚可见。", kw: "adjust camera", action: "微调屏幕角度，不要突然整个人离开镜头。", tip: "确认脸部居中明亮。" }
      ]
    },
    {
      title: "阶段 7：突发状况与拍照重试（高频实用补充）",
      desc: "断网、反光、模糊、声音断续时的英文指令与应对",
      lines: [
        { en: "There is glare on your ID. Please tilt it slightly and retake the photo.", zh: "你的证件有反光，请稍微倾斜一点并重新拍摄。", kw: "glare / retake", action: "避开顶灯或调低屏幕亮度，再点 Retake 重拍。", tip: "反问：Is there any glare? Can you see my signature clearly?" },
        { en: "The image is blurry. Please position your ID flat inside the frame.", zh: "画面有些模糊，请把证件放平在对准框内。", kw: "blurry / position ID", action: "放慢手部、保持对焦清晰。", tip: "记住：blurry（模糊）≠ clear（清晰）。" },
        { en: "We lost your audio briefly. If you can hear me, please wave or respond in the chat box.", zh: "我们刚才短暂听不到你的声音。如果能听到，请在镜头前挥手或在聊天框回复。", kw: "lost audio / chat box", action: "直接挥手或在聊天框打字反馈。", tip: "回应：Your audio is cutting out. Could you type that, please?" },
        { en: "If your connection drops, please relaunch ProProctor to reconnect right away.", zh: "如果网络断开，请立即重新打开 ProProctor 重连。", kw: "connection drops / reconnect", action: "保持冷静第一时间重登；必要时联系官方支持。", tip: "实战提醒：只要首次登录成功，中途白屏/听不到/断线退出重进即可换新考官继续（即使超过原定开考时间也不要放弃！）。官方客服：400 613 7050。" },
        { en: "Are you ready for your exam? Please confirm your ID and phone location in the chat box.", zh: "（转交正式监考官后，通常不开视频仅纯文字 Chat）准备好了吗？请在聊天框确认手机位置并再次展示证件。", kw: "proctor chat / ready", action: "对着摄像头再举一下证件，并在聊天框回复 Yes, I am alone. My phone is outside. Yes, I am ready.", tip: "正式监考官（Proctor）只通过文字沟通；考中如需 10 分钟休息也须先在这里发消息。" }
      ]
    }
  ];

  const PROCTOR_REPLIES = [
    { en: "My family name is Wang, W-A-N-G. My given name is Xiaoyu, X-I-A-O-Y-U.", zh: "我的姓是王（W-A-N-G），名是小雨（X-I-A-O-Y-U）。（按自己护照实际拼写替换）" },
    { en: "Do you mean my email address or my mailing address?", zh: "请问您要核对我的邮箱地址还是通讯地址？" },
    { en: "I am using my passport. It is valid, unexpired, and signed.", zh: "我使用的是护照原件，未过期且有本人签名。" },
    { en: "It is issued by China. It expires on [Month Day, Year].", zh: "签发国是中国，有效期至 [月 日, 年]。（按自己护照实际日期替换）" },
    { en: "I am using a laptop with an internal camera.", zh: "我使用的是带内置摄像头的笔记本电脑。" },
    { en: "I am taking the FINRA SIE exam today.", zh: "我今天参加的是 FINRA SIE 考试。" },
    { en: "Yes, I am alone in the room. My phone is turned off and outside.", zh: "是的，房间里只有我一人，手机已关机放在房间外。" },
    { en: "Yes, I understand. Yes, I am ready. Thank you!", zh: "我明白了 / 我准备好了，谢谢！（正式监考 Chat 常用）" },
    { en: "Could you repeat that more slowly, one step at a time?", zh: "可以慢一点再说一遍，一次告诉我一个步骤吗？" },
    { en: "Could you type the instructions in the chat, please?", zh: "可以把操作指令打在聊天框里吗？（不能要求翻译或解释题目）" },
    { en: "Sorry, I didn't catch that. Do you mean underneath the desk?", zh: "抱歉没听清，您是指桌子下面吗？" },
    { en: "Would you like to see the back of my chair or underneath it?", zh: "您想看椅背，还是椅子下面？" },
    { en: "Is there any glare? Can you see my signature clearly?", zh: "有反光吗？能看清我的签名吗？" },
    { en: "Is this clear enough?", zh: "这样够清楚了吗？" },
    { en: "My phone is outside the testing room.", zh: "我的手机已经放在考试房间外了。（仅在属实时这样说）" },
    { en: "Your audio is cutting out. Could you type that, please?", zh: "您的声音断断续续的，能打字告诉我吗？" },
    { en: "I need to use the restroom. May I leave my seat now?", zh: "我需要去洗手间，现在可以离座吗？（等明确许可再动）" },
    { en: "I'm back. I'm ready for the security check.", zh: "我回来了，可以重新安检了。" }
  ];

  const PROCTOR_VOCAB = [
    { en: "Retake", zh: "重新拍摄", note: "证件/本人照不清晰时点击" },
    { en: "Glare", zh: "反光", note: "护照覆膜反光时微调倾斜角度" },
    { en: "Blurry", zh: "模糊", note: "对焦未稳导致文字看不清" },
    { en: "Position your ID", zh: "调整证件位置", note: "平放正对镜头" },
    { en: "Within the frame", zh: "放在取景框内", note: "脸部或证件对齐画面框线" },
    { en: "Readiness Agent", zh: "考前签到核验员", note: "正式监考前负责安检的工作人员" },
    { en: "Shake your ID", zh: "甩动证件", note: "捏边缘轻甩防夹带小抄" },
    { en: "Expiration date", zh: "证件过期日", note: "提前准备英文日期读法" },
    { en: "Coin pocket", zh: "牛仔裤小表袋", note: "掏口袋时别漏右侧上方小口袋" },
    { en: "Exit (Submit)", zh: "交卷二次确认按钮", note: "点 Exit 即正式交卷，并非重考" }
  ];

  const PROCTOR_CHECKLIST = [
    { id: "id-passport", text: "确认有效护照原件（未过期、有本人照片与亲笔签名、姓名与预约一致；勿单独依赖大陆居民身份证）" },
    { id: "lep-check", text: "若英语非母语且需加时：报名窗口开通后先申请 FINRA LEP（+30 分钟，预留约 5 个工作日审批后再约考）" },
    { id: "sys-test", text: "考前 1 天用 Chrome 打开 rpcandidate.prometric.com，同时通过 Check System + 输入 Confirmation Number & Last Name 后下载最新 ProProctor 客户端；仅测音视频即可退出（勿提前拍照上传 ID！）" },
    { id: "vpn-off", text: "使用个人电脑优先（避免公司防火墙/代理）；考前彻底关闭所有 VPN / 远程协助 / 聊天与翻译工具" },
    { id: "room-clean", text: "家里杂物多可提前预订空旷小包间/独立自习室；移除无标外全部物件与墙面文字，拔掉副屏" },
    { id: "phone-out", text: "开考前将手机关机，并将手表、首饰、耳机、纸笔、笔记全部放到【考试房间外】（不要放身后的床上或桌上）" },
    { id: "water-clear", text: "如需饮水，仅准备透明无标签的塑料水瓶；移除所有食物与其他饮料" },
    { id: "single-screen", text: "单屏设置（拔掉副屏/电视）、关门独处、清理桌面与墙面文字、确认本地日期与时区" },
    { id: "checkin-30", text: "提前 30–45 分钟打开 ProProctor（右侧 \"Take my exam\" 约考前 45 分钟开放）；先去洗手间。记住交卷二次确认叫 \"Exit\"；如中途白屏/断线不要慌，重进即可换考官继续" }
  ];

  let proctorPlayAllToken = 0;
  let proctorPlayingIdx = -1;
  let proctorRate = 1.0;
  let proctorMode = "guide"; // guide | china | listen | drill | prep
  let proctorVoiceURI = "";
  let proctorListenIdx = 0;
  let proctorListenRevealed = false;
  let proctorDrillOrder = [];
  let proctorDrillStep = 0;
  let proctorDrillRevealed = false;

  function getAllProctorLines() {
    const list = [];
    PROCTOR_STAGES.forEach((st) => {
      st.lines.forEach((l) => list.push({ ...l, stage: st.title }));
    });
    return list;
  }

  function getEnglishVoices() {
    try {
      return (window.speechSynthesis?.getVoices?.() || []).filter((v) => /^en[-_]/i.test(v.lang || ""));
    } catch { return []; }
  }

  function stopProctorPlayback() {
    proctorPlayAllToken++;
    proctorPlayingIdx = -1;
    try { window.speechSynthesis?.cancel(); } catch {}
    $$(".proctor-line.is-playing").forEach((n) => n.classList.remove("is-playing"));
    const btn = $("#proctorPlayAllBtn");
    if (btn) btn.textContent = "▶ 顺序连播全流程";
  }

  function speakProctorText(text, rate = proctorRate, onDone) {
    try {
      if (!("speechSynthesis" in window)) { showToast("当前浏览器不支持语音朗读"); onDone?.(); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || "").trim());
      u.lang = "en-US";
      u.rate = rate;
      u.pitch = 1.0;
      const allEn = getEnglishVoices();
      const chosen = proctorVoiceURI ? allEn.find((v) => v.voiceURI === proctorVoiceURI) : null;
      const best = chosen || (typeof pickBestEnglishVoice === "function" ? pickBestEnglishVoice() : null);
      if (best) { u.voice = best; u.lang = best.lang || "en-US"; }
      u.onend = () => onDone?.();
      u.onerror = () => onDone?.();
      window.speechSynthesis.speak(u);
    } catch {
      onDone?.();
    }
  }

  function playAllProctorLines() {
    const allNodes = Array.from($$(".proctor-line[data-pline]"));
    if (!allNodes.length) return;
    if (proctorPlayingIdx >= 0) { stopProctorPlayback(); return; }

    const myToken = ++proctorPlayAllToken;
    const btn = $("#proctorPlayAllBtn");
    if (btn) btn.textContent = "⏹ 停止连播";

    const step = (i) => {
      if (myToken !== proctorPlayAllToken) return;
      if (i >= allNodes.length) {
        stopProctorPlayback();
        showToast("全流程监考对话播放完毕 ✅");
        return;
      }
      proctorPlayingIdx = i;
      $$(".proctor-line.is-playing").forEach((n) => n.classList.remove("is-playing"));
      const node = allNodes[i];
      node.classList.add("is-playing");
      node.scrollIntoView({ behavior: "smooth", block: "center" });
      speakProctorText(node.dataset.pline, proctorRate, () => {
        if (myToken !== proctorPlayAllToken) return;
        setTimeout(() => step(i + 1), 650);
      });
    };
    step(0);
  }

  function renderCheatSheet() {
    const cs = META.cheatSheet;
    const kw = cheatSearch.trim().toLowerCase();
    const match = (...parts) => !kw || parts.join(" ").toLowerCase().includes(kw);

    const tabs = [
      { id: "mustknow", label: "🎯 考前15分钟必背" },
      { id: "visuals", label: `🖼️ 大白话秒记图卡 (${VISUAL_CARDS.length})` },
      { id: "proctor", label: "🎧 线上监考对话" },
      { id: "formulas", label: `🧮 计算公式大全 (${SIE_FORMULAS.length})` },
      { id: "grammar", label: "📐 英文语法与句式" },
      { id: "numbers", label: "核心数字与时限" },
      { id: "bonds", label: "债券与报价图解" },
      { id: "options", label: "期权与挂单矩阵" },
      { id: "agencies", label: "监管机构速查" },
      { id: "acts", label: "核心法案时间线" },
      { id: "prohibited", label: "常见违禁行为" },
      { id: "munis", label: "市政债·退休·税务" }
    ];

    let content = "";
    if (cheatTab === "proctor") {
      const allLines = getAllProctorLines();
      const enVoices = getEnglishVoices();
      const pModes = [
        { id: "guide", label: `📋 全部模拟场景 (${allLines.length})` },
        { id: "china", label: "🇨🇳 中国考生专属" },
        { id: "listen", label: "🎲 随机盲听训练" },
        { id: "drill", label: "🕵️ 盲听模拟安检" },
        { id: "prep", label: "✅ 考前准备 & LEP" }
      ];
      const modeBar = `
        <div class="proctor-mode-pills no-print">
          ${pModes.map((pm) => `<button type="button" class="chip-tab ${proctorMode === pm.id ? "active" : ""}" data-pmode="${pm.id}">${pm.label}</button>`).join("")}
        </div>
      `;
      const voiceControls = `
        <div class="btn-group">
          <select id="proctorRateSelect" class="input-ctrl" aria-label="语速">
            <option value="0.75" ${proctorRate === 0.75 ? "selected" : ""}>慢速 0.75x</option>
            <option value="0.85" ${proctorRate === 0.85 ? "selected" : ""}>偏慢 0.85x</option>
            <option value="1" ${proctorRate === 1 ? "selected" : ""}>原速 1.0x</option>
            <option value="1.15" ${proctorRate === 1.15 ? "selected" : ""}>偏快 1.15x</option>
          </select>
          <select id="proctorVoiceSelect" class="input-ctrl" aria-label="英语口音" style="max-width:190px">
            <option value="">自动优选英语声线</option>
            ${enVoices.slice(0, 18).map((v) => `<option value="${esc(v.voiceURI)}" ${proctorVoiceURI === v.voiceURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}
          </select>
          ${proctorMode === "guide" ? `<button type="button" class="btn btn-primary btn-sm" id="proctorPlayAllBtn">▶ 顺序连播全流程</button>` : ""}
        </div>
      `;

      let pBody = "";
      if (proctorMode === "china") {
        const cnQA = [
          { q: "What is your last name?", a: "Wang.", tip: "Last / Family name / Surname = 姓" },
          { q: "Could you spell your last name?", a: "W-A-N-G.", tip: "逐字母慢速清晰拼出" },
          { q: "What is your first name?", a: "Xiaoyu.", tip: "First / Given name = 名" },
          { q: "Could you spell your first name?", a: "X-I-A-O-Y-U.", tip: "切勿把姓和名念反" },
          { q: "What is your full legal name?", a: "My family name is Wang, and my given name is Xiaoyu.", tip: "按护照 WANG XIAOYU 拆开报最防歧义" },
          { q: "Could you confirm your email and mailing address?", a: "Do you mean my email address or my mailing address?", tip: "人工签到常核对邮箱、地址和考试名称" }
        ];
        pBody = `
          <div class="card" style="margin-bottom:16px">
            <h3 style="margin:0 0 8px">🇨🇳 中国考生证件与预约风险提示</h3>
            <ul class="mock-spec-list" style="margin:0">
              <li><strong>大陆居民身份证风险：</strong>FINRA 要求证件为政府签发、未过期、带本人照片<strong>且含本人签名</strong>的原件；居民身份证法定登记项目不含本人签名，单独使用有被拒绝风险，<strong>优先准备有效且已签名的护照原件</strong>。</li>
              <li><strong>手机与个人物品：</strong>必须放在<strong>考试房间外面</strong>（不是床上或桌上），临时如厕也不能看手机。</li>
              <li><strong>饮水规定：</strong>Prometric 中文专项说明明确允许<strong>透明塑料容器装水</strong>（建议无标签），移除食物和其他饮料。</li>
              <li><strong>如人在中国大陆：</strong>公开资料无保证中文监考承诺，请按全英文沟通准备；ProProctor 与 VPN 不兼容；按真实地点核实远程可用性与时区。Prometric 中国官方客服：<strong>400 613 7050</strong>。</li>
            </ul>
          </div>
          <div class="card" style="margin-bottom:16px">
            <h3 style="margin:0 0 8px">姓名与拼音核验（以王小雨 WANG XIAOYU 为例）</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>核验员可能问</th><th>推荐回答</th><th>要点</th><th>试听</th></tr></thead>
                <tbody>
                  ${cnQA.map((r) => `
                    <tr>
                      <td><strong>${esc(r.q)}</strong></td>
                      <td>${esc(r.a)}</td>
                      <td>${esc(r.tip)}</td>
                      <td><button type="button" class="btn btn-secondary btn-sm" data-proctor-speak="${esc(r.q)}">🔊</button></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <h3 style="margin:0 0 8px">⏱️ 英语非母语加时：FINRA LEP (+30 分钟)</h3>
            <p class="page-sub" style="margin:0 0 8px">符合条件（英语非主要语言且英语能力有限）的考生可申请额外 30 分钟；<strong>不自动赋予，也不等于中文监考或试题翻译</strong>。</p>
            <div class="table-wrap" style="margin-bottom:8px">
              <table class="data-table">
                <thead><tr><th>项目</th><th>普通考试</th><th>LEP 获批后</th></tr></thead>
                <tbody>
                  <tr><td>总题数</td><td>80（75 计分 + 5 隐藏试验题）</td><td>80</td></tr>
                  <tr><td>正式答题时间</td><td>105 分钟</td><td><strong>135 分钟</strong></td></tr>
                  <tr><td>平均每题时间</td><td>约 79 秒</td><td><strong>约 101 秒</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p style="font-size:13px;margin:0">开通考试窗口后通过 <a href="https://www.finra.org/registration-exams-ce/qualification-exams/limited-english-proficiency" target="_blank" rel="noopener">FINRA LEP 官方入口</a> 申请，通常预留约 <strong>5 个工作日</strong>，收到批准后再约考。</p>
          </div>
        `;
      } else if (proctorMode === "listen") {
        const cur = allLines[proctorListenIdx % allLines.length];
        pBody = `
          <div class="card proctor-trainer-card">
            <div class="tag tag-high-yield" style="align-self:flex-start">随机盲听 · 练关键词反射</div>
            <h3 style="margin:4px 0 6px">先点「播放指令」，听到关键词就反应对应动作</h3>
            <p class="page-sub" style="margin:0 0 12px">提示：真实考试不会按网站顺序说话，重点捕捉 <code>underneath</code>、<code>ankles</code>、<code>inside out</code>、<code>behind your ears</code>、<code>outside the room</code>、<code>glare</code> 等词。</p>
            <div class="btn-group" style="margin-bottom:14px">
              <button type="button" class="btn btn-primary" data-proctor-speak="${esc(cur.en)}">🔊 播放当前指令</button>
              <button type="button" class="btn btn-secondary" id="proctorListenRevealBtn">${proctorListenRevealed ? "隐藏原文与译文" : "显示原文与对应动作"}</button>
              <button type="button" class="btn btn-secondary" id="proctorListenNextBtn">🎲 随机下一句</button>
            </div>
            ${proctorListenRevealed ? `
              <div class="proctor-reveal-box">
                <div class="tag" style="margin-bottom:6px">${esc(cur.stage)} · 关键词：${esc(cur.kw || "")}</div>
                <div class="proctor-en" style="font-size:17px">${esc(cur.en)}</div>
                <div class="proctor-zh">${esc(cur.zh)}</div>
                <div class="proctor-tip">✅ 对应动作：${esc(cur.action || cur.tip)}</div>
              </div>
            ` : `<div class="proctor-blind-placeholder">已隐藏中英文原文，点击「播放当前指令」开始盲听（支持上方切换语速与口音）。</div>`}
          </div>
        `;
      } else if (proctorMode === "drill") {
        if (!proctorDrillOrder.length) {
          proctorDrillOrder = shuffle(allLines.map((_, idx) => idx)).slice(0, 8);
          proctorDrillStep = 0;
          proctorDrillRevealed = false;
        }
        const cur = allLines[proctorDrillOrder[proctorDrillStep]];
        pBody = `
          <div class="card proctor-trainer-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;width:100%">
              <span class="tag tag-id">模拟安检第 ${proctorDrillStep + 1} / ${proctorDrillOrder.length} 步</span>
              <button type="button" class="btn btn-ghost btn-sm" id="proctorDrillRestartBtn">🔄 重新抽 8 步</button>
            </div>
            <h3 style="margin:6px 0">隐藏中文字幕 · 听英文指令做出动作</h3>
            <div class="proctor-en" style="margin:8px 0 12px">${proctorDrillRevealed ? esc(cur.en) : "（盲听模式：点击播放后口头/比划完成动作，再点显示核对）"}</div>
            <div class="btn-group" style="margin-bottom:12px">
              <button type="button" class="btn btn-primary" data-proctor-speak="${esc(cur.en)}">🔊 听指令</button>
              <button type="button" class="btn btn-secondary" id="proctorDrillRevealBtn">${proctorDrillRevealed ? "收起答案" : "核对指令与动作"}</button>
              <button type="button" class="btn btn-secondary" id="proctorDrillNextBtn" ${proctorDrillStep >= proctorDrillOrder.length - 1 ? "disabled" : ""}>下一步 →</button>
            </div>
            ${proctorDrillRevealed ? `
              <div class="proctor-reveal-box">
                <div class="proctor-zh">${esc(cur.zh)}</div>
                <div class="proctor-tip">✅ 动作：${esc(cur.action || cur.tip)}</div>
              </div>
            ` : ""}
          </div>
        `;
      } else if (proctorMode === "prep") {
        const checkedSet = new Set(state.proctorChecks || []);
        const doneN = PROCTOR_CHECKLIST.filter((c) => checkedSet.has(c.id)).length;
        pBody = `
          <div class="card" style="margin-bottom:16px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <h3 style="margin:0">✅ 考前房间、设备与证件核对清单</h3>
              <span class="tag">${doneN} / ${PROCTOR_CHECKLIST.length}</span>
            </div>
            <div class="proctor-checklist">
              ${PROCTOR_CHECKLIST.map((item) => `
                <label class="proctor-check-row">
                  <input type="checkbox" data-pcheck="${item.id}" ${checkedSet.has(item.id) ? "checked" : ""} />
                  <span>${esc(item.text)}</span>
                </label>
              `).join("")}
            </div>
          </div>
          <div class="card" style="margin-bottom:16px">
            <h3 style="margin:0 0 8px">📸 系统引导自拍证件高频词汇</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>英文</th><th>含义</th><th>场景提示</th><th>发音</th></tr></thead>
                <tbody>
                  ${PROCTOR_VOCAB.map((v) => `
                    <tr>
                      <td><strong>${esc(v.en)}</strong></td>
                      <td>${esc(v.zh)}</td>
                      <td>${esc(v.note)}</td>
                      <td><button type="button" class="btn btn-ghost btn-sm" data-proctor-speak="${esc(v.en)}">🔊</button></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
          <div class="card" style="font-size:13.5px;line-height:1.65">
            <strong>官方链接与客服：</strong>
            <a href="https://www.finra.org/registration-exams-ce/qualification-exams/testonline" target="_blank" rel="noopener">FINRA 线上考试准备</a> ·
            <a href="https://www.prometric.com/zh-hans/exams/1finra/" target="_blank" rel="noopener">Prometric FINRA 中文说明</a> ·
            <a href="https://www.finra.org/registration-exams-ce/qualification-exams/limited-english-proficiency" target="_blank" rel="noopener">LEP 加时申请</a> ·
            中国客服电话 <strong>400 613 7050</strong>
          </div>
        `;
      } else {
        const stagesHtml = PROCTOR_STAGES.map((st) => {
          const lines = st.lines.filter((l) => match(st.title, l.en, l.zh, l.tip, l.kw || ""));
          if (!lines.length) return "";
          return `
            <section class="proctor-stage">
              <div class="proctor-stage-head">
                <h3>${esc(st.title)}</h3>
                <p>${esc(st.desc)}</p>
              </div>
              <div class="proctor-lines">
                ${lines.map((l) => `
                  <div class="proctor-line" data-pline="${esc(l.en)}">
                    <div class="proctor-line-main">
                      <div class="proctor-en">${esc(l.en)}</div>
                      <div class="proctor-zh">${esc(l.zh)}</div>
                      <div class="proctor-tip">💡 ${esc(l.tip)}</div>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm proctor-speak-btn" data-proctor-speak="${esc(l.en)}" title="朗读此句">🔊 听</button>
                  </div>
                `).join("")}
              </div>
            </section>
          `;
        }).join("");
        const replies = PROCTOR_REPLIES.filter((r) => match(r.en, r.zh));
        pBody = `
          ${stagesHtml || `<div class="card empty-state"><h3>未找到匹配对话</h3></div>`}
          ${replies.length ? `
            <section class="proctor-stage">
              <div class="proctor-stage-head">
                <h3>🗣️ 你会用到的 ${PROCTOR_REPLIES.length} 句万能应急回复</h3>
                <p>仅用于流程与技术沟通，不能请求解释或翻译试题</p>
              </div>
              <div class="proctor-replies-grid">
                ${replies.map((r) => `
                  <div class="proctor-reply-card">
                    <div>
                      <div class="proctor-en">${esc(r.en)}</div>
                      <div class="proctor-zh">${esc(r.zh)}</div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" data-proctor-speak="${esc(r.en)}">🔊</button>
                  </div>
                `).join("")}
              </div>
            </section>
          ` : ""}
        `;
      }

      content = `
        <div class="proctor-toolbar no-print">
          <div>
            <strong>🎧 线上 SIE 签到与安检英语（${allLines.length} 个模拟场景 · 浏览器合成语音）</strong>
            <div class="page-sub" style="margin:2px 0 0;font-size:13px">非官方逐字话术，顺序与出现频率因场次而异；重点练听懂关键词与应急开口。</div>
          </div>
          ${voiceControls}
        </div>
        ${modeBar}
        ${pBody}
      `;
    } else if (cheatTab === "visuals") {
      const masteredCount = VISUAL_CARDS.filter((c) => state.masteredCards.includes(c.id)).length;
      const pct = Math.round((masteredCount / VISUAL_CARDS.length) * 100);
      const filtered = VISUAL_CARDS.filter((c) => {
        if (visualSection !== "all" && c.section !== visualSection) return false;
        if (visualHideMastered && state.masteredCards.includes(c.id)) return false;
        return match(c.title, c.tag, c.summary, c.section);
      });
      lastVisualList = filtered;

      const secPills = [
        { id: "all", label: `全部 (${VISUAL_CARDS.length})` },
        ...VISUAL_SECTIONS.map((s) => {
          const cnt = VISUAL_CARDS.filter((c) => c.section === s.id).length;
          return { id: s.id, label: `${s.label} · ${s.weight} (${cnt})` };
        })
      ];

      let bodyHtml = "";
      if (!filtered.length) {
        bodyHtml = `<div class="card empty-state"><h3>没有匹配的图卡</h3><p class="page-sub">试试切换模块或取消「隐藏已掌握」</p></div>`;
      } else if (visualSection === "all") {
        bodyHtml = VISUAL_SECTIONS.map((sec) => {
          const group = filtered.map((c, i) => ({ c, i })).filter((x) => x.c.section === sec.id);
          if (!group.length) return "";
          return `
            <section class="visual-section-block">
              <div class="visual-section-head">
                <div>
                  <h3>${esc(sec.label)} <span class="visual-weight-badge">考纲 ${esc(sec.weight)}</span></h3>
                  <p>${esc(sec.desc)}</p>
                </div>
                <span class="visual-section-count">${group.length} 张</span>
              </div>
              <div class="visual-cards-grid">
                ${group.map((x) => renderVisualCardItem(x.c, x.i)).join("")}
              </div>
            </section>
          `;
        }).join("");
      } else {
        bodyHtml = `<div class="visual-cards-grid">${filtered.map((c, i) => renderVisualCardItem(c, i)).join("")}</div>`;
      }

      content = `
        <div class="visual-toolbar no-print">
          <div class="visual-sec-pills">
            ${secPills.map((p) => `<button type="button" class="chip-tab ${visualSection === p.id ? "active" : ""}" data-vsec="${p.id}">${p.label}</button>`).join("")}
          </div>
          <div class="visual-progress-row">
            <div class="visual-progress-info">
              <span>已掌握 <strong>${masteredCount}</strong> / ${VISUAL_CARDS.length} 张 (${pct}%)</span>
              <div class="visual-progress-bar"><span style="width:${pct}%"></span></div>
            </div>
            <label class="visual-toggle">
              <input type="checkbox" id="visualHideMastered" ${visualHideMastered ? "checked" : ""} />
              <span>隐藏已掌握</span>
            </label>
          </div>
        </div>
        ${bodyHtml}
        <p class="page-sub" style="margin:6px 0 0">提示：点击任意图卡可全屏放大，支持 ← / → 方向键或手机左右滑动切换，也可一键下载原图或复制摘要。</p>
      `;
    } else if (cheatTab === "formulas") {
      const filtered = SIE_FORMULAS.filter((f) => {
        if (formulaCat !== "all" && f.cat !== formulaCat) return false;
        return match(f.title, f.expr, f.caseText, f.trap, f.cat);
      });
      content = `
        <div class="visual-sec-pills no-print" style="margin-bottom:14px">
          ${FORMULA_CATS.map((c) => `<button type="button" class="chip-tab ${formulaCat === c.id ? "active" : ""}" data-fcat="${c.id}">${esc(c.label)}</button>`).join("")}
        </div>
        <div class="formula-grid">
          ${filtered.map((f) => {
            const ids = FORMULA_MATCHES.get(f.id) || [];
            return `
              <div class="card formula-card">
                <div class="formula-head">
                  <h3 class="formula-title">${esc(f.title)}</h3>
                  ${ids.length
                    ? `<button type="button" class="glossary-hit-btn" data-open-formula-q="${esc(f.id)}" title="点击练习该公式对应的本站题目">练 ${ids.length} 题 →</button>`
                    : f.supplementary
                      ? `<span class="tag" style="font-size:11px">补充材料 · 无专项题</span>`
                      : ""}
                </div>
                <div class="formula-expr">${esc(f.expr)}</div>
                <div class="formula-case"><strong class="case-badge">Case：</strong>${esc(f.caseText)}</div>
                <div class="formula-trap">⚠️ ${esc(f.trap)}</div>
              </div>
            `;
          }).join("") || `<div class="card empty-state" style="grid-column:1/-1"><h3>未找到匹配公式</h3></div>`}
        </div>
      `;
    } else if (cheatTab === "grammar") {
      content = grammar.render(kw);
    } else if (cheatTab === "mustknow") {
      const mns = cs.topMustKnow.mnemonics.filter((m) => match(m.code, m.title, m.body));
      const pairs = cs.topMustKnow.confusingPairs.filter((p) => match(p.a, p.b, p.diff));
      const traps = cs.topMustKnow.quickTraps.filter((t) => match(t));
      const criticalErrata = [
        { q: "可转债平价：求整张债值 vs 每股平价，分别用乘法还是除法？", a: "转股比率 = 面值 ÷ 转股价；Bond Parity（整张债值）= 股价 × 比率；Stock Parity（每股平价）= 债价 ÷ 比率。" },
        { q: "仅凭持股判断 §16 内部人，恰好 10% 算不算？", a: "不算！须严格 > 10%；短线反向配对交易窗口是 < 6 个月（董监高另按职务）。" },
        { q: "Reg T 逾期未付款，是不是直接冻结 90 天？", a: "分开记：到期未付一般及时取消或清算；未付清又卖出/转出等情形才另行触发 90 日历日先付款限制（有例外，仍可合规交易）。" },
        { q: "≥25% 大额分派（含大额现金分派）在哪天除息？", a: "通常在 Payable Date 的下一个营业日除息（FINRA 11140）；普通 <25% 才在 Record Date 除息。" },
        { q: "Reg SHO 卖空前必须已经借到股票吗？", a: "不必！满足 Locate 即可：已借入、真诚安排借入，或有合理依据相信能及时借到交付（须留痕）。低价空头另查 Rule 4210 每股下限（$10 股价最低 $5/股）。" },
        { q: "FINRA 26-10 PDT 新制是不是必须实时监控？", a: "不是！允许实时监控，也允许单次计算。过渡期至 2027-10-20；旧制须记住 5 日 ≥4 次且占总交易 >6% / $25,000。" },
        { q: "溢价债的 YTC 是不是永远最低？", a: "未必！取决于是否可赎回、赎回日与赎回价。仅假设提前按面值赎回时才常见 NY > CY > YTM > YTC。" },
        { q: "1960 年及以后出生者，传统 IRA 的 RMD 从几岁开始？", a: "75 岁！（1951–1959 出生为 73 岁；税后不可抵扣供款不重税；Roth 原主生前无 RMD）。" }
      ];
      const personalWeak = state.wrongBank
        .map((id) => savedQuestion(id))
        .filter(Boolean)
        .sort((a, b) => ((state.wrongCounts && state.wrongCounts[b.id]) || 0) - ((state.wrongCounts && state.wrongCounts[a.id]) || 0))
        .slice(0, 12);
      content = `
        <div class="card cram-errata-card" style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
            <div>
              <h3 style="margin:0;font-size:16px">🩺 考前急救：8 条最易背错条件（主动回忆自测）</h3>
              <p class="page-sub" style="margin:2px 0 0;font-size:12.5px">先在心里回答，再点开核对——比被动看口诀记得牢得多</p>
            </div>
            <span class="tag tag-high-yield">v32 勘误同步</span>
          </div>
          <div class="errata-list">
            ${criticalErrata.map((it, i) => `
              <details class="errata-item">
                <summary><strong>0${i + 1}</strong> ${esc(it.q)}</summary>
                <div class="errata-ans">${esc(it.a)}</div>
              </details>
            `).join("")}
          </div>
        </div>

        ${personalWeak.length ? `
          <div class="card" style="margin-bottom:16px">
            <h3 style="margin:0 0 8px;font-size:16px">🎯 你的个人错题重点（按累计错次排序 · 前 ${personalWeak.length} 题）</h3>
            <div class="personal-weak-grid">
              ${personalWeak.map((q) => `
                <button type="button" class="weak-chip" data-open-q="${esc(q.id)}">
                  <span class="tag tag-id">${esc(q.id)}</span>
                  <span class="weak-chip-topic">${esc(q.topicZh)}</span>
                  <span class="weak-chip-cnt">错 ${((state.wrongCounts && state.wrongCounts[q.id]) || 1)} 次</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="visual-banner no-print">
          <div>
            <strong>🖼️ 已收录 ${VISUAL_CARDS.length} 张「大白话秒记图卡」</strong>
            <div class="page-sub" style="margin:2px 0 0;font-size:13px">形象化对比高频易混产品与账户，点击可全屏放大</div>
          </div>
          <button class="btn btn-primary btn-sm" data-ctab="visuals">立即看图卡 →</button>
        </div>

        <h3 style="margin:0 0 10px;font-size:16px">⚡ 8 大高频万能口诀</h3>
        <div class="mnemonic-grid" style="margin-bottom:18px">
          ${mns.map((m) => `
            <div class="mnemonic-card">
              <div class="mnemonic-code">${esc(m.code)}</div>
              <div class="mnemonic-title">${esc(m.title)}</div>
              <div class="mnemonic-body">${esc(m.body)}</div>
            </div>
          `).join("") || `<p class="page-sub">无匹配口诀</p>`}
        </div>

        <h3 style="margin:0 0 10px;font-size:16px">🚨 考场 8 条最高危陷阱提醒</h3>
        <div class="trap-list" style="margin-bottom:18px">
          ${traps.map((t) => `<div class="trap-item">${esc(t)}</div>`).join("") || `<p class="page-sub">无匹配提醒</p>`}
        </div>

        <h3 style="margin:0 0 10px;font-size:16px">⚔️ 14 组最易混淆概念秒分表</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:170px">概念 A</th><th style="width:170px">概念 B</th><th>一句话区分核心</th></tr></thead>
            <tbody>
              ${pairs.map((p) => `<tr><td><strong>${esc(p.a)}</strong></td><td><strong>${esc(p.b)}</strong></td><td>${esc(p.diff)}</td></tr>`).join("") || `<tr><td colspan="3">无匹配条目</td></tr>`}
            </tbody>
          </table>
        </div>
      `;
    } else if (cheatTab === "numbers") {
      content = numberCards(cs.keyNumbers, kw);
    } else if (cheatTab === "bonds") {
      content = `
        <div class="svg-diagram-box">
          <h3 style="margin:0 0 12px;font-size:16px">债券价格 vs 收益率跷跷板（Bond Seesaw）</h3>
          <svg viewBox="0 0 720 210" width="700" role="img" aria-label="Bond Seesaw Diagram">
            <rect x="0" y="0" width="720" height="210" fill="transparent"/>
            <polygon points="360,120 336,162 384,162" fill="#1E3A5F"/>
            <line x1="80" y1="162" x2="640" y2="162" stroke="#CFCBC0" stroke-width="2"/>
            <line x1="120" y1="90" x2="600" y2="148" stroke="#0F766E" stroke-width="6" stroke-linecap="round"/>
            <circle cx="150" cy="70" r="24" fill="#0F766E"/>
            <text x="150" y="74" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Price ↑</text>
            <circle cx="570" cy="126" r="24" fill="#B91C1C"/>
            <text x="570" y="130" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Rate ↓</text>
            <text x="150" y="32" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">溢价区 Premium (&gt; $1,000)</text>
            <text x="360" y="190" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">平价 Par ($1,000) · 提前按面值赎回时 NY = CY = YTM = YTC</text>
            <text x="570" y="88" text-anchor="middle" fill="currentColor" font-size="12">折价 Discount (&lt; $1,000): NY &lt; CY &lt; YTM（按面值赎回才 &lt; YTC）</text>
          </svg>
        </div>
        <div class="seesaw-grid" style="margin-bottom:18px">
          ${cs.bondSeesaw.map((b) => `
            <div class="seesaw-box">
              <div style="font-weight:700">${esc(b.title)}</div>
              <div class="seesaw-order">${esc(b.order)}</div>
              <div class="page-sub" style="margin:0;font-size:13px">${esc(b.desc)}</div>
            </div>
          `).join("")}
        </div>
        <h3 style="margin:0 0 10px;font-size:16px">三大报价方式 · 计息日历 · 税务速查</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>债券类型</th><th>报价格式</th><th>计息日历</th><th>利息税务</th></tr></thead>
            <tbody>
              ${cs.bondQuotes.filter((q) => match(q.type, q.format, q.calendar, q.tax)).map((q) => `
                <tr><td><strong>${esc(q.type)}</strong></td><td>${esc(q.format)}</td><td>${esc(q.calendar)}</td><td>${esc(q.tax)}</td></tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (cheatTab === "options") {
      content = `
        <div class="svg-diagram-box">
          <h3 style="margin:0 0 12px;font-size:16px">SLoBS / BLiSS 挂单位置图解（现价基准线）</h3>
          <svg viewBox="0 0 700 185" width="680" role="img" aria-label="SLoBS BLiSS Order Placement">
            <rect x="40" y="16" width="620" height="58" rx="10" fill="rgba(37,99,235,0.08)" stroke="#2563EB" stroke-dasharray="5,4"/>
            <text x="64" y="42" fill="#2563EB" font-size="14" font-weight="800">现价上方 ABOVE MARKET — SLoBS</text>
            <text x="64" y="61" fill="currentColor" font-size="13">Sell Limit（高卖止盈） · Buy Stop（突破追买 / 空头止损） · 除息日【不自动下调】</text>
            <line x1="25" y1="92" x2="675" y2="92" stroke="#1E3A5F" stroke-width="3"/>
            <rect x="275" y="79" width="150" height="26" rx="13" fill="#1E3A5F"/>
            <text x="350" y="96" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">当前市价 Current Price</text>
            <rect x="40" y="110" width="620" height="58" rx="10" fill="rgba(180,83,9,0.08)" stroke="#B45309" stroke-dasharray="5,4"/>
            <text x="64" y="136" fill="#B45309" font-size="14" font-weight="800">现价下方 BELOW MARKET — BLiSS (OBaLoSS)</text>
            <text x="64" y="155" fill="currentColor" font-size="13">Buy Limit（低买抄底） · Sell Stop（多头止损） · 除息日【自动减股息】，标 DNR 除外</text>
          </svg>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>头寸 Position</th><th>方向 View</th><th>最大收益 Max Gain</th><th>最大亏损 Max Loss</th><th>盈亏平衡点 BEP</th><th>速记提示</th></tr>
            </thead>
            <tbody>
              ${cs.optionsMatrix.filter((o) => match(o.pos, o.view, o.hint)).map((o) => `
                <tr>
                  <td><strong>${esc(o.pos)}</strong></td>
                  <td>${esc(o.view)}</td>
                  <td>${esc(o.maxGain)}</td>
                  <td>${esc(o.maxLoss)}</td>
                  <td><code>${esc(o.bep)}</code></td>
                  <td>${esc(o.hint)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (cheatTab === "agencies") {
      content = `<div class="table-wrap"><table class="data-table"><thead><tr><th style="width:200px">机构</th><th>核心职责与常考陷阱</th></tr></thead><tbody>
        ${cs.agencies.filter((a) => match(a.name, a.scope)).map((a) => `<tr><td><strong>${esc(a.name)}</strong></td><td>${esc(a.scope)}</td></tr>`).join("")}
      </tbody></table></div>`;
    } else if (cheatTab === "acts") {
      const events = cs.acts.filter(a => match(a.year, a.cue, a.name, a.key));
      content = `<section class="law-track" aria-label="核心法案时间线">
        <style>
          .law-track{max-width:850px;margin:auto;line-height:1.6}
          .law-track header{padding:16px 18px;border-radius:14px;background:#183756;color:white;font-size:15px}
          .law-track header small{display:block;color:#d7eaf8;margin-top:6px}
          .law-track h3{font-size:15px;margin:20px 0 10px}
          .law-track details{position:relative;margin-left:60px;border-left:2px solid #a6bccc;padding:0 0 10px 17px}
          .law-track time{position:absolute;left:-61px;font:bold 17px/26px system-ui;font-variant-numeric:tabular-nums;top:10px}
          .law-track time:after{content:"";position:absolute;left:54px;top:7px;width:12px;height:12px;border-radius:50%;background:#19766d}
          .law-track .recent time:after{background:#ad6022}
          .law-track summary{cursor:pointer;list-style:none;border-radius:10px;background:rgba(123,154,182,.11);padding:10px 32px 10px 13px;overflow-wrap:anywhere}
          .law-track summary::-webkit-details-marker{display:none}
          .law-track summary:after{content:"+";position:absolute;right:10px;top:7px;font-size:20px}
          .law-track details[open] summary:after{content:"−"}
          .law-track small{display:block;font-size:13px}
          .law-track p{margin:8px 10px 12px;font-size:15px}
          @media print{.law-track details>p{display:block}}
        </style>
        <header><strong>33 发，34 交，39 债，40 基金和投顾</strong><br>68 收购，70 客户保护和反洗钱，74 退休，01 验身份
          <small>点开看考点 · 同一年出现两次，代表两部不同的法案</small>
        </header>
        ${events.map((a,i) => {
          const recent = Number(a.year) >= 2019;
          const heading = !i || recent !== (Number(events[i-1].year) >= 2019);
          return `${heading ? "<h3>" + (recent ? "监管规则 · 通过或实施年份" : "联邦法案 · 颁布年份") + "</h3>" : ""}
            <details class="${recent ? "recent" : ""}" ${kw ? "open" : ""}>
              <summary><time>${esc(a.year)}</time><strong>${esc(a.cue)}</strong><small>${esc(a.name)}</small></summary>
              <p>${esc(a.key)}</p>
            </details>`;
        }).join("") || "<p>没有匹配的法案或规则。</p>"}
      </section>`;
    } else if (cheatTab === "prohibited") {
      content = `<div class="table-wrap"><table class="data-table"><thead><tr><th style="width:280px">违禁行为</th><th>定义与判定要点</th></tr></thead><tbody>
        ${cs.prohibited.filter((p) => match(p.name, p.desc)).map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.desc)}</td></tr>`).join("")}
      </tbody></table></div>`;
    } else if (cheatTab === "munis") {
      content = `
        <h3 style="margin:0 0 10px;font-size:16px">市政债券速查</h3>
        <div class="table-wrap" style="margin-bottom:18px"><table class="data-table"><thead><tr><th style="width:220px">类型 / 公式</th><th>核心支持</th><th>要点与风险</th></tr></thead><tbody>
          ${cs.munis.filter((m) => match(m.type, m.backing, m.risk)).map((m) => `<tr><td><strong>${esc(m.type)}</strong></td><td>${esc(m.backing)}</td><td>${esc(m.risk)}</td></tr>`).join("")}
        </tbody></table></div>
        <h3 style="margin:0 0 10px;font-size:16px">退休、教育与税务账户速查</h3>
        <div class="table-wrap"><table class="data-table"><thead><tr><th style="width:190px">账户类型</th><th>税务与规则要点</th></tr></thead><tbody>
          ${cs.retirement.filter((r) => match(r.type, r.key)).map((r) => `<tr><td><strong>${esc(r.type)}</strong></td><td>${esc(r.key)}</td></tr>`).join("")}
        </tbody></table></div>
      `;
    }

    return `
      <div class="section-header">
        <div>
          <h1 class="page-title">考前速记卡 (High-Yield Cheat Sheet)</h1>
          <p class="page-sub">涵盖 ${ALL_QUESTIONS.length} 题库高频考点、2026 现行规则与 8 条考前勘误自测，考前 15 分钟快速巩固</p>
        </div>
        <div class="btn-group">
          <input type="search" class="input-ctrl" id="cheatSearchInput" aria-label="搜索速记" placeholder="${cheatTab === "grammar" ? "搜索句式、关键词或题号" : "搜索速记（如 T+1 / 300 / G-37）..."}" value="${esc(cheatSearch)}" style="min-width:220px" />
          <button class="btn btn-secondary btn-sm no-print" id="printCheatBtn">🖨 打印 / 存 PDF</button>
        </div>
      </div>
      <div class="cheat-tabs no-print">
        ${tabs.map((t) => `<button class="chip-tab ${cheatTab === t.id ? "active" : ""}" data-ctab="${t.id}">${t.label}</button>`).join("")}
      </div>
      ${content}
    `;
  }

  // Event Binding
  // Explicit acronyms & real comparison pairs (no naive slash-list false positives!)
  const EXPLICIT_ACRONYM_EXTRA = /\b(STRIPS|JTWROS|Form U4|Form U5|Form BD|Form CRS|Form ADV|REIT|DPP|CDSC|BDC|QIB|ROA|LOI|RMD|FINRA|SEC|SIPC|FDIC|MSRB|OCC|DTCC|SRO|NYSE|GNMA|FNMA|FHLMC|MBS|ABLE|LGIP|AML|CIP|MNPI|FinCEN|Reg BI|Reg T|CD|ETF|ETN|ADR|IPO|NAV|POP|YTM|YTC|YTW|CY|EPS|DRD|MLP|FOK|IOC|AON|GTC|DNR|NH|NBBO|MWCB|LULD|WI|GFV|PDT|SMA|IRA|HSA|UGMA|UTMA|TOD|TIC|POA|OBA|PST|AWC|OSJ|BCP|CTR|SAR|OFAC|SDN|WORM|IOI|PPM|DMM|OMO|CPI|PPI|GDP|GNP|BA|CD|ETC|APR|AIR)\b/i;

  function isAcronymTerm(term) {
    return /\([A-Z0-9][A-Z0-9+/&-]{1,7}\)/.test(term) || EXPLICIT_ACRONYM_EXTRA.test(term);
  }

  function isPairTerm(term) {
    const clean = term.replace(/\([^)]*\)/g, "").trim();
    if (!clean.includes("/")) return false;
    const parts = clean.split("/").map((s) => s.trim()).filter(Boolean);
    // Real contrast pairs have 2 parts (excluding lists like A/I/O, Leading/Coincident/Lagging, D/E/R/P, P/L/I, TRACE/EMMA/EDGAR)
    if (parts.length !== 2) return false;
    if (/^(Exempt \/ Exemption|Form U4 \/ Form U5|W-8BEN \/ W-9|T-Bill \/ T-Note|403\(b\) \/ 457\(b\)|SEP-IRA \/ SIMPLE IRA|FOK \/ IOC|GO \/ Revenue)$/i.test(clean)) return true;
    return true;
  }

  function getWrongHitCount(term) {
    const ids = GLOSSARY_MATCHES.get(term);
    if (!ids || !ids.length || !state.wrongBank.length) return 0;
    const wrongSet = new Set(state.wrongBank);
    let n = 0;
    for (const id of ids) if (wrongSet.has(id)) n++;
    return n;
  }

  function isWordDue(term) {
    const p = state.wordProgress && state.wordProgress[term];
    if (!p) return false;
    return p.level === 0 || (p.due && p.due <= Date.now());
  }

  function rateWordSrs(term, level, advance = false) {
    // Capture successor term BEFORE mutating state so filtering out the rated card NEVER skips the next card!
    const prevList = advance ? getFlashcardList() : [];
    const prevPos = advance ? prevList.findIndex((x) => x.term === term) : -1;
    const successorTerm = (advance && prevPos >= 0 && prevPos < prevList.length - 1) ? prevList[prevPos + 1].term : null;

    const now = Date.now();
    const DAY = 24 * 60 * 60 * 1000;
    const prev = state.wordProgress[term] || { level: 0, reviews: 0 };
    const reviews = (prev.reviews || 0) + 1;
    let due = now;
    if (level === 0) due = now;
    else if (level === 1) due = now + 3 * DAY;
    else due = now + (prev.level === 2 ? 14 : 10) * DAY;
    state.wordProgress[term] = { level, due, reviews };

    const ki = state.knownWords.indexOf(term);
    if (level === 2 && ki < 0) state.knownWords.push(term);
    else if (level < 2 && ki >= 0) state.knownWords.splice(ki, 1);

    if (advance) {
      const nextList = getFlashcardList();
      if (!nextList.length) {
        flashIdx = 0;
        state.lastFlashTerm = null;
        showToast("🎉 当前词组已全部完成！");
      } else if (successorTerm) {
        const sIdx = nextList.findIndex((x) => x.term === successorTerm);
        flashIdx = sIdx >= 0 ? sIdx : Math.min(Math.max(0, prevPos), nextList.length - 1);
        state.lastFlashTerm = nextList[flashIdx].term;
      } else {
        flashIdx = Math.min(Math.max(0, prevPos), nextList.length - 1);
        state.lastFlashTerm = nextList[flashIdx].term;
        showToast("🎉 当前词组已刷完一轮！");
      }
      flashFlipped = false;
    }
    saveState();
    render();
  }

  function getFilteredGlossary() {
    const kw = glossarySearch.trim().toLowerCase();
    let arr = GLOSSARY.filter((w) => {
      if (glossaryCat === "freq75") {
        if (GLOSSARY_COUNTS.get(w.term) < 3) return false;
      } else if (glossaryCat === "hard75") {
        if (!w.hard) return false;
      } else if (glossaryCat !== "all" && w.cat !== glossaryCat) return false;
      if (glossaryOnlyHard && !w.hard) return false;
      if (glossaryOnlyWrong && getWrongHitCount(w.term) === 0) return false;
      if (glossaryOnlyDue && !isWordDue(w.term)) return false;
      if (glossaryOnlyAbbr && !isAcronymTerm(w.term)) return false;
      if (glossaryOnlyPair && !isPairTerm(w.term)) return false;
      // When explicitly reviewing due words, do NOT silently hide due known words unless user filters them out via non-due view
      if (glossaryHideKnown && !glossaryOnlyDue && state.knownWords.includes(w.term)) return false;
      if (kw) {
        const hay = `${w.term} ${w.zh} ${w.explain} ${w.example} ${w.fullName || ""}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    if (glossarySort === "freq" || glossarySort === "top50") {
      arr.sort((a, b) => {
        const la = GLOSSARY_LAYERED.get(a.term) || { stem: 0, total: 0 };
        const lb = GLOSSARY_LAYERED.get(b.term) || { stem: 0, total: 0 };
        if (study75) return lb.total - la.total || lb.stem - la.stem;
        return (lb.stem - la.stem) || (lb.total - la.total);
      });
      if (glossarySort === "top50") arr = arr.slice(0, 50);
    } else {
      const catOrder = new Map(GLOSSARY_CATS.map((c, i) => [c.id, i]));
      arr.sort((a, b) => (catOrder.get(a.cat) ?? 99) - (catOrder.get(b.cat) ?? 99));
    }
    return arr;
  }

  function getFlashcardList() {
    const base = getFilteredGlossary();
    if (!flashShuffle || !base.length) return base;
    const byTerm = new Map(base.map((w) => [w.term, w]));
    const ordered = flashShuffleOrder.map((t) => byTerm.get(t)).filter(Boolean);
    const inOrder = new Set(ordered.map((w) => w.term));
    for (const w of base) if (!inOrder.has(w.term)) ordered.push(w);
    return ordered;
  }

  function shuffleFlashcards() {
    const arr = getFilteredGlossary().map((w) => w.term);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    flashShuffle = true;
    flashShuffleOrder = arr;
    flashIdx = 0;
    flashFlipped = false;
    state.lastFlashTerm = arr[0] || null;
    saveState();
    showToast(`已乱序洗牌 ${arr.length} 个词`);
    render();
  }

  const SPEAK_ACRONYMS = {
    IRA: "I R A", ETN: "E T N", ETF: "E T F", SEC: "S E C", SIPC: "S I P C",
    FDIC: "F D I C", MSRB: "M S R B", OCC: "O C C", DTCC: "D T C C", CFTC: "C F T C",
    AML: "A M L", BSA: "B S A", CTR: "C T R", SAR: "S A R", CIP: "C I P", CDD: "C D D",
    OFAC: "O F A C", POA: "P O A", TIC: "T I C", JTWROS: "J T W R O S", RMD: "R M D",
    ROA: "R O A", LOI: "L O I", UIT: "U I T", DPP: "D P P", DPPs: "D P P s",
    OMO: "O M O", GDP: "G D P", CPI: "C P I", PPI: "P P I", ADR: "A D R", ADRs: "A D R s",
    IPO: "I P O", NAV: "N A V", POP: "P O P", YTM: "Y T M", YTC: "Y T C",
    PDT: "P D T", SMA: "S M A", ODD: "O D D", OBA: "O B A", PST: "P S T",
    OSJ: "O S J", WSP: "W S P", BCP: "B C P", GTC: "G T C", FOK: "F O K",
    IOC: "I O C", AON: "A O N", DNR: "D N R", NBBO: "N B B O", DMM: "D M M",
    ECN: "E C N", OTC: "O T C", FINRA: "Fin-rah", ACATS: "A-cats",
    LIFO: "lie-fo", FIFO: "fie-fo", GO: "G O", IDR: "I D R", AMT: "A M T",
    CMO: "C M O", MBS: "M B S", GNMA: "Ginnie Mae", FNMA: "Fannie Mae", FHLMC: "Freddie Mac",
    FHLB: "F H L B", FFCB: "F F C B", EPS: "E P S", SAI: "S A I", CD: "C D",
    UGMA: "ug-mah", UTMA: "ut-mah", TOD: "T O D", KYC: "K Y C", SRO: "S R O",
    QIB: "Q I B", MNPI: "M N P I", GFV: "G F V", DRIP: "drip", AIR: "A I R",
    SEP: "S E P", HSA: "H S A", ERISA: "uh-riss-uh", TCPA: "T C P A", DNC: "D N C"
  };

  let cachedAudioEl = null;
  let pendingAudioTimer = null;

  function normalizeSpeakText(raw, isSentence = false) {
    let s = String(raw || "").trim();
    if (!isSentence) {
      // Look up explicit speakText from glossary entry first so REIT/DPP/CDSC/BDC never lose their headword!
      const entry = GLOSSARY.find((w) => w.term === s);
      if (entry && entry.speakText) return entry.speakText;
      const mParen = s.match(/^([A-Z0-9\/\-\s]{2,12})\s*\(([^)]+)\)$/);
      if (mParen && /[a-z]/.test(mParen[2])) {
        s = `${mParen[1].trim()}, ${mParen[2].trim()}`;
      } else {
        s = s.replace(/\(([^)]*)\)/g, ", $1");
      }
      s = s.replace(/\s*\/\s*/g, ", ");
    }
    return s
      .replace(/½/g, " and a half")
      .replace(/\+/g, " plus ")
      .replace(/&/g, " and ")
      .replace(/[\u2013\u2014]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function applyAcronymHints(text) {
    return text.replace(/\b[A-Z]{2,6}s?\b/g, (w) => SPEAK_ACRONYMS[w] || w);
  }

  function pickBestEnglishVoice() {
    const voices = window.speechSynthesis?.getVoices?.() || [];
    if (!voices.length) return null;
    const score = (v) => {
      const lang = (v.lang || "").toLowerCase();
      const name = (v.name || "").toLowerCase();
      if (!lang.startsWith("en")) return -1;
      let sc = lang === "en-us" || lang === "en_us" ? 50 : 25;
      // Strongly prefer cloud neural / enhanced voices (zero metallic buzz on macOS!)
      if (/google us english/.test(name)) sc += 70;
      if (/natural|neural|enhanced|premium|online/.test(name)) sc += 60;
      if (!v.localService) sc += 25;
      if (/ava|allison|aria|jenny|zoe|evan|nicky/.test(name)) sc += 25;
      if (/samantha|alex|daniel|zira/.test(name)) sc += 15;
      if (/albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox|compact|espeak/.test(name)) sc -= 80;
      return sc;
    };
    let best = null, bestSc = -1;
    for (const v of voices) {
      const sc = score(v);
      if (sc > bestSc) { best = v; bestSc = sc; }
    }
    return best;
  }

  function speakWithTTS(rawText, isSentence = false) {
    try {
      if (!("speechSynthesis" in window)) { showToast("当前浏览器不支持语音朗读"); return; }
      window.speechSynthesis.cancel();
      const cleaned = applyAcronymHints(normalizeSpeakText(rawText, isSentence));
      const u = new SpeechSynthesisUtterance(cleaned);
      u.lang = "en-US";
      u.rate = isSentence ? 0.94 : 0.9;
      u.pitch = 1.0;
      const bestVoice = pickBestEnglishVoice();
      if (bestVoice) {
        u.voice = bestVoice;
        u.lang = bestVoice.lang || "en-US";
      }
      window.speechSynthesis.speak(u);
    } catch {
      showToast("语音播放失败");
    }
  }

  function speakWord(text, isSentence = false) {
    const cleanForAudio = normalizeSpeakText(text, isSentence);
    if (!cleanForAudio) return;

    // Cancel any previous pending fallback timer so rapid next-clicks never let an old word steal audio!
    if (pendingAudioTimer) {
      clearTimeout(pendingAudioTimer);
      pendingAudioTimer = null;
    }
    try { window.speechSynthesis?.cancel(); } catch {}
    if (cachedAudioEl) {
      try { cachedAudioEl.pause(); cachedAudioEl.currentTime = 0; } catch {}
    }

    // Prefer Youdao US English real-voice audio for short single terms (skip acronyms with custom speakText expansions)
    const entry = !isSentence ? GLOSSARY.find((w) => w.term === String(text || "").trim()) : null;
    const useOnlineAudio = !isSentence && !entry?.speakText && navigator.onLine && cleanForAudio.length <= 48 && !/^\d/.test(cleanForAudio);
    if (useOnlineAudio) {
      try {
        const audio = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(cleanForAudio)}&type=2`);
        cachedAudioEl = audio;
        let fellBack = false;
        const fallback = () => {
          if (fellBack || cachedAudioEl !== audio) return;
          fellBack = true;
          speakWithTTS(text, isSentence);
        };
        pendingAudioTimer = setTimeout(fallback, 2200);
        audio.addEventListener("canplaythrough", () => { if (cachedAudioEl === audio && pendingAudioTimer) { clearTimeout(pendingAudioTimer); pendingAudioTimer = null; } }, { once: true });
        audio.addEventListener("error", () => { if (cachedAudioEl === audio && pendingAudioTimer) { clearTimeout(pendingAudioTimer); pendingAudioTimer = null; } fallback(); }, { once: true });
        const p = audio.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => { if (cachedAudioEl === audio && pendingAudioTimer) { clearTimeout(pendingAudioTimer); pendingAudioTimer = null; } fallback(); });
        }
        return;
      } catch {}
    }

    speakWithTTS(text, isSentence);
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try { window.speechSynthesis.getVoices(); } catch {}
  }

  function toggleKnownWord(term) {
    const i = state.knownWords.indexOf(term);
    if (i >= 0) {
      state.knownWords.splice(i, 1);
      delete state.wordProgress[term];
    } else {
      state.knownWords.push(term);
      state.wordProgress[term] = { level: 2, due: Date.now() + 10 * 24 * 60 * 60 * 1000, reviews: ((state.wordProgress[term]?.reviews) || 0) + 1 };
    }
    saveState();
    render();
  }

  function renderPairedTermHtml(term) {
    const parenIdx = term.indexOf("(");
    if (parenIdx < 0 && term.includes("/")) {
      return term.split("/").map((p) => esc(p.trim())).join(`<span class="glossary-sep">/</span>`);
    }
    return esc(term);
  }

  function buildClozeText(w) {
    // 1. Prefer explicit curated clozeSentence + clozeAnswer (100% accurate, zero half-masked phrases!)
    if (w && w.clozeSentence && String(w.clozeSentence).includes("{{BLANK}}")) {
      return esc(w.clozeSentence).replace(/\{\{BLANK\}\}/g, `<span class="flash-blank">______</span>`);
    }
    const ex = String(w?.example || "");
    if (!ex) return "";
    const matchers = GLOSSARY_MATCHERS.get(w.term) || buildTermMatchers(w.term);
    let masked = ex;
    for (const rx of matchers) {
      const globalSrc = rx.source.replace(/^\(\?:\^\|(\[\^A-Za-z0-9\]\))/, "");
      const safeRx = new RegExp(`(^|[^A-Za-z0-9])(${globalSrc.replace(/^\(\?:\^\|/, "")})`, rx.flags.includes("i") ? "gi" : "g");
      if (safeRx.test(masked)) {
        masked = masked.replace(safeRx, "$1{{BLANK}}");
        break;
      }
    }
    if (masked === ex) {
      const fallbackWord = w.term.replace(/\([^)]*\)/g, " ").split(/[\s/]+/).find((t) => t.length >= 4 && !/^(with|from|into|over|under|term)$/i.test(t));
      if (fallbackWord) {
        masked = ex.replace(new RegExp(`(^|[^A-Za-z0-9])(${escapeRegex(fallbackWord)}\\w*)`, "i"), "$1{{BLANK}}");
      }
    }
    return esc(masked).replace(/\{\{BLANK\}\}/g, `<span class="flash-blank">______</span>`);
  }

  function getClozeAnswerLabel(w) {
    return (w && w.clozeAnswer) ? w.clozeAnswer : w.term;
  }

  function openTermQuestionsModal(term) {
    if (study75 && !privateMode) {
      showToast("请先在设置中导入或切换至个人 75 题，再查看关联原题");
      return;
    }
    const ids = GLOSSARY_MATCHES.get(term) || [];
    const lay = GLOSSARY_LAYERED.get(term) || { stem: 0, opt: 0, expOnly: 0, total: ids.length };
    if (!ids.length) { showToast("当前题库暂未匹配到该词"); return; }
    document.getElementById("termQuestionsModal")?.remove();
    const wrongSet = new Set(state.wrongBank);
    const qs = ids.map((id) => savedQuestion(id)).filter(Boolean);
    const backdrop = document.createElement("div");
    backdrop.id = "termQuestionsModal";
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" style="max-width:680px">
        <div class="modal-header">
          <div>
            <h2 style="font-size:16px">本站相关练习：${esc(term)}</h2>
            <div class="page-sub" style="margin:2px 0 0;font-size:12px">题干 ${lay.stem} · 选项 ${lay.opt} · 仅解析 ${lay.expOnly}（共 ${qs.length} 题，点击直达）</div>
          </div>
          <button class="icon-btn" id="closeTermQBtn" aria-label="关闭">✕</button>
        </div>
        <div class="modal-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
            <span class="page-sub" style="margin:0;font-size:12.5px">含错题 <strong>${qs.filter((q) => wrongSet.has(q.id)).length}</strong> 道</span>
            <button class="btn btn-primary btn-sm" id="practiceAllTermQBtn">在刷题页练全部 ${qs.length} 题 →</button>
          </div>
          <div class="term-q-list">
            ${qs.map((q) => {
              const ans = state.answers[q.id];
              const isW = wrongSet.has(q.id);
              const badge = isW ? `<span class="tag tag-wrong-hit">错题</span>` : ans ? (ans.correct ? `<span class="tag tag-srs-ok">已答对</span>` : `<span class="tag tag-srs-due">曾答错</span>`) : `<span class="tag">未答</span>`;
              return `
                <div class="term-q-item" data-jump-term-q="${esc(q.id)}">
                  <div class="term-q-head">
                    <span class="tag tag-id">${esc(q.id)}</span>
                    <span class="tag">${esc(q.topicZh || q.topic)}</span>
                    ${badge}
                  </div>
                  <div class="term-q-en">${esc(q.qEn)}</div>
                  <div class="term-q-zh">${esc(q.qZh)}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
    document.body.classList.add("modal-open");
    const close = () => { backdrop.remove(); document.body.classList.remove("modal-open"); };
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    $("#closeTermQBtn", backdrop)?.addEventListener("click", close);
    $("#practiceAllTermQBtn", backdrop)?.addEventListener("click", () => {
      close();
      jumpToPractice({ qIds: ids, qIdsLabel: term });
    });
    $$("[data-jump-term-q]", backdrop).forEach((el) => {
      el.addEventListener("click", () => {
        const qid = el.dataset.jumpTermQ;
        close();
        jumpToPractice({ qIds: ids, qIdsLabel: term }, qid);
      });
    });
  }

  // Exact curated term-keyed mnemonics ONLY (NO unreliable substring ROOT_HINTS auto-matching!)
  const WORD_MNEMONICS = {
    "fiduciary": "词根 fid-（信任，同 confidence）→ 受托人必须以客户利益为第一",
    "hypothecation": "词根 hypo-（在下方）+ thec（放）→ 把股票质押给券商作抵押借款",
    "churning": "原意“搅动牛奶做黄油”→ 反复搅动客户账户只为刷佣金",
    "variable annuity": "词根 annu-（年）→ 投资风险自担、按表现浮动给付的证券型年金",
    "annuitization": "词根 annu-（年）→ 将积累价值转为固定期间或终身的定期给付",
    "debenture": "词根 deb-（欠债，同 debt）→ 纯靠发行人信用的无担保公司债",
    "subordinated": "sub-（下）+ ordin（顺序）→ 破产清偿排在高级债权后面的次级债",
    "arbitration / mediation": "arbitr-（裁判）→ 仲裁终局有约束力；medi-（中间）→ 调解居中说和无约束力",
    "prospectus": "pro-（向前）+ spect（看）→ 供投资者审查的注册公开发行披露文件",
    "underwriter": "under（下方）+ write（签字）→ 古代在船单下方签字兜底 → 投行承销商",
    "accrued interest": "ac-（向）+ cru-（生长）→ 上次付息日到交收日前一天积累的应计利息",
    "preemptive right": "pre-（预先）+ empt（买）→ 老股东优先认购新股防稀释",
    "proxy": "prox-（代替，同 approximate）→ 代替股东出席投票的委托书",
    "escrow account": "原指“卷起的契约”→ 附条件发行等场景下暂存资金的托管安排",
    "custodian": "custod-（看守）→ 看守未成年人或基金资产的托管人/银行",
    "discretionary": "discret-（自行分辨）→ 券商自行决定 3A（标的/方向/数量）须书面授权",
    "front-running": "front（前面）+ run（跑）→ 已知客户大单而提前抢跑交易",
    "freeriding": "free（免费）+ ride（搭车）→ 现金账户未付清即卖出（可触发 90 天先付款限制）",
    "wash sale (irs)": "wash（水洗）→ 亏卖前后各 30 天（共 61 天）买回实质相同证券，亏损暂不可抵",
    "spoofing / layering": "spoof（欺骗）→ 挂假限价单并在成交前迅速撤单误导盘口",
    "liquidity": "liquid（液体）→ 资产快速接近市价变现的能力",
    "volatile / volatility": "volat-（飞/挥发）→ 价格波动剧烈程度",
    "diversification": "di-（分开）+ vers（转）→ 分散配置以降低非系统性风险",
    "maturity": "matur-（成熟）→ 债券到期还本的日期",
    "callable": "call（叫回）→ 降息时发行人可按条款提前赎回债券",
    "convertible": "con- + vert（转）→ 可按转股比率换成普通股",
    "cumulative preferred": "cumul-（堆积）→ 欠付的优先股股息会累计，须先补齐再派普通股股息",
    "statutory / cumulative voting": "Statutory 每席限按股投；Cumulative 可把“股数×待选席位”的总票数集中投给一人（勿与优先股欠息混淆）",
    "treasury stock": "公司回购但未注销的本公司库藏股（无投票权无股息）— 切勿与美国国债 Treasury securities 混淆！",
    "cash settlement (t+0)": "T+0 = 交易当日（Trade Date）完成交收，切勿套用常规 T+1",
    "maintenance call": "保证金权益跌破维持标准后的补足通知（非看涨期权，也非债券赎回）",
    "trusted contact person": "协助券商核实联系信息、健康状况、法定代理或疑似侵害的联系人 — 无交易、取款或托管权",
    "short / long-term capital gain": "按持有期区分：≤1 年短期，>1 年长期 — 切勿与借股卖空 Short Sale 混淆",
    "discount rate": "银行向美联储贴现窗口借款的利率（非债券折价发行；理事会还决定 IORB）",
    "real vs nominal gdp": "Real = 剔除价格通胀变化；Nominal = 按当期价格计算（与债券面值无关）",
    "broker call loan rate": "银行向券商提供的可要求偿还贷款利率，用于客户保证金融资（非期权/赎回）",
    "liquidation priority": "破产清算时的受偿先后顺序（先债权后股权）— 切勿与变现速度 Liquidity 混淆",
    "liquidation (sell-out)": "未付款交易的取消或强平（区别于资产流动性 Liquidity）",
    "when-issued (wi)": "证券正式发行前附条件达成的交易，交收另依发行安排",
    "authorized / issued / outstanding": "Authorized（章程上限）≥ Issued（已发）≥ Outstanding（流通 = 已发 − 库藏）",
    "credit spread": "期限相仿、信用风险不同债券之间的收益率差（非买卖价差 Bid-Ask Spread）",
    "syndicate": "syn-（一起）+ dic（做）→ 联合承销大单的投行团",
    "tombstone ad": "黑框白字仅列基本发行事实的朴素公告，不可推荐买入",
    "red herring": "冷静期内左侧带红字免责声明的初步招股书",
    "blue sky laws": "防州内证券欺诈的州级法律（防止把“一片蓝天”吹成项目卖）",
    "accredited investor": "净资产 >$1M（不含主要住宅）或近两年收入 >$200K/联合 $300K 且合理预期今年达标等路径",
    "beneficiary": "bene-（善/好）+ fic（做）→ 受益拿钱的人",
    "irrevocable": "ir-（不）+ re-（回）+ voc（叫）→ 不可撤销（如 UGMA/UTMA 赠与）",
    "probate": "prob-（证明）→ 法院核验遗嘱分配遗产的认证程序",
    "rollover": "roll（滚）+ over（过去）→ 退休账户转存；间接转存通常限 60 天；IRA 到 IRA 间接转存另限每人每 12 个月 1 次",
    "stagflation": "stagnation（停滞）+ inflation（通胀）→ 经济停滞叠加高通胀",
    "disinflation": "dis-（减缓）+ inflation → 通胀率回落仍在涨价（别混通缩 Deflation）",
    "recession": "re-（退）+ cess（走）→ 衰退（连续两季 GDP 下滑是常用经验法，非唯一硬定义）",
    "fiscal policy": "fisc-（国库钱袋）→ 政府/国会管税收与支出",
    "monetary policy": "monet-（货币）→ 美联储管货币政策工具与利率",
    "indenture": "in- + dent（锯齿）→ 古代契约撕齿防伪 → 债券信托契约",
    "sinking fund": "sink（下沉削减）→ 定期拨款分批偿还债务",
    "jtwros": "WROS = Right of Survivorship → 在世联名人自动继承，绕过遗嘱认证",
    "tenants in common (tic)": "按份共有，比例可不等，去世份额进入本人遗产",
    "etn (exchange-traded note)": "Note = 欠条 → 无担保债务工具，承担发行银行信用风险",
    "etf (exchange-traded fund)": "Fund = 基金 → 持有底层资产篮子（结构/风险仍依具体产品）",
    "required minimum distribution (rmd)": "1951–1959 生 73 岁 / 1960+ 生 75 岁开始强制最低提取（Roth 原主生前无）",
    "rights of accumulation (roa)": "依据基金招募书条款，计入合格既有持仓以争取销售费折扣",
    "letter of intent (loi)": "意向书：常见 13 个月（可回溯 90 天），具体条款依招募书",
    "outside business activity (oba)": "Rule 3270：非证券有偿外部活动须事先书面【通知】",
    "selling away (pst)": "Rule 3280：均须事先书面通知；有/可能有报酬须书面【批准】，无报酬须公司书面【确认】",
    "suspicious activity report (sar)": "≥$5,000 可疑交易 30 天报 FinCEN，严禁通知客户",
    "currency transaction report (ctr)": "同一营业日同人同方向纯现金 >$10,000，15 天报 FinCEN"
  };

  function getWordMnemonic(term) {
    const key = String(term || "").trim().toLowerCase();
    return WORD_MNEMONICS[key] || "";
  }

  function exportGlossaryAnki() {
    const list = getFilteredGlossary();
    if (!list.length) { showToast("当前筛选结果为空，无可导出词条"); return; }
    const cell = (v) => String(v || "").replace(/[\t\r\n]+/g, " ").trim();
    const header = "#separator:tab\n#html:false\n#tags column:7\n#columns:Front\tPhonetic\tChinese\tExplain\tExample\tCategory\tTags\n";
    const rows = list.map((w) => {
      const tags = [
        "SIE",
        w.cat,
        w.hard ? "hard" : "",
        isAcronymTerm(w.term) ? "abbr" : "",
        isPairTerm(w.term) ? "pair" : "",
        getWrongHitCount(w.term) > 0 ? "wrong_bank" : ""
      ].filter(Boolean).join(" ");
      return [cell(w.term), cell(w.phonetic), cell(w.zh), cell(w.explain), cell(w.example), cell(w.cat), tags].join("\t");
    });
    downloadFile("SIE_高频词汇_Anki.tsv", "\uFEFF" + header + rows.join("\n"), "text/tab-separated-values;charset=utf-8");
    showToast(`已导出 ${list.length} 条（第1–7列：正面/音标/中文/解析/例句/分类/标签）`);
  }

  function startGlossaryQuiz(customList = null, mode = "en2zh") {
    let pool = Array.isArray(customList) && customList.length ? customList : getFilteredGlossary();
    if (mode === "cloze") {
      const clozePool = pool.filter((w) => buildClozeText(w).includes("flash-blank"));
      if (clozePool.length === 0) {
        showToast("当前筛选下没有可用例句填空词");
        return;
      }
      pool = clozePool;
    }
    if (!pool.length) {
      showToast("当前筛选没有可测词汇");
      return;
    }
    const allPool = GLOSSARY.length >= 4 ? GLOSSARY : pool;
    const picked = shuffle(pool).slice(0, Math.min(10, pool.length));
    const items = picked.map((w) => {
      // Strictly prefer same-category distractors first, then fill from full bank using Fisher-Yates shuffle
      const sameCat = shuffle(allPool.filter((x) => x.term !== w.term && x.cat === w.cat));
      const others = shuffle(allPool.filter((x) => x.term !== w.term && x.cat !== w.cat));
      const distractors = [...sameCat, ...others].slice(0, 3);
      const choices = shuffle([...distractors, w]).map((c) => ({
        term: c.term,
        label: mode === "en2zh" ? c.zh : getClozeAnswerLabel(c)
      }));
      return { w, choices, answer: w.term, picked: null, mode, showHint: false, usedHint: false };
    });
    gQuizSession = { mode, items, idx: 0, finished: false };
    glossaryMode = "quiz";
    render();
  }

  function renderGlossaryQuiz(toolbar) {
    if (!gQuizSession || !gQuizSession.items.length) {
      return toolbar + `
        <div class="card empty-state">
          <h3>准备开始 4 选 1 词汇小测</h3>
          <p class="page-sub">从当前筛选词表随机抽取最多 10 词（优先同类别干扰项），答错自动标为「不熟」，答对后可自评巩固。</p>
          <div class="btn-group" style="justify-content:center;margin-top:12px">
            <button class="btn btn-primary" id="startGQuizEnBtn">英选中文 (10 题)</button>
            <button class="btn btn-secondary" id="startGQuizClozeBtn">例句填空选词 (10 题)</button>
          </div>
        </div>
      `;
    }
    if (gQuizSession.finished) {
      const total = gQuizSession.items.length;
      const rightNoHint = gQuizSession.items.filter((it) => it.picked === it.answer && !it.usedHint).length;
      const rightWithHint = gQuizSession.items.filter((it) => it.picked === it.answer && it.usedHint).length;
      const wrongWords = gQuizSession.items.filter((it) => it.picked !== it.answer).map((it) => it.w);
      return toolbar + `
        <div class="gquiz-wrap">
          <div class="card gquiz-card" style="text-align:center">
            <h2 style="margin:0 0 6px">本轮小测完成：独立答对 ${rightNoHint} / ${total}${rightWithHint ? `（另提示后对 ${rightWithHint}）` : ""}</h2>
            <p class="page-sub">${wrongWords.length ? `已将答错的 ${wrongWords.length} 个词自动标为「不熟」，可立即单独重测。` : "全部答对！建议给靠猜的词点选「模糊」。"}</p>
            ${wrongWords.length ? `
              <div style="text-align:left;margin:14px 0;display:flex;flex-direction:column;gap:6px">
                ${wrongWords.map((w) => `<div class="glossary-ex" style="font-style:normal"><span><strong>${esc(w.term)}</strong> — ${esc(w.zh)}</span><button class="glossary-ex-speak" data-speak="${esc(w.term)}" title="朗读">🔊</button></div>`).join("")}
              </div>
            ` : ""}
            <div class="btn-group" style="justify-content:center;margin-top:14px">
              ${wrongWords.length >= 1 ? `<button class="btn btn-danger btn-sm" id="retryGQuizWrongBtn">重测错词 (${wrongWords.length})</button>` : ""}
              <button class="btn btn-primary btn-sm" id="startGQuizEnBtn">再来一轮英选中</button>
              <button class="btn btn-secondary btn-sm" id="startGQuizClozeBtn">挑战例句填空</button>
            </div>
          </div>
        </div>
      `;
    }
    const it = gQuizSession.items[gQuizSession.idx];
    const pct = Math.round(((gQuizSession.idx + (it.picked ? 1 : 0)) / gQuizSession.items.length) * 100);
    const isAnswered = it.picked !== null;
    const isRight = it.picked === it.answer;
    return toolbar + `
      <div class="gquiz-wrap">
        <div class="flash-controls">
          <span class="tag">第 ${gQuizSession.idx + 1} / ${gQuizSession.items.length} 题 · ${gQuizSession.mode === "cloze" ? "例句填空" : "英选中文"}</span>
          <button class="btn btn-ghost btn-sm" id="exitGQuizBtn">退出重选</button>
        </div>
        <div class="flash-progress-track"><div class="flash-progress-fill" style="width:${pct}%"></div></div>
        <div class="card gquiz-card">
          ${gQuizSession.mode === "cloze" ? `
            <div class="flash-cloze" style="text-align:left;max-width:none">${buildClozeText(it.w)}</div>
            <div style="margin-top:8px">
              ${it.showHint || isAnswered
                ? `<div class="page-sub" style="margin:0;font-size:13px">中文提示：${esc(it.w.zh)}</div>`
                : `<button type="button" class="btn btn-ghost btn-sm" id="gQuizShowHintBtn" style="padding:2px 8px;font-size:12px">💡 需要中文提示</button>`}
            </div>
          ` : `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <div>
                <div class="flash-term" style="font-size:26px">${esc(it.w.term)}</div>
                <div class="flash-phonetic" style="margin:2px 0 0">${esc(it.w.phonetic || "")}</div>
              </div>
              <button class="btn btn-ghost btn-sm" data-speak="${esc(it.w.term)}">🔊 朗读</button>
            </div>
          `}
          <div class="gquiz-options">
            ${it.choices.map((c, idx) => {
              const cls = !isAnswered ? "" : c.term === it.answer ? "is-correct" : c.term === it.picked ? "is-wrong" : "";
              return `<button class="gquiz-opt ${cls}" data-gqpick="${esc(c.term)}" ${isAnswered ? "disabled" : ""}><span class="gquiz-key">${idx + 1}</span><span>${esc(c.label)}</span></button>`;
            }).join("")}
          </div>
          ${isAnswered ? `
            <div class="gquiz-rationale">
              <strong style="color:${isRight ? "var(--correct)" : "var(--wrong)"}">${isRight ? (it.usedHint ? "✓ 借助提示答对" : "✓ 独立回答正确") : `✗ 正确答案：${esc(gQuizSession.mode === "en2zh" ? it.w.zh : getClozeAnswerLabel(it.w))}`}</strong>
              <div style="margin-top:5px">${escRich(it.w.explain)}</div>
              <div style="margin-top:5px;color:var(--text-muted);font-style:italic">${esc(it.w.example)}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px">
              <div class="btn-group">
                <button class="btn btn-ghost btn-sm" data-gqrate="0" data-gqterm="${esc(it.w.term)}">标不熟</button>
                <button class="btn btn-ghost btn-sm" data-gqrate="1" data-gqterm="${esc(it.w.term)}">模糊(3天)</button>
                <button class="btn btn-ghost btn-sm" data-gqrate="2" data-gqterm="${esc(it.w.term)}">稳了(10天)</button>
              </div>
              <button class="btn btn-primary btn-sm" id="gQuizNextBtn">${gQuizSession.idx >= gQuizSession.items.length - 1 ? "查看成绩" : "下一题 →"}</button>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  function renderGlossary() {
    const list = getFilteredGlossary();
    const knownCount = GLOSSARY.filter((w) => state.knownWords.includes(w.term)).length;
    const hardCount = GLOSSARY.filter((w) => w.hard).length;
    const dueCount = GLOSSARY.filter((w) => isWordDue(w.term)).length;
    const wrongWordCount = GLOSSARY.filter((w) => getWrongHitCount(w.term) > 0).length;

    const toolbar = `
      <div class="cheat-tabs" aria-label="词库">
        <button class="chip-tab ${study75 ? "" : "active"}" data-scope="all" aria-pressed="${!study75}">本站词库</button>
        <button class="chip-tab ${study75 ? "active" : ""}" data-scope="75" aria-pressed="${study75}">75 题重点词</button>
      </div>
      <div class="section-header">
        <div>
          <h1 class="page-title">${study75 ? "75 题重点词" : "SIE 高频英语词汇"} (${GLOSSARY.length})</h1>
          <p class="page-sub">${study75 ? `高频 ${GLOSSARY.filter(w => GLOSSARY_COUNTS.get(w.term)>=3).length} · 疑难 ${hardCount} · 已掌握 ${knownCount} · 当前显示 ${list.length} 条<br>按英文题干和选项统计，每题只计一次。建议先学「读题英语」，再看「错题词」。` : `含 ${hardCount} 个难词 · 错题相关 ${wrongWordCount} 词 · 待复习 ${dueCount} 词 · 已掌握 ${knownCount} / ${GLOSSARY.length}（基于本站 ${ALL_QUESTIONS.length} 题分层统计：题干 / 选项 / 仅解析）`}</p>
        </div>
        <div class="glossary-toolbar-actions">
          <div class="segmented" title="排序方式">
            <button class="seg-btn ${glossarySort === "freq" ? "active" : ""}" data-gsort="freq">${study75 ? "按题数" : "本站词频"}</button>
            <button class="seg-btn ${glossarySort === "top50" ? "active" : ""}" data-gsort="top50">Top 50</button>
            <button class="seg-btn ${glossarySort === "default" ? "active" : ""}" data-gsort="default">${study75 ? "按类别" : "考纲分类"}</button>
          </div>
          <div class="segmented">
            <button class="seg-btn ${glossaryMode === "list" ? "active" : ""}" data-gmode="list">列表</button>
            <button class="seg-btn ${glossaryMode === "flashcard" ? "active" : ""}" data-gmode="flashcard">闪卡</button>
            <button class="seg-btn ${glossaryMode === "quiz" ? "active" : ""}" data-gmode="quiz">小测</button>
          </div>
          <button class="btn btn-secondary btn-sm" id="exportAnkiBtn" title="导出当前筛选结果（兼容 Anki / Excel）">导出 Anki</button>
        </div>
      </div>

      <div class="practice-toolbar">
        <input type="search" class="input-ctrl search-input" id="glossarySearchInput" placeholder="搜索英文、缩写、中文含义（如 Indenture / IPO / 质押）..." value="${esc(glossarySearch)}" />
      </div>

      <div class="glossary-filter-row">
        <label class="glossary-check"><input type="checkbox" id="gOnlyHard" ${glossaryOnlyHard ? "checked" : ""} /> 易错难词</label>
        <label class="glossary-check"><input type="checkbox" id="gOnlyWrong" ${glossaryOnlyWrong ? "checked" : ""} /> 错题词 (${wrongWordCount})</label>
        <label class="glossary-check"><input type="checkbox" id="gOnlyDue" ${glossaryOnlyDue ? "checked" : ""} /> 待复习 (${dueCount})</label>
        <label class="glossary-check"><input type="checkbox" id="gOnlyAbbr" ${glossaryOnlyAbbr ? "checked" : ""} /> 仅缩写</label>
        <label class="glossary-check"><input type="checkbox" id="gOnlyPair" ${glossaryOnlyPair ? "checked" : ""} /> 易混对</label>
        <label class="glossary-check"><input type="checkbox" id="gHideKnown" ${glossaryHideKnown ? "checked" : ""} /> 隐藏已会</label>
        ${glossaryMode === "list" ? `<label class="glossary-check"><input type="checkbox" id="gMaskZh" ${glossaryMaskZh ? "checked" : ""} /> 遮住中文自测</label>` : ""}
      </div>
      ${glossaryOnlyDue && glossaryHideKnown ? `<div class="page-sub" style="font-size:12px;margin:-4px 0 10px;color:var(--primary)">提示：「待复习」模式下已优先显示全部到期词（包括已会但到期的词），防止漏复习。</div>` : ""}

      <div class="cheat-tabs">
        ${GLOSSARY_CATS.map((c) => `<button class="chip-tab ${glossaryCat === c.id ? "active" : ""}" data-gcat="${c.id}">${esc(c.label)}</button>`).join("")}
      </div>
    `;

    if (glossaryMode === "quiz") return renderGlossaryQuiz(toolbar);

    if (!list.length) {
      return toolbar + `<div class="card empty-state"><h3>当前筛选下没有单词</h3><p>试试取消勾选筛选条件（如“待复习”“错题词”“隐藏已会”）或更换关键词。</p></div>`;
    }

    if (glossaryMode === "flashcard") {
      const fList = getFlashcardList();
      if (flashIdx >= fList.length) flashIdx = Math.max(0, fList.length - 1);
      const w = fList[flashIdx];
      const hits = GLOSSARY_COUNTS.get(w.term) || 0;
      const wrongHits = getWrongHitCount(w.term);
      const srs = state.wordProgress[w.term];
      const pct = Math.round(((flashIdx + 1) / fList.length) * 100);

      let frontHtml = "";
      if (flashDir === "zh2en") {
        frontHtml = `<div class="flash-term is-zh">${esc(w.zh)}</div><div class="flash-hint">${flashFlipped ? "" : "先回想对应的英文术语，再点击翻面"}</div>`;
      } else if (flashDir === "cloze") {
        frontHtml = `<div class="flash-cloze">${buildClozeText(w)}</div><div class="page-sub" style="margin:10px 0 0;font-size:13px">${esc(w.zh)}</div><div class="flash-hint">${flashFlipped ? "" : "先想出横线里的英文词，再点击翻面"}</div>`;
      } else {
        frontHtml = `<div class="flash-term">${renderPairedTermHtml(w.term)}</div><div class="flash-phonetic">${esc(w.phonetic || "")}</div>${flashFlipped ? "" : `<div class="flash-hint">点击卡片或按 Space 翻面查看中文含义</div>`}`;
      }

      return toolbar + `
        <div class="flash-wrap">
          <div class="flash-controls">
            <div class="segmented" title="闪卡方向">
              <button class="seg-btn ${flashDir === "en2zh" ? "active" : ""}" data-fdir="en2zh">英 → 中</button>
              <button class="seg-btn ${flashDir === "zh2en" ? "active" : ""}" data-fdir="zh2en">中 → 英</button>
              <button class="seg-btn ${flashDir === "cloze" ? "active" : ""}" data-fdir="cloze">例句填空</button>
            </div>
            <div style="display:flex;gap:6px">
              <button class="btn btn-secondary btn-sm" id="flashShuffleBtn">🔀 ${flashShuffle ? "重新洗牌" : "乱序洗牌"}</button>
              ${flashShuffle ? `<button class="btn btn-ghost btn-sm" id="flashUnshuffleBtn">还原顺序</button>` : ""}
            </div>
          </div>
          <div class="flash-progress-track"><div class="flash-progress-fill" style="width:${pct}%"></div></div>
          <div class="card flash-card ${flashFlipped ? "flipped" : ""}" id="flashCardBox" role="button" tabindex="0">
            <div class="flash-top">
              <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
                <span class="tag">${flashIdx + 1} / ${fList.length}</span>
                ${w.hard ? `<span class="tag tag-tricky">⚠️ 易错</span>` : ""}
                ${wrongHits > 0 ? `<span class="tag tag-wrong-hit">错题 ${wrongHits}</span>` : ""}
                ${srs ? (srs.level === 2 ? `<span class="tag tag-srs-ok">已掌握</span>` : srs.level === 1 ? `<span class="tag tag-srs-due">模糊</span>` : `<span class="tag tag-wrong-hit">不熟</span>`) : ""}
              </div>
              <button class="btn btn-ghost btn-sm" data-speak="${esc(w.term)}" title="朗读发音 (S)">🔊 发音</button>
            </div>
            ${frontHtml}
            ${flashFlipped ? `
              <div class="flash-answer">
                ${flashDir !== "en2zh" ? `<div class="flash-term" style="font-size:24px">${renderPairedTermHtml(w.term)}</div><div class="flash-phonetic" style="margin-bottom:8px">${esc(w.phonetic || "")}</div>` : ""}
                <div class="flash-zh">${esc(w.zh)}</div>
                <div class="flash-exp">${escRich(w.explain)}</div>
                ${getWordMnemonic(w.term) ? `<div class="glossary-mnemonic">🧠 <strong>助记：</strong>${esc(getWordMnemonic(w.term))}</div>` : ""}
                <div class="flash-ex"><span><em>例句：</em>${esc(w.example)}</span><button class="glossary-ex-speak" data-speak-ex="${esc(w.example)}" title="朗读例句">🔊</button></div>
                <div class="flash-answer-actions">
                  ${hits > 0 ? `<button class="glossary-hit-btn" data-open-term-q="${esc(w.term)}">🔗 查看 ${hits} 道本站练习</button>` : ""}
                </div>
              </div>
            ` : ""}
          </div>
          <div class="flash-srs-bar">
            <button class="srs-btn srs-btn-again" data-srs="0" data-srs-term="${esc(w.term)}">1 · 不熟<span>加入待复习</span></button>
            <button class="srs-btn srs-btn-hard" data-srs="1" data-srs-term="${esc(w.term)}">2 · 模糊<span>3 天后复习</span></button>
            <button class="srs-btn srs-btn-good" data-srs="2" data-srs-term="${esc(w.term)}">3 · 秒懂<span>标已会 · 10天</span></button>
          </div>
          <div class="q-nav-bar" style="border-top:none;margin-top:10px;justify-content:center">
            <button class="btn btn-secondary btn-sm" id="flashPrevBtn" ${flashIdx === 0 ? "disabled" : ""}>← 上一个</button>
            <button class="btn btn-secondary btn-sm" id="flashNextBtn" ${flashIdx >= fList.length - 1 ? "disabled" : ""}>下一个 →</button>
          </div>
          <div class="flash-kbd-hint">快捷键：<code>Space</code> 翻面 · <code>← / →</code> 切词 · <code>1 / 2 / 3</code> 评分 · <code>S</code> 朗读</div>
        </div>
      `;
    }

    return toolbar + `
      <div class="glossary-grid">
        ${list.map((w, idx) => {
          const isKnown = state.knownWords.includes(w.term);
          const hits = GLOSSARY_COUNTS.get(w.term) || 0;
          const lay = GLOSSARY_LAYERED.get(w.term) || { stem: 0, opt: 0, expOnly: 0, total: hits };
          const wrongHits = getWrongHitCount(w.term);
          const due = isWordDue(w.term);
          const srs = state.wordProgress[w.term];
          const masked = glossaryMaskZh && !glossaryRevealedTerms.has(w.term);
          return `
            <div class="card glossary-card ${isKnown ? "is-known" : ""} ${due ? "is-due" : ""} ${masked ? "is-masked" : ""}" ${masked ? `data-reveal-term="${esc(w.term)}"` : ""}>
              <div class="glossary-head">
                <div style="min-width:0">
                  <div>
                    <span class="tag tag-id" style="margin-right:5px;padding:1px 6px;font-size:11px">#${idx + 1}</span>
                    <span class="glossary-term">${renderPairedTermHtml(w.term)}</span>
                    <span class="glossary-phonetic">${esc(w.phonetic || "")}</span>
                  </div>
                  <div class="glossary-meta-row">
                    ${study75 && hits >= 3 ? '<span class="tag tag-high-yield">高频</span>' : ""}
                    ${study75 && w.cat === "read" ? '<span class="tag">读题</span>' : ""}
                    ${hits > 0 ? `<button type="button" class="glossary-hit-btn" data-open-term-q="${esc(w.term)}" title="题干 ${lay.stem} / 选项 ${lay.opt} / 仅解析 ${lay.expOnly}">题干 ${lay.stem} · 共 ${hits} 题</button>` : `<span class="tag" style="font-size:10.5px">补充词</span>`}
                    ${lay.expOnly > 0 && lay.stem === 0 && lay.opt === 0 ? `<span class="tag" style="font-size:10.5px">仅解析提及</span>` : ""}
                    ${wrongHits > 0 ? `<span class="tag tag-wrong-hit">错题 ${wrongHits}</span>` : ""}
                    ${w.hard ? `<span class="tag tag-tricky">${study75 ? "疑难" : "易错"}</span>` : ""}
                    ${isAbbrHelper(w.term) ? `<span class="tag tag-abbr">缩写</span>` : ""}
                    ${isPairTerm(w.term) ? `<span class="tag tag-pair">易混对</span>` : ""}
                    ${due ? `<span class="tag tag-srs-due">待复习</span>` : srs && srs.level === 1 ? `<span class="tag">模糊</span>` : ""}
                  </div>
                </div>
                <div style="display:flex;gap:4px;flex-shrink:0">
                  <button class="icon-btn" data-speak="${esc(w.term)}" title="朗读发音" style="width:28px;height:28px;font-size:13px">🔊</button>
                  <button class="btn ${isKnown ? "btn-secondary" : "btn-ghost"} btn-sm" data-known="${esc(w.term)}" style="padding:3px 8px;font-size:12px">${isKnown ? "✓ 已会" : "标已会"}</button>
                </div>
              </div>
              ${masked ? `
                <div class="glossary-mask-hint">点击卡片显示中文释义与例句</div>
              ` : `
                <div class="glossary-zh">${esc(w.zh)}</div>
                <div class="glossary-exp">${escRich(w.explain)}</div>
                ${getWordMnemonic(w.term) ? `<div class="glossary-mnemonic">🧠 <strong>助记：</strong>${esc(getWordMnemonic(w.term))}</div>` : ""}
                <div class="glossary-ex"><span>${esc(w.example)}</span><button type="button" class="glossary-ex-speak" data-speak-ex="${esc(w.example)}" title="朗读例句">🔊</button></div>
              `}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function isAbbrHelper(term) {
    return isAcronymTerm(term);
  }

  function bindViewEvents() {
    // Dashboard
    $("#heroStartBtn")?.addEventListener("click", () => jumpToPractice({ startAtLast: true }));
    $("#heroMockBtn")?.addEventListener("click", () => navigate("mock"));
    $$("[data-jump-sec]").forEach((el) => el.addEventListener("click", () => jumpToPractice({ section: el.dataset.jumpSec })));
    $("#quickHighYield")?.addEventListener("click", () => jumpToPractice({ difficulty: "high-yield", practiceMode: "quiz" }));
    $("#quickStudyMode")?.addEventListener("click", () => jumpToPractice({ practiceMode: "study" }));
    $("#quickCheat")?.addEventListener("click", () => navigate("cheatsheet"));

    // Practice
    $("#filterSection")?.addEventListener("change", (e) => { practiceFilters.section = e.target.value; practiceIdx = 0; computeFilteredList(); render(); });
    $("#filterDifficulty")?.addEventListener("change", (e) => { practiceFilters.difficulty = e.target.value; practiceIdx = 0; computeFilteredList(); render(); });
    $("#filterStatus")?.addEventListener("change", (e) => { practiceFilters.status = e.target.value; practiceIdx = 0; computeFilteredList(); render(); });
    $("#filterSearch")?.addEventListener("input", (e) => {
      practiceFilters.search = e.target.value;
      practiceIdx = 0;
      computeFilteredList();
      render();
      const input = $("#filterSearch");
      if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    });
    $$("[data-pmode]").forEach((b) => b.addEventListener("click", () => { state.practiceMode = b.dataset.pmode; saveState(); render(); }));
    $$("[data-lang]").forEach((b) => b.addEventListener("click", () => { state.langMode = b.dataset.lang; revealZhTemp = false; saveState(); render(); }));
    $("#togglePaletteBtn")?.addEventListener("click", () => { showPalette = !showPalette; render(); });
    $("#clearFiltersBtn")?.addEventListener("click", () => jumpToPractice({}));
    $("#returnOriginBtn")?.addEventListener("click", returnToOrigin);
    $("#clearTermFilterBtn")?.addEventListener("click", () => {
      practiceFilters.qIds = null;
      practiceFilters.qIdsLabel = "";
      practiceIdx = 0;
      computeFilteredList();
      render();
    });
    $("#revealZhBtn")?.addEventListener("click", () => { revealZhTemp = true; render(); });
    $("#bookmarkBtn")?.addEventListener("click", () => { const q = filteredList[practiceIdx]; if (q) toggleBookmark(q.id); });
    $("#redoQBtn")?.addEventListener("click", () => {
      const q = filteredList[practiceIdx];
      if (!q) return;
      delete state.answers[q.id];
      saveState();
      render();
    });
    $$("[data-opt]").forEach((btn) => btn.addEventListener("click", () => {
      const q = filteredList[practiceIdx];
      if (!q || state.practiceMode === "study") return;
      recordAnswer(q, btn.dataset.opt);
      render();
    }));
    $("#prevQBtn")?.addEventListener("click", () => { if (practiceIdx > 0) { practiceIdx--; revealZhTemp = false; render(); } });
    $("#nextQBtn")?.addEventListener("click", () => { if (practiceIdx < filteredList.length - 1) { practiceIdx++; revealZhTemp = false; render(); } });

    // Mobile swipe navigation on question card & flashcard
    const qCard = $(".question-card");
    if (qCard && ($("#prevQBtn") || $("#nextQBtn"))) {
      let sx = 0, sy = 0;
      qCard.addEventListener("touchstart", (e) => { sx = e.changedTouches[0]?.screenX || 0; sy = e.changedTouches[0]?.screenY || 0; }, { passive: true });
      qCard.addEventListener("touchend", (e) => {
        const dx = (e.changedTouches[0]?.screenX || 0) - sx;
        const dy = (e.changedTouches[0]?.screenY || 0) - sy;
        if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && !$("#nextQBtn")?.disabled) $("#nextQBtn")?.click();
          else if (dx > 0 && !$("#prevQBtn")?.disabled) $("#prevQBtn")?.click();
        }
      }, { passive: true });
    }
    $$("[data-jump-idx]").forEach((btn) => btn.addEventListener("click", () => { practiceIdx = Number(btn.dataset.jumpIdx); revealZhTemp = false; render(); }));

    // Mock
    $("#startOfficial80Btn")?.addEventListener("click", () => startMock("official80"));
    $("#startFullMockBtn")?.addEventListener("click", () => startMock("full"));
    $("#startMiniMockBtn")?.addEventListener("click", () => startMock("mini"));
    $("#mockToggleLangBtn")?.addEventListener("click", () => {
      mockSession.lang = mockSession.lang === "en" ? "bilingual" : "en";
      render();
    });
    $("#mockFlagBtn")?.addEventListener("click", () => {
      const q = mockSession.questions[mockSession.idx];
      if (mockSession.flagged.has(q.id)) mockSession.flagged.delete(q.id);
      else mockSession.flagged.add(q.id);
      saveActiveMockSnapshot();
      render();
    });
    $$("[data-mock-opt]").forEach((b) => b.addEventListener("click", () => {
      const q = mockSession.questions[mockSession.idx];
      mockSession.answers[q.id] = b.dataset.mockOpt;
      saveActiveMockSnapshot();
      render();
    }));
    $("#mockPrevBtn")?.addEventListener("click", () => { if (mockSession.idx > 0) { mockSession.idx--; saveActiveMockSnapshot(); render(); } });
    $("#mockNextBtn")?.addEventListener("click", () => { if (mockSession.idx < mockSession.questions.length - 1) { mockSession.idx++; saveActiveMockSnapshot(); render(); } });
    $$("[data-mock-jump]").forEach((b) => b.addEventListener("click", () => { mockSession.idx = Number(b.dataset.mockJump); saveActiveMockSnapshot(); render(); }));
    $("#submitMockBtn")?.addEventListener("click", () => {
      const unanswered = mockSession.questions.length - Object.keys(mockSession.answers).length;
      const msg = unanswered > 0 ? `还有 ${unanswered} 题未作答，确定现在交卷评分吗？` : "确定交卷并查看成绩吗？";
      if (confirm(msg)) finishMock(false);
    });
    $("#mockAbortBtn")?.addEventListener("click", () => {
      if (confirm("确定放弃本次模考？答卷进度不计入成绩（已抽到的题目仍计入终身见题记录）。")) {
        stopMockTimer();
        mockSession = null;
        try { sessionStorage.removeItem(ACTIVE_MOCK_KEY); } catch {}
        render();
      }
    });
    $("#exitMockBtn")?.addEventListener("click", () => { mockSession = null; render(); });
    $("#goWrongAfterMockBtn")?.addEventListener("click", () => { mockSession = null; reviewTab = "wrong"; navigate("review"); });

    // Review
    $$("[data-rtab]").forEach((b) => b.addEventListener("click", () => { reviewTab = b.dataset.rtab; render(); }));
    $$("[data-open-q]").forEach((b) => b.addEventListener("click", () => jumpToPractice({}, b.dataset.openQ)));
    $$("[data-remove-q]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.removeQ;
      const arr = reviewTab === "wrong" ? state.wrongBank : state.bookmarks;
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1);
      saveState();
      render();
    }));
    $("#practiceAllWrongBtn")?.addEventListener("click", () => jumpToPractice({ status: "wrong", practiceMode: "quiz" }));
    $("#clearWrongBtn")?.addEventListener("click", () => {
      if (confirm("确定清空错题本吗？")) { state.wrongBank = []; saveState(); render(); }
    });
    $("#reviewGoPractice")?.addEventListener("click", () => navigate("practice"));

    // Cheat Sheet
    $$("[data-ctab]").forEach((b) => b.addEventListener("click", () => { cheatTab = b.dataset.ctab; syncUrlHash(false); render(); }));
    $$(".personal-weak-grid [data-open-q]").forEach((b) => b.addEventListener("click", () => jumpToPractice({}, b.dataset.openQ)));
    $$("[data-fcat]").forEach((b) => b.addEventListener("click", () => { formulaCat = b.dataset.fcat; render(); }));
    $$("[data-open-formula-q]").forEach((b) => b.addEventListener("click", () => {
      const fid = b.dataset.openFormulaQ;
      const f = SIE_FORMULAS.find((x) => x.id === fid);
      const ids = FORMULA_MATCHES.get(fid) || [];
      if (ids.length) jumpToPractice({ qIds: ids, qIdsLabel: f ? `公式：${f.title}` : "公式练习" });
    }));
    grammar.bind($("#grammarPanel"));
    $$("[data-vsec]").forEach((b) => b.addEventListener("click", () => { visualSection = b.dataset.vsec; render(); }));
    $("#visualHideMastered")?.addEventListener("change", (e) => { visualHideMastered = e.target.checked; render(); });
    $$("[data-master-card]").forEach((b) => b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const added = toggleMasteredCard(b.dataset.masterCard);
      showToast(added ? "已标记为已掌握 ✅" : "已取消已掌握标记");
      render();
    }));
    $$("[data-zoom-idx]").forEach((el) => {
      const open = () => openImageLightbox(lastVisualList, Number(el.dataset.zoomIdx));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } });
    });
    $("#cheatSearchInput")?.addEventListener("input", (e) => {
      cheatSearch = e.target.value;
      render();
      const input = $("#cheatSearchInput");
      if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    });
    $$("[data-nmode],[data-ntopic]").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.nmode !== undefined) numberMode = ["学习","自测","5 分钟冲刺"][Number(b.dataset.nmode)];
      else numberTopic = Number(b.dataset.ntopic)-1;
      render();
    }));
    $("#printCheatBtn")?.addEventListener("click", () => window.print());

    // Glossary
    $$("[data-scope]").forEach(b => b.addEventListener("click", () => {
      setWordScope(b.dataset.scope === "75");
      syncUrlHash(false);
      render();
    }));
    $$("[data-gmode]").forEach((b) => b.addEventListener("click", () => {
      glossaryMode = b.dataset.gmode;
      flashFlipped = false;
      if (glossaryMode === "flashcard" && state.lastFlashTerm) {
        const savedIdx = getFlashcardList().findIndex((x) => x.term === state.lastFlashTerm);
        if (savedIdx >= 0) flashIdx = savedIdx;
      }
      syncUrlHash(false);
      render();
    }));
    $$("[data-gsort]").forEach((b) => b.addEventListener("click", () => { glossarySort = b.dataset.gsort; flashIdx = 0; flashFlipped = false; flashShuffle = false; render(); }));
    $$("[data-gcat]").forEach((b) => b.addEventListener("click", () => { glossaryCat = b.dataset.gcat; flashIdx = 0; flashFlipped = false; gQuizSession = null; render(); }));
    $$("[data-fdir]").forEach((b) => b.addEventListener("click", () => { flashDir = b.dataset.fdir; flashFlipped = false; render(); }));
    $("#glossarySearchInput")?.addEventListener("input", (e) => {
      glossarySearch = e.target.value;
      flashIdx = 0;
      flashFlipped = false;
      render();
      const input = $("#glossarySearchInput");
      if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    });
    $("#gOnlyHard")?.addEventListener("change", (e) => { glossaryOnlyHard = e.target.checked; flashIdx = 0; flashFlipped = false; gQuizSession = null; render(); });
    $("#gOnlyWrong")?.addEventListener("change", (e) => { glossaryOnlyWrong = e.target.checked; flashIdx = 0; flashFlipped = false; gQuizSession = null; render(); });
    $("#gOnlyDue")?.addEventListener("change", (e) => { glossaryOnlyDue = e.target.checked; flashIdx = 0; flashFlipped = false; gQuizSession = null; render(); });
    $("#gOnlyAbbr")?.addEventListener("change", (e) => { glossaryOnlyAbbr = e.target.checked; flashIdx = 0; flashFlipped = false; gQuizSession = null; render(); });
    $("#gOnlyPair")?.addEventListener("change", (e) => { glossaryOnlyPair = e.target.checked; flashIdx = 0; flashFlipped = false; gQuizSession = null; render(); });
    $("#gHideKnown")?.addEventListener("change", (e) => { glossaryHideKnown = e.target.checked; flashIdx = 0; flashFlipped = false; gQuizSession = null; render(); });
    $("#gMaskZh")?.addEventListener("change", (e) => { glossaryMaskZh = e.target.checked; glossaryRevealedTerms.clear(); render(); });
    $("#exportAnkiBtn")?.addEventListener("click", exportGlossaryAnki);
    $$("[data-proctor-speak]").forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      stopProctorPlayback();
      const line = b.closest(".proctor-line");
      line?.classList.add("is-playing");
      speakProctorText(b.dataset.proctorSpeak, proctorRate, () => line?.classList.remove("is-playing"));
    }));
    $$("[data-pmode]").forEach((b) => b.addEventListener("click", () => {
      stopProctorPlayback();
      proctorMode = b.dataset.pmode;
      render();
    }));
    $("#proctorPlayAllBtn")?.addEventListener("click", playAllProctorLines);
    $("#proctorRateSelect")?.addEventListener("change", (e) => { proctorRate = Number(e.target.value) || 1.0; });
    $("#proctorVoiceSelect")?.addEventListener("change", (e) => { proctorVoiceURI = e.target.value || ""; });
    $("#proctorListenRevealBtn")?.addEventListener("click", () => { proctorListenRevealed = !proctorListenRevealed; render(); });
    $("#proctorListenNextBtn")?.addEventListener("click", () => {
      const total = getAllProctorLines().length;
      if (total > 1) {
        let next = proctorListenIdx;
        while (next === proctorListenIdx) next = Math.floor(Math.random() * total);
        proctorListenIdx = next;
      }
      proctorListenRevealed = false;
      render();
    });
    $("#proctorDrillRevealBtn")?.addEventListener("click", () => { proctorDrillRevealed = !proctorDrillRevealed; render(); });
    $("#proctorDrillNextBtn")?.addEventListener("click", () => {
      if (proctorDrillStep < proctorDrillOrder.length - 1) {
        proctorDrillStep++;
        proctorDrillRevealed = false;
        render();
      }
    });
    $("#proctorDrillRestartBtn")?.addEventListener("click", () => {
      proctorDrillOrder = [];
      proctorDrillStep = 0;
      proctorDrillRevealed = false;
      render();
    });
    $$("[data-pcheck]").forEach((cb) => cb.addEventListener("change", () => {
      const id = cb.dataset.pcheck;
      const set = new Set(state.proctorChecks || []);
      if (cb.checked) set.add(id);
      else set.delete(id);
      state.proctorChecks = Array.from(set);
      saveState();
      render();
    }));
    $$("[data-speak]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); speakWord(b.dataset.speak, false); }));
    $$("[data-speak-ex]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); speakWord(b.dataset.speakEx, true); }));
    $$("[data-known]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggleKnownWord(b.dataset.known); }));
    $$("[data-open-term-q]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openTermQuestionsModal(b.dataset.openTermQ); }));
    $$("[data-reveal-term]").forEach((card) => card.addEventListener("click", () => { glossaryRevealedTerms.add(card.dataset.revealTerm); render(); }));
    $$("[data-srs]").forEach((b) => b.addEventListener("click", () => rateWordSrs(b.dataset.srsTerm, Number(b.dataset.srs), true)));
    $("#flashShuffleBtn")?.addEventListener("click", shuffleFlashcards);
    $("#flashUnshuffleBtn")?.addEventListener("click", () => { flashShuffle = false; flashShuffleOrder = []; flashIdx = 0; flashFlipped = false; state.lastFlashTerm = getFlashcardList()[0]?.term || null; saveState(); render(); });
    $("#flashCardBox")?.addEventListener("click", () => { flashFlipped = !flashFlipped; render(); });
    $("#flashPrevBtn")?.addEventListener("click", () => {
      if (flashIdx > 0) {
        flashIdx--;
        flashFlipped = false;
        const fl = getFlashcardList();
        state.lastFlashTerm = fl[flashIdx]?.term || null;
        saveState();
        render();
      }
    });

    const fBox = $("#flashCardBox");
    if (fBox) {
      let sx = 0, sy = 0;
      fBox.addEventListener("touchstart", (e) => { sx = e.changedTouches[0]?.screenX || 0; sy = e.changedTouches[0]?.screenY || 0; }, { passive: true });
      fBox.addEventListener("touchend", (e) => {
        const dx = (e.changedTouches[0]?.screenX || 0) - sx;
        const dy = (e.changedTouches[0]?.screenY || 0) - sy;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && !$("#flashNextBtn")?.disabled) $("#flashNextBtn")?.click();
          else if (dx > 0 && !$("#flashPrevBtn")?.disabled) $("#flashPrevBtn")?.click();
        }
      }, { passive: true });
    }
    $("#flashNextBtn")?.addEventListener("click", () => {
      const fl = getFlashcardList();
      if (flashIdx < fl.length - 1) {
        flashIdx++;
        flashFlipped = false;
        state.lastFlashTerm = fl[flashIdx]?.term || null;
        saveState();
        render();
      }
    });

    // Glossary Quiz
    $("#startGQuizEnBtn")?.addEventListener("click", () => startGlossaryQuiz(null, "en2zh"));
    $("#startGQuizClozeBtn")?.addEventListener("click", () => startGlossaryQuiz(null, "cloze"));
    $("#retryGQuizWrongBtn")?.addEventListener("click", () => {
      const wrongs = (gQuizSession?.items || []).filter((it) => it.picked !== it.answer).map((it) => it.w);
      startGlossaryQuiz(wrongs, gQuizSession?.mode || "en2zh");
    });
    $("#exitGQuizBtn")?.addEventListener("click", () => { gQuizSession = null; render(); });
    $("#gQuizShowHintBtn")?.addEventListener("click", () => {
      if (!gQuizSession) return;
      const it = gQuizSession.items[gQuizSession.idx];
      if (it) { it.showHint = true; it.usedHint = true; render(); }
    });
    $$("[data-gqrate]").forEach((b) => b.addEventListener("click", () => {
      rateWordSrs(b.dataset.gqterm, Number(b.dataset.gqrate), false);
      showToast("已更新该词复习节奏");
    }));
    $$("[data-gqpick]").forEach((b) => b.addEventListener("click", () => {
      if (!gQuizSession) return;
      const it = gQuizSession.items[gQuizSession.idx];
      if (!it || it.picked !== null) return;
      it.picked = b.dataset.gqpick;
      if (it.picked !== it.answer) {
        rateWordSrs(it.w.term, 0, false);
        return;
      }
      render();
    }));
    $("#gQuizNextBtn")?.addEventListener("click", () => {
      if (!gQuizSession) return;
      if (gQuizSession.idx >= gQuizSession.items.length - 1) gQuizSession.finished = true;
      else gQuizSession.idx++;
      render();
    });
  }

  // Global Listeners
  function initGlobal() {
    $$(".nav-btn, .mtab-btn").forEach((b) => b.addEventListener("click", () => navigate(b.dataset.view)));
    $("#brandHome").addEventListener("click", () => navigate("dashboard"));

    // PWA Install Prompt
    let deferredPrompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      const row = $("#pwaInstallRow");
      if (row) row.hidden = false;
    });
    $("#pwaInstallBtn")?.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      const row = $("#pwaInstallRow");
      if (row) row.hidden = true;
    });
    $("#themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Settings Modal
    const modal = $("#settingsModal");
    const openModal = () => {
      $("#examDateInput").value = state.examDate || "";
      $("#defaultLangSelect").value = state.langMode;
      $("#importStatus").hidden = true;
      modal.hidden = false;
    };
    $("#settingsBtn").addEventListener("click", openModal);
    $("#closeSettingsBtn").addEventListener("click", () => { modal.hidden = true; });
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

    $("#examDateInput").addEventListener("change", (e) => {
      state.examDate = e.target.value;
      updateCountdown();
      saveState();
      showToast("考试日期已更新");
    });
    $("#defaultLangSelect").addEventListener("change", (e) => {
      state.langMode = e.target.value;
      saveState();
      render();
    });

    // Download JSON template
    $("#downloadTemplateBtn").addEventListener("click", () => {
      const sample = [
        {
          id: "CUSTOM-001",
          section: 1,
          topic: "Sample Topic",
          topicZh: "示例考点",
          difficulty: "high-yield",
          qEn: "Sample English question stem?",
          qZh: "示例中文题干？",
          options: [
            { key: "A", en: "Option A", zh: "选项 A" },
            { key: "B", en: "Option B", zh: "选项 B" },
            { key: "C", en: "Option C", zh: "选项 C" },
            { key: "D", en: "Option D", zh: "选项 D" }
          ],
          answer: "A",
          expEn: "English rationale.",
          expZh: "中文解析。",
          corePoint: "一句话核心考点",
          tip: "一句话解题技巧"
        }
      ];
      downloadFile("sie_question_template.json", JSON.stringify(sample, null, 2), "application/json");
    });

    const switcher = $("#switchBank");
    switcher.hidden = !personal.length;
    switcher.textContent = privateMode ? "切回原题库" : "使用个人题库";
    $("#bankStatus").textContent = privateMode ? "当前使用个人 75 题，错题和收藏保留。" : "导入专用文件后切换，仅在本浏览器保存。";
    $("#importJsonInput").closest(".setting-row").style.display = privateMode ? "none" : "";
    switcher.onclick = () => {
      localStorage.setItem(MODE_KEY, privateMode ? "0" : "1");
      location.reload();
    };
    $("#personalFile").onchange = async (event) => {
      const file = event.target.files[0];
      if (!file) return;
      try {
        const bytes = await file.arrayBuffer();
        // Only accept the reviewed pack, since the renderer trusts question metadata.
        const hash = await crypto.subtle.digest("SHA-256", bytes);
        const hex = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2,"0")).join("");
        if (hex !== "8da8977c41484b99a695a9c85cffae3923ad074ea5d3b2da150521d3efd1f213") throw Error("请使用配套的个人练习75题.json");
        localStorage.setItem(BANK_KEY, new TextDecoder().decode(bytes));
        localStorage.setItem(MODE_KEY, "1");
        location.reload();
      } catch (err) {
        $("#bankStatus").textContent = "导入失败：" + err.message;
        event.target.value = "";
      }
    };

    // Import JSON question bank
    $("#importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const status = $("#importStatus");
        try {
          const arr = JSON.parse(String(reader.result));
          if (!Array.isArray(arr)) throw new Error("JSON 顶层必须是数组");
          const valid = arr.filter((q) => q && q.id && q.section && q.qEn && Array.isArray(q.options) && q.answer);
          if (!valid.length) throw new Error("未检测到符合格式的题目");
          customQuestions = mergeQuestions(customQuestions, valid);
          localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(customQuestions));
          ALL_QUESTIONS = mergeQuestions(BASE_QUESTIONS, customQuestions);
          rebuildGlossaryIndex();
          grammar.setBank(ALL_QUESTIONS, BASE_QUESTIONS);
          rebuildFormulaIndex();
          computeFilteredList();
          status.hidden = false;
          status.textContent = `✓ 成功导入 ${valid.length} 道题，当前题库共 ${ALL_QUESTIONS.length} 道题！`;
          render();
        } catch (err) {
          status.hidden = false;
          status.textContent = `导入失败：${err.message}`;
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    // Export wrong bank as Markdown
    $("#exportWrongMdBtn").addEventListener("click", () => {
      const wrongQs = state.wrongBank.map((id) => savedQuestion(id)).filter(Boolean);
      if (!wrongQs.length) { showToast("错题本为空，暂无可导出内容"); return; }
      const md = [
        "# SIE 错题复习笔记",
        `> 导出时间：${new Date().toLocaleString("zh-CN")} · 共 ${wrongQs.length} 题`,
        "",
        ...wrongQs.map((q) => [
          `## [${q.id}] ${q.topicZh} (${q.topic})`,
          `**EN:** ${q.qEn}`,
          `**中文:** ${q.qZh}`,
          ...q.options.map((o) => `- ${o.key}. ${o.en} / ${o.zh}`),
          `**正确答案：** ${q.answer}`,
          `**解析：** ${q.expZh}`,
          `**核心考点：** ${q.corePoint}`,
          `**解题技巧：** ${q.tip}`,
          ""
        ].join("\n"))
      ].join("\n");
      downloadFile("SIE_错题本.md", md, "text/markdown");
      showToast("已导出 SIE_错题本.md");
    });

    // Export / Import Progress
    $("#exportProgressBtn").addEventListener("click", () => {
      downloadFile("sie_progress_backup.json", JSON.stringify(state, null, 2), "application/json");
      showToast("已导出学习进度备份");
    });
    $("#importProgressInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = { ...defaultState, ...parsed };
          grammar.setBank(ALL_QUESTIONS, BASE_QUESTIONS);
          saveState();
          applyTheme();
          updateCountdown();
          render();
          showToast("学习进度已恢复！");
        } catch {
          showToast("进度文件格式有误");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    // Reset progress
    $("#resetProgressBtn").addEventListener("click", () => {
      if (!confirm("确定清空所有做题记录、拆句进度、错题本和收藏？此操作不可撤销。")) return;
      state.answers = {};
      state.wrongBank = [];
      state.bookmarks = [];
      state.lastQuestionId = null;
      state.mockHistory = [];
      state.mockSeenIds = [];
      state.seenQuestionIds = [];
      state.wrongCounts = {};
      state.grammarProgress = {};
      grammar.setBank(ALL_QUESTIONS, BASE_QUESTIONS);
      try { sessionStorage.removeItem(ACTIVE_MOCK_KEY); } catch {}
      saveState();
      render();
      showToast("学习进度已清空");
    });

    // Keyboard shortcuts in Practice & Glossary views
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (tag === "SUMMARY" && e.key === "Enter")) return;
      if (document.getElementById("termQuestionsModal")) {
        if (e.key === "Escape") { document.getElementById("termQuestionsModal")?.remove(); document.body.classList.remove("modal-open"); }
        return;
      }

      if (currentView === "glossary") {
        if (glossaryMode === "flashcard") {
          const fl = getFlashcardList();
          const w = fl[flashIdx];
          if (!w) return;
          if (e.key === " " || e.key === "Enter") { e.preventDefault(); flashFlipped = !flashFlipped; render(); }
          else if (e.key === "ArrowRight") { if (flashIdx < fl.length - 1) { flashIdx++; flashFlipped = false; state.lastFlashTerm = fl[flashIdx].term; saveState(); render(); } }
          else if (e.key === "ArrowLeft") { if (flashIdx > 0) { flashIdx--; flashFlipped = false; state.lastFlashTerm = fl[flashIdx].term; saveState(); render(); } }
          else if (e.key === "1") rateWordSrs(w.term, 0, true);
          else if (e.key === "2") rateWordSrs(w.term, 1, true);
          else if (e.key === "3") rateWordSrs(w.term, 2, true);
          else if (e.key.toUpperCase() === "S") speakWord(w.term, false);
        } else if (glossaryMode === "quiz" && gQuizSession && !gQuizSession.finished) {
          const it = gQuizSession.items[gQuizSession.idx];
          if (!it) return;
          if (["1", "2", "3", "4"].includes(e.key) && it.picked === null) {
            const c = it.choices[Number(e.key) - 1];
            if (c) {
              it.picked = c.term;
              if (it.picked !== it.answer) rateWordSrs(it.w.term, 0, false);
              else render();
            }
          } else if ((e.key === "Enter" || e.key === "ArrowRight") && it.picked !== null) {
            if (gQuizSession.idx >= gQuizSession.items.length - 1) gQuizSession.finished = true;
            else gQuizSession.idx++;
            render();
          }
        }
        return;
      }

      if (currentView !== "practice") return;
      const q = filteredList[practiceIdx];
      if (!q) return;

      const k = e.key.toUpperCase();
      if (["A", "B", "C", "D"].includes(k) && state.practiceMode === "quiz") {
        recordAnswer(q, k);
        render();
      } else if (["1", "2", "3", "4"].includes(k) && state.practiceMode === "quiz") {
        const map = { "1": "A", "2": "B", "3": "C", "4": "D" };
        recordAnswer(q, map[k]);
        render();
      } else if (e.key === "ArrowRight" || (e.key === "Enter" && state.answers[q.id])) {
        if (practiceIdx < filteredList.length - 1) { practiceIdx++; revealZhTemp = false; render(); }
      } else if (e.key === "ArrowLeft") {
        if (practiceIdx > 0) { practiceIdx--; revealZhTemp = false; render(); }
      } else if (k === "Z") {
        if (state.langMode === "en") { revealZhTemp = !revealZhTemp; render(); }
      } else if (k === "F") {
        toggleBookmark(q.id);
      }
    });
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // Boot
  applyTheme();
  updateCountdown();
  updateBadges();
  computeFilteredList();
  initGlobal();
  restoreActiveMockSnapshot();

  // Restore exact route on refresh (URL hash > saved last hash) & support browser Back/Forward
  const initialHash = location.hash || (() => { try { return localStorage.getItem("sie_review_last_hash_v1") || ""; } catch { return ""; } })();
  if (initialHash) applyHashRoute(initialHash);
  syncUrlHash(true);
  if (currentView === "mock" && mockSession && !mockSession.finished) startMockTimer();
  window.addEventListener("hashchange", () => {
    if (isApplyingHash) return;
    applyHashRoute(location.hash);
    if (currentView === "mock" && mockSession && !mockSession.finished) startMockTimer();
    else stopMockTimer();
    render();
  });
  window.addEventListener("popstate", () => {
    if (isApplyingHash) return;
    if (location.hash) {
      applyHashRoute(location.hash);
      if (currentView === "mock" && mockSession && !mockSession.finished) startMockTimer();
      else stopMockTimer();
      render();
    }
  });
  render();
})();
