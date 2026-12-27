window.SIE_QUESTIONS.push(
  {
    "id": "S2-045",
    "section": 2,
    "topic": "Mutual Funds",
    "topicZh": "开放式共同基金",
    "difficulty": "high-yield",
    "qEn": "How is the price of an open-end mutual fund share determined each business day?",
    "qZh": "开放式共同基金（Open-End Mutual Fund）每营业日的交易价格是如何确定的？",
    "options": [
      {
        "key": "A",
        "en": "Fixed at the fund's initial offering price",
        "zh": "固定为基金初始发行价"
      },
      {
        "key": "B",
        "en": "Forward pricing at the next daily NAV calculation",
        "zh": "采用远期定价，按每日下一时点计算的 NAV 成交"
      },
      {
        "key": "C",
        "en": "Previous business day's closing share price",
        "zh": "前一营业日的收盘份额价格"
      },
      {
        "key": "D",
        "en": "Continuous intraday NYSE supply and demand",
        "zh": "纽交所盘中随供求实时变动"
      }
    ],
    "answer": "B",
    "expEn": "Open-end mutual funds use FORWARD pricing—orders placed during the day execute at the NEXT calculated NAV (usually 4:00 PM ET). Formula: NAV = (Total Assets − Total Liabilities) ÷ Outstanding Shares.",
    "expZh": "开放式共同基金实行**远期定价（Forward Pricing）**：盘中下单按**当日收盘后（通常 4:00 PM ET）下一次计算出的 NAV** 成交。公式：NAV = (总资产 − 总负债) ÷ 流通份额。",
    "corePoint": "Open-End = Forward Pricing + 一天定一次价 + 不断新发与赎回份额 + 不能盘中买空卖空。",
    "tip": "如果下单是在收盘 4:00 PM **之后**，则按下一个营业日的 NAV 成交！"
  },
  {
    "id": "S2-046",
    "section": 2,
    "topic": "Mutual Funds",
    "topicZh": "基金份额类别",
    "difficulty": "high-yield",
    "qEn": "Which mutual fund share class typically charges a front-end sales load, offers breakpoint discounts, and carries the lowest ongoing 12b-1 fee—making it BEST suited for long-term investors making large purchases?",
    "qZh": "哪种共同基金份额类别通常收取前端申购费（Front-End Load）、提供大额断点折扣（Breakpoints）且持续性 12b-1 费率最低，最适合**大额长期**投资者？",
    "options": [
      {
        "key": "A",
        "en": "Money market shares",
        "zh": "货币市场份额"
      },
      {
        "key": "B",
        "en": "Class A shares",
        "zh": "A 类份额 (Class A)"
      },
      {
        "key": "C",
        "en": "Class C shares",
        "zh": "C 类份额 (Class C)"
      },
      {
        "key": "D",
        "en": "Class B shares",
        "zh": "B 类份额 (Class B)"
      }
    ],
    "answer": "B",
    "expEn": "Class A shares charge a front-end load with breakpoints (volume discounts) and low 12b-1 fees—best for large, long-term horizons. Class B has a CDSC (back-end load); Class C has a level load (high ongoing 12b-1, best for shorter holding periods).",
    "expZh": "**A 类份额（Class A）**收取前端申购费，享受大额断点折扣（Breakpoint），持续 12b-1 费率最低，最适合**大额长期持有**。B 类为后端递减赎回费（CDSC）；C 类为持续高 12b-1 费（无/低前后端费），适合较短期持有。",
    "corePoint": "A = 大额长期（前端+断点）；B = 后端 CDSC；C = 短期持有（高 12b-1 Level Load）。",
    "tip": "记忆口诀：“A 是 Always/Big（长期大额选 A），C 是 Closer/Short（短期选 C）”！"
  },
  {
    "id": "S2-047",
    "section": 2,
    "topic": "Mutual Funds",
    "topicZh": "基金费率与12b-1",
    "difficulty": "high-yield",
    "qEn": "What is the MAXIMUM annual 12b-1 fee a mutual fund may charge and still be permitted to market itself as a 'no-load' fund under FINRA rules?",
    "qZh": "根据 FINRA 规则，一只共同基金若想宣称自己为“免佣基金（No-Load Fund）”，其年度 12b-1 费用最高不得超过多少？",
    "options": [
      {
        "key": "A",
        "en": "0.75%",
        "zh": "0.75%"
      },
      {
        "key": "B",
        "en": "0.00%",
        "zh": "0.00%"
      },
      {
        "key": "C",
        "en": "1.00%",
        "zh": "1.00%"
      },
      {
        "key": "D",
        "en": "0.25%",
        "zh": "0.25%"
      }
    ],
    "answer": "D",
    "expEn": "To advertise as 'no-load', a mutual fund must charge NO front-end or deferred sales load AND keep its 12b-1 fee at or below 0.25% of average annual net assets. The overall maximum 12b-1 fee for load funds is 1.00% (0.75% distribution + 0.25% service).",
    "expZh": "要被称为“No-Load（免佣）”，基金不得收前端/后端申购费，且 12b-1 费率必须 **≤ 0.25%**。一般基金 12b-1 总上限为 **1.00%**（0.75% 分销费 + 0.25% 服务费），前端销售费上限为 **8.5%**。",
    "corePoint": "No-Load 门槛：12b-1 ≤ 0.25%；普通基金 12b-1 上限 = 1.00%（0.75%+0.25%）；Sales Charge 上限 = 8.5%。",
    "tip": "常见陷阱：No-Load 基金**不是**完全没有管理费（Expense Ratio），只是没有销售佣金且 12b-1 ≤ 0.25%！"
  },
  {
    "id": "S2-048",
    "section": 2,
    "topic": "Mutual Funds",
    "topicZh": "断点折扣与 LOI/ROA",
    "difficulty": "high-yield",
    "qEn": "A Letter of Intent (LOI) allowing an investor to qualify for a mutual fund breakpoint discount over time may be valid for a MAXIMUM of how many months (and how far can it be backdated)?",
    "qZh": "共同基金的“投资意向书（LOI）”允许投资者在一段时间内分批投入以享受断点折扣，其最长期限是多少个月（最多可追溯多久）？",
    "options": [
      {
        "key": "A",
        "en": "24 months; cannot be backdated",
        "zh": "24 个月；不可追溯"
      },
      {
        "key": "B",
        "en": "12 months; backdated 30 days",
        "zh": "12 个月；可追溯 30 天"
      },
      {
        "key": "C",
        "en": "13 months; backdated 90 days",
        "zh": "13 个月；可追溯 90 天"
      },
      {
        "key": "D",
        "en": "18 months; backdated 60 days",
        "zh": "18 个月；可追溯 60 天"
      }
    ],
    "answer": "C",
    "expEn": "An LOI is valid for 13 months from signing and may be backdated up to 90 days to include a recent purchase. Note: market appreciation does NOT count toward completing an LOI—only deposits/contributions do.",
    "expZh": "LOI 有效期为 **13 个月**，且最多可向前追溯 **90 天**以计入近期已购金额。注意：期间基金净值**上涨**不算作完成金额，必须靠真金白银的申购入金达标！",
    "corePoint": "LOI = 13 个月 + 追溯 90 天 + 无约束力 + 靠入金达标（不计市价涨跌）。",
    "tip": "对比 ROA（Rights of Accumulation 累积权益）：ROA **计入**现有持仓的市场增值（Market Value），没有时间限制！"
  },
  {
    "id": "S2-049",
    "section": 2,
    "topic": "Mutual Funds",
    "topicZh": "基金销售费计算",
    "difficulty": "core",
    "qEn": "A mutual fund has a NAV of $19.00 and a Public Offering Price (POP) of $20.00. What is the sales charge percentage?",
    "qZh": "一只共同基金的资产净值（NAV）为 $19.00，公开发行价（POP）为 $20.00。其前端销售费率（Sales Charge %）是多少？",
    "options": [
      {
        "key": "A",
        "en": "5.26%",
        "zh": "5.26%"
      },
      {
        "key": "B",
        "en": "4.75%",
        "zh": "4.75%"
      },
      {
        "key": "C",
        "en": "10.00%",
        "zh": "10.00%"
      },
      {
        "key": "D",
        "en": "5.00%",
        "zh": "5.00%"
      }
    ],
    "answer": "D",
    "expEn": "Sales Charge % = (POP − NAV) ÷ POP = ($20 − $19) ÷ $20 = $1 ÷ $20 = 5.00%. Always divide by POP (NOT NAV!).",
    "expZh": "销售费率公式：SC% = (POP − NAV) ÷ **POP** = ($20 − $19) ÷ $20 = **5.00%**。",
    "corePoint": "SC% 分母永远是 POP（较高价），不是 NAV！",
    "tip": "考试陷阱选项 5.26% 就是故意用 $1 ÷ $19 算出来的！牢记除以大数 **POP**。"
  },
  {
    "id": "S2-050",
    "section": 2,
    "topic": "Closed-End Funds vs ETFs",
    "topicZh": "封闭式基金",
    "difficulty": "high-yield",
    "qEn": "How does a closed-end investment company differ from an open-end mutual fund?",
    "qZh": "封闭式基金（Closed-End Fund）与开放式共同基金（Open-End Fund）的核心区别是什么？",
    "options": [
      {
        "key": "A",
        "en": "They continuously issue new shares each day",
        "zh": "每天持续不断地发行新份额"
      },
      {
        "key": "B",
        "en": "They are priced once daily at 4:00 PM ET",
        "zh": "每日仅在 4:00 PM ET 定价一次"
      },
      {
        "key": "C",
        "en": "They cannot be bought on margin or shorted",
        "zh": "不可融资买入或融券卖空"
      },
      {
        "key": "D",
        "en": "They trade intraday at supply-and-demand prices",
        "zh": "在盘中按供求决定的价格实时交易"
      }
    ],
    "answer": "D",
    "expEn": "Closed-end funds issue a FIXED number of shares in an IPO, then trade intraday on an exchange (like stocks), allowing margin, shorting, limit orders, and market prices that deviate (premium/discount) from NAV.",
    "expZh": "封闭式基金通过 IPO 发行**固定数量**的份额，随后在交易所像股票一样盘中实时交易（可融资、卖空、下限价单），成交价受供求影响可能相对 NAV **溢价或折价**。",
    "corePoint": "Closed-End = 固定份额 + 交易所盘中交易 + 可溢价/折价 + 可融资/卖空 + 收佣金。",
    "tip": "Open-End 只有一种交易方式（向基金公司按 NAV 申赎）；Closed-End 和 ETF 都是二级市场撮合交易！"
  },
  {
    "id": "S2-051",
    "section": 2,
    "topic": "ETFs",
    "topicZh": "交易所交易基金 ETF",
    "difficulty": "high-yield",
    "qEn": "Which statement is TRUE regarding Exchange-Traded Funds (ETFs)?",
    "qZh": "关于交易所交易基金（ETF），以下哪项陈述是正确的？",
    "options": [
      {
        "key": "A",
        "en": "ETFs cannot track fixed-income or commodity indexes",
        "zh": "ETF 不能追踪固定收益或大宗商品指数"
      },
      {
        "key": "B",
        "en": "ETFs charge front-end loads of up to 8.5% per purchase",
        "zh": "ETF 每次买入收取最高 8.5% 的前端销售费"
      },
      {
        "key": "C",
        "en": "ETFs are priced once daily by forward pricing at 4:00 PM ET",
        "zh": "ETF 每日仅在 4:00 PM ET 按远期定价计价一次"
      },
      {
        "key": "D",
        "en": "ETFs trade intraday on exchanges and are marginable",
        "zh": "ETF 在交易所盘中实时交易且支持融资买入"
      }
    ],
    "answer": "D",
    "expEn": "ETFs combine stock-like trading flexibility (intraday pricing, limit/stop orders, margin, shorting) with diversified baskets, low expense ratios, and generally higher tax efficiency than actively managed mutual funds. Note: Leveraged/inverse ETFs reset DAILY and are generally unsuitable for buy-and-hold retail investors.",
    "expZh": "ETF 兼顾股票交易灵活性（盘中实时价、限价/止损单、融资融券）与低费率分散化优势，税务效率通常高于主动基金。注意：**杠杆/反向 ETF 每日重置（Daily Reset）**，不适合长期持有！",
    "corePoint": "ETF：盘中交易 + 低费率 + 高税务效率；杠杆/反向 ETF = 仅限短线/每日重置。",
    "tip": "SIE 极爱考：给保守长期退休客户推荐“2x/3x Leveraged ETF”是绝对不适当的！"
  },
  {
    "id": "S2-052",
    "section": 2,
    "topic": "UITs",
    "topicZh": "单位投资信托 UIT",
    "difficulty": "core",
    "qEn": "Which feature uniquely characterizes a Unit Investment Trust (UIT)?",
    "qZh": "以下哪一项是单位投资信托（UIT）最独特的特征？",
    "options": [
      {
        "key": "A",
        "en": "It has a board of directors elected annually by shareholders",
        "zh": "设有由股东每年选举产生的董事会"
      },
      {
        "key": "B",
        "en": "It has an active portfolio manager trading daily",
        "zh": "拥有每日积极调仓的主动基金经理"
      },
      {
        "key": "C",
        "en": "It issues an unlimited number of shares continuously",
        "zh": "持续不断地发行无限数量的新份额"
      },
      {
        "key": "D",
        "en": "It holds a fixed, unmanaged portfolio of securities",
        "zh": "持有固定、非主动管理的证券组合"
      }
    ],
    "answer": "D",
    "expEn": "UITs are fixed, unmanaged portfolios (no active trading, no investment adviser, no board of directors) with a set termination date. Units are redeemable back to the issuer.",
    "expZh": "UIT 持有**固定、非主动管理（Unmanaged）**的证券篮子，**没有董事会、没有主动基金经理**，且设有固定的到期终止日，份额可向发起人赎回。",
    "corePoint": "UIT = Fixed + Unmanaged + No Board + No Manager + 固定终止日。",
    "tip": "关键词：“Fixed / Unmanaged / Predetermined termination date”→ 秒选 UIT！"
  },
  {
    "id": "S2-053",
    "section": 2,
    "topic": "Mutual Fund Taxation",
    "topicZh": "共同基金税务",
    "difficulty": "tricky",
    "qEn": "An investor automatically reinvests mutual fund dividends and capital gains back into additional shares instead of taking cash. Are those reinvested distributions taxable in a non-retirement account?",
    "qZh": "在普通应税账户中，投资者选择将共同基金的分红和资本利得**自动再投资**买入新份额而非提取现金。这些自动再投资的收益当年需要纳税吗？",
    "options": [
      {
        "key": "A",
        "en": "No, taxes are deferred until shares are sold",
        "zh": "不需要，税款递延至卖出份额时"
      },
      {
        "key": "B",
        "en": "No, they reduce the investor's cost basis",
        "zh": "不需要，这会降低投资者的成本基础"
      },
      {
        "key": "C",
        "en": "Yes, they are taxable that year and raise cost basis",
        "zh": "需要，当年即须纳税并提高成本基础"
      },
      {
        "key": "D",
        "en": "Only capital gains are taxed; dividends are exempt",
        "zh": "只有资本利得需纳税，股息免税"
      }
    ],
    "answer": "C",
    "expEn": "Even if reinvested automatically, mutual fund distributions are taxable in the year paid (in taxable accounts). Each reinvestment adds to the investor's cost basis to prevent double taxation later.",
    "expZh": "在非退休应税账户中，即使选择自动再投资，基金分红和资本利得分配**当年仍须纳税**！但每一次再投资都会**增加成本基础（Cost Basis）**，避免未来卖出时被重复征税。",
    "corePoint": "自动再投资 = 当年照常交税 + 提高 Cost Basis。",
    "tip": "避免“双重征税”是考题常给的逻辑解释；记得这是非退休账户，IRA 里则延税/免税。"
  },
  {
    "id": "S2-054",
    "section": 2,
    "topic": "Options Basics",
    "topicZh": "期权基础",
    "difficulty": "high-yield",
    "qEn": "What is the key difference between the buyer (holder) and the seller (writer) of an options contract?",
    "qZh": "期权合约的买方（Holder）与卖方（Writer）之间最核心的区别是什么？",
    "options": [
      {
        "key": "A",
        "en": "Both buyers and sellers have identical obligations",
        "zh": "买卖双方承担相同的义务"
      },
      {
        "key": "B",
        "en": "Sellers receive voting rights in the underlying company",
        "zh": "卖方获得标的公司的投票权"
      },
      {
        "key": "C",
        "en": "Buyers have a right; sellers have an obligation",
        "zh": "买方享有权利；卖方负有义务"
      },
      {
        "key": "D",
        "en": "Buyers have an obligation; sellers have a right",
        "zh": "买方有义务；卖方有权利"
      }
    ],
    "answer": "C",
    "expEn": "Option buyers pay a premium to acquire a RIGHT (capped loss = premium). Option sellers collect the premium and assume an OBLIGATION to perform if exercised/assigned.",
    "expZh": "期权**买方**支付权利金以获得**权利（Right）**，最大亏损仅限于权利金。期权**卖方**收取权利金，若买方行权被指派，则负有强制**履约义务（Obligation）**。",
    "corePoint": "Long (Buyer) = Right（付权利金）；Short (Writer) = Obligation（收权利金）。",
    "tip": "另外记住标准股票期权 1 张合约 = **100 股**；期权价格 1 点 = **$100**！"
  },
  {
    "id": "S2-055",
    "section": 2,
    "topic": "Options Payoff",
    "topicZh": "买看涨期权 Long Call",
    "difficulty": "high-yield",
    "qEn": "An investor buys 1 ABC Jan 50 Call at a premium of 4 ($400). What is the breakeven point (BEP), maximum gain, and maximum loss?",
    "qZh": "投资者买入 1 张 ABC 1 月 $50 看涨期权（Long Call），权利金为 4（$400）。其盈亏平衡点（BEP）、最大收益和最大亏损分别是？",
    "options": [
      {
        "key": "A",
        "en": "BEP $54; Max Gain Unlimited; Max Loss $400",
        "zh": "BEP $54；最大收益无限；最大亏损 $400"
      },
      {
        "key": "B",
        "en": "BEP $46; Max Gain $4,600; Max Loss $400",
        "zh": "BEP $46；最大收益 $4,600；最大亏损 $400"
      },
      {
        "key": "C",
        "en": "BEP $50; Max Gain Unlimited; Max Loss $5,000",
        "zh": "BEP $50；最大收益无限；最大亏损 $5,000"
      },
      {
        "key": "D",
        "en": "BEP $54; Max Gain $400; Max Loss Unlimited",
        "zh": "BEP $54；最大收益 $400；最大亏损无限"
      }
    ],
    "answer": "A",
    "expEn": "For a Call: BEP = Strike + Premium = $50 + $4 = $54 ('Call Up'). As a buyer (Long Call), max loss is limited to the premium paid ($400) and max gain is UNLIMITED since stock can rise without limit.",
    "expZh": "Call 口诀：**Call Up**（BEP = 行权价 + 权利金 = 50 + 4 = **$54**）。买方最大亏损 = 权利金 **$400**；因为股价理论可无限上涨，Long Call 最大收益 = **无限（Unlimited）**。",
    "corePoint": "Long Call：看涨 | BEP = K + P | Max Loss = 权利金 | Max Gain = 无限。",
    "tip": "口诀：“买方锁亏，Call 涨无限”！"
  },
  {
    "id": "S2-056",
    "section": 2,
    "topic": "Options Payoff",
    "topicZh": "卖看涨期权 Short Call",
    "difficulty": "high-yield",
    "qEn": "Which of the following basic uncovered options positions exposes an investor to UNLIMITED maximum loss?",
    "qZh": "以下哪一种基础无担保（裸）期权头寸会让投资者面临无限的最大亏损？",
    "options": [
      {
        "key": "A",
        "en": "Long Put",
        "zh": "买入看跌期权 (Long Put)"
      },
      {
        "key": "B",
        "en": "Short Call",
        "zh": "卖出看涨期权 (Short Call)"
      },
      {
        "key": "C",
        "en": "Short Put",
        "zh": "卖出看跌期权 (Short Put)"
      },
      {
        "key": "D",
        "en": "Long Call",
        "zh": "买入看涨期权 (Long Call)"
      }
    ],
    "answer": "B",
    "expEn": "A naked Short Call obligates the writer to sell stock at the strike price if assigned. Since the stock can rise infinitely high, the loss is theoretically unlimited. Short Put loss is capped at (Strike − Premium) because stock can only drop to $0.",
    "expZh": "**裸卖看涨期权（Short Call）**负有按行权价卖出股票的义务；若标的大幅暴涨且投资者手里没股票，必须高价买股交割，因此亏损理论**无限**。Short Put 最大亏损有限（因股价最低跌到 0）。",
    "corePoint": "四个基础头寸里，唯一无限亏损 = Uncovered Short Call；唯一无限收益 = Long Call。",
    "tip": "记忆：股价向上“无顶”，向下“最低是 0”！所以只有“做空股票”或“裸卖 Call”亏损无限。"
  },
  {
    "id": "S2-057",
    "section": 2,
    "topic": "Options Payoff",
    "topicZh": "买看跌期权 Long Put",
    "difficulty": "high-yield",
    "qEn": "An investor buys 1 XYZ Oct 40 Put at a premium of 3 ($300). What is the breakeven price and maximum gain?",
    "qZh": "投资者买入 1 张 XYZ 10 月 $40 看跌期权（Long Put），权利金为 3（$300）。其盈亏平衡点与最大收益是多少？",
    "options": [
      {
        "key": "A",
        "en": "BEP $37; Max Gain $3,700",
        "zh": "BEP $37；最大收益 $3,700"
      },
      {
        "key": "B",
        "en": "BEP $40; Max Gain $4,000",
        "zh": "BEP $40；最大收益 $4,000"
      },
      {
        "key": "C",
        "en": "BEP $43; Max Gain Unlimited",
        "zh": "BEP $43；最大收益无限"
      },
      {
        "key": "D",
        "en": "BEP $37; Max Gain $300",
        "zh": "BEP $37；最大收益 $300"
      }
    ],
    "answer": "A",
    "expEn": "For a Put: BEP = Strike − Premium = $40 − $3 = $37 ('Put Down'). If the stock falls to $0, the buyer sells at $40, profiting $37/share × 100 = $3,700.",
    "expZh": "Put 口诀：**Put Down**（BEP = 40 − 3 = **$37**）。股价最低跌到 $0，买方仍可以 $40 卖出，扣除 $3 权利金后最大净赚 = **$3,700**。",
    "corePoint": "Long Put：看跌 | BEP = K − P | Max Gain = (K − P)×100 | Max Loss = 权利金。",
    "tip": "记住：同一个行权价和权利金的 Long Put 最大收益 = Short Put 最大亏损（零和博弈）！"
  },
  {
    "id": "S2-058",
    "section": 2,
    "topic": "Options Sentiment",
    "topicZh": "期权多空方向",
    "difficulty": "high-yield",
    "qEn": "Which two basic options positions are both BULLISH?",
    "qZh": "以下哪两个基础期权头寸均表达**看涨（Bullish）**观点？",
    "options": [
      {
        "key": "A",
        "en": "Short Call and Long Put",
        "zh": "卖看涨 (Short Call) 与 买看跌 (Long Put)"
      },
      {
        "key": "B",
        "en": "Long Call and Long Put",
        "zh": "买看涨 (Long Call) 与 买看跌 (Long Put)"
      },
      {
        "key": "C",
        "en": "Long Call and Short Put",
        "zh": "买看涨 (Long Call) 与 卖看跌 (Short Put)"
      },
      {
        "key": "D",
        "en": "Short Call and Short Put",
        "zh": "卖看涨 (Short Call) 与 卖看跌 (Short Put)"
      }
    ],
    "answer": "C",
    "expEn": "Long Call profits when the stock rises. Short Put profits (keeps the premium) when the stock stays flat or rises. Conversely, Short Call and Long Put are bearish.",
    "expZh": "**Long Call** 与 **Short Put** 均为**看涨**（股价上涨或至少不跌时获利）；**Short Call** 与 **Long Put** 均为**看跌**。",
    "corePoint": "负负得正！Short(+) + Put(−) = 看涨(偏多)；Short(−) + Call(+) = 看跌(偏空)。",
    "tip": "用正负号乘积速判：Long = +，Short = −，Call = +，Put = −。相乘得正就看涨，得负就看跌！"
  },
  {
    "id": "S2-059",
    "section": 2,
    "topic": "Options Moneyness",
    "topicZh": "实值/平值/虚值",
    "difficulty": "high-yield",
    "qEn": "ABC stock is trading at $52. An ABC 50 Put is currently:",
    "qZh": "ABC 股票现价为 $52。那么一张 ABC $50 的看跌期权（50 Put）当前处于什么状态？",
    "options": [
      {
        "key": "A",
        "en": "At-the-money (ATM)",
        "zh": "平值（ATM）"
      },
      {
        "key": "B",
        "en": "In-the-money (ITM) by $2",
        "zh": "实值（ITM）$2"
      },
      {
        "key": "C",
        "en": "Out-of-the-money (OTM) by $2",
        "zh": "虚值（OTM）$2"
      },
      {
        "key": "D",
        "en": "Expired worthless",
        "zh": "已作废"
      }
    ],
    "answer": "C",
    "expEn": "A Put gives the right to SELL at the strike ($50). Why sell at $50 when the market is $52? You wouldn't—so it has $0 intrinsic value and is Out-of-the-Money (OTM) by $2.",
    "expZh": "50 Put 赋予“以 $50 卖出股票”的权利。现价高达 $52，没人愿意以 $50 低价卖出，因此内在价值为 $0，处于**虚值（OTM）$2**。",
    "corePoint": "Call Down（市价 > 行权价为实值）；Put Up（市价 < 行权价为实值）。",
    "tip": "永远问一句自己：“现在行权我能不能马上赚差价？”能 = ITM；不能 = OTM！"
  },
  {
    "id": "S2-060",
    "section": 2,
    "topic": "Options Strategies",
    "topicZh": "备兑看涨 Covered Call",
    "difficulty": "high-yield",
    "qEn": "An investor owns 100 shares of XYZ at $48 and sells 1 XYZ 55 Call for a premium of $2 to generate extra income. This strategy is called a:",
    "qZh": "投资者持有 100 股 XYZ（现价 $48），同时卖出 1 张 XYZ $55 Call 收取 $2 权利金以增加收入。该策略称为：",
    "options": [
      {
        "key": "A",
        "en": "Covered Call",
        "zh": "备兑看涨期权 (Covered Call)"
      },
      {
        "key": "B",
        "en": "Naked Call",
        "zh": "裸卖看涨期权 (Naked Call)"
      },
      {
        "key": "C",
        "en": "Straddle",
        "zh": "跨式组合 (Straddle)"
      },
      {
        "key": "D",
        "en": "Protective Put",
        "zh": "保护性看跌期权 (Protective Put)"
      }
    ],
    "answer": "A",
    "expEn": "Owning the underlying stock + selling a Call = Covered Call. It generates income (premium) and provides slight downside cushioning, but caps upside at the strike price ($55) if called away.",
    "expZh": "持有正股 + 卖出看涨期权 = **备兑看涨（Covered Call）**。核心目的：**增强现金收入（Income）**并略微降低持仓成本，代价是封顶了股价超过行权价后的上涨收益。",
    "corePoint": "Covered Call（Long Stock + Short Call）= 赚权利金增收（风险比裸卖 Call 低得多）。",
    "tip": "对比：Long Stock + **Long Put** = **Protective Put（保护性买保险，防下跌）**！"
  },
  {
    "id": "S2-061",
    "section": 2,
    "topic": "Options Strategies",
    "topicZh": "保护性看跌 Protective Put",
    "difficulty": "core",
    "qEn": "An investor who owns 500 shares of XYZ stock wants to protect a large unrealized gain against a sharp price decline without selling the shares. Which options strategy is MOST suitable?",
    "qZh": "一名持有 500 股某股票且已有巨额浮盈的投资者，希望在不立即卖出股票的情况下防范股价突然暴跌。哪种期权策略最合适？",
    "options": [
      {
        "key": "A",
        "en": "Buy 5 Calls",
        "zh": "买入 5 张看涨期权"
      },
      {
        "key": "B",
        "en": "Buy 5 Puts",
        "zh": "买入 5 张看跌期权"
      },
      {
        "key": "C",
        "en": "Sell 5 Calls",
        "zh": "卖出 5 张看涨期权"
      },
      {
        "key": "D",
        "en": "Sell 5 Puts",
        "zh": "卖出 5 张看跌期权"
      }
    ],
    "answer": "B",
    "expEn": "Buying 1 Put per 100 shares (500 ÷ 100 = 5 Puts, a protective put) locks in a minimum selling price (the strike), acting like portfolio insurance while keeping unlimited upside.",
    "expZh": "每 100 股买入 1 张 Put（500 股买 **5 张 Put**）即为保护性看跌期权，如同给股票买保险，锁定了最低卖出价，同时保留上涨潜力。",
    "corePoint": "保护多头股票 = Buy Put；保护空头股票 = Buy Call。",
    "tip": "别忘了合约乘数！500 股 = 5 张合约。"
  },
  {
    "id": "S2-062",
    "section": 2,
    "topic": "Options Mechanics",
    "topicZh": "美式与欧式期权",
    "difficulty": "core",
    "qEn": "Which statement correctly distinguishes American-style options from European-style options?",
    "qZh": "以下哪项正确区分了“美式期权（American-Style）”与“欧式期权（European-Style）”？",
    "options": [
      {
        "key": "A",
        "en": "American options settle in cash; European options settle in shares",
        "zh": "美式期权以现金交割；欧式期权以实物股票交割"
      },
      {
        "key": "B",
        "en": "American options only trade in New York; European only in London",
        "zh": "美式仅在纽约交易；欧式仅在伦敦交易"
      },
      {
        "key": "C",
        "en": "American options may be exercised only on the expiration date; European anytime",
        "zh": "美式仅限到期日行权；欧式随时可行权"
      },
      {
        "key": "D",
        "en": "American can be exercised anytime; European only at expiration",
        "zh": "美式可随时行权；欧式仅限到期日行权"
      }
    ],
    "answer": "D",
    "expEn": "American-style (all equity options in the U.S.) can be exercised anytime up to and including expiration. European-style (e.g., many broad-based index options, some foreign currency options) can only be exercised at expiration.",
    "expZh": "**美式期权**（美国所有个股期权）可在到期日及之前的**任何时候**行权；**欧式期权**（许多股指期权如 SPX 等）仅可在**到期日**行权。",
    "corePoint": "个股期权 = American（随时行权、实物交割）；大多数指数期权 = European（到期现金交割）。",
    "tip": "“美式自由（随时），欧式守规矩（到期）”！这是跟交易地点无关的术语。"
  },
  {
    "id": "S2-063",
    "section": 2,
    "topic": "Options Settlement & Rules",
    "topicZh": "期权交收与开户",
    "difficulty": "core",
    "qEn": "Before a customer's FIRST options transaction, what document must the broker-dealer deliver?",
    "qZh": "在客户进行**首次**期权交易之前，券商必须交付哪一份文件？",
    "options": [
      {
        "key": "A",
        "en": "Issuer annual report on Form 10-K",
        "zh": "发行人 Form 10-K 年度报告"
      },
      {
        "key": "B",
        "en": "Statement of Additional Information (SAI)",
        "zh": "附加信息声明 (SAI)"
      },
      {
        "key": "C",
        "en": "Options Disclosure Document (ODD)",
        "zh": "期权披露文件 (ODD)"
      },
      {
        "key": "D",
        "en": "Regulation D private placement memo",
        "zh": "Reg D 私募备忘录"
      }
    ],
    "answer": "C",
    "expEn": "The Options Disclosure Document (ODD, titled 'Characteristics and Risks of Standardized Options') must be delivered AT OR PRIOR to account approval for options trading. The signed Options Account Agreement must be returned within 15 calendar days AFTER account approval.",
    "expZh": "期权披露文件（ODD）必须在**批准期权账户时或之前**交付客户；客户签署的期权账户协议则须在批准后 **15 个自然日内**寄回券商。",
    "corePoint": "期权开户流程：① 收集财务信息 → ② 批准前/时交付 ODD → ③ 分支主管/ROP 批准 → ④ 15 天内签回协议。",
    "tip": "记住关键时间点：**15 calendar days**（签回协议）。且所有期权订单交收现在均为 **T+1**！"
  },
  {
    "id": "S2-064",
    "section": 2,
    "topic": "Options Mechanics",
    "topicZh": "时间价值衰减",
    "difficulty": "core",
    "qEn": "What happens to an option's time value as expiration approaches?",
    "qZh": "随着到期日临近，期权的“时间价值（Time Value）”会怎样变化？",
    "options": [
      {
        "key": "A",
        "en": "It increases steadily toward expiration",
        "zh": "随着到期日临近稳步增加"
      },
      {
        "key": "B",
        "en": "It remains constant until the final day",
        "zh": "保持不变直至最后一天"
      },
      {
        "key": "C",
        "en": "It decays to $0 at expiration",
        "zh": "不断衰减并在到期时归零"
      },
      {
        "key": "D",
        "en": "It converts into intrinsic value at expiration",
        "zh": "在到期时转化为内在价值"
      }
    ],
    "answer": "C",
    "expEn": "Option Premium = Intrinsic Value + Time Value. Time value erodes continuously (time decay, accelerating sharply in the last 30 days) and becomes $0 at expiration—which hurts option buyers and helps option sellers.",
    "expZh": "期权权利金 = 内在价值 + 时间价值。时间价值随时间不断衰减（到期前 30 天加速），到期时归零——因此时间损耗是**买方的敌人、卖方的朋友**。",
    "corePoint": "Premium = Intrinsic + Time Value；Time Value 到期必归零。",
    "tip": "如果题干给出 Stock Price、Strike 和 Premium，让你算 Time Value：先算 Intrinsic（≥0），再用 Premium 减 Intrinsic！"
  },
  {
    "id": "S2-065",
    "section": 2,
    "topic": "DPPs / Limited Partnerships",
    "topicZh": "直接参与计划 DPP",
    "difficulty": "high-yield",
    "qEn": "Which statement correctly describes the roles of a General Partner (GP) and a Limited Partner (LP) in a Direct Participation Program (DPP)?",
    "qZh": "以下哪项准确描述了直接参与计划（DPP / 有限合伙）中普通合伙人（GP）与有限合伙人（LP）的角色？",
    "options": [
      {
        "key": "A",
        "en": "DPPs pay corporate tax at the partnership level",
        "zh": "DPP 在合伙企业层面缴纳企业所得税"
      },
      {
        "key": "B",
        "en": "GP manages with unlimited liability; LP is passive",
        "zh": "GP 负责管理并承担无限责任；LP 为被动投资方"
      },
      {
        "key": "C",
        "en": "Both GP and LP trade daily on stock exchanges",
        "zh": "GP 与 LP 份额均在证券交易所每日交易"
      },
      {
        "key": "D",
        "en": "GP has limited liability; LP manages operations",
        "zh": "GP 承担有限责任；LP 负责日常管理"
      }
    ],
    "answer": "B",
    "expEn": "DPPs are flow-through entities (income/losses pass through to partners—no entity-level corporate tax). GPs manage the business with unlimited liability; LPs contribute capital passively with limited liability. Major drawback: extreme ILLIQUIDITY.",
    "expZh": "DPP 是**税收穿透实体（Flow-Through）**，企业层面不交公司税，盈亏直接穿透至合伙人。GP 负责经营并承担**无限责任**；LP 仅出资不参与管理、承担**有限责任**。DPP 最大缺点是**极差的流动性（Illiquidity）**。",
    "corePoint": "GP = 管理 + 无限责任；LP = 出资 + 有限责任 + 享受折旧/损耗抵税；DPP 最大风险 = 流动性风险。",
    "tip": "记住：DPP 通常是 **Unfavorable / Unsuitable** 给需要流动性或年长保守客户的选项！"
  },
  {
    "id": "S2-066",
    "section": 2,
    "topic": "REITs",
    "topicZh": "房地产投资信托 REIT",
    "difficulty": "high-yield",
    "qEn": "To qualify for favorable conduit (pass-through) tax treatment under the IRS code, a Real Estate Investment Trust (REIT) must distribute at least what percentage of its taxable income to shareholders each year?",
    "qZh": "为获得税务穿透优惠（免征企业层面所得税），房地产投资信托（REIT）每年必须将至少百分之多少的应税收入分配给股东？",
    "options": [
      {
        "key": "A",
        "en": "50%",
        "zh": "50%"
      },
      {
        "key": "B",
        "en": "90%",
        "zh": "90%"
      },
      {
        "key": "C",
        "en": "75%",
        "zh": "75%"
      },
      {
        "key": "D",
        "en": "100%",
        "zh": "100%"
      }
    ],
    "answer": "B",
    "expEn": "REITs must distribute at least 90% of taxable income annually and invest at least 75% of total assets in real estate/mortgages. Unlike DPPs, REITs pass through INCOME (gains), NOT losses! Exchange-traded REITs are liquid; non-traded REITs are illiquid.",
    "expZh": "REIT 须每年将至少 **90%** 的应税收入派发给股东，且至少 **75%** 的总资产投向房地产/抵押贷款。注意：REIT 只穿透**利润/股息**，**不穿透亏损**（这点与 DPP 不同）！",
    "corePoint": "REIT = 90% 分红 + 75% 地产资产 + 只穿透收益不穿透亏损 + 股息按普通所得税计税。",
    "tip": "区分 DPP vs REIT：DPP 穿透盈**和亏**；REIT 只穿透**盈**，不穿透亏！"
  },
  {
    "id": "S2-067",
    "section": 2,
    "topic": "Variable Annuities",
    "topicZh": "变额年金",
    "difficulty": "high-yield",
    "qEn": "Why are variable annuities classified as securities regulated by the SEC and FINRA (in addition to state insurance departments)?",
    "qZh": "为什么变额年金（Variable Annuities）被归类为证券，须同时受 SEC/FINRA 与州保险监管机构监管？",
    "options": [
      {
        "key": "A",
        "en": "Because the investor bears the investment risk",
        "zh": "因为投资者自行承担投资风险"
      },
      {
        "key": "B",
        "en": "Because they trade continuously on the NYSE",
        "zh": "因为它们在纽交所实时交易"
      },
      {
        "key": "C",
        "en": "Because the insurance company guarantees a fixed 6% annual return",
        "zh": "因为保险公司保证固定 6% 年化收益"
      },
      {
        "key": "D",
        "en": "Because they pay dividends guaranteed by the issuer",
        "zh": "因为它们派发由发行人担保的股息"
      }
    ],
    "answer": "A",
    "expEn": "With a FIXED annuity, the insurer bears the investment risk (NOT a security). With a VARIABLE annuity, premiums go into a separate account (mutual fund-like subaccounts), and the investor bears the investment risk—making it a security requiring both securities AND insurance licenses.",
    "expZh": "固定年金（Fixed Annuity）由保险公司承担投资风险，**不是证券**。变额年金（Variable Annuity）保费进入独立账户（Separate Account），由**投资者自担投资风险**，因此属于**证券**，销售员必须同时持有**证券执照与保险执照**！",
    "corePoint": "Fixed Annuity = 非证券；Variable Annuity = 证券（需证券+保险双执照）+ 投资者担风险。",
    "tip": "变额年金缴费税后，延税增长，取出盈利部分按**普通所得税（Ordinary Income）**征税（不是资本利得！），59.5 岁前取款罚 10%。"
  },
  {
    "id": "S2-068",
    "section": 2,
    "topic": "Variable Annuities",
    "topicZh": "年金单位转换",
    "difficulty": "core",
    "qEn": "When a variable annuity enters the payout (annuitization) phase, what happens to the investor's accumulation units?",
    "qZh": "当变额年金进入领取期（Annuitization / Payout Phase）时，投资者的“积累单位（Accumulation Units）”会怎样？",
    "options": [
      {
        "key": "A",
        "en": "They remain accumulation units indefinitely",
        "zh": "永久保留为积累单位不变"
      },
      {
        "key": "B",
        "en": "They are taxed as long-term capital gains immediately",
        "zh": "立即按长期资本利得征税"
      },
      {
        "key": "C",
        "en": "They increase every month depending on performance",
        "zh": "每月随市场表现增加数量"
      },
      {
        "key": "D",
        "en": "They are converted into a fixed number of annuity units",
        "zh": "转换为固定数量的年金单位"
      }
    ],
    "answer": "D",
    "expEn": "During accumulation, the number of units grows with each deposit and unit value fluctuates. At annuitization, accumulation units convert into a FIXED number of annuity units, while each monthly payout amount fluctuates based on the subaccount return versus the Assumed Interest Rate (AIR).",
    "expZh": "在积累期，单位数量随缴费增加、单位价值波动；进入领取期后，积累单位转换为**固定数量**的年金单位（Annuity Units），而每期领取的金额随投资回报相对于预定利率（AIR）的表现浮动。",
    "corePoint": "领取期：Annuity Units 数量固定，每期金额浮动！若实际回报 > AIR，下月领钱增多。",
    "tip": "对比速记：积累期“数量变”；领取期“数量定、金额变”。"
  },
  {
    "id": "S2-069",
    "section": 2,
    "topic": "Variable Annuities",
    "topicZh": "年金费用与死亡给付",
    "difficulty": "core",
    "qEn": "In a variable annuity, the Mortality and Expense (M&E) risk fee compensates the insurance company for which obligation?",
    "qZh": "在变额年金中，“死亡率与费用（M&E）”风险费用于补偿保险公司的哪项承诺？",
    "options": [
      {
        "key": "A",
        "en": "Waiving early surrender and withdrawal fees",
        "zh": "免除提前退保与取款费用"
      },
      {
        "key": "B",
        "en": "Guaranteeing positive subaccount returns",
        "zh": "保证子账户获得正收益"
      },
      {
        "key": "C",
        "en": "Covering the subaccount investment advisory fees",
        "zh": "承担独立账户子基金的投资顾问费"
      },
      {
        "key": "D",
        "en": "Lifetime payout and death benefit guarantees",
        "zh": "终身给付与身故保障承诺"
      }
    ],
    "answer": "D",
    "expEn": "The M&E fee compensates the insurer for the longevity risk (paying for life even if the annuitant outlives life expectancy), death benefit guarantees, and expense guarantees.",
    "expZh": "M&E 费补偿保险公司承担的**长寿风险**（活多久领多久）、身故保障金承诺及费用上限承诺。",
    "corePoint": "通常 SIE 考“为什么不该把变额年金放进 IRA？”→ 因为 IRA 已经延税，再买高费率年金多余且不划算！",
    "tip": "另外警惕：向老年客户推销有长期**退保费（Surrender Charge）**的变额年金通常是重大不当推荐！"
  },
  {
    "id": "S2-070",
    "section": 2,
    "topic": "Hedge Funds",
    "topicZh": "对冲基金",
    "difficulty": "high-yield",
    "qEn": "Which statement accurately describes hedge funds?",
    "qZh": "以下哪项准确描述了对冲基金（Hedge Funds）的特征？",
    "options": [
      {
        "key": "A",
        "en": "They are prohibited from using leverage, derivatives, or short selling",
        "zh": "严禁使用杠杆、衍生品或卖空"
      },
      {
        "key": "B",
        "en": "They must offer daily redemptions calculated at 4:00 PM ET NAV",
        "zh": "必须按每日 4:00 PM ET 的 NAV 提供赎回"
      },
      {
        "key": "C",
        "en": "They are registered under the Investment Company Act of 1940 and sold freely to the public",
        "zh": "依据 1940 年法案注册并向社会公众自由发售"
      },
      {
        "key": "D",
        "en": "They are generally unregistered private funds for qualified investors",
        "zh": "通常为面向合格投资者的未注册私募基金"
      }
    ],
    "answer": "D",
    "expEn": "Hedge funds are typically exempt private placements (Reg D) available only to accredited/qualified investors. They use leverage, short selling, and derivatives, charge performance fees (e.g., '2 and 20'), and have lock-up periods restricting liquidity.",
    "expZh": "对冲基金通常为依据 Reg D 发行的未注册私募基金，仅限合格投资者参与，允许使用杠杆、卖空和衍生品，收取管理费+业绩提成（如“2+20”），且通常设有**锁定期（Lock-up Period）**。",
    "corePoint": "Hedge Fund = 私募豁免 + 仅限合格投资者 + 高杠杆/可卖空 + 锁定期流动性差。",
    "tip": "普通散户、风险厌恶型、需要随时取钱的客户 → 绝对不适合 Hedge Fund！"
  },
  {
    "id": "S2-071",
    "section": 2,
    "topic": "ETNs",
    "topicZh": "交易所交易票据 ETN",
    "difficulty": "tricky",
    "qEn": "How does an Exchange-Traded Note (ETN) fundamentally differ from an Exchange-Traded Fund (ETF)?",
    "qZh": "交易所交易票据（ETN）与交易所交易基金（ETF）的本质区别是什么？",
    "options": [
      {
        "key": "A",
        "en": "An ETN owns a segregated pool of underlying stocks",
        "zh": "ETN 持有独立托管的底层股票池"
      },
      {
        "key": "B",
        "en": "An ETN is unsecured debt carrying issuer credit risk",
        "zh": "ETN 是承担发行人信用风险的无担保债务"
      },
      {
        "key": "C",
        "en": "An ETN cannot trade intraday on a national exchange",
        "zh": "ETN 无法在全国性交易所盘中交易"
      },
      {
        "key": "D",
        "en": "An ETN is backed by FDIC insurance against issuer default",
        "zh": "ETN 享有 FDIC 保险以防范发行人违约"
      }
    ],
    "answer": "B",
    "expEn": "ETFs own actual underlying securities in a separate trust. ETNs are unsecured debt obligations backed ONLY by the issuer's credit—if the bank defaults, ETN holders can lose their entire investment.",
    "expZh": "ETF 底层真实持有独立托管的一篮子资产；而 **ETN 本质是银行发行的无担保债券**，若发行银行破产违约，投资者可能血本无归！",
    "corePoint": "ETN = Debt（承担银行信用风险）；ETF = Fund（持有底层资产）。",
    "tip": "见到题干问“ETN 的额外特殊风险是什么？”→ **Credit / Default risk of the issuer**！"
  },
  {
    "id": "S2-072",
    "section": 2,
    "topic": "529 & Education",
    "topicZh": "529 教育储蓄计划",
    "difficulty": "core",
    "qEn": "Which statement is TRUE regarding Section 529 college savings plans?",
    "qZh": "关于 529 教育储蓄计划，以下哪项陈述是正确的？",
    "options": [
      {
        "key": "A",
        "en": "Funds are forfeited if the beneficiary skips college",
        "zh": "若受益人不读大学，资金将被没收"
      },
      {
        "key": "B",
        "en": "Qualified withdrawals are federally tax-free",
        "zh": "合格教育支出提取免征联邦税"
      },
      {
        "key": "C",
        "en": "Contributions are federally tax-deductible",
        "zh": "供款可在联邦所得税中抵扣"
      },
      {
        "key": "D",
        "en": "Annual contributions are capped at $2,000",
        "zh": "每年供款上限为 $2,000"
      }
    ],
    "answer": "B",
    "expEn": "529 plans use after-tax federal dollars (some states offer state deductions) with no federal income cap on contributors, grow tax-deferred, and come out tax-free for qualified education expenses (starting 2026 under IRS Topic 313, up to $20,000/yr per beneficiary aggregated across all 529 plans for qualified K-12 expenses—previously $10,000—plus certain limited Roth IRA rollovers). Account owners retain control and can change beneficiaries.",
    "expZh": "529 计划使用税后资金投入（联邦不可抵扣，部分州可抵州税），无联邦收入上限限制，延税增长，用于合格教育支出提取全免税，且账户持有人可变更受益人。2026 年起（IRS Topic 313），同一受益人所有 529 计划合计每年最多 $20,000 可用于合格 K–12 支出（原 $10,000）。每年限额 $2,000 的是 Coverdell ESA！",
    "corePoint": "529：联邦税后供款 + 合格支出免税 + K–12 2026 年起 $20,000/年；Coverdell ESA 限 $2,000/年。",
    "tip": "记住常考对比：529 是市政基金证券（Municipal Fund Security），由 MSRB 监管。"
  },
  {
    "id": "S2-073",
    "section": 2,
    "topic": "Investment Risks",
    "topicZh": "系统性与非系统性风险",
    "difficulty": "high-yield",
    "qEn": "Which of the following is an example of NON-SYSTEMATIC (diversifiable) risk?",
    "qZh": "以下哪一项属于**非系统性风险（可通过分散化消除）**？",
    "options": [
      {
        "key": "A",
        "en": "Inflation (purchasing power) risk",
        "zh": "通货膨胀（购买力）风险"
      },
      {
        "key": "B",
        "en": "Interest rate risk",
        "zh": "利率风险"
      },
      {
        "key": "C",
        "en": "Broad market recession risk",
        "zh": "整体市场衰退风险"
      },
      {
        "key": "D",
        "en": "Business risk from losing a patent",
        "zh": "因失去专利引发的经营风险"
      }
    ],
    "answer": "D",
    "expEn": "Non-systematic risk affects a single company or industry (business risk, credit/default risk, regulatory risk to one firm) and CAN be reduced through diversification. Systematic risk (PRIME: Purchasing power, Reinvestment, Interest rate, Market, Exchange rate) affects the whole market and CANNOT be diversified away.",
    "expZh": "非系统性风险仅影响个别公司或行业（经营风险、信用违约风险等），**可通过分散投资消除**。系统性风险（影响整个市场，如利率、通胀、市场暴跌）**无法通过分散消除**。",
    "corePoint": "系统性风险口诀 **PRIME**：Purchasing power / Reinvestment / Interest rate / Market / Exchange rate。",
    "tip": "记住：分散化（Diversification）**只能降低非系统性风险**，永远**不能**消除系统性风险！"
  },
  {
    "id": "S2-074",
    "section": 2,
    "topic": "Investment Risks",
    "topicZh": "购买力/通胀风险",
    "difficulty": "high-yield",
    "qEn": "Which investment is MOST exposed to purchasing power (inflation) risk over a 20-year horizon?",
    "qZh": "在 20 年的时间维度里，以下哪种投资面临最大的**购买力风险（通货膨胀风险）**？",
    "options": [
      {
        "key": "A",
        "en": "TIPS (Treasury Inflation-Protected Securities)",
        "zh": "通胀保值国债"
      },
      {
        "key": "B",
        "en": "Common stock of growing corporations",
        "zh": "成长型公司的普通股"
      },
      {
        "key": "C",
        "en": "Long-term fixed-rate bonds and cash/CDs",
        "zh": "长期固定利率债券与现金/定期存单"
      },
      {
        "key": "D",
        "en": "Real estate equity",
        "zh": "房地产股权"
      }
    ],
    "answer": "C",
    "expEn": "Fixed-income investments (bonds, preferred stock, CDs, cash) pay fixed dollars whose real buying power erodes during inflation. Equities historically outpace inflation over long horizons.",
    "expZh": "固定收益类资产（长期固定利率债、优先股、存单、现金）回报金额固定，面对通胀时实际购买力大幅缩水。**普通股**和 **TIPS** 则是长期抗通胀较好的工具。",
    "corePoint": "高通胀最伤：**固定收益债 / 现金**；抗通胀首选：**普通股 / TIPS / 地产**。",
    "tip": "区分两个词：Inflation Risk = Purchasing Power Risk（两者是同一概念）。"
  },
  {
    "id": "S2-075",
    "section": 2,
    "topic": "Investment Risks",
    "topicZh": "再投资风险",
    "difficulty": "high-yield",
    "qEn": "Which of the following bonds exposes an investor to the LEAST reinvestment risk?",
    "qZh": "以下哪种债券给投资者带来的**再投资风险（Reinvestment Risk）最小**？",
    "options": [
      {
        "key": "A",
        "en": "High-coupon 30-year corporate bond",
        "zh": "高票息 30 年期公司债"
      },
      {
        "key": "B",
        "en": "Callable municipal bond",
        "zh": "可赎回市政债"
      },
      {
        "key": "C",
        "en": "Zero-coupon bond (held to maturity)",
        "zh": "零息债券（持有至到期）"
      },
      {
        "key": "D",
        "en": "GNMA mortgage-backed pass-through",
        "zh": "GNMA 抵押贷款支持证券"
      }
    ],
    "answer": "C",
    "expEn": "Reinvestment risk is the risk of having to reinvest periodic interest or principal payments at lower prevailing rates. Because a zero-coupon bond pays NO interim interest, it has ZERO reinvestment risk.",
    "expZh": "再投资风险是指收到利息或本金后被迫以更低的市场利率再投资的风险。由于**零息债券（Zero-Coupon）在到期前没有任何现金流利息**，因此再投资风险为 **0（最小）**！",
    "corePoint": "再投资风险：利率↓ 时变大；Zero-Coupon = 0 再投资风险；GNMA/Callable/高息债 = 再投资风险极高。",
    "tip": "与利率风险对比：零息债**利率价格风险最大**，但**再投资风险最小**！"
  },
  {
    "id": "S2-076",
    "section": 2,
    "topic": "Investment Risks",
    "topicZh": "利率风险",
    "difficulty": "high-yield",
    "qEn": "Which bond will experience the GREATEST percentage price decline if market interest rates rise by 1%?",
    "qZh": "如果市场利率上升 1%，以下哪一只债券的市场价格跌幅最大？",
    "options": [
      {
        "key": "A",
        "en": "2-year bond with an 8% coupon",
        "zh": "2 年期、票息 8% 的债券"
      },
      {
        "key": "B",
        "en": "10-year bond with a 6% coupon",
        "zh": "10 年期、票息 6% 的债券"
      },
      {
        "key": "C",
        "en": "30-year zero-coupon bond",
        "zh": "30 年期零息债券"
      },
      {
        "key": "D",
        "en": "30-year bond with a 5% coupon",
        "zh": "30 年期、票息 5% 的债券"
      }
    ],
    "answer": "C",
    "expEn": "Interest rate sensitivity (duration) is HIGHEST for bonds with the LONGEST maturity and the LOWEST coupon. A 30-year zero-coupon bond combines both extremes.",
    "expZh": "债券对利率的敏感度（久期 Duration）遵循规律：**期限越长、票息越低，价格波动越大**。30 年期零息债券期限最长且票息为 0%，因此跌幅最大！",
    "corePoint": "利率风险最大 = Longest Maturity + Lowest Coupon（即长期零息债）。",
    "tip": "做题口诀：“越长越零，抖得越狠”！"
  },
  {
    "id": "S2-077",
    "section": 2,
    "topic": "Investment Risks",
    "topicZh": "流动性风险",
    "difficulty": "core",
    "qEn": "Which of the following investments carries the HIGHEST liquidity risk?",
    "qZh": "以下哪一项投资面临最高的**流动性风险（Liquidity Risk）**？",
    "options": [
      {
        "key": "A",
        "en": "Non-traded DPP",
        "zh": "非上市直接参与计划 (DPP)"
      },
      {
        "key": "B",
        "en": "Index ETF",
        "zh": "指数 ETF"
      },
      {
        "key": "C",
        "en": "Large-cap S&P 500 stock",
        "zh": "标普 500 大盘股"
      },
      {
        "key": "D",
        "en": "U.S. Treasury Bill",
        "zh": "美国短期国库券 (T-Bill)"
      }
    ],
    "answer": "A",
    "expEn": "Non-traded Direct Participation Programs (DPPs), hedge funds, private placements (Reg D), and non-traded REITs lack active secondary markets, creating high liquidity risk.",
    "expZh": "非上市 DPP、对冲基金、私募发行（Reg D）以及非上市 REIT 缺乏活跃的二级市场，很难快速以合理价格变现，因此流动性风险最高。",
    "corePoint": "流动性极差四巨头：DPP / Hedge Fund / Private Placement / Non-traded REIT。",
    "tip": "排除法：T-Bill 和大盘蓝筹股、ETF 都是全球流动性最好的资产。"
  },
  {
    "id": "S2-078",
    "section": 2,
    "topic": "Investment Risks",
    "topicZh": "Beta 系数",
    "difficulty": "core",
    "qEn": "A mutual fund has a beta of 1.5. If the overall stock market rises by 10%, how is the fund expected to perform?",
    "qZh": "某共同基金的 Beta 系数为 1.5。如果整个股票市场上涨 10%，该基金预期表现如何？",
    "options": [
      {
        "key": "A",
        "en": "Up approximately 10%",
        "zh": "约上涨 10%"
      },
      {
        "key": "B",
        "en": "Down approximately 15%",
        "zh": "约下跌 15%"
      },
      {
        "key": "C",
        "en": "Up approximately 5%",
        "zh": "约上涨 5%"
      },
      {
        "key": "D",
        "en": "Up approximately 15%",
        "zh": "约上涨 15%"
      }
    ],
    "answer": "D",
    "expEn": "Beta measures systematic market volatility relative to a benchmark (market = 1.0). A beta of 1.5 means the fund moves roughly 1.5× the market: 1.5 × 10% = +15% (and −15% if market drops 10%).",
    "expZh": "Beta 衡量相对于市场（Beta=1.0）的系统性波动弹性。Beta 为 1.5 表示幅度约为市场的 1.5 倍：涨 10% × 1.5 = **+15%**（反之跌 10% 约跌 15%）。",
    "corePoint": "Beta = 系统性风险/波动倍数；Market = 1.0；>1 进攻型，<1 防御型。",
    "tip": "若题干出现“负 Beta”（如反向 ETF），说明与大盘**反向**波动。"
  },
  {
    "id": "S2-079",
    "section": 2,
    "topic": "Risk Mitigation",
    "topicZh": "风险对冲与定投",
    "difficulty": "core",
    "qEn": "What is the main advantage of Dollar-Cost Averaging (DCA)—investing a fixed dollar amount at regular intervals?",
    "qZh": "定投（Dollar-Cost Averaging，定期投入固定金额）的主要优势是什么？",
    "options": [
      {
        "key": "A",
        "en": "It reduces systematic risk across cycles",
        "zh": "跨经济周期降低系统性风险"
      },
      {
        "key": "B",
        "en": "It prevents losses in prolonged downturns",
        "zh": "在长期下跌中防止出现亏损"
      },
      {
        "key": "C",
        "en": "It lowers average cost below average price",
        "zh": "使平均成本低于平均市价"
      },
      {
        "key": "D",
        "en": "It defers capital gains taxes until sale",
        "zh": "将资本利得税递延至卖出时"
      }
    ],
    "answer": "C",
    "expEn": "In Dollar-Cost Averaging, a fixed dollar amount purchases more shares at lower prices and fewer shares at higher prices in fluctuating markets, yielding an average cost lower than the simple average price. It does NOT guarantee a profit or prevent losses.",
    "expZh": "在波动市场中，固定金额定投会在低价时买入更多份额、高价时买入较少份额，长期下来平均持股成本低于平均市价。但定投不能保证盈利，也不消除亏损风险。",
    "corePoint": "DCA 核心结论：Average Cost Per Share < Average Market Price；不保证盈利！",
    "tip": "凡是选项里出现“Guarantees a profit / Eliminates all risk”的，在 SIE 考试里 99.9% 直接排除！"
  },
  {
    "id": "S2-080",
    "section": 2,
    "topic": "Risk Mitigation",
    "topicZh": "资产配置与再平衡",
    "difficulty": "core",
    "qEn": "After a strong stock market rally, a client's target 60% equity / 40% bond portfolio drifts to 75% equity / 25% bond. What action restores the client's original risk profile?",
    "qZh": "经历一轮股市大涨后，某客户目标为“60% 股票 / 40% 债券”的组合漂移到了“75% 股票 / 25% 债券”。应采取什么操作来恢复原有风险配置？",
    "options": [
      {
        "key": "A",
        "en": "Hold cash until equities decline",
        "zh": "持有现金等待股票回调"
      },
      {
        "key": "B",
        "en": "Replace bonds with equity options",
        "zh": "将债券替换为股票期权"
      },
      {
        "key": "C",
        "en": "Sell some equities and buy bonds",
        "zh": "卖出部分股票并买入债券"
      },
      {
        "key": "D",
        "en": "Sell bonds and buy more equities",
        "zh": "卖出债券并增持更多股票"
      }
    ],
    "answer": "C",
    "expEn": "Rebalancing periodically trims overweighted assets (sell high) and adds to underweighted assets (buy low)—here returning to 60/40—to maintain the investor's target asset allocation and risk tolerance.",
    "expZh": "再平衡（Rebalancing）通过定期减持超配资产（高卖）、增持低配资产（低买），使组合回到目标比例并控制风险暴露。",
    "corePoint": "Rebalancing = 被动高抛低吸，维持既定风险偏好。",
    "tip": "在应税账户里再平衡可能产生资本利得税，这一点也常作为补充考量点！"
  },
  {
    "id": "S2-081",
    "section": 2,
    "topic": "Total Return",
    "topicZh": "总回报计算",
    "difficulty": "core",
    "qEn": "An investor buys a stock at $50, receives $2 in annual dividends, and sells the stock 1 year later for $53. What is the investor's total return percentage?",
    "qZh": "投资者以 $50 买入某股票，一年间收到 $2 股息，一年后以 $53 卖出。总回报率（Total Return %）是多少？",
    "options": [
      {
        "key": "A",
        "en": "4%",
        "zh": "4%"
      },
      {
        "key": "B",
        "en": "12%",
        "zh": "12%"
      },
      {
        "key": "C",
        "en": "6%",
        "zh": "6%"
      },
      {
        "key": "D",
        "en": "10%",
        "zh": "10%"
      }
    ],
    "answer": "D",
    "expEn": "Total Return = (Income + Capital Gain/Loss) ÷ Initial Cost = ($2 + [$53 − $50]) ÷ $50 = $5 ÷ $50 = 10%.",
    "expZh": "总回报率 = (现金收入 + 资本利得/损失) ÷ 初始成本 = ($2 + $3) ÷ $50 = **10%**。",
    "corePoint": "Total Return = Income + Capital Gain（或减去 Capital Loss）。",
    "tip": "千万别漏加股息 $2！只算价差 $3 ÷ $50 = 6% 是常见陷阱。"
  },
  {
    "id": "S2-082",
    "section": 2,
    "topic": "Investment Risks",
    "topicZh": "资本风险与政治风险",
    "difficulty": "core",
    "qEn": "The risk that a foreign government nationalizes assets, imposes sudden capital controls, or alters tax laws hurting foreign investors is called:",
    "qZh": "外国政府将资产国有化、突然实施资本管制或改变税法以损害外国投资者的风险称作：",
    "options": [
      {
        "key": "A",
        "en": "Interest rate risk",
        "zh": "利率风险"
      },
      {
        "key": "B",
        "en": "Reinvestment risk",
        "zh": "再投资风险"
      },
      {
        "key": "C",
        "en": "Call risk",
        "zh": "赎回风险"
      },
      {
        "key": "D",
        "en": "Political risk",
        "zh": "政治风险"
      }
    ],
    "answer": "D",
    "expEn": "Political (sovereign) risk arises from government instability, nationalization, or sudden regulatory/tax shifts—common in emerging markets and foreign debt/ADRs.",
    "expZh": "政治/主权/立法风险来自政府更迭、国有化、资本管制或税法突变，常见于新兴市场证券及外国债券/ADR。",
    "corePoint": "Political/Sovereign Risk = 政府行为导致的损失；Legislative Risk = 税法/法律变化（例如取消市政债免税地位）。",
    "tip": "区分：国会把市政债改成征税，叫 **Legislative Risk**；某国政府扣押外资矿山，叫 **Political/Sovereign Risk**。"
  },
  {
    "id": "S2-083",
    "section": 2,
    "topic": "Mutual Funds",
    "topicZh": "基金风险收益特征",
    "difficulty": "core",
    "qEn": "A conservative investor seeking maximum principal safety and immediate liquidity over the next 3 months should MOST likely be recommended:",
    "qZh": "一位追求极高本金安全性、并在未来 3 个月内需要随时变现的保守型投资者，最适合被推荐：",
    "options": [
      {
        "key": "A",
        "en": "A small-cap growth mutual fund",
        "zh": "小盘成长共同基金"
      },
      {
        "key": "B",
        "en": "A money market mutual fund",
        "zh": "货币市场共同基金"
      },
      {
        "key": "C",
        "en": "A real estate DPP",
        "zh": "房地产 DPP"
      },
      {
        "key": "D",
        "en": "A 30-year zero-coupon bond",
        "zh": "30 年期零息债券"
      }
    ],
    "answer": "B",
    "expEn": "Money market mutual funds invest in short-term, high-quality debt (aiming to preserve a $1.00 NAV) with high liquidity and minimal principal risk—ideal for short-term parking of cash (note: NOT FDIC insured).",
    "expZh": "货币市场基金投资于超短期高质量债务工具，力求维持 $1.00 净值，流动性极高、本金波动极小，最适合短期现金停泊（但需记住：**不受 FDIC 保护**）。",
    "corePoint": "短期（<1年）+ 安全 + 流动性 → 货币市场基金 / T-Bill / CD。",
    "tip": "如果题干同时给了“Want FDIC insurance”，那就选银行 CD/MMDA 而非 Money Market Mutual Fund！"
  },
  {
    "id": "S2-084",
    "section": 2,
    "topic": "Mutual Funds",
    "topicZh": "基金切换与违规",
    "difficulty": "core",
    "qEn": "Persuading a client to repeatedly sell one mutual fund family and buy another shortly after—solely to generate fresh sales charges—is a prohibited practice known as:",
    "qZh": "为反复赚取新的申购佣金，劝说客户在短期内频繁卖出一家基金并换买另一家基金公司的产品，这种违规行为叫作：",
    "options": [
      {
        "key": "A",
        "en": "Mutual fund switching",
        "zh": "共同基金违规频繁转换"
      },
      {
        "key": "B",
        "en": "Rebalancing",
        "zh": "组合再平衡"
      },
      {
        "key": "C",
        "en": "Exchange privilege",
        "zh": "家族内转换特权"
      },
      {
        "key": "D",
        "en": "Dollar-cost averaging",
        "zh": "定投"
      }
    ],
    "answer": "A",
    "expEn": "Improper switching (moving between different fund families to trigger new front-end loads or CDSC fees) violates FINRA suitability/conduct rules. Switching within the same fund family is generally permitted under the exchange privilege without a new load (though taxable in non-retirement accounts!).",
    "expZh": "恶意频繁跨基金公司换基（Switching）以重复收取销售费严重违规。而在**同一基金家族内**利用转换特权（Exchange Privilege）通常免收新销售费——但注意在应税账户里仍属于**应税卖出事件**！",
    "corePoint": "跨家族频换 = 违规 Switching；同家族换基 = 可免 Load，但仍需算资本利得税。",
    "tip": "另一个高频违规词：Breakpoint Sale（故意让客户少买几百块以卡在断点折扣以下多收佣金）。"
  },
  {
    "id": "S2-085",
    "section": 2,
    "topic": "Options Concepts",
    "topicZh": "卖看跌期权 Short Put",
    "difficulty": "high-yield",
    "qEn": "An investor sells 1 ABC 60 Put for a premium of 5 ($500). What is the breakeven price, maximum gain, and maximum loss?",
    "qZh": "投资者卖出 1 张 ABC $60 看跌期权（Short Put），收取权利金 5（$500）。其盈亏平衡点、最大收益和最大亏损分别是多少？",
    "options": [
      {
        "key": "A",
        "en": "BEP $55; Max Gain $5,500; Max Loss $500",
        "zh": "BEP $55；最大收益 $5,500；最大亏损 $500"
      },
      {
        "key": "B",
        "en": "BEP $65; Max Gain $500; Max Loss Unlimited",
        "zh": "BEP $65；最大收益 $500；最大亏损无限"
      },
      {
        "key": "C",
        "en": "BEP $60; Max Gain $500; Max Loss $6,000",
        "zh": "BEP $60；最大收益 $500；最大亏损 $6,000"
      },
      {
        "key": "D",
        "en": "BEP $55; Max Gain $500; Max Loss $5,500",
        "zh": "BEP $55；最大收益 $500；最大亏损 $5,500"
      }
    ],
    "answer": "D",
    "expEn": "For any Put (Long or Short), BEP = Strike − Premium = $60 − $5 = $55 ('Put Down'). As a seller, max gain is the premium collected ($500). If stock drops to $0, writer must buy at $60, losing ($60 − $5) × 100 = $5,500.",
    "expZh": "所有 Put 的盈亏平衡点都是 **Put Down**：60 − 5 = **$55**。卖方最大收益 = 所收权利金 **$500**；若股价跌至 $0，卖方仍须按 $60 接盘，扣除 $5 权利金后最大亏损 = **$5,500**。",
    "corePoint": "Short Put：看涨/不跌 | BEP = K − P | Max Gain = 权利金 | Max Loss = (K−P)×100。",
    "tip": "记住：无论 Long 还是 Short，只要是 Call 就 `K+P`，只要是 Put 就 `K−P`！"
  },
  {
    "id": "S2-086",
    "section": 2,
    "topic": "Options Concepts",
    "topicZh": "期权开仓平仓指令",
    "difficulty": "core",
    "qEn": "An investor who previously sold 1 XYZ 50 Call (Short Call) wants to close the position before expiration without waiting to be assigned. Which order should they enter?",
    "qZh": "此前卖出开仓 1 张 XYZ $50 Call（Short Call）的投资者希望在到期前主动平仓了结。应下达哪一种指令？",
    "options": [
      {
        "key": "A",
        "en": "Sell to Open",
        "zh": "卖出开仓 (Sell to Open)"
      },
      {
        "key": "B",
        "en": "Buy to Close",
        "zh": "买入平仓 (Buy to Close)"
      },
      {
        "key": "C",
        "en": "Sell to Close",
        "zh": "卖出平仓 (Sell to Close)"
      },
      {
        "key": "D",
        "en": "Buy to Open",
        "zh": "买入开仓 (Buy to Open)"
      }
    ],
    "answer": "B",
    "expEn": "To close a SHORT position, you enter the opposite action: BUY TO CLOSE. (To close a LONG position, you SELL TO CLOSE.)",
    "expZh": "平掉空头仓位（Short）需要做反向操作：**买入平仓（Buy to Close）**。若要平掉多头仓位（Long），则下达卖出平仓（Sell to Close）。",
    "corePoint": "开仓看方向（Buy/Sell to Open）；平仓做反向（Buy/Sell to Close）。",
    "tip": "四象限：Short 的对手是 Buy to Close；Long 的对手是 Sell to Close。"
  },
  {
    "id": "S2-283",
    "section": 2,
    "topic": "Asset-Backed Securities",
    "topicZh": "资产支持证券与加权平均寿命",
    "difficulty": "core",
    "qEn": "Which of the following investments are generally traded according to their average life rather than their stated maturity dates?",
    "qZh": "以下哪类投资通常按预计平均寿命而非合同规定的到期日进行交易？",
    "options": [
      {"key":"A","en":"Corporate bonds","zh":"公司债券"},
      {"key":"B","en":"Government bonds","zh":"政府债券"},
      {"key":"C","en":"Asset-backed securities","zh":"资产支持证券（ABS）"},
      {"key":"D","en":"Fixed-rate capital securities","zh":"固定利率资本证券"}
    ],
    "answer": "C",
    "expEn": "C. Loans backing ABS can repay principal in installments or ahead of schedule. Expected weighted average life estimates how long each dollar of principal stays invested. Ordinary corporate and government bonds often repay principal at maturity. A fixed rate alone says nothing about the timing of principal repayments.",
    "expZh": "选 C。汽车贷款等底层资产会分期还本，借款人还可能提前还款。交易 ABS 时，投资者因此更关注每一美元本金预计平均多久收回。易误选 A。普通公司债（A）和政府债（B）通常到期一次还本。D 的固定利率只说明计息方式，无法据此判断本金回收时间。",
    "corePoint": "假设 1 万美元本金在第 1 至第 5 年末依次收回 20%、30%、30%、10%、10%。最后一笔在第 5 年收回，加权平均寿命（WAL）为 1×20% + 2×30% + 3×30% + 4×10% + 5×10% = 2.6 年。只计算本金，不计利息。",
    "tip": "A rather than B 表示选 A 而非 B。Stated maturity 看合同写的到期日，average life 看本金平均多久收回。提前还款（prepayment）越快，平均寿命通常越短。"
  },
  {
    "id": "S2-282",
    "section": 2,
    "topic": "Interest Rate Risk",
    "topicZh": "债券期限与利率风险",
    "difficulty": "core",
    "qEn": "Stability in the value of a debt portfolio is greatest when:",
    "qZh": "在什么情况下，债券投资组合的价值最稳定？",
    "options": [
      {"key":"A","en":"interest rates are rising.","zh":"市场利率正在上升。"},
      {"key":"B","en":"interest rates are falling.","zh":"市场利率正在下降。"},
      {"key":"C","en":"maturities of the debt securities are long.","zh":"债券的剩余期限较长。"},
      {"key":"D","en":"maturities of the debt securities are short.","zh":"债券的剩余期限较短。"}
    ],
    "answer": "D",
    "expEn": "D. All else equal, shorter-term fixed-rate bonds are less sensitive to interest rate changes because investors get their principal back sooner. Rising rates (A) generally push prices down and falling rates (B) push them up. Neither direction implies stability. Longer maturities (C) usually magnify price swings.",
    "expZh": "选 D。其他条件相同时，短期固定利率债券更早还本，投资者很快就能按新的市场利率再投资，所以价格受利率变化的影响较小。A 利率升，债券价格通常跌。B 利率降，价格通常涨。涨跌只说明方向，涨得多也算波动大。C 期限长，价格通常更敏感。",
    "corePoint": "同样是面值 100 美元、票息 3%、每年付息一次的普通债券，市场收益率从 3% 升至 5% 时，1 年期价格约从 100 跌至 98.10 美元，30 年期约从 100 跌至 69.26 美元。短期债券价格更稳定。",
    "tip": "易误选 B。Stability 看波动大小，appreciation 看升值多少。Maturity 是到期期限。记住：利率决定涨跌方向，其他条件相同时，期限越短，价格越稳。"
  },
  {
    "id": "S2-281",
    "section": 2,
    "topic": "DPPs / Limited Partnerships",
    "topicZh": "直接参与计划与资产相关性",
    "difficulty": "core",
    "qEn": "Direct participation programs (DPPs) provide:",
    "qZh": "直接参与计划（DPP）能为投资者提供什么？",
    "options": [
      {"key":"A","en":"liquidity and transparency.","zh":"流动性和透明度。"},
      {"key":"B","en":"exposure to non-correlated assets.","zh":"投资于与传统市场走势缺乏明显关联的资产的机会。"},
      {"key":"C","en":"market-related correlations with higher average returns.","zh":"与市场走势相关且平均回报更高的投资。"},
      {"key":"D","en":"investors with direct purchases of stock from public companies.","zh":"让投资者直接向公众公司购买股票。"}
    ],
    "answer": "B",
    "expEn": "A DPP can give investors exposure to projects such as rental real estate. Rents and occupancy may move independently of stock prices, offering potential diversification. Non-traded interests can be hard to sell and price (A). Higher returns are not assured (C). Direct stock purchases describe a DSPP (D).",
    "expZh": "选 B。假设你通过 DPP 参与出租公寓项目。股市本月下跌，租客仍可能照常交租。项目收入受租金、出租率等因素影响，和股市未必同步，因此可能分散风险。A 错在非上市项目往往难转手，也难实时估价。C 错在不能据此推断平均回报更高。D 描述的是直接购股计划（DSPP）。",
    "corePoint": "Exposure to 表示投资某类资产并承担其涨跌风险。Non-correlated 表示没有稳定的同涨同跌关系。股市跌，项目不一定涨，也可能一起跌。",
    "tip": "DPP 的 P 是 Participation（参与项目）。DSPP 多了 S，Stock（股票）。记住：不一定同步，不等于反向。"
  },
  {
    "id": "S2-280",
    "section": 2,
    "topic": "Options Concepts",
    "topicZh": "期权开仓与平仓",
    "difficulty": "core",
    "qEn": "A transaction in which a writer covers a position by purchasing an option is called:",
    "qZh": "期权卖方通过买入期权回补已有仓位，这笔交易叫什么？",
    "options": [
      {"key":"A","en":"a closing sale.","zh":"卖出平仓"},
      {"key":"B","en":"a closing purchase.","zh":"买入平仓"},
      {"key":"C","en":"an opening sale.","zh":"卖出开仓"},
      {"key":"D","en":"an opening purchase.","zh":"买入开仓"}
    ],
    "answer": "B",
    "expEn": "The writer sold to open a short position (C). Buying back the same option series closes that position (B). A closes a long position, while D opens a new long position.",
    "expZh": "选 B。Writer 是期权卖方。先卖出一张开仓（C），仓位从 0 变成 −1。现在买回一张同系列期权，仓位从 −1 回到 0，履约义务随之解除，这就是买入平仓。A 是把手里持有的期权卖掉（+1 → 0）。D 是买入一张建立新仓位（0 → +1）。",
    "corePoint": "Purchasing 告诉你交易方向是买入，covers a position 告诉你目的是回补空头。两个线索合起来就是 Closing Purchase。",
    "tip": "容易误选 D。记住 Open 是开仓，Close 是平仓。Writer 先卖后买，Holder 先买后卖。Call 和 Put 都适用。"
  },
  {
    "id": "S2-087",
    "section": 2,
    "topic": "Annuities & Taxes",
    "topicZh": "年金提前取款税务",
    "difficulty": "tricky",
    "qEn": "When making a partial non-qualified withdrawal from a variable annuity prior to age 59½, which accounting rule does the IRS apply?",
    "qZh": "在 59½ 岁之前从非合格变额年金（Non-Qualified Annuity）中部分取款时，IRS 采用哪种计税顺序？",
    "options": [
      {
        "key": "A",
        "en": "FIFO (principal distributed first)",
        "zh": "先进先出 FIFO（本金先出）"
      },
      {
        "key": "B",
        "en": "Average cost basis across all units",
        "zh": "按全部单位的平均成本法计税"
      },
      {
        "key": "C",
        "en": "LIFO (earnings distributed first)",
        "zh": "后进先出 LIFO（盈利先出）"
      },
      {
        "key": "D",
        "en": "Pro-rata split of principal and earnings",
        "zh": "按本金与盈利比例分摊计税"
      }
    ],
    "answer": "C",
    "expEn": "Non-qualified annuity withdrawals follow LIFO ('Last In, First Out'): earnings come out FIRST and are taxed as ordinary income (plus a 10% penalty if under age 59½). Once earnings are exhausted, original after-tax principal returns tax-free.",
    "expZh": "非合格年金部分取款采用 **LIFO（后进先出）**：**盈利先出**，按**普通所得税**计税，且 59½ 岁前加罚 **10%**；直至盈利全部取完，才开始取出免税的税后本金。",
    "corePoint": "年金部分提取 = LIFO（盈利先出、普通税率、59½ 前罚 10%）。",
    "tip": "年金最大的税务误区：以为能享长期资本利得税——**不行！** 年金收益一律按 Ordinary Income 计税！"
  },
  {
    "id": "S2-088",
    "section": 2,
    "topic": "Asset Classes",
    "topicZh": "商品与贵金属",
    "difficulty": "core",
    "qEn": "Which of the following is true of direct investments in physical commodities (such as gold or crude oil) or commodity futures?",
    "qZh": "关于直接投资实物大宗商品（如黄金、原油）或商品期货，以下哪项陈述是正确的？",
    "options": [
      {
        "key": "A",
        "en": "They hedge inflation but generate no current income",
        "zh": "可对冲通胀但不产生当期收入"
      },
      {
        "key": "B",
        "en": "Commodity futures are regulated solely by the SEC",
        "zh": "商品期货完全由 SEC 监管"
      },
      {
        "key": "C",
        "en": "They typically pay steady quarterly cash dividends",
        "zh": "通常派发稳定的季度现金股息"
      },
      {
        "key": "D",
        "en": "They are protected by SIPC up to $500,000",
        "zh": "受 SIPC 最高 $500,000 保护"
      }
    ],
    "answer": "A",
    "expEn": "Commodities do not generate dividends or interest, can hedge inflation, and involve high volatility/storage costs. Commodity futures are regulated by the CFTC (not SEC/MSRB) and are NOT protected by SIPC.",
    "expZh": "大宗商品不产生股息或利息收入，但可对冲通胀，且存在高波动与储存成本。商品期货由 **CFTC** 监管，**不受 SIPC 保护**。",
    "corePoint": "商品期货 = CFTC 监管 + 无 SIPC + 高杠杆/无当期现金流。",
    "tip": "高频考点：问“哪个不属于 SIPC 保障范围？”→ 常见正确答案为 **Commodity Futures / Fixed Annuities**！"
  }
);
