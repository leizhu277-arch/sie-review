window.SIE_META = {
  examName: "FINRA Securities Industry Essentials (SIE)",
  defaultExamDate: "2026-12-28",
  mockConfig: {
    official80: { total: 80, scored: 75, pretest: 5, minutes: 105, passScore: 70, blind: true, counts: { 1: 12, 2: 33, 3: 23, 4: 7 } },
    full: { total: 75, minutes: 105, passScore: 70, counts: { 1: 12, 2: 33, 3: 23, 4: 7 } },
    mini: { total: 25, minutes: 35, passScore: 70, counts: { 1: 4, 2: 11, 3: 8, 4: 2 } }
  },
  sections: [
    {
      id: 1,
      code: "S1",
      titleZh: "资本市场知识",
      titleEn: "Knowledge of Capital Markets",
      weight: 16,
      scoredItems: 12,
      color: "#2563EB",
      desc: "监管机构、市场结构、一级/二级市场、发行承销流程、宏观经济周期与货币/财政政策。"
    },
    {
      id: 2,
      code: "S2",
      titleZh: "金融产品与风险",
      titleEn: "Understanding Products and Their Risks",
      weight: 44,
      scoredItems: 33,
      color: "#0F766E",
      desc: "股权、公司债/国债/市政债、基金/ETF/UIT、期权基础、DPP/REIT/年金及各类系统性与非系统性风险（占比最高！）。"
    },
    {
      id: 3,
      code: "S3",
      titleZh: "交易、客户账户与违禁行为",
      titleEn: "Understanding Trading, Customer Accounts & Prohibited Activities",
      weight: 31,
      scoredItems: 23,
      color: "#7C3AED",
      desc: "T+1 交收、Reg T、订单类型、开户合规、现金/保证金/退休账户、反洗钱 AML、内幕交易与市场操纵。"
    },
    {
      id: 4,
      code: "S4",
      titleZh: "监管框架概览",
      titleEn: "Overview of the Regulatory Framework",
      weight: 9,
      scoredItems: 7,
      color: "#B45309",
      desc: "SRO 自律监管、券商与从业人员注册（U4/U5）、继续教育 CE、失格条件、档案保存、客户投诉与员工行为准则。"
    }
  ],
  cheatSheet: {
    topMustKnow: {
      mnemonics: [
        { code: "SLoBS / BLiSS", title: "挂单位置铁律", body: "现价上方：Sell Limit & Buy Stop；现价下方：Buy Limit & Sell Stop。挂反立即成交！" },
        { code: "OBaLoSS", title: "除息日自动下调", body: "现价下方的 GTC 挂单（Buy Limit / Sell Stop / Sell Stop-Limit）除息日自动减股息（标 DNR 除外）；≥25% 拆股照调！" },
        { code: "PRIME", title: "系统性风险（不可分散）", body: "Purchasing power（通胀）/ Reinvestment / Interest rate / Market / Exchange rate（汇率）。" },
        { code: "D-E-R-P", title: "股息四大日期", body: "Declaration → Ex-Date / Record Date（T+1 下同日！）→ Payable。D/R/P 董事会定，E 交易所定。" },
        { code: "P-L-I", title: "反洗钱三阶段", body: "Placement（放置）→ Layering（分层离析）→ Integration（融合洗白）。" },
        { code: "3 - 4 - 6 - 终身", title: "档案保存年限", body: "3 年（邮件/订单/确认单/广告）；4 年（FINRA 投诉，MSRB 6 年）；6 年（对账单/总账，前 2 年易取）；终身（章程/纪要/Form BD）。" },
        { code: "50 · 59½ · 73/75", title: "退休账户年龄轴", body: "50 岁可追加 Catch-Up；59½ 岁免 10% 提前取款罚金；传统 IRA 1951–1959 出生 73 岁、1960+ 出生 75 岁开始强制 RMD（逾期罚 25%，补救 10%；Roth 生前无 RMD）。" },
        { code: "ABC / DPM", title: "券商身份与收费", body: "Agency = Broker = Commission（不担库存风险）；Dealer = Principal = Markup/Markdown（动用自有库存）。" }
      ],
      confusingPairs: [
        { a: "1933 证券法", b: "1934 证券交易法", diff: "1933 = 一级市场新发 / 招股书 Prospectus；1934 = 二级交易 / 创立 SEC / Reg T / 10b-5" },
        { a: "OBA (Rule 3270)", b: "PST (Rule 3280)", diff: "非证券有偿兼职须【事先书面通知】；私下证券交易（涉报酬）须【事先书面批准】；无报酬 PST 仍须事先书面通知+公司书面确认（新 3290 到 2027-10-25 才生效）" },
        { a: "SIPC", b: "FDIC", diff: "SIPC 保券商倒闭 $500K/$250K 现金（非政府）；FDIC 保银行存款 $250K（政府）；两者都不保投资亏损！" },
        { a: "TRACE / EMMA / EDGAR", b: "BrokerCheck", diff: "TRACE=公司债成交(15min)；EMMA=市政债(MSRB)；EDGAR=公司财报(SEC)；BrokerCheck=查从业者背景(FINRA)" },
        { a: "ROA (累积权益)", b: "LOI (意向书)", diff: "ROA 算【当前市值含上涨】且无期限；LOI 为【13 个月 + 追溯 90 天】，只靠新入金凑额、无强制约束力" },
        { a: "FIFO (默认卖股)", b: "LIFO (年金部分取)", diff: "未指定批次卖股默认先进先出 FIFO；非合格年金积累期部分取款按后进先出 LIFO（盈利先出、普通税率）" },
        { a: "Gifted (生前赠与)", b: "Inherited (身后继承)", diff: "赠与盈利沿用原成本（Carryover Basis）；继承按身故日市价 Step-Up 并自动算长期！" },
        { a: "Fixed Annuity", b: "Variable Annuity", diff: "固定年金 = 保险公司担风险 = 【非证券】；变额年金 = 客户担风险 = 【证券】（须证券+保险双执照）" },
        { a: "GO Bond", b: "Revenue Bond", diff: "GO = 征税权 + 选民投票 + 风险低 + 竞争招标；Revenue = 项目收费 + 无需投票 + 看 DSCR + 协商承销" },
        { a: "Stop Order", b: "Stop-Limit Order", diff: "普通 Stop 触发变【市价单】（保成交怕滑点）；Stop-Limit 触发变【限价单】（保价怕跳空卖不掉）" },
        { a: "Time & Price (非全权)", b: "3A (全权 Discretionary)", diff: "只定时间/价格（当日有效）不算全权；自行决定 Asset / Action / Amount 任一须书面授权 + 主管签批" },
        { a: "监管 Wash Sale", b: "税务 Wash Sale", diff: "监管 = 虚假对倒操纵（违法）；IRS = 亏卖前后 ±30 天买回（不违法，当期亏损延后抵税）" },
        { a: "Late Trading", b: "Market Timing", diff: "Late Trading（4 PM 后按当日净值成交）= 绝对违法；Market Timing（快进快出）= 基金劝阻限制但不一律刑事违法" },
        { a: "Rule 5130", b: "Rule 5131", diff: "5130 = 禁卖 Equity IPO 给券商自己人（债券/优先股豁免）；5131 = 禁 Spinning 向投行客户高管私配新股" }
      ],
      quickTraps: [
        "【2026 新规】Rule 3220 礼品上限已于 2026-03-30 从 $100 提高至 $300/人/年；主人亲自陪同的正常招待不计入。",
        "【T+1 联动】常规交收 = T+1；Reg T 付款 = T+3 (S+2)；现金除息日 = 与 Record Date 同日；期权交易与行权正股交割均为 T+1。",
        "【未注册人员】绝不能接任何订单（哪怕是客户主动打来的 Unsolicited Order！）也不得拿交易佣金。",
        "【零风险误区】国债几乎无违约风险，但长期国债仍有剧烈利率风险与通胀风险；货币市场基金不受 FDIC 保护。",
        "【不放进 IRA】市政债（已免税）和变额年金（高费率重复延税）原则上不建议放进 IRA。",
        "【POA 死亡】包括 Durable POA 在内，任何授权书在账户持有人去世后一律立即失效！",
        "【FINRA 权限】FINRA 是非政府 SRO，无传票权、无权判坐牢（刑案移交 DOJ），但拒不配合 Rule 8210 可永久禁入。",
        "【招股书交付】上市 IPO 25 天，非上市 IPO 90 天，非上市增发 40 天，上市增发 0 天（口诀：IPO 上 25 下 90，增发上 0 下 40）。"
      ]
    },
    keyNumbers: [
      { label: "常规交收周期 (Regular-Way)", value: "T+1", note: "股票、公司债、市政债、期权（含行权正股）、国债均为 T+1（2024 年 5 月起实施）" },
      { label: "Reg T 客户付款期限", value: "T+3 (S+2)", note: "交收后 2 个营业日内付款，逾期卖出并冻结账户 90 天（≤$1,000 可豁免强平）" },
      { label: "SIPC 保护上限", value: "$500,000", note: "含现金上限 $250,000；按 Separate Capacity 独立算；不保市场亏损或期货" },
      { label: "FDIC 存款保险上限", value: "$250,000", note: "仅保银行存款（支票/储蓄/MMDA/CD）；不保股票、债券、货币市场基金" },
      { label: "券商送礼上限 (Rule 3220)", value: "$300 / 人 / 年", note: "2026-03-30 起由 $100 提高至 $300；陪同在场的正常招待/小额 Logo 另算" },
      { label: "MSRB 政治献金 (Rule G-37)", value: "$250 / 2 年禁令", note: "仅限有投票权候选人；无投票权 $1 也违规；触发 2 年禁接市政协商承销" },
      { label: "Reg T 初始 / 最低开户保证金", value: "50% / $2,000", note: "买股低于 $2,000 付 100%；新股 IPO 与开放式基金须持有 30 天才可作抵押" },
      { label: "维持保证金（FINRA 最低）", value: "25% / 30%", note: "多头 25%（触线速算 Debit ÷ 0.75）；空头 30%（股价 ≥$5 取 $5/股与 30% 较大值；<$5 取 $2.50/股与 100% 较大值）；再质押上限 140% Debit" },
      { label: "日内交易 PDT（2026 新旧过渡）", value: "$25K → 取消", note: "旧制：5 日 ≥4 次须 $25,000；FINRA 26-10 已于 2026-06-04 生效（券商过渡至 2027-10-20），已切换券商改为实时盘中保证金" },
      { label: "现金交易报告 CTR", value: "> $10,000", note: "单一营业日累计纯现金超过 $10,000（不含支票/电汇），15 天内报 FinCEN" },
      { label: "可疑活动报告 SAR", value: "≥ $5,000", note: "30 天内报 FinCEN，严禁通知客户 (No Tipping Off)，保存 5 年" },
      { label: "AML CDD 受益所有人", value: "≥ 25%", note: "识别 ≥25% 自然人股东 + 1 名控制人；独立测试每年一次 (Annually)" },
      { label: "12b-1 费用上限", value: "1% / 0.25%", note: "分销 0.75% + 服务 0.25%；若称 No-Load，12b-1 ≤ 0.25% 且 POP = NAV" },
      { label: "前端销售费 (Sales Charge) 上限", value: "8.5%", note: "SC% = (POP − NAV) ÷ POP（分母永远是 POP！）" },
      { label: "LOI 意向书", value: "13 月 / 90 天", note: "最长 13 个月，最多向前追溯 90 天，无约束力，仅靠入金达标" },
      { label: "共同基金法定赎回打款", value: "7 自然日", note: "1940 法案：独立董事 ≥ 40%；分散化基金 75-5-10；Subchapter M 分配 ≥ 90%" },
      { label: "豁免发行募资上限", value: "$5M / $20M / $75M", note: "Reg CF ≤ $5M；Reg A+ Tier 1 ≤ $20M；Tier 2 ≤ $75M" },
      { label: "投资者身份资产门槛", value: "$1M / $50M / $100M", note: "Accredited >$1M 净资产(不含自住房)；Institutional ≥$50M；QIB (144A) ≥$100M" },
      { label: "大额持有 vs 内部人", value: "> 5% / ≥ 10%", note: "持股 >5% 举牌申报 13D/13G；董监高与 ≥10% 股东 6 个月短线利润必退还公司" },
      { label: "Rule 144 受限股转售", value: "6 个月 / 1%", note: "报告公司锁 6 个月；每 90 天限卖 Max(1%, 4周均量)；>5,000股/$50K 报 Form 144" },
      { label: "全市场熔断 (S&P 500)", value: "7% / 13% / 20%", note: "3:25 PM 前 7%/13% 停 15 分钟；3:25 PM 后仅 20% 触发全天休市" },
      { label: "Rule 2210 客户沟通", value: "25 人 / 30 天", note: "≤25 散户 = Correspondence；>25 = Retail（事前审批）；新券商首年 10 营业日前预审" },
      { label: "TCPA 陌拜时段", value: "8 AM – 9 PM", note: "按被叫方当地时间；国家 DNC 豁免：交易后 18 个月 / 询价后 3 个月" },
      { label: "老年人保护 (Rule 2165)", value: "65+ / 15 营业日", note: "首次冻结出金/交易最长 15 个营业日；2 个营业日内通知相关方" },
      { label: "账户核对与转户 ACATS", value: "36 个月 / 1+3 天", note: "开户后 30 天及每 36 个月核对客户记录；ACATS 1 营业日验证 + 3 营业日划转" },
      { label: "Form U4 / U5 / SIE 有效期", value: "30/10 天 · 2/4 年", note: "U4 常规 30 天（失格 10 天）；U5 30 天内提交 FINRA 并同步交付本人副本；离职保留管辖 2 年；SIE 有效 4 年" },
      { label: "客户投诉与重大事件 (4530)", value: "15 天 / 30 天", note: "书面投诉季报 = 季末后 15 天；重大受罚/舞弊事件 = 30 天；仲裁赔付 = 30 天" },
      { label: "预扣税与资本亏损抵扣", value: "24% / 20% / $3K", note: "W-9 缺号备用预扣 24%；401(k) 间接转存预扣 20%；净资本亏损每年抵普通收入 $3,000" }
    ],
    bondSeesaw: [
      { title: "溢价债券 (Premium Bond)", order: "NY > CY > YTM > YTC", desc: "市价 > 面值 ($1,000)；利率下跌所致；确认单报 YTC (Yield-to-Worst)" },
      { title: "平价债券 (Par Bond)", order: "NY = CY = YTM = YTC", desc: "市价 = 面值 ($1,000)" },
      { title: "折价债券 (Discount Bond)", order: "NY < CY < YTM < YTC", desc: "市价 < 面值 ($1,000)；利率上涨所致；确认单报 YTM" }
    ],
    bondQuotes: [
      { type: "T-Bill（短期国库券）", format: "Discount Yield %（贴现收益率）", calendar: "Actual / 360", tax: "交联邦税，免州/地方税" },
      { type: "T-Note / T-Bond", format: "1/32 点（例 99:16 = $995.00）", calendar: "Actual / Actual", tax: "交联邦税，免州/地方税" },
      { type: "公司债 (Corporate)", format: "1/8 点（例 102¾ = $1,027.50）", calendar: "30 / 360", tax: "联邦/州/地方全应税" },
      { type: "市政债 (Municipal)", format: "1/8 点或 Yield Basis", calendar: "30 / 360", tax: "免联邦；本州/领地三重免税" },
      { type: "GNMA / FNMA / FHLMC", format: "1/32 点 / 按月还本付息", calendar: "月付", tax: "联邦/州/地方全应税" },
      { type: "FHLB / FFCB 机构债", format: "面值百分比", calendar: "半年付", tax: "交联邦税，免州/地方税" }
    ],
    optionsMatrix: [
      { pos: "Long Call 买看涨", view: "看涨 Bullish", maxGain: "无限 Unlimited", maxLoss: "权利金 Premium", bep: "Strike + Premium", hint: "Call Up · 开仓 Debit" },
      { pos: "Short Call 卖看涨", view: "看跌/不涨 Bearish", maxGain: "权利金 Premium", maxLoss: "无限 Unlimited", bep: "Strike + Premium", hint: "唯一无限亏损 · 开仓 Credit" },
      { pos: "Long Put 买看跌", view: "看跌 Bearish", maxGain: "(Strike − P) × 100", maxLoss: "权利金 Premium", bep: "Strike − Premium", hint: "Put Down · 开仓 Debit" },
      { pos: "Short Put 卖看跌", view: "看涨/不跌 Bullish", maxGain: "权利金 Premium", maxLoss: "(Strike − P) × 100", bep: "Strike − Premium", hint: "负负得正看涨 · 接盘买股" },
      { pos: "Covered Call（持股+卖Call）", view: "中性/温和看涨", maxGain: "(K − 成本 + P)×100", maxLoss: "(成本 − P)×100", bep: "成本 − Premium", hint: "增收权利金，放弃暴涨" },
      { pos: "Protective Put（持股+买Put）", view: "看涨但买保险", maxGain: "无限 Unlimited", maxLoss: "(成本 − K + P)×100", bep: "成本 + Premium", hint: "锁住下跌风险，保留上涨" },
      { pos: "Long Straddle（买Call+买Put）", view: "押双边大波动", maxGain: "无限 Unlimited", maxLoss: "总权利金", bep: "K ± 总权利金", hint: "波动率越高越值钱" }
    ],
    agencies: [
      { name: "SEC", scope: "联邦最高证券监管机构；执行 1933/1934/1940 法案；审披露不评好坏" },
      { name: "FINRA", scope: "非政府自律组织 (SRO)；监管券商与从业者；无权发传票/判坐牢（刑案交 DOJ）" },
      { name: "MSRB", scope: "制定市政债规则（含 G-37），无执法权；不管市政政府发行人（Tower Amendment）" },
      { name: "CBOE / OCC", scope: "CBOE = 期权交易所；OCC = 上市期权唯一发行/清算/担保人（随机指派，≥$0.01 自动行权）" },
      { name: "DTCC (DTC/NSCC)", scope: "美股/债券集中清算、托管与 T+1 簿记交收" },
      { name: "Federal Reserve (FRB)", scope: "12 家地区银行；FOMC 12 人投票；管理 Reg T（券商）、Reg U（银行）、Discount Rate" },
      { name: "FinCEN / OFAC", scope: "均属财政部；FinCEN 管 CTR/SAR；OFAC 管 SDN 制裁名单（命中立即冻结并上报）" },
      { name: "CFTC / NFA", scope: "监管商品期货及期货期权（不受 SIPC 保护）" },
      { name: "SIPC / FDIC", scope: "SIPC 保券商倒闭 $500K/$250K 现金；FDIC 保银行存款 $250K" },
      { name: "NASAA", scope: "州级证券监管协会；协调 Blue Sky Laws（蓝天法）" }
    ],
    acts: [
      { year: "1933", name: "Securities Act of 1933", key: "一级市场（新股发行）、S-1、20 天冷静期、Red Herring、招股说明书" },
      { year: "1934", name: "Securities Exchange Act of 1934", key: "二级市场、设立 SEC、Reg T、券商注册、10b-5 反欺诈与内幕交易" },
      { year: "1939", name: "Trust Indenture Act of 1939", key: "非豁免公开公司债须设独立受托人（Trustee）与信托契约" },
      { year: "1940", name: "Investment Company / Advisers Act", key: "基金/UIT/FAC 三类投资公司（40% 独董、75-5-10）；IA 的 ABC 测试" },
      { year: "1968", name: "Williams Act", key: "要约收购至少开放 20 营业日（改条款加 10 天）；持股 >5% 报 13D/13G" },
      { year: "1970", name: "SIPA / Bank Secrecy Act", key: "设立 SIPC；开启 AML 反洗钱与 CTR 申报" },
      { year: "1974", name: "ERISA", key: "监管私营雇主退休计划（401k/养老金）信义标准与归属（不管政府/个人 IRA）" },
      { year: "2001", name: "USA PATRIOT Act", key: "强化 AML、CIP 四要素、OFAC 制裁筛查、禁外国空壳银行 (Shell Bank)" },
      { year: "2019", name: "Regulation Best Interest (Reg BI)", key: "零售客户最佳利益四大义务（D-C-C-C）+ Form CRS 客户关系摘要" },
      { year: "2024", name: "T+1 Settlement Rule", key: "常规交收 T+1；Reg T 付款 T+3；除息日与登记日同日；期权与行权股均 T+1" },
      { year: "2026", name: "FINRA Rule 3220 Amendment", key: "礼品上限由 $100 提高至 $300/人/年（2026-03-30 生效）" }
    ],
    prohibited: [
      { name: "Churning（过度交易）", desc: "控制账户并违背客户利益频繁刷单赚佣金（违定量适当性）" },
      { name: "Front-Running (Rule 5270)", desc: "抢在已知客户大额订单之前提前交易" },
      { name: "Manning Rule (Rule 5320)", desc: "抢在客户限价单之前自营同价或更优价成交（须客户优先！）" },
      { name: "Trading Ahead of Research (5280)", desc: "在看多/看空研究报告发布前抢先自营交易" },
      { name: "Selling Away (Rule 3280)", desc: "未经券商书面批准私自推销外部证券" },
      { name: "Spinning / Quid Pro Quo (5131)", desc: "向投行客户高管私配热门 IPO 以换取业务" },
      { name: "Freeriding / GFV", desc: "现金账户未付款前买卖 / 用未交收款抢卖（90 天限制）" },
      { name: "Wash Sale / Matched Orders", desc: "虚假对倒虚增成交量（Painting the Tape）" },
      { name: "Spoofing / Layering", desc: "挂大量虚假限价单在成交前撤单误导盘口" },
      { name: "Pump & Dump / Short & Distort", desc: "造假利好高位出货 / 做空后造假利空砸盘" },
      { name: "Marking the Close/Open", desc: "在开收盘时刻故意交易人为操纵开收盘价" },
      { name: "Interpositioning / Parking", desc: "插无谓中介加价 / 临时假过户隐藏亏损与净资本" },
      { name: "Commingling / Backing Away", desc: "客户资产与券商资产混放 / 做市商拒绝按 Firm Quote 成交" },
      { name: "Late Trading / Buying the Dividend", desc: "4 PM 后按当日净值成交（违法）/ 除息前夕诱买基金白交税" },
      { name: "Breakpoint Sale / Short Tendering", desc: "卡断点下方多收佣金 / 借股参与要约收购套利" }
    ],
    munis: [
      { type: "GO Bond（一般责任债）", backing: "全面信用与征税权（Unlimited 最稳 / Limited 税率封顶）", risk: "常需选民投票；多用竞争性招标；双担保债归为 GO" },
      { type: "Revenue Bond（收益债）", backing: "特定项目收费（高速/机场/水务）", risk: "不需投票；多协商承销；看 DSCR 与 Rate/Additional Bonds 契约" },
      { type: "Pre-Refunded / IDR", backing: "Pre-Refunded = 托管国债担保 (AAA)；IDR = 私营企业项目", risk: "IDR 信用看承租企业，可能触发 AMT" },
      { type: "Tax-Equivalent Yield 公式", backing: "TEY = 市政免税收益率 ÷ (1 − 联邦边际税率)", risk: "反之税后 = 应税收益率 × (1 − 税率)" }
    ],
    retirement: [
      { type: "Traditional IRA", key: "税前/可抵扣供款（有 401k 且高收入会取消抵扣），延税增长，取出普通税率；59½ 前罚 10%；RMD 1951–1959 生 73 岁 / 1960+ 生 75 岁" },
      { type: "Roth IRA", key: "税后供款，本金随时免税免罚取；盈利免税须 5 年 + 59½；持有人生前无 RMD" },
      { type: "401(k) / 403(b) / 457(b)", key: "401k=私企；403b=公立学校/非营利医院；457b=州/地方政府（离职后免 10% 罚金）；员工自缴立即 100% 归属" },
      { type: "SEP-IRA / SIMPLE IRA", key: "SEP=自雇/小微（高额度、100% 归属）；SIMPLE=≤100 人小企业" },
      { type: "HSA（健康储蓄账户）", key: "搭 HDHP 享【三重免税】（供款抵扣+免税增长+医疗取出免税），永久滚存" },
      { type: "529 vs Coverdell ESA", key: "529=控制权在父母、无收入上限、可换受益人、K–12 2026 年起 $20,000/年；Coverdell=限 $2,000/年、30 岁前用完" },
      { type: "UGMA / UTMA", key: "1 对 1 托管，不可撤销归未成年人，用孩子 SSN，禁融资融券，成年无条件移交" }
    ]
  }
};
