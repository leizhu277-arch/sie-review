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
        { code: "SLoBS / BLiSS", title: "挂单位置铁律", body: "现价上方：Sell Limit & Buy Stop；现价下方：Buy Limit & Sell Stop。挂反为可成交限价单，可能立即按限价或更优价成交（取决于对手报价与数量）。" },
        { code: "OBaLoSS", title: "除息日挂单调整", body: "现价下方未标 DNR 的 GTC 挂单（Buy Limit / Sell Stop / Sell Stop-Limit）通常在普通现金除息日下调；反向拆股按适用规则取消挂单（FINRA 5330）。" },
        { code: "PRIME", title: "系统性风险（不可分散）", body: "Purchasing power（通胀）/ Reinvestment / Interest rate / Market / Exchange rate（汇率）。" },
        { code: "D-E-R-P", title: "股息四大日期", body: "D→E→R→P：信息及时且登记日为营业日时，普通 <25% 分派在 Record Date 除息；≥25% 分派（含大额现金分派）通常在 Payable Date 次一营业日除息（Rule 11140）。" },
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
        { a: "ROA (累积权益)", b: "LOI (意向书)", diff: "均依基金招募书条款：ROA 通常计入合格已有持仓（如现市值）且无期限；LOI 为最长 13 个月（常见可回溯 90 天）计划购买承诺，无强制约束力" },
        { a: "FIFO (默认卖股)", b: "LIFO (年金部分取)", diff: "未指定批次卖股默认先进先出 FIFO；非合格年金积累期部分取款按后进先出 LIFO（盈利先出、普通税率）" },
        { a: "Gifted (生前赠与)", b: "Inherited (身后继承)", diff: "赠与沿用原成本时承接持有期，按赠与日市价算亏损时从受赠次日起算。继承股票通常按身故日市价重置成本，可升可降，盈亏算长期。" },
        { a: "Fixed Annuity", b: "Variable Annuity", diff: "固定年金 = 保险公司担风险 = 【非证券】；变额年金 = 客户担风险 = 【证券】（须证券+保险双执照）" },
        { a: "GO Bond", b: "Revenue Bond", diff: "按还款来源分：GO 靠信用/税源（常见需投票、多竞争招标）；Revenue 靠项目收费/契约（常见不需投票、多协商承销）；投票与承销方式均为常见特征而非绝对" },
        { a: "Stop Order", b: "Stop-Limit Order", diff: "触发后普通 Stop 变【市价单】（不保价）；Stop-Limit 变【限价单】（仅保价边界，不保成交）" },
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
      {"label":"常规交收周期 (Regular-Way)","value":"T+1 个营业日","note":"普通股票、公司债、市政债等一般次营业日交收。2024 年 5 月 28 日是多数原 T+2 产品的切换日。国债和上市期权合约此前已是 T+1。期权行权交付股票另看标的交收周期。","example":"周五交易，下周一若为营业日就在周一交收。"},
      {"label":"Reg T 客户付款期限","value":"交收 T+1　付款 T+3","note":"普通美股现金账户的 Reg T 付款期为标准交收周期再加 2 个营业日。券商可要求更早。未付款一般须取消或清算，未付清就卖出等另可能触发 90 个日历日先付款限制。","example":"周一成交，周二交收，周四是一般付款期限（无假日）。"},
      {"label":"SIPC 保护上限","value":"总额 $500,000　含现金 $250,000","note":"同一 SIPC 成员券商按独立客户身份计算。现金上限包含在总额内，不赔市场下跌。例：$400,000 证券加 $200,000 现金，保护上限仍为 $500,000。普通期货不在保护范围。","example":"证券和现金合计最多保护 $500,000，现金部分最多 $250,000。"},
      {"label":"FDIC 存款保险上限","value":"$250,000 / 人 / 受保银行 / 所有权类别","note":"每组最高 $250,000。同银行同一人的同类别账户合并算。货币市场存款账户 MMDA 是存款，货币市场基金不属于存款。","example":"同一银行同类别两个账户各 $150,000，合计保 $250,000。"},
      {"label":"券商送礼上限 (Rule 3220)","value":"每名收礼人每年 $300","note":"自 2026 年 3 月 30 日起，涉及收礼人雇主业务的礼品，按会员公司及其关联人员向同一人赠送的金额合计。招待和低价值宣传品另看具体条件。","example":"同公司两人分别送 $180、$150，合计已超限。"},
      {"label":"MSRB 政治捐款 (Rule G-37)","value":"有投票权才看 $250　禁期 2 年","note":"MFP 给有选择权的相关官员捐款，有权投票时每人每次选举累计 ≤ $250 可豁免。无投票权时 $1 也可能触发。受限范围包括协商承销等市政证券业务，竞争性投标承销通常除外。","example":"有投票权时，初选和大选分别计算 $250。"},
      {"label":"Reg T 初始 / 最低开户保证金","value":"首次买入看 $2,000 和 $4,000 两个分界","note":"空账户首次买普通可融资股票，忽略券商加码。低于 $2,000 全付，$2,000 至 $4,000 存 $2,000，超过 $4,000 存 50%。买 $3,600 要存 $2,000。50% 来自 Reg T，最低权益来自 FINRA。","example":"买 $3,600 → 存 $2,000，买 $6,000 → 存 $3,000。"},
      {"label":"维持保证金（FINRA 4210）","value":"多头 25%　空头先看每股 $5","note":"普通可融资股票多头最低维持率一般为 25%。空头股价 ≥ $5 时，每股取 $5 与股价 30% 的较大值。低于 $5 时，取 $2.50 与股价 100% 的较大值。股价 $10，空 100 股，维持要求为 $500。单一多头账户维持临界市值 = Debit ÷ 0.75。再质押上限通常为 Debit 的 140%。","example":"空 100 股，每股 $10 → 最低维持 $500。"},
      {"label":"日内交易 PDT（2026 新旧过渡）","value":"旧制 $25,000　新制看盘中保证金","note":"旧制常见判定为 5 个营业日内至少 4 次日内交易且占同期保证金账户交易超过 6%。新制 2026 年 6 月 4 日生效，券商可过渡至 2027 年 10 月 20 日。先看题设券商采用哪套规则。可实时监控或按规则单次计算。","example":"题目仍用旧制时，别漏掉交易占比 > 6%。"},
      {"label":"现金交易报告 CTR","value":"CTR　> $10,000　15 天","note":"同一营业日，为同一人或代表同一人的现金流入、流出分别累计。任一方向超过门槛，通常自交易日后 15 个日历日内报。存 $6,000 再取 $5,000，不能相加算超标。","example":"同日存 $6,000 再取 $5,000，两方向不相加。"},
      {"label":"可疑活动报告 SAR","value":"券商 SAR　≥ $5,000　30 / 60 天","note":"有可疑依据，已做或尝试的交易合计达到门槛。从首次发现足以构成申报依据的事实起 30 个日历日内报。起初未识别嫌疑人，为确认身份最多到第 60 天。自提交起保留 5 年，不透露已提交 SAR。","example":"可疑交易恰好 $5,000，达到券商金额门槛。"},
      {"label":"AML 受益所有人与独立测试","value":"持股 ≥ 25% 的自然人 ＋ 1 名控制人","note":"适用实体客户，考虑直接或间接持股。无人达标时仍看控制人。独立测试另记：一般每个日历年一次，仅符合不执行客户交易、不持有客户账户且不做介绍业务等条件的会员可每两年一次。","example":"持股正好 25% 也算，没人达标仍要找控制人。"},
      {"label":"12b-1 费用上限","value":"0.75% 分销 ＋ 0.25% 服务","note":"No-load 要同时看无前端、无递延销售费，销售相关及服务年费合计不超过平均净资产的 0.25%。单看 POP = NAV 不能排除递延销售费。","example":"前端不收费但有递延销售费，不能称 No-load。"},
      {"label":"前端销售费 (Sales Charge) 上限","value":"8.5% 是有条件的最高值","note":"无资产型销售费且满足累积权、数量折扣等条件时，前端与递延销售费合计最高可达发行价的 8.5%。前端费率公式为（POP − NAV）÷ POP。","example":"POP $20、NAV $19，前端费率为 5%。"},
      {"label":"LOI 意向书","value":"LOI 通常 13 个月　可否追溯看招股书","note":"有些基金允许把此前最多 90 天的合格购买计入，通常占用 13 个月窗口。可不继续买，未达到约定档位可能补收销售费差额。","example":"未达到折扣档位可能补收差额。"},
      {"label":"共同基金法定赎回打款","value":"赎回一般不超过 7 个日历日","note":"通常从提交赎回请求起算，有法定例外。注册投资公司董事一般至少 40% 为非利害关系人。75-5-10 判断分散型管理投资公司。RIC 分配测试的 90% 针对规定的应税收入及净免税利息等，不能套用全部收益。","example":"一般从提交赎回请求起算，周末也计入。"},
      {"label":"豁免发行募资上限","value":"12 个月内　$5M / $20M / $75M","note":"依次对应 Reg CF、Reg A Tier 1、Tier 2。题干先圈出豁免类型，再看 12 个月累计金额。","example":"Reg A Tier 2 最高 $75M，按 12 个月累计。"},
      {"label":"投资者身份资产门槛","value":"净资产 > $1M　总资产 ≥ $50M　合格证券 ≥ $100M","note":"认可投资者个人净资产测试按规则排除主要住宅，另有收入等路径。FINRA 4512 的 $50M 是其他个人或实体的总资产标准，银行等另列。Rule 144A 常见合资格机构须拥有并自主投资至少 $100M 非关联发行人证券，注册交易商自营通常看 $10M。","example":"净资产刚好 $1M，未通过该净资产测试。"},
      {"label":"大额持有 vs §16 内部人","value":"持股 > 5% 与 > 10% 都不含等号","note":"适用类别股权的实益持股超过 5%，通常报 13D 或符合条件时用 13G。初次 13D 一般在取得后 5 个营业日内，13G 另看情形。仅凭持股适用 §16 须超过 10%，董事和法定高管另算。非豁免配对间隔短于 6 个月才看短线利润返还。","example":"恰好持有 10%，仅凭持股不触发 §16。"},
      {"label":"Rule 144 三只时钟","value":"受限股 6 个月或 1 年　关联人另看 3 个月","note":"已连续受报告义务约束至少 90 天的发行人，受限股通常至少持有 6 个月，否则一般 1 年。关联人卖上市股票，滚动 3 个月限额通常取同类流通在外股数 1% 与前 4 个日历周平均周成交量的较大者。OTC 股票通常只看 1%。适用申报者 3 个月拟售超过 5,000 股或总价超过 $50,000 时报 Form 144。非关联人须现在及过去 3 个月均非关联，报告发行人受限股满半年未满一年还需最新公开信息。","example":"OTC 股票通常只看 1%，不能取更大周均量。"},
      {"label":"全市场熔断 (S&P 500)","value":"7% / 13% 看时间　20% 全天适用","note":"正常交易日以 S&P 500 较前收盘的跌幅为准。美东时间 15:25 前触发第一级或第二级，一般停至少 15 分钟，每级每日一次。15:25 起前两级不再触发。任何时点触及第三级均停止交易至当日收盘。","example":"美东 15:30 首次跌 13% 不暂停，跌 20% 则停至收盘。"},
      {"label":"Rule 2210 客户沟通","value":"任意 30 个日历日　25 人与 26 人","note":"书面或电子沟通按零售投资者人数计。≤ 25 为 correspondence，≥ 26 为 retail communication。后者一般须事先主管批准。新会员首年，适用的公共媒体零售沟通通常须首次使用前至少 10 个营业日备案。","example":"25 名是 Correspondence，第 26 名进入 Retail。"},
      {"label":"TCPA 陌拜时段","value":"被叫方当地 8:00–21:00","note":"普通住宅陌拜按被叫方当地时间。全国拒接名单的既有业务关系例外常看 18 个月业务关系或 3 个月询问。客户已明确要求本公司勿打，不能靠该例外继续打。","example":"客户已要求本公司勿打，既有业务关系不能覆盖该要求。"},
      {"label":"老年人保护 (Rule 2165)","value":"≥ 65 岁，或 ≥ 18 岁且符合障碍条件","note":"还包括年满 18 岁且有合理依据认为因身心障碍无法保护自身利益者。合理怀疑财务剥削时可暂缓。首次最长 15 个营业日，符合条件可再延 10、30 个营业日。通常 2 个营业日内口头或书面通知相关方并说明原因。","example":"先记通知 2 个营业日，再记暂缓 15 + 10 + 30。"},
      {"label":"账户核对与转户 ACATS","value":"开户 30 天 / 后续 36 个月　转户 1 + 3 个营业日","note":"适用账户开户后 30 天内提供账户记录，此后间隔不超过 36 个月。ACATS 转出方通常 1 个营业日内验证或提出异议，验证后 3 个营业日内完成标准划转。","example":"ACATS 先验证再划转，3 个营业日从验证后算。"},
      {"label":"Form U4 / U5 / SIE 有效期","value":"U4 30 / 10 天 · U5 30 天 · SIE 4 年","note":"U4 变更一般获悉后 30 天内更新，涉及法定失格一般 10 天。U5 一般离职后 30 天内提交并向本人提供副本。FINRA 对原注册人员通常从终止通知提交等适用起点起保留 2 年管辖权。资格考试一般离职 2 年后失效，SIE 通常自通过或相关注册终止起算 4 年。","example":"U4 失格 10 天，U5 离职 30 天，SIE 常规有效期 4 年。"},
      {"label":"客户投诉与重大事件 (4530)","value":"投诉季报看次月 15 日　重大事件看 30 天","note":"书面投诉统计最迟在季度结束后次月 15 日报。4530(a) 指定事项自知道或应当知道后及时报，最迟 30 个日历日。盗窃、挪用或伪造的书面投诉不能只等季报。关联人 $15,000 / 会员 $25,000 是特定案件裁判、裁决或和解金额的严格大于门槛，不是索赔额。符合要求的 U5 已披露事项可按 4530(e)(2) 免重复报告。","example":"书面投诉涉嫌伪造，不能只等季报。"},
      {"label":"预扣税与资本亏损抵扣","value":"24% 备用预扣　20% 间接转存　$3,000 抵普通收入","note":"缺税号等情形适用 24% 备用预扣。合资格退休计划转存分配直接付给个人一般强制预扣 20%。资本亏损先抵资本利得，个人剩余净亏损每年最多抵普通收入 $3,000，夫妻分开申报每人 $1,500，未用完可结转。","example":"单身且工资充足，净亏 $10,000 → 抵 $3,000，余 $7,000 结转。"},
      {"label":"IPO 与开放式基金融资","value":"30 天限制与超过 30 天","example":"普通开放式基金份额持有第 31 天才满足一般持有期条件。","note":"参与新发行分销的券商一般受分销参与后 30 天授信限制。普通开放式基金份额通常须持有超过 30 天方可适用融资例外，自动再投资等另有规定。"},
      {"label":"债券应计利息的计息日历","value":"公司债/市政债 30/360　国债 Actual/Actual","note":"普通公司债和市政债按每月 30 天、全年 360 天；美国中长期国债按实际天数/实际天数（Actual/Actual）。常规计息区间从上次付息日（含）至交收日（不含），买方在交割时另付卖方应计利息。T-Bill 的 Actual/360 是贴现收益率口径，不是普通债券的应计利息惯例。","example":"年票息 $60，上次付息后 30 天：$60 × 30 ÷ 360 = $5。"}
    ],
    bondSeesaw: [
      { title: "溢价债券 (Premium Bond)", order: "NY > CY > YTM (> YTC*)", desc: "市价 > 面值 ($1,000)；*仅在假设提前按面值赎回时 YTC 才最低（溢价赎回时未必最低！）。确认单披露须依 Rule 10b-10 赎回条款综合判定" },
      { title: "平价债券 (Par Bond)", order: "NY = CY = YTM (= YTC*)", desc: "市价 = 面值 ($1,000)；*若可提前按面值赎回时四者相等" },
      { title: "折价债券 (Discount Bond)", order: "NY < CY < YTM (< YTC*)", desc: "市价 < 面值 ($1,000)；*同样受赎回价与赎回日期影响，不可机械背诵" }
    ],
    bondQuotes: [
      { type: "T-Bill（短期国库券）", format: "Discount Yield %（贴现收益率）", calendar: "Actual / 360", tax: "交联邦税，免州/地方税" },
      { type: "T-Note / T-Bond", format: "1/32 点（例 99:16 = $995.00）", calendar: "Actual / Actual", tax: "交联邦税，免州/地方税" },
      { type: "公司债 (Corporate)", format: "1/8 点（例 102¾ = $1,027.50）", calendar: "30 / 360", tax: "联邦/州/地方全应税" },
      { type: "市政债 (Municipal)", format: "1/8 点或 Yield Basis", calendar: "30 / 360", tax: "通常免联邦税（应税市政债及部分 AMT 债除外）；州/地方税依适用规则" },
      { type: "GNMA / FNMA / FHLMC", format: "1/32 点 / 按月还本付息", calendar: "月付", tax: "联邦/州/地方全应税" },
      { type: "FHLB / FFCB 机构债", format: "面值百分比", calendar: "半年付", tax: "交联邦税，免州/地方税" }
    ],
    optionsMatrix: [
      { pos: "Long Call 买看涨", view: "看涨 Bullish", maxGain: "无限 Unlimited", maxLoss: "每股 P（×100/张）", bep: "K + P", hint: "Call Up · 开仓 Debit（K/P 均为每股）" },
      { pos: "Short Call 卖看涨", view: "看跌/不涨 Bearish", maxGain: "每股 P（×100/张）", maxLoss: "无限 Unlimited", bep: "K + P", hint: "四种基础单腿股票期权中唯一理论无限亏损" },
      { pos: "Long Put 买看跌", view: "看跌 Bearish", maxGain: "每股 K − P（×100/张）", maxLoss: "每股 P（×100/张）", bep: "K − P", hint: "Put Down · 开仓 Debit" },
      { pos: "Short Put 卖看跌", view: "看涨/不跌 Bullish", maxGain: "每股 P（×100/张）", maxLoss: "每股 K − P（×100/张）", bep: "K − P", hint: "负负得正看涨 · 接盘买股" },
      { pos: "Covered Call（持股+卖Call）", view: "中性/温和看涨", maxGain: "每股 (K − 成本 + P)×100", maxLoss: "每股 (成本 − P)×100", bep: "成本 − P", hint: "增收权利金，封顶上涨" },
      { pos: "Protective Put（持股+买Put）", view: "看涨但买保险", maxGain: "无限 Unlimited", maxLoss: "每股 (成本 − K + P)×100", bep: "成本 + P", hint: "锁住下跌底线，保留上涨" },
      { pos: "Long Straddle（买Call+买Put）", view: "押双边大波动", maxGain: "无限 Unlimited", maxLoss: "每股总权利金×100", bep: "K ± 每股总权利金", hint: "波动率越高越值钱" }
    ],
    agencies: [
      { name: "SEC", scope: "联邦最高证券监管机构；执行 1933/1934/1940 法案；审披露不评好坏" },
      { name: "FINRA", scope: "非政府自律组织 (SRO)；监管券商与从业者；无权发传票/判坐牢（刑案交 DOJ）" },
      { name: "MSRB", scope: "制定市政债规则（含 G-37），无执法权；不管市政政府发行人（Tower Amendment）" },
      { name: "CBOE / OCC", scope: "CBOE = 期权交易所；OCC = 上市期权唯一发行/清算/担保人（随机指派，到期实值 ≥$0.01 进入例外行权程序，但持有人仍可按时限提交相反指示）" },
      { name: "DTCC (DTC/NSCC)", scope: "美股/债券集中清算、托管与 T+1 簿记交收" },
      { name: "Federal Reserve (FRB)", scope: "12 家地区银行；FOMC 12 人投票；管理 Reg T（券商）、Reg U（银行）、Discount Rate" },
      { name: "FinCEN / OFAC", scope: "均属财政部；FinCEN 管 CTR/SAR；OFAC 管 SDN 制裁名单（命中立即冻结并上报）" },
      { name: "CFTC / NFA", scope: "监管商品期货及期货期权（不受 SIPC 保护）" },
      { name: "SIPC / FDIC", scope: "SIPC 保券商倒闭 $500K/$250K 现金；FDIC 保银行存款 $250K" },
      { name: "NASAA", scope: "州级证券监管协会；协调 Blue Sky Laws（蓝天法）" }
    ],
    acts: [
      {"year":"1933","cue":"发行看披露","name":"Securities Act of 1933","key":"公开发行通常要注册并提供招股书（Prospectus），豁免除外。看到 S-1、初步招股书（Red Herring）就想 1933。20 个日历日是一般生效规则，实际可提前或推迟。"},
      {"year":"1934","cue":"交易看监管","name":"Securities Exchange Act of 1934","key":"设立 SEC，监管二级市场、券商和持续披露。反欺诈规则 10b-5 和美联储的保证金规则 Reg T 都源于这部法的授权。"},
      {"year":"1939","cue":"债券找受托人","name":"Trust Indenture Act of 1939","key":"适用该法的公开发行公司债须有信托契约（Indenture）和合格受托人（Trustee），维护债券持有人权益。"},
      {"year":"1940","cue":"基金看产品","name":"Investment Company Act of 1940","key":"投资公司分管理型、单位投资信托（UIT）和面额证书公司（FAC）。75-5-10 用于判断管理型投资公司是否属于分散型。注册投资公司董事会通常至少 40% 为非利害关系人。"},
      {"year":"1940","cue":"投顾看服务","name":"Investment Advisers Act of 1940","key":"ABC 测试看三点。提供证券建议（Advice）、以此为业（Business）、获得报酬（Compensation）。还要检查法定排除情形。"},
      {"year":"1968","cue":"收购看披露","name":"Williams Act","key":"实益持有适用类别股权证券超过 5%，通常须报 Schedule 13D 或符合条件时用 13G。要约收购一般至少开放 20 个营业日，变更价格等通常从通知起至少留 10 个营业日，特定豁免除外。"},
      {"year":"1970","cue":"券商倒闭找 SIPC","name":"Securities Investor Protection Act (SIPA)","key":"设立 SIPC。成员券商清算时，协助客户取回缺失的证券和现金，不赔市场下跌的损失。"},
      {"year":"1970","cue":"现金申报看 BSA","name":"Bank Secrecy Act (BSA)","key":"反洗钱（AML）的记录和报告基础。同一营业日为同一人或代表同一人的现金交易，流入或流出分别合计超过 $10,000，通常须报 CTR。"},
      {"year":"1974","cue":"退休计划看受托责任","name":"ERISA","key":"规范多数私营雇主退休计划，如 401(k) 和养老金，考受托责任与权益归属（Vesting）。政府计划和个人自行开立的传统 IRA 通常不适用。"},
      {"year":"2001","cue":"开户先核身份","name":"USA PATRIOT Act","key":"强化反洗钱要求。客户身份识别计划（CIP）通常收集姓名、出生日期（个人）、地址、识别号码，并核实身份。OFAC 制裁另有法律依据。"},
      {"year":"2019","cue":"零售推荐看最佳利益","name":"Regulation Best Interest (Reg BI)","key":"SEC 于 2019 年通过，2020 年 6 月 30 日起须合规。券商向零售客户作证券相关推荐时，记住披露、勤勉注意、利益冲突、合规四项义务。Form CRS 是同期另行通过的客户关系摘要要求。"},
      {"year":"2024","cue":"多数股票次日交收","name":"T+1 Settlement Rule","key":"美国自 2024 年 5 月 28 日起实施。周五买美股，若周一为营业日，周一交收。Reg T 一般付款期限为 T+3。普通小额现金股息的登记日若是营业日，除息日通常与之相同。股票期权交易此前已是 T+1。"},
      {"year":"2026","cue":"业务送礼记 $300","name":"FINRA Rule 3220 Amendment","key":"2026 年 3 月 30 日生效。与收礼人雇主业务有关的礼品，一般由会员公司及其关联人员按同一收礼人全年合计，上限从 $100 调至 $300。个人礼物等另有例外。"},
    ],
    prohibited: [
      { name: "Churning（过度交易）", desc: "控制账户并违背客户利益频繁刷单赚佣金（违定量适当性）" },
      { name: "Front-Running (Rule 5270)", desc: "抢在已知客户大额订单之前提前交易" },
      { name: "Manning Rule (Rule 5320)", desc: "自营同股同向成交价满足客户订单，却未立即按自营价或更优价为客户成交相应数量" },
      { name: "Trading Ahead of Research (5280)", desc: "在看多/看空研究报告发布前抢先自营交易" },
      { name: "Selling Away (Rule 3280)", desc: "未经券商书面批准私自推销外部证券" },
      { name: "Spinning / Quid Pro Quo (5131)", desc: "向投行客户高管私配热门 IPO 以换取业务" },
      { name: "Freeriding / GFV", desc: "现金账户未付清即卖出/用未交收款抢卖等情形，才触发另行判断的 90 日历日先付款限制（有例外）" },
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
      { type: "GO Bond（一般责任债）", backing: "以发行人全面信用与税源偿付（Unlimited 最稳 / Limited 税率封顶）", risk: "常见需选民投票、多用竞争招标（非绝对）；双担保债归 GO" },
      { type: "Revenue Bond（收益债）", backing: "以特定项目收费与契约偿付（高速/机场/水务）", risk: "常见不需投票、多协商承销；看 DSCR 与契约。另注意存在应税市政债" },
      { type: "Pre-Refunded / IDR", backing: "Pre-Refunded = 托管国债担保 (AAA)；IDR = 私营企业项目", risk: "IDR 信用看承租企业，可能触发 AMT" },
      { type: "Tax-Equivalent Yield 公式", backing: "TEY = 市政免税收益率 ÷ (1 − 联邦边际税率)", risk: "反之税后 = 应税收益率 × (1 − 税率)" }
    ],
    retirement: [
      { type: "Traditional IRA", key: "可抵扣或不可抵扣供款（税后不可抵扣本金不重复征税），延税增长；59½ 前一般罚 10%；RMD 1951–1959 生 73 岁 / 1960+ 生 75 岁" },
      { type: "Roth IRA", key: "税后供款，普通本金随时免税免罚取；盈利免税须 5 个纳税年 +（59½/残障/身故/首次购房终身 $10,000 上限）；转换另有规则；原主生前无 RMD" },
      { type: "401(k) / 403(b) / 457(b)", key: "401k=私企；403b=公立学校/非营利医院；457b=州/地方政府（离职后免 10% 罚金）；员工自缴立即 100% 归属" },
      { type: "SEP-IRA / SIMPLE IRA", key: "SEP=自雇/小微（高额度、100% 归属）；SIMPLE=≤100 人小企业" },
      { type: "HSA（健康储蓄账户）", key: "搭 HDHP 享【三重免税】（供款抵扣+免税增长+医疗取出免税），永久滚存" },
      { type: "529 vs Coverdell ESA", key: "529=控制权在父母、无收入上限、可换受益人、K–12 2026 年起 $20,000/年；Coverdell=限 $2,000/年、30 岁前用完" },
      { type: "UGMA / UTMA", key: "1 对 1 托管，不可撤销归未成年人，用孩子 SSN，禁融资融券，成年无条件移交" }
    ]
  }
};
