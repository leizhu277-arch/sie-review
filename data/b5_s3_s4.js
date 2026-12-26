window.SIE_QUESTIONS.push(
  {
    "id": "S3-156",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "日内交易 PDT（旧制/过渡期）",
    "difficulty": "high-yield",
    "qEn": "Under FINRA's LEGACY Pattern Day Trader (PDT) rule (still in transition at firms that have not yet switched under Notice 26-10), what triggers PDT status and what is the MINIMUM equity requirement?",
    "qZh": "在 FINRA **旧制**模式日内交易者（PDT）规则下（FINRA 26-10 新制 2026-06-04 生效，过渡期至 2027-10-20），触发 PDT 的条件与最低权益要求是什么？",
    "options": [
      {
        "key": "A",
        "en": "10 day trades per month; $2,000 minimum",
        "zh": "每月 10 次；最低 $2,000"
      },
      {
        "key": "B",
        "en": "4 or more day trades within 5 business days (in a margin account); minimum equity of $25,000",
        "zh": "5 个营业日内 ≥ 4 次日内交易（保证金账户）；最低账户权益 $25,000"
      },
      {
        "key": "C",
        "en": "Day trading is banned in the U.S.",
        "zh": "美国禁止日内交易"
      },
      {
        "key": "D",
        "en": "2 day trades per year; $100,000 minimum",
        "zh": "每年 2 次；最低 $100,000"
      }
    ],
    "answer": "B",
    "expEn": "Under the LEGACY PDT rule: 4+ day trades in 5 business days (>6% of total trades) in a margin account required $25,000 minimum equity. **2026 Update (FINRA Regulatory Notice 26-10):** Effective June 4, 2026 (firm transition window through Oct 20, 2027), firms that adopt the new framework eliminate the PDT count designation and $25,000 minimum, replacing them with real-time intraday margin requirements.",
    "expZh": "【2026 新旧过渡重要说明】旧制：5 个营业日内 ≥4 次日内交易（且超 6%）须维持 $25,000 最低权益。FINRA 26-10 新制已于 2026-06-04 生效（券商过渡期至 2027-10-20），已切换的券商取消 PDT 次数认定及统一 $25,000 门槛，改为实时盘中保证金监管。",
    "corePoint": "旧制 PDT = 4 次/5 天 + $25,000；新制 (26-10，2026-06-04 起/过渡至 2027-10-20) 取消该门槛。",
    "tip": "记住：普通 Margin 最低 $2,000，PDT 最低 **$25,000**（数字差很远，极易考）！"
  },
  {
    "id": "S3-157",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "Reg U vs Reg T",
    "difficulty": "core",
    "qEn": "Which Federal Reserve regulation governs **BANKS** extending credit to purchase margin securities (as opposed to broker-dealers under Reg T)?",
    "qZh": "与规范券商保证金的 Regulation T 相对，美联储哪一项条例专门规范**银行**向借款人发放用于买股的信用贷款？",
    "options": [
      {
        "key": "A",
        "en": "Regulation BI",
        "zh": "Regulation BI"
      },
      {
        "key": "B",
        "en": "Regulation U",
        "zh": "Regulation U"
      },
      {
        "key": "C",
        "en": "Regulation S-P",
        "zh": "Regulation S-P"
      },
      {
        "key": "D",
        "en": "Regulation D",
        "zh": "Regulation D"
      }
    ],
    "answer": "B",
    "expEn": "FRB credit rules: **Reg T** = broker-dealers lending to customers; **Reg U** = **banks** (and non-broker lenders) lending for securities purchases; **Reg X** = borrowers obtaining foreign credit.",
    "expZh": "美联储信贷三兄弟：**Reg T**（管券商）、**Reg U**（管银行放贷买股）、**Reg X**（管借款人境外融资）。",
    "corePoint": "Reg T = Broker-Dealer；**Reg U = Bank**。",
    "tip": "助记：B(ank) 靠字母 U 记不太顺？记住 **T = Trading firm / U = yoU borrow from bank**！"
  },
  {
    "id": "S3-158",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "Manning Rule 抢跑客户限价单",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 5320 (Manning Rule), a market maker holding a customer's limit order to buy 500 shares at $25.00 may NOT buy shares for its own proprietary account at $25.00 (or lower) without:",
    "qZh": "根据 FINRA Rule 5320（曼宁规则），做市商在持有客户 `$25.00` 买入限价单时，若未做到以下哪一点，严禁先为自营账户在 `$25.00`（或更低价）买入？",
    "options": [
      {
        "key": "A",
        "en": "Charging double commission",
        "zh": "收取双倍佣金"
      },
      {
        "key": "B",
        "en": "Calling the SEC",
        "zh": "致电 SEC"
      },
      {
        "key": "C",
        "en": "Immediately filling the customer's limit order at that price or better",
        "zh": "立即按同等或更优价格优先成交客户限价单"
      },
      {
        "key": "D",
        "en": "Canceling the customer's order first",
        "zh": "先取消客户订单"
      }
    ],
    "answer": "C",
    "expEn": "The **Manning Rule (Rule 5320)** prohibits trading ahead of a customer's limit order (customer comes FIRST!). If the firm buys at $25.00 for itself, it must immediately fill the customer at $25.00 or better.",
    "expZh": "**Manning Rule（Rule 5320）**：**客户限价单优先！** 若券商自营按客户限价或更优价成交，必须立即优先成交客户单！",
    "corePoint": "Rule 5320 (Manning Rule) = **严禁抢跑客户 Limit Order**（Customer First）。",
    "tip": "与 Front-Running（抢跑大额市价单 Rule 5270）一起记！"
  },
  {
    "id": "S3-159",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "Spinning / Quid Pro Quo 新股贿赂",
    "difficulty": "core",
    "qEn": "An investment bank allocates 'hot IPO' shares exclusively to a corporate CEO in exchange for that CEO steering future investment banking business to the firm. This prohibited practice is called:",
    "qZh": "投行特意将热门 IPO 新股配售给某公司 CEO，条件是该 CEO 将未来投行业务交给该投行。这种违法行为称为：",
    "options": [
      {
        "key": "A",
        "en": "Spinning / Quid pro quo (prohibited under FINRA Rule 5131)",
        "zh": "利益输送/新股旋转配售（Spinning / Quid Pro Quo）（违反 FINRA Rule 5131）"
      },
      {
        "key": "B",
        "en": "Best efforts",
        "zh": "尽力代销"
      },
      {
        "key": "C",
        "en": "Good delivery",
        "zh": "良好交割"
      },
      {
        "key": "D",
        "en": "Stabilization",
        "zh": "稳定股价"
      }
    ],
    "answer": "A",
    "expEn": "FINRA Rule 5131 prohibits **spinning** (allocating IPO shares to executives/directors of current or prospective investment banking clients as a bribe for future business) and **quid pro quo** deals.",
    "expZh": "FINRA Rule 5131 严禁 **Spinning**（向现有或潜在投行客户高管私配热门新股以换取投行业务）及任何利益交换（Quid Pro Quo）。",
    "corePoint": "Rule 5130 = 禁卖给券商自己人；**Rule 5131 = 禁 Spinning/新股利益输送**。",
    "tip": "两条新股规则挨着记：**5130（自己人），5131（Spinning 贿赂高管）**！"
  },
  {
    "id": "S3-160",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "Interpositioning 中间插手",
    "difficulty": "core",
    "qEn": "A broker-dealer unnecessarily routes a customer's trade through a second intermediary firm just to split extra fees/markups—causing a worse price for the customer. This prohibited practice is called:",
    "qZh": "券商故意在客户与做市商之间额外插入一个毫无必要的第三方中介，以分润更多费用并导致客户成交价变差。这种违规称为：",
    "options": [
      {
        "key": "A",
        "en": "Interpositioning",
        "zh": "不当插入第三方中介 (Interpositioning)"
      },
      {
        "key": "B",
        "en": "Arbitrage",
        "zh": "套利"
      },
      {
        "key": "C",
        "en": "Hedging",
        "zh": "对冲"
      },
      {
        "key": "D",
        "en": "Dollar-cost averaging",
        "zh": "定投"
      }
    ],
    "answer": "A",
    "expEn": "**Interpositioning** violates the duty of **best execution** by inserting an unnecessary third party between the customer and the best market, adding cost.",
    "expZh": "**Interpositioning（插手加价）**故意绕远路多收一层费用，严重违反**最佳执行（Best Execution）**义务！",
    "corePoint": "Interpositioning = 多加无谓中介抬高客户成本（违 Best Execution）。",
    "tip": "词根 `inter-position` = 在中间硬塞一个人！"
  },
  {
    "id": "S3-161",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "Short Tendering 禁止",
    "difficulty": "core",
    "qEn": "During a corporate tender offer, is an investor permitted to 'short tender' (tender borrowed shares they do NOT actually own net long)?",
    "qZh": "在公司要约收购（Tender Offer）期间，投资者是否被允许“卖空要约（Short Tendering，拿借来而非净多头持有的股票去应约套利）”？",
    "options": [
      {
        "key": "A",
        "en": "No—SEC Rule 14e-4 strictly prohibits short tendering",
        "zh": "禁止——SEC Rule 14e-4 严禁卖空应约（Short Tendering）"
      },
      {
        "key": "B",
        "en": "Yes, unlimited short tendering is encouraged",
        "zh": "允许并鼓励"
      },
      {
        "key": "C",
        "en": "Allowed only for employees",
        "zh": "仅员工允许"
      },
      {
        "key": "D",
        "en": "Allowed if done on Friday",
        "zh": "仅周五允许"
      }
    ],
    "answer": "A",
    "expEn": "To participate in a partial tender offer, an investor must be **net long** the shares tendered. Short tendering is prohibited as manipulative/unfair.",
    "expZh": "参与要约收购必须真实**净多头持有（Net Long）**对应股份，严禁借股套利（Short Tendering）！",
    "corePoint": "Tender Offer 必须 **Net Long** 才能交股应约。",
    "tip": "记住：只要看到 “Short Tendering”，直接判 **Prohibited / Illegal**！"
  },
  {
    "id": "S3-162",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "Parking 藏匿证券",
    "difficulty": "core",
    "qEn": "Temporarily transferring securities from a broker-dealer's inventory to a cooperating third party just before month-end (with an agreement to buy them back) to hide losses or artificially boost net capital is called:",
    "qZh": "券商在月末前将自有库存证券临时“卖”给串通第三方并约定事后买回，以掩盖亏损或虚假粉饰净资本指标，这称作：",
    "options": [
      {
        "key": "A",
        "en": "Good delivery",
        "zh": "良好交割"
      },
      {
        "key": "B",
        "en": "Parking (illegal fraud / net capital violation)",
        "zh": "代持藏匿（Parking）（违法欺诈与违反净资本规则）"
      },
      {
        "key": "C",
        "en": "Rebalancing",
        "zh": "再平衡"
      },
      {
        "key": "D",
        "en": "Normal diversification",
        "zh": "正常分散化"
      }
    ],
    "answer": "B",
    "expEn": "**Parking** conceals true beneficial ownership or evades net capital/margin/reporting rules—strictly prohibited by federal law.",
    "expZh": "**Parking（停泊藏匿）**旨在隐瞒真实所有权、粉饰净资本或规避披露，属严重违法！",
    "corePoint": "Parking = 临时虚假过户掩盖亏损/净资本/持股比例。",
    "tip": "跟 Repo（合法公开融资）完全不同：Parking 是为了**造假掩盖**！"
  },
  {
    "id": "S3-163",
    "section": 3,
    "topic": "Corporate Actions",
    "topicZh": "大额拆股除权日",
    "difficulty": "tricky",
    "qEn": "A corporation announces a 2-for-1 stock split (a ≥25% distribution). Under FINRA rules, when is the EX-DATE for a large stock split or stock dividend of 25% or more?",
    "qZh": "公司宣布 2 送 1 拆股（变动比例 ≥ 25%）。根据 FINRA 规则，这类大额拆股/股票股利的**除权日（Ex-Date）**是在哪一天？",
    "options": [
      {
        "key": "A",
        "en": "10 days before the declaration date",
        "zh": "宣告日前 10 天"
      },
      {
        "key": "B",
        "en": "The same day as the record date",
        "zh": "与登记日同一天"
      },
      {
        "key": "C",
        "en": "30 days after the record date",
        "zh": "登记日后 30 天"
      },
      {
        "key": "D",
        "en": "The business day AFTER the Payable Date",
        "zh": "派发日（Payable Date）之后的第一个营业日"
      }
    ],
    "answer": "D",
    "expEn": "Regular cash dividends (T+1): **Ex-Date = Record Date**. Large stock splits / stock dividends (**≥ 25%**): **Ex-Date = 1 business day AFTER Payable Date** (due-bill trading applies in between!).",
    "expZh": "常规现金分红（T+1 下）：**Ex-Date = Record Date**；但 **≥ 25% 的大额拆股/股票股利**：**Ex-Date = Payable Date 之后的下一个营业日**！",
    "corePoint": "Cash Dividend (T+1) = **同 Record Date**；Split ≥25% = **Payable Date 后 1 天**。",
    "tip": "极其经典的考题对比点！"
  },
  {
    "id": "S3-164",
    "section": 3,
    "topic": "Cash Account Rules",
    "topicZh": "Good Faith Violation (GFV)",
    "difficulty": "core",
    "qEn": "In a cash account, if you buy Stock A with UNSETTLED cash proceeds from selling Stock B, and then sell Stock A BEFORE Stock B settles, you trigger a:",
    "qZh": "在现金账户中，你用卖出股票 B 的**未交收资金**买入了股票 A，又在股票 B 正式交收前卖掉了股票 A，这会触发：",
    "options": [
      {
        "key": "A",
        "en": "Churning",
        "zh": "过度交易"
      },
      {
        "key": "B",
        "en": "Good Faith Violation (GFV)",
        "zh": "诚信违规 (Good Faith Violation)"
      },
      {
        "key": "C",
        "en": "Insider trading felony",
        "zh": "内幕交易重罪"
      },
      {
        "key": "D",
        "en": "Selling away",
        "zh": "私下销售"
      }
    ],
    "answer": "B",
    "expEn": "Multiple **Good Faith Violations** (typically 3 in 12 months) trigger a **90-day cash account restriction** (must trade with settled cash only). Under T+1 settlement, cash settles much faster than old T+2/T+3!",
    "expZh": "反复使用未交收款买卖触发 **GFV**（通常 12 个月 3 次即触发 **90 天**现金账户限制，期间只准用已交收资金买入）。",
    "corePoint": "T+1 下资金周转更快，但当日买卖未交收款仍须防 **GFV / Freeriding**。",
    "tip": "Freeriding = 连买款都没付就卖；GFV = 拿未交收的卖股款买新股又抢先卖掉！"
  },
  {
    "id": "S3-165",
    "section": 3,
    "topic": "Orders & Execution",
    "topicZh": "Trailing Stop 跟踪止损",
    "difficulty": "core",
    "qEn": "An investor buys a stock at $50 and places a '10% Trailing Sell Stop' order. The stock rallies to $100, then pulls back. At what price does the trailing stop trigger?",
    "qZh": "投资者以 $50 买入股票并设置 `10% 跟踪卖出止损单（Trailing Sell Stop）`。股价一路涨到 $100 后开始回落，该止损单将在什么价格触发？",
    "options": [
      {
        "key": "A",
        "en": "$45",
        "zh": "$45"
      },
      {
        "key": "B",
        "en": "$90 (10% below the highest price reached, $100)",
        "zh": "$90（自最高价 $100 回落 10%）"
      },
      {
        "key": "C",
        "en": "$95",
        "zh": "$95"
      },
      {
        "key": "D",
        "en": "$50",
        "zh": "$50"
      }
    ],
    "answer": "B",
    "expEn": "A trailing sell stop automatically **ratchets UP** with new highs (never moves down!). 10% below $100 peak = **$90** trigger.",
    "expZh": "跟踪止损卖单只随创新高**上移、永不下调**：最高价 $100 × (1 − 10%) = **$90** 触发！",
    "corePoint": "Trailing Stop = 动态锁盈（高点 − 百分比/美元）。",
    "tip": "非常直观好算！"
  },
  {
    "id": "S3-166",
    "section": 3,
    "topic": "Orders & Execution",
    "topicZh": "Sell Limit 挂错位置",
    "difficulty": "tricky",
    "qEn": "ABC stock is currently trading at $60. A customer mistakenly enters a 'Sell Limit at $55'. What happens immediately?",
    "qZh": "ABC 股票现价 $60，客户不小心误下了一笔 `Sell Limit @ $55`（低于市价）。订单会立刻发生什么？",
    "options": [
      {
        "key": "A",
        "en": "It turns into a short sale",
        "zh": "自动变卖空"
      },
      {
        "key": "B",
        "en": "It waits until the stock drops to $55",
        "zh": "一直挂着等跌到 $55"
      },
      {
        "key": "C",
        "en": "It executes at $55 only",
        "zh": "只按 $55 成交"
      },
      {
        "key": "D",
        "en": "It executes immediately at the best available price (~$60, which is BETTER than the $55 limit!)",
        "zh": "立即以当前最优可得价（约 $60，优于 $55 限价！）成交"
      }
    ],
    "answer": "D",
    "expEn": "A Sell Limit of $55 means 'sell at $55 **or higher**'. Since $60 IS higher than $55, it fills immediately at ~$60!",
    "expZh": "Sell Limit @ $55 的意思是“只要 **≥ $55** 就卖”。现价高达 $60，满足条件，**立刻按 ~$60 成交**！",
    "corePoint": "低于市价挂 Sell Limit = 立即成交；高于市价挂 Buy Limit = 立即成交！",
    "tip": "记住 SLoBS / BLiSS 就是为了防止下反单！"
  },
  {
    "id": "S3-167",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "空壳银行禁令 Shell Bank Ban",
    "difficulty": "core",
    "qEn": "Under the USA PATRIOT Act, U.S. broker-dealers and banks are strictly prohibited from maintaining correspondent accounts for:",
    "qZh": "根据《美国爱国者法案》，美国券商和银行**严禁**为以下哪类机构开立代理往来账户？",
    "options": [
      {
        "key": "A",
        "en": "Foreign shell banks (banks with NO physical presence in any country)",
        "zh": "外国空壳银行（Shell Banks）（在任何国家均无实体办公场所的银行）"
      },
      {
        "key": "B",
        "en": "NYSE-listed insurance companies",
        "zh": "纽交所上市保险公司"
      },
      {
        "key": "C",
        "en": "U.S. credit unions",
        "zh": "美国信用合作社"
      },
      {
        "key": "D",
        "en": "Regulated Canadian banks",
        "zh": "受监管的加拿大银行"
      }
    ],
    "answer": "A",
    "expEn": "The USA PATRIOT Act bans U.S. financial institutions from maintaining correspondent accounts for unregulated **foreign shell banks** lacking a physical presence.",
    "expZh": "《爱国者法案》明令禁止与无实体办公场所、不受母国实质监管的**外国空壳银行（Shell Bank）**开展业务！",
    "corePoint": "Shell Bank = **无实体存在** = 绝对禁止开立代理账户。",
    "tip": "关键词：`no physical presence` → **Shell Bank Ban**！"
  },
  {
    "id": "S3-168",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "SAR 披露例外",
    "difficulty": "core",
    "qEn": "Under federal AML rules, which party MAY a broker-dealer legally inform that a Suspicious Activity Report (SAR) has been filed?",
    "qZh": "根据联邦反洗钱法，券商在提交可疑活动报告（SAR）后，可以合法告知以下哪一方？",
    "options": [
      {
        "key": "A",
        "en": "The local newspaper",
        "zh": "告知当地媒体"
      },
      {
        "key": "B",
        "en": "The customer's spouse",
        "zh": "告知客户配偶"
      },
      {
        "key": "C",
        "en": "The customer directly",
        "zh": "直接告知客户"
      },
      {
        "key": "D",
        "en": "FinCEN, law enforcement, and SEC/FINRA regulators upon request (NEVER the customer/subject!)",
        "zh": "仅限 FinCEN、执法部门及 SEC/FINRA 监管机构（严禁告知客户本人！）"
      }
    ],
    "answer": "D",
    "expEn": "SAR confidentiality is strictly enforced—firms may **NEVER tip off** the subject or unrelated parties, only regulatory/law-enforcement authorities (and internal compliance/legal staff on a need-to-know basis).",
    "expZh": "SAR 高度保密：**严禁通风报信（No Tipping Off）**给客户或任何无关人士，仅可向 FinCEN/执法/监管机构披露。",
    "corePoint": "SAR = **30 天报 FinCEN** + **保存 5 年** + **绝不告诉客户**。",
    "tip": "Tipping off 本身构成联邦重罪！"
  },
  {
    "id": "S3-169",
    "section": 3,
    "topic": "Suitability & Reg BI",
    "topicZh": "集中度风险 Concentration",
    "difficulty": "core",
    "qEn": "A client has 95% of their entire life savings concentrated in the stock of their employer. Which risk is the representative MOST obligated to highlight?",
    "qZh": "某客户将全部积蓄的 **95%** 都集中持有在自己雇主公司的股票里。代表最应向其警示哪一项重大风险？",
    "options": [
      {
        "key": "A",
        "en": "Call risk",
        "zh": "赎回风险"
      },
      {
        "key": "B",
        "en": "Concentration (non-systematic) risk—losing both their job AND their retirement savings simultaneously if the employer fails",
        "zh": "集中度风险（非系统性风险）——一旦公司倒闭，将同时失去工作收入和全部养老积蓄"
      },
      {
        "key": "C",
        "en": "Prepayment risk",
        "zh": "提前还款风险"
      },
      {
        "key": "D",
        "en": "Exchange rate risk",
        "zh": "汇率风险"
      }
    ],
    "answer": "B",
    "expEn": "Holding excessive employer stock creates severe **concentration risk** (lack of diversification—remember Enron/Lehman!).",
    "expZh": "重仓单一雇主股票带来极高的**集中度风险**（非系统性风险），正确建议是逐步多元化分散。",
    "corePoint": "95% 单一公司 = **Concentration Risk**（最怕“人财两空”）。",
    "tip": "题干出现 “most of net worth in one company/employer stock” → 建议 **Diversify**！"
  },
  {
    "id": "S3-170",
    "section": 3,
    "topic": "Suitability & Reg BI",
    "topicZh": "应急储备金优先级",
    "difficulty": "core",
    "qEn": "A young investor wants to invest every last dollar into high-growth stocks, leaving $0 in cash savings. What should a conscientious representative advise FIRST?",
    "qZh": "一位年轻人打算把最后一块钱也全砸进高成长股票，不留任何现金存款。负责任的代表首先应当建议什么？",
    "options": [
      {
        "key": "A",
        "en": "Buy naked call options",
        "zh": "裸买看涨期权"
      },
      {
        "key": "B",
        "en": "Invest in a 10-year illiquid DPP",
        "zh": "买 10 年锁定期 DPP"
      },
      {
        "key": "C",
        "en": "Establish a liquid emergency fund (typically 3–6 months of living expenses in cash/CDs/MMF) BEFORE investing long-term in volatile equities",
        "zh": "先预留 3–6 个月生活费作为高流动性应急储备金（现金/存单/货币基金），再进行长期股票投资"
      },
      {
        "key": "D",
        "en": "Borrow on margin immediately",
        "zh": "立即融资加杠杆"
      }
    ],
    "answer": "C",
    "expEn": "Financial planning basics require building a **3–6 month liquid emergency reserve** (and paying off high-interest credit card debt) BEFORE committing funds to volatile long-term investments.",
    "expZh": "理财铁律：在投高波动股票前，先备足 **3–6 个月高流动性应急金**并优先还清高息卡债！",
    "corePoint": "应急金 = **3–6 个月生活费**（高流动性、低波动）。",
    "tip": "遇到高息卡债客户，往往先还债比买股市更稳赚！"
  },
  {
    "id": "S3-171",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "403(b) vs 457(b)",
    "difficulty": "core",
    "qEn": "Which employer-sponsored retirement plan is designed specifically for employees of **public schools, colleges, and tax-exempt 501(c)(3) nonprofits/hospitals**?",
    "qZh": "哪一种雇主退休计划专门面向**公立学校、大学及免税 501(c)(3) 非营利组织/医院**员工？",
    "options": [
      {
        "key": "A",
        "en": "529 plan",
        "zh": "529（教育金）"
      },
      {
        "key": "B",
        "en": "401(k) plan",
        "zh": "401(k)（私营企业）"
      },
      {
        "key": "C",
        "en": "SEP-IRA",
        "zh": "SEP-IRA（自雇）"
      },
      {
        "key": "D",
        "en": "403(b) plan",
        "zh": "403(b) 计划"
      }
    ],
    "answer": "D",
    "expEn": "**401(k)** = for-profit private companies. **403(b)** = public schools, churches, charities, non-profit hospitals. **457(b)** = state/local government employees (uniquely **no 10% early penalty** after separating from service!).",
    "expZh": "三剑客速记：**401(k)** 私营公司；**403(b)** 公立学校/非营利医院；**457(b)** 州/地方政府员工（离职后取出**免 10% 提前罚金**！）。",
    "corePoint": "401(k)=私企 | **403(b)=学校/非营利** | **457(b)=政府（离职免 10% 罚）**。",
    "tip": "看到 “teacher / nonprofit hospital” → 秒选 **403(b)**！"
  },
  {
    "id": "S3-172",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "传统 IRA 抵扣限制",
    "difficulty": "core",
    "qEn": "When may a high-income investor who IS covered by a workplace 401(k) plan face limits on deducting Traditional IRA contributions?",
    "qZh": "当一名高收入投资者**已有**雇主 401(k) 计划时，其向传统 IRA 供款可能面临什么限制？",
    "options": [
      {
        "key": "A",
        "en": "They are banned from opening any IRA",
        "zh": "禁止开立任何 IRA"
      },
      {
        "key": "B",
        "en": "Tax deductibility of Traditional IRA contributions phases out above IRS income (MAGI) thresholds (though non-deductible contributions are still allowed!)",
        "zh": "税前抵扣资格随收入超标而逐步取消（但仍可进行税后非抵扣供款！）"
      },
      {
        "key": "C",
        "en": "They pay a 50% fine",
        "zh": "罚款 50%"
      },
      {
        "key": "D",
        "en": "Their 401(k) is confiscated",
        "zh": "401(k) 被没收"
      }
    ],
    "answer": "B",
    "expEn": "Anyone with **earned income** can contribute to a Traditional IRA—even if covered by a 401(k). However, **tax deductibility** phases out at higher MAGI levels if covered by a workplace plan.",
    "expZh": "只要有劳动收入就可往传统 IRA 存钱；但若已有雇主 401(k) 且收入超标，则仅**丧失当期抵税资格**（依然可做非抵扣供款）。",
    "corePoint": "已有 401(k) + 高收入 → **可存 Traditional IRA，但不可抵税**。",
    "tip": "注意不要混淆“能不能供款”与“能不能抵税”！"
  },
  {
    "id": "S3-173",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "匿名编号账户 Numbered Account",
    "difficulty": "core",
    "qEn": "Can a wealthy customer open a 'numbered account' (for privacy from staff/public) completely anonymously without giving the firm their real name and SSN?",
    "qZh": "富裕客户能否为保护隐私而要求开立“完全匿名编号账户（Numbered Account）”，不向券商提供真实姓名和税号？",
    "options": [
      {
        "key": "A",
        "en": "No—the firm may label the account with a number internally, but MUST still collect and verify the real owner's name/CIP/SSN on file",
        "zh": "不能——券商内部可用编号代替姓名展示，但必须在合规档案中核验并留存真实姓名/CIP/SSN"
      },
      {
        "key": "B",
        "en": "Yes, completely anonymous accounts are encouraged",
        "zh": "可以完全匿名"
      },
      {
        "key": "C",
        "en": "Allowed for hedge funds",
        "zh": "对冲基金可以"
      },
      {
        "key": "D",
        "en": "Allowed if funded with cash",
        "zh": "现金开户即可匿名"
      }
    ],
    "answer": "A",
    "expEn": "Numbered accounts conceal the client's name from general staff, NOT from compliance/regulators—the firm MUST maintain verified CIP identity and a signed statement of ownership.",
    "expZh": "编号账户只能对普通员工隐去姓名，**对合规部门和监管机构绝不可匿名**，必须留存真实身份核验档案！",
    "corePoint": "Numbered Account = 必须签属权声明 + 完整 CIP（**严禁真匿名**）。",
    "tip": "USA PATRIOT Act 下绝不允许任何匿名证券账户！"
  },
  {
    "id": "S3-174",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "合伙企业账户",
    "difficulty": "core",
    "qEn": "When opening a brokerage account for a general partnership, what document must the broker-dealer obtain to identify which partners may place trades?",
    "qZh": "为一般合伙企业（General Partnership）开立证券账户时，券商必须获取哪一份文件以确认哪些合伙人有权下单交易？",
    "options": [
      {
        "key": "A",
        "en": "The Partnership Agreement (specifying authorized partners and any margin authority)",
        "zh": "合伙协议（Partnership Agreement）（列明授权交易合伙人及是否允许融资）"
      },
      {
        "key": "B",
        "en": "Letters Testamentary",
        "zh": "遗嘱执行书"
      },
      {
        "key": "C",
        "en": "Corporate Resolution",
        "zh": "公司董事会决议"
      },
      {
        "key": "D",
        "en": "Form U5",
        "zh": "Form U5"
      }
    ],
    "answer": "A",
    "expEn": "Match entity accounts to documents: **Corporation** → Corporate Resolution (+ Charter for margin); **Partnership** → Partnership Agreement; **Trust** → Trust Agreement; **Estate** → Death Certificate + Letters Testamentary.",
    "expZh": "四大机构账户必备文件配对：公司 = Resolution，**合伙 = Partnership Agreement**，信托 = Trust Agreement，遗产 = 死亡证明 + Letters Testamentary。",
    "corePoint": "Partnership Account = **Partnership Agreement**。",
    "tip": "极经典的一一对应题！"
  },
  {
    "id": "S3-175",
    "section": 3,
    "topic": "Communications",
    "topicZh": "公开露面 Public Appearance",
    "difficulty": "core",
    "qEn": "A registered representative gives an unscripted interview on a financial TV news channel discussing general market trends. Under FINRA Rule 2210, this is classified as a:",
    "qZh": "注册代表在财经电视新闻上接受无脚本的实时采访，讨论宏观市场趋势。根据 FINRA Rule 2210，这属于哪一类沟通？",
    "options": [
      {
        "key": "A",
        "en": "Correspondence",
        "zh": "一般函件"
      },
      {
        "key": "B",
        "en": "Institutional memo",
        "zh": "机构备忘录"
      },
      {
        "key": "C",
        "en": "Public appearance (no pre-use script approval required, but must follow fair/balanced content standards and be supervised)",
        "zh": "公开露面（Public Appearance）（无需事前审批逐字稿，但须符合公平平衡内容准则并受事后监督）"
      },
      {
        "key": "D",
        "en": "Private placement",
        "zh": "私募发行"
      }
    ],
    "answer": "C",
    "expEn": "**Public appearances** (live seminars, radio/TV interviews, unscripted speeches) do not require pre-approval of unscripted remarks, though **written slides/handouts** handed to >25 retail investors DO require pre-approval as retail communications!",
    "expZh": "**公开露面（电视/广播/无脚本演讲）**免事前审批，但现场发给 >25 名散户的 **PPT/讲义** 仍属于 Retail Communication，**须事前审批**！",
    "corePoint": "无脚本口头 = Public Appearance；发给 >25 散户的 PPT/讲义 = **Retail Comm（事前审批）**。",
    "tip": "注意：同样不许在电视上做误导或保本承诺！"
  },
  {
    "id": "S3-176",
    "section": 3,
    "topic": "Trading & Quotes",
    "topicZh": "5% 政策考量因素",
    "difficulty": "core",
    "qEn": "When evaluating whether a broker-dealer's markup or commission on a secondary-market trade is 'fair and reasonable' under FINRA's 5% Policy, which factor is considered?",
    "qZh": "根据 FINRA 5% 政策评估二级市场交易加价/佣金是否“公平合理”时，会考量以下哪一项因素？",
    "options": [
      {
        "key": "A",
        "en": "How nicely the customer dresses",
        "zh": "客户穿着是否体面"
      },
      {
        "key": "B",
        "en": "Type of security, availability/liquidity, dollar size of the transaction, and price of the security",
        "zh": "证券类型、市场可得性/流动性、交易金额大小与单价高低"
      },
      {
        "key": "C",
        "en": "The representative's personal rent expenses",
        "zh": "代表个人房租开销"
      },
      {
        "key": "D",
        "en": "Whether the firm lost money on another client",
        "zh": "券商是否在别的客户身上亏钱"
      }
    ],
    "answer": "B",
    "expEn": "Relevant factors: **type of security** (stocks usually higher % than bonds), **availability** (hard-to-find = higher), **price** (low-priced stocks often higher %), **dollar amount** (bigger trades = **lower** % markup), and **disclosure**.",
    "expZh": "核心考量因素：证券类型（股票通常略高于债券）、流动性稀缺度、单价、**交易总金额（大单通常比例更低！）**。",
    "corePoint": "5% Policy = **Guideline**（不是死线）；大额/高流动性债通常 **远低于 5%**。",
    "tip": "常见陷阱：大单（$500K）绝不该收比小单更高的百分比！"
  },
  {
    "id": "S3-177",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "禁止“客户亏损我帮补”变体",
    "difficulty": "core",
    "qEn": "A representative wants to open a joint account with a wealthy non-family client, putting in 10% of the capital while splitting profits 50/50. What is required?",
    "qZh": "某代表想与一位非亲属的富裕客户合开联名账户，代表出资 10%、客户出资 90%，但约定利润五五平分。这是否合规？",
    "options": [
      {
        "key": "A",
        "en": "Fully allowed without telling the firm",
        "zh": "完全合规，无需告诉公司"
      },
      {
        "key": "B",
        "en": "Allowed if profits exceed $10,000",
        "zh": "盈利超 $10,000 即可"
      },
      {
        "key": "C",
        "en": "Prohibited—sharing in profits/losses requires prior written firm approval AND must be strictly proportionate to capital contributed",
        "zh": "禁止——与客户共担盈亏必须获券商事先书面批准且严格按各自出资比例分担"
      },
      {
        "key": "D",
        "en": "Allowed for options only",
        "zh": "仅限期权"
      }
    ],
    "answer": "C",
    "expEn": "FINRA Rule 2150(c) requires (1) **prior written authorization** from the client and **firm approval**, AND (2) sharing **strictly in proportion to financial contribution** (only **immediate family** is exempt from the proportional rule).",
    "expZh": "Rule 2150(c) 规定共担盈亏必须：① 客户书面授权 + **券商书面批准**；② 严格**按出资比例**分享（仅**直系亲属**可豁免比例限制）！",
    "corePoint": "Sharing Account = 书面批准 + **按出资比例**（直系亲属例外）。",
    "tip": "出 10% 分 50% 就是赤裸裸违规！"
  },
  {
    "id": "S3-178",
    "section": 3,
    "topic": "Trading & Settlement",
    "topicZh": "交割失败 Buy-In",
    "difficulty": "core",
    "qEn": "If a short seller fails to deliver borrowed securities by settlement and does not cure the fail-to-deliver within Regulation SHO close-out timelines, what must the broker-dealer do?",
    "qZh": "如果卖空方在交收时未能交付证券且在 Reg SHO 强平期限内仍未补足交割失败（Fail-to-Deliver），券商必须怎么做？",
    "options": [
      {
        "key": "A",
        "en": "Send a bill to the SEC",
        "zh": "发账单给 SEC"
      },
      {
        "key": "B",
        "en": "Immediately close out the position by purchasing shares in the open market ('buy-in') at the customer's expense",
        "zh": "在公开市场立即强行买回平仓（Buy-In），费用由客户承担"
      },
      {
        "key": "C",
        "en": "Cancel the trade forever",
        "zh": "永久取消交易"
      },
      {
        "key": "D",
        "en": "Forget about it",
        "zh": "置之不理"
      }
    ],
    "answer": "B",
    "expEn": "Regulation SHO Rule 204 requires prompt close-out of **fail-to-deliver** positions via market **buy-in** (typically by T+3 for short sales if not cured) to prevent persistent naked shorting.",
    "expZh": "Reg SHO 强制要求对交割失败头寸执行市场**强行买回（Buy-In）**，杜绝无限期裸卖空。",
    "corePoint": "Fail-to-Deliver → Reg SHO **Buy-In**（买回平仓）。",
    "tip": "对比：客户买了没付钱 → **Sell-Out**；卖空没交股 → **Buy-In**！"
  },
  {
    "id": "S3-179",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "客户隐私 - 年度通知豁免",
    "difficulty": "core",
    "qEn": "Under federal privacy law updates (FAST Act), a broker-dealer is EXEMPT from sending an annual Reg S-P privacy notice IF:",
    "qZh": "根据隐私法修订（FAST Act），如果券商满足什么条件，可**豁免每年重复寄送** Reg S-P 年度隐私通知？",
    "options": [
      {
        "key": "A",
        "en": "It operates only online",
        "zh": "仅线上经营"
      },
      {
        "key": "B",
        "en": "It has fewer than 100 employees",
        "zh": "员工少于 100 人"
      },
      {
        "key": "C",
        "en": "It only shares NPI under legal exceptions (does NOT trigger opt-out) AND its privacy policies have NOT changed since the last notice",
        "zh": "仅在法定豁免范围内共享信息（不触发 Opt-Out）且自上次通知以来隐私政策未发生变化"
      },
      {
        "key": "D",
        "en": "It sells customer data every quarter",
        "zh": "每季度卖一次数据"
      }
    ],
    "answer": "C",
    "expEn": "Firms must ALWAYS deliver the **initial** privacy notice at account opening. They may skip the **annual** notice only if policies haven't changed and no non-exempt sharing occurs.",
    "expZh": "**开户首次**隐私通知永远必发；若政策未变且未向非关联第三方做非豁免共享，则可免除**年度**重复寄送。",
    "corePoint": "Reg S-P：首次必发；未变且不共享 → 免年发。",
    "tip": "记住细节：**开户那一次**绝对豁免不了！"
  },
  {
    "id": "S3-180",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "客户保证金卖空挤压",
    "difficulty": "core",
    "qEn": "A 'short squeeze' occurs when:",
    "qZh": "股票市场中所谓的“轧空（Short Squeeze）”发生在什么时候？",
    "options": [
      {
        "key": "A",
        "en": "A bond matures at par",
        "zh": "债券到期还本"
      },
      {
        "key": "B",
        "en": "Long stockholders sell at a small profit",
        "zh": "多头获利了结"
      },
      {
        "key": "C",
        "en": "The Fed cuts rates by 0.25%",
        "zh": "美联储降息 25 基点"
      },
      {
        "key": "D",
        "en": "A heavily shorted stock unexpectedly rises sharply, forcing short sellers to buy back shares at higher prices to cover—pushing the price up even faster",
        "zh": "一只被大量做空的股票突然暴涨，迫使空头不计成本买回平仓止损，进一步推高股价"
      }
    ],
    "answer": "D",
    "expEn": "A **short squeeze** illustrates the extreme danger of short selling's theoretically **unlimited loss** risk—forced buying drives prices violently higher.",
    "expZh": "**轧空（Short Squeeze）**体现了融券卖空“理论无限亏损”的极端风险，空头踩踏回补会让股价短期飙升！",
    "corePoint": "Short Squeeze = 空头被迫买回踩踏 → 股价暴涨。",
    "tip": "想想经典的散户逼空游戏驿站（GameStop）事件！"
  },
  {
    "id": "S3-181",
    "section": 3,
    "topic": "Trading & Market Rules",
    "topicZh": "盘前盘后流动性",
    "difficulty": "core",
    "qEn": "Which statement is TRUE about trading equities in pre-market and after-hours (extended-hours) sessions?",
    "qZh": "关于在盘前和盘后延长时段（Extended-Hours）交易股票，以下哪项正确？",
    "options": [
      {
        "key": "A",
        "en": "Liquidity is always higher than midday",
        "zh": "流动性总高于盘中"
      },
      {
        "key": "B",
        "en": "Market orders are recommended",
        "zh": "推荐使用市价单"
      },
      {
        "key": "C",
        "en": "Orders face lower liquidity, wider bid-ask spreads, higher volatility, and news-driven price gaps",
        "zh": "面临流动性较低、买卖价差较宽、波动性更大以及财报消息引发的跳空风险"
      },
      {
        "key": "D",
        "en": "Prices are fixed by the SEC",
        "zh": "价格由 SEC 固定"
      }
    ],
    "answer": "C",
    "expEn": "Extended-hours trading is riskier than regular market hours (9:30 AM–4:00 PM ET) due to thin volume, wide spreads, and earnings releases.",
    "expZh": "美股常规时段为美东 **9:30 AM – 4:00 PM ET**；延长时段成交薄、价差大、波动剧烈，应只使用**限价单**。",
    "corePoint": "常规交易 = **9:30 AM – 4:00 PM ET**；盘后 = 低流动性 + 宽价差 + 限价单。",
    "tip": "考试常用这个风险提示来考投资者教育披露义务！"
  },
  {
    "id": "S3-182",
    "section": 3,
    "topic": "Taxation",
    "topicZh": "应税 vs 免税账户放置原则",
    "difficulty": "core",
    "qEn": "An investor owns both a taxable brokerage account and a Traditional IRA. Where is it generally MOST tax-efficient to hold **tax-exempt municipal bonds** vs. **high-yield corporate bonds**?",
    "qZh": "某投资者同时拥有普通应税账户与传统 IRA。将“免税市政债”与“高收益公司债”分别放在哪里最符合税务效率？",
    "options": [
      {
        "key": "A",
        "en": "Both inside the IRA",
        "zh": "全放 IRA"
      },
      {
        "key": "B",
        "en": "Municipal bonds in the taxable account; high-yield corporate bonds in the IRA",
        "zh": "市政债放应税账户；高收益公司债放 IRA 延税账户"
      },
      {
        "key": "C",
        "en": "Municipal bonds in the IRA; corporate bonds in the taxable account",
        "zh": "市政债放 IRA；公司债放应税账户"
      },
      {
        "key": "D",
        "en": "It makes zero difference",
        "zh": "完全没区别"
      }
    ],
    "answer": "B",
    "expEn": "Never waste tax-exempt space on already tax-exempt **municipal bonds**! Put high-ordinary-income assets (taxable bonds, REITs, zero-coupon bonds) inside the **IRA**, and munis inside the **taxable account**.",
    "expZh": "资产税务放置黄金法则：产生高普通税负的资产（**公司债 / REIT / 零息债**）放 **IRA**；原本免税的**市政债**放**应税账户**！",
    "corePoint": "Asset Location = **Muni → Taxable**；**Corp Bond / REIT / Zero → IRA**。",
    "tip": "这叫 Tax-Efficient Asset Location，考题常以建议场景出现！"
  },
  {
    "id": "S3-183",
    "section": 3,
    "topic": "Communications",
    "topicZh": "推荐与见证 Testimonials",
    "difficulty": "core",
    "qEn": "When a broker-dealer uses a paid customer testimonial in a retail communication, FINRA Rule 2210 requires disclosing that:",
    "qZh": "券商在零售宣传中使用有偿客户证言/推荐（Testimonial）时，FINRA Rule 2210 要求明确披露：",
    "options": [
      {
        "key": "A",
        "en": "The client's SSN",
        "zh": "客户 SSN"
      },
      {
        "key": "B",
        "en": "That every client will double their money",
        "zh": "所有客户都能翻倍"
      },
      {
        "key": "C",
        "en": "Nothing needs to be disclosed",
        "zh": "无需披露任何内容"
      },
      {
        "key": "D",
        "en": "It may not be representative of other clients' experiences, is not a guarantee of future performance, and is a paid endorsement",
        "zh": "该证言可能不代表其他客户体验、不保证未来业绩，且必须披露其为付费推荐"
      }
    ],
    "answer": "D",
    "expEn": "Testimonials in retail ads must carry prominent disclosures: (1) not representative of other clients, (2) no guarantee of future success, and (3) if paid (> $100), that it is a **paid testimonial**.",
    "expZh": "使用客户推荐证言须显著披露：不代表普遍经历、不保证未来表现；若为有偿推荐，须明确标注**付费（Paid Testimonial）**！",
    "corePoint": "Testimonial 必须披露三大要素（非普遍 + 不保未来 + 是否付费）。",
    "tip": "如果证言涉及投资建议且推荐者不具备专业资质，也须披露！"
  },
  {
    "id": "S3-184",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "客户失联/无人认领财产",
    "difficulty": "core",
    "qEn": "If a customer account remains completely dormant and the customer cannot be contacted for several years (e.g., 3–5 years depending on state law), what eventually happens to the unclaimed assets?",
    "qZh": "如果某客户账户多年完全沉睡且完全失联（通常 3–5 年，视州法而定），这些无人认领的资产最终会如何处理？",
    "options": [
      {
        "key": "A",
        "en": "Destroyed immediately",
        "zh": "立即销毁"
      },
      {
        "key": "B",
        "en": "The broker-dealer keeps them as profit",
        "zh": "归券商自有盈利"
      },
      {
        "key": "C",
        "en": "They are turned over to the state unclaimed property fund (escheatment)",
        "zh": "依法上缴至州级无人认领财产基金（Escheatment 归公托管）"
      },
      {
        "key": "D",
        "en": "The rep inherits them",
        "zh": "由代表继承"
      }
    ],
    "answer": "C",
    "expEn": "Under state **escheatment** laws, abandoned/unclaimed assets are turned over to the state (where the rightful owner or heirs can still claim them later).",
    "expZh": "依各州 **Escheatment（无主财产托管）** 法规，失联账户资产移交州政府保管，失主或其继承人未来仍可依法认领！",
    "corePoint": "Dormant / Unclaimed = **Escheatment**（移交州政府，**绝不是**归券商！）。",
    "tip": "常见冷门但真实的考题词：**Escheatment**！"
  },
  {
    "id": "S3-185",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "散播不实传闻",
    "difficulty": "core",
    "qEn": "A representative tells a client: 'I have insider news that ABC is announcing a buyout next week—buy now!' Even if the rumor turns out to be FALSE, what has the representative done?",
    "qZh": "代表对客户说：“我有内幕消息，ABC 下周要宣布被收购——快买！”哪怕后来证实这条消息其实是**假的**，代表是否违规？",
    "options": [
      {
        "key": "A",
        "en": "Exempt under Reg D",
        "zh": "Reg D 豁免"
      },
      {
        "key": "B",
        "en": "Violated FINRA anti-fraud and rumor-spreading rules (misrepresentation / fabricating material rumors is strictly prohibited)",
        "zh": "严重违规——散布虚假重大谣言与误导性陈述本身就违反反欺诈及 FINRA 规则"
      },
      {
        "key": "C",
        "en": "No violation since it wasn't true insider info",
        "zh": "不违规，因为消息不是真的"
      },
      {
        "key": "D",
        "en": "Allowed if the client makes money",
        "zh": "客户赚钱就不违规"
      }
    ],
    "answer": "B",
    "expEn": "FINRA Rule 6140 prohibits circulating **false or sensational rumors** to affect market prices or induce trading—whether true (insider trading!) OR false (fraud/manipulation!).",
    "expZh": "不管是**真的**（构成内幕交易！）还是**假的**（构成散布谣言/欺诈！），只要说出这种话就是**双重违规死罪**！",
    "corePoint": "真内幕 = Insider Trading；假内幕 = **Circulating False Rumors（欺诈）**。",
    "tip": "考试经典逻辑：两头都违规！"
  },
  {
    "id": "S3-186",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "Rollover 20% 预扣税",
    "difficulty": "core",
    "qEn": "An employee leaves a job and asks their 401(k) administrator to send a distribution check made payable **directly to them personally** (indirect rollover). What tax withholding applies?",
    "qZh": "员工离职时要求 401(k) 管理人开具抬头为**本人姓名**的支票（间接转存 Indirect Rollover）。这会触发什么强制备用预扣税？",
    "options": [
      {
        "key": "A",
        "en": "0% withholding",
        "zh": "0% 预扣"
      },
      {
        "key": "B",
        "en": "50% withholding",
        "zh": "50% 预扣"
      },
      {
        "key": "C",
        "en": "Mandatory 20% federal income tax withholding",
        "zh": "强制预扣 20% 联邦所得税"
      },
      {
        "key": "D",
        "en": "5% state withholding only",
        "zh": "仅 5% 州税"
      }
    ],
    "answer": "C",
    "expEn": "An **indirect rollover** from a 401(k) paid directly to the employee triggers **mandatory 20% federal withholding** (to avoid it, use a **direct trustee-to-trustee rollover**!).",
    "expZh": "从 401(k) 把钱直接开给个人支票会触发 **20% 强制预扣税**！因此永远建议做 **Direct Rollover（机构直转，0 预扣）**！",
    "corePoint": "401(k) 间接转存 = **20% 强制预扣**；Direct Rollover = **0 预扣**。",
    "tip": "数字记住：**20%**（对比 W-9 缺失备用预扣税是 **24%**）！"
  },
  {
    "id": "S4-046",
    "section": 4,
    "topic": "MSRB Rule G-37",
    "topicZh": "Pay-to-Play 政治献金",
    "difficulty": "high-yield",
    "qEn": "Under MSRB Rule G-37 (Pay-to-Play), what is the MAXIMUM political contribution a Municipal Finance Professional (MFP) may make to an elected official **for whom they are entitled to vote** without triggering a 2-year ban on negotiated municipal business?",
    "qZh": "根据 MSRB Rule G-37（政治献金“付费参与”禁令），市政金融专业人员（MFP）向其**拥有投票权**的候选官员捐款上限是多少，超过即触发 **2 年**禁止承销市政债协商业务？",
    "options": [
      {
        "key": "A",
        "en": "$100 per year",
        "zh": "每年 $100"
      },
      {
        "key": "B",
        "en": "$5,000 per year",
        "zh": "每年 $5,000"
      },
      {
        "key": "C",
        "en": "$1,000 per election",
        "zh": "每次选举 $1,000"
      },
      {
        "key": "D",
        "en": "$250 per election",
        "zh": "每次选举 $250"
      }
    ],
    "answer": "D",
    "expEn": "Under **MSRB Rule G-37**, MFPs may give up to **$250 per election** ONLY to officials **for whom they can vote**. Giving >$250 (or **even $1** to someone they **cannot** vote for!) triggers a **2-year ban** on negotiated municipal underwriting business with that issuer.",
    "expZh": "**MSRB Rule G-37**：\n- 对**自己有投票权**的官员：每次选举上限 **$250**\n- 对**自己无投票权**的官员：**$0（哪怕捐 $1 也违规！）**\n- 违规后果：触发 **2 年禁止**与该发行人开展协商承销市政债业务！",
    "corePoint": "Rule G-37：**$250/次**（仅限可投票人）| 超额 = **2 年禁接协商业务**。",
    "tip": "SIE 与 Series 7/63 超级高频经典题，**$250 & 2 years** 必背！"
  },
  {
    "id": "S4-047",
    "section": 4,
    "topic": "Code of Procedure",
    "topicZh": "AWC 和解协议",
    "difficulty": "core",
    "qEn": "When a member firm or registered rep agrees to settle a FINRA disciplinary charge (accepting a sanction without admitting or denying the findings) before a formal hearing, what document do they sign?",
    "qZh": "当券商或从业人员在正式听证前同意与 FINRA 达成纪律和解（接受处罚但**既不承认也不否认**指控）时，签署的文件叫作：",
    "options": [
      {
        "key": "A",
        "en": "Red Herring",
        "zh": "红鲱鱼招股书"
      },
      {
        "key": "B",
        "en": "Form U4",
        "zh": "Form U4"
      },
      {
        "key": "C",
        "en": "Letter of Acceptance, Waiver, and Consent (AWC)",
        "zh": "接受、放弃与同意书 (AWC)"
      },
      {
        "key": "D",
        "en": "Letter of Intent",
        "zh": "投资意向书"
      }
    ],
    "answer": "C",
    "expEn": "An **AWC** (Letter of Acceptance, Waiver, and Consent) allows a respondent to waive a formal hearing/appeal and accept FINRA's sanctions cleanly—settling **without admitting or denying** wrongdoing.",
    "expZh": "**AWC** 是 FINRA 最常用的和解工具，被罚方放弃听证/上诉并接受处罚（通常**不承认也不否认**指控）。",
    "corePoint": "AWC = FINRA 纪律和解书（放弃听证、接受处罚）。",
    "tip": "记住：几乎在每次新闻看到某券商被 FINRA 罚钱的新闻里都有 **AWC**！"
  },
  {
    "id": "S4-048",
    "section": 4,
    "topic": "Code of Procedure",
    "topicZh": "FINRA 处罚权限上限",
    "difficulty": "high-yield",
    "qEn": "Which of the following punishments does FINRA **NOT** have the legal authority to impose?",
    "qZh": "作为非政府自律组织（SRO），FINRA **没有**法定权力施加以下哪一种处罚？",
    "options": [
      {
        "key": "A",
        "en": "Prison / jail sentence (criminal imprisonment)",
        "zh": "判处监禁/坐牢（刑事监禁）"
      },
      {
        "key": "B",
        "en": "Monetary fines and restitution",
        "zh": "罚款与赔付 (Fines & Restitution)"
      },
      {
        "key": "C",
        "en": "Censure",
        "zh": "公开谴责 (Censure)"
      },
      {
        "key": "D",
        "en": "Suspension or permanent bar from the industry",
        "zh": "暂停执业或永久行业禁入"
      }
    ],
    "answer": "A",
    "expEn": "Because FINRA is a **private SRO (NOT a government court)**, it can censure, fine, suspend, expel firms, or permanently bar individuals—but it **CANNOT send anyone to jail**! Criminal prosecution is referred to the **DOJ (Department of Justice)**.",
    "expZh": "FINRA **不是政府司法机关**，无权判人坐牢！刑事起诉与监禁须移交美国司法部（**DOJ**）处理。",
    "corePoint": "FINRA 可：谴责/罚款/暂停/驱逐/永久禁入；**不可：坐牢/发传票**！",
    "tip": "经典送分陷阱题：看到 “imprisonment / jail” → 秒选！"
  },
  {
    "id": "S4-049",
    "section": 4,
    "topic": "Registration & Exams",
    "topicZh": "SIE 与配套考试",
    "difficulty": "core",
    "qEn": "After passing the SIE exam alone (without passing a qualifying 'top-off' exam such as Series 7 or Series 6), may an individual solicit and execute securities trades for retail customers?",
    "qZh": "仅仅通过了 **SIE** 考试、但尚未通过 Series 7 或 Series 6 等执业资格“附加考试（Top-Off）”的个人，能否向客户推销并执行证券交易？",
    "options": [
      {
        "key": "A",
        "en": "Yes, for stocks only",
        "zh": "可以，仅限股票"
      },
      {
        "key": "B",
        "en": "No—SIE is a co-requisite; the individual must ALSO associate with a member firm and pass a top-off exam (e.g., Series 7)",
        "zh": "不能——SIE 只是共同前提，必须同时挂靠会员券商并通过对应的 Top-Off 资格考试（如 Series 7）"
      },
      {
        "key": "C",
        "en": "Yes, for up to $10,000 per client",
        "zh": "限额 $10,000 即可"
      },
      {
        "key": "D",
        "en": "Yes, immediately upon leaving the test center",
        "zh": "走出考场就能接单"
      }
    ],
    "answer": "B",
    "expEn": "The **SIE** tests foundational knowledge and requires **no firm sponsorship** (valid 4 years). However, to actually conduct securities business, a candidate MUST be sponsored by a FINRA firm and pass a qualification **top-off exam** (Series 6, 7, 79, etc.).",
    "expZh": "考 SIE 不需要券商担保（成绩有效 4 年），但**单凭 SIE 不能执业**！必须挂靠券商并通过 Series 7/6 等专业 Top-Off 考试。",
    "corePoint": "SIE = 基础考（免担保，有效 4 年）；执业 = **SIE + Firm Sponsorship + Top-Off**。",
    "tip": "考过 SIE 下一步通常是 Series 7（综合代表）或 Series 6（基金/年金）！"
  },
  {
    "id": "S4-050",
    "section": 4,
    "topic": "Registration & Exams",
    "topicZh": "主管 vs 普通代表",
    "difficulty": "core",
    "qEn": "Which FINRA license qualifies an individual as a General Securities **Principal** (supervisor) able to approve new accounts, retail ads, and branch operations?",
    "qZh": "哪一项 FINRA 资格执照使持有人成为可以审批新开户、零售广告并负责分支合规监管的“综合证券主管（Principal）”？",
    "options": [
      {
        "key": "A",
        "en": "Series 24 (General Securities Principal)",
        "zh": "Series 24（综合证券主管）"
      },
      {
        "key": "B",
        "en": "SIE alone",
        "zh": "仅 SIE"
      },
      {
        "key": "C",
        "en": "Form U5",
        "zh": "Form U5"
      },
      {
        "key": "D",
        "en": "Series 6 (Investment Company Rep)",
        "zh": "Series 6"
      }
    ],
    "answer": "A",
    "expEn": "**Series 24** = General Securities **Principal** (supervisor). **Series 7** = General Securities **Representative** (sales). **Series 6** = Mutual funds/VAs rep. **Series 63** = State Blue Sky Law agent exam.",
    "expZh": "常见执照速查：**Series 7**（综合销售）、**Series 6**（基金/年金）、**Series 24**（主管）、**Series 63**（各州蓝天法）。",
    "corePoint": "主管执照 = **Series 24**；州法考试 = **Series 63 / 66**。",
    "tip": "记清楚即可，不考超纲细节！"
  },
  {
    "id": "S4-051",
    "section": 4,
    "topic": "Outside Business Activities",
    "topicZh": "无偿公益活动",
    "difficulty": "core",
    "qEn": "A registered representative volunteers on weekends as an UNPAID youth soccer coach and receives zero compensation or economic benefit. Under FINRA Rule 3270, is this a reportable OBA?",
    "qZh": "一名注册代表周末在社区担任**完全无偿**的青少年足球教练，没有任何报酬或经济利益。根据 FINRA Rule 3270，这是否属于必须上报的 OBA？",
    "options": [
      {
        "key": "A",
        "en": "No—uncompensated volunteer/charitable work with no expectation of compensation is generally NOT a reportable OBA (check firm internal policies!)",
        "zh": "通常不算——无报酬且无盈利预期的纯志愿公益一般不构成 OBA（但须留意公司内部制度）"
      },
      {
        "key": "B",
        "en": "Requires Form U5",
        "zh": "须报 U5"
      },
      {
        "key": "C",
        "en": "Yes, requires SEC approval",
        "zh": "须获 SEC 批准"
      },
      {
        "key": "D",
        "en": "Triggers statutory disqualification",
        "zh": "触发法定失格"
      }
    ],
    "answer": "A",
    "expEn": "Rule 3270 targets **compensated** outside business activities (including reasonable expectation of compensation). Purely unpaid charity/volunteer coaching does NOT trigger Rule 3270.",
    "expZh": "Rule 3270 针对的是**有偿**或预期获得报酬的外部业务活动。纯义务公益一般无需按 3270 申报。",
    "corePoint": "Rule 3270 关键触发词 = **Compensated**（或预期获酬）。",
    "tip": "陷阱：如果是“慈善基金会理事且掌管投资账户”，出于利益冲突考量仍应主动向公司汇报！"
  },
  {
    "id": "S4-052",
    "section": 4,
    "topic": "Supervision",
    "topicZh": "OSJ 与普通分支",
    "difficulty": "core",
    "qEn": "Which FINRA office classification is an **Office of Supervisory Jurisdiction (OSJ)**—carrying the highest level of supervisory oversight?",
    "qZh": "在 FINRA 分支机构分类中，哪一类办公场所属于监管级别最高的“**监督管辖办公室（OSJ）**”？",
    "options": [
      {
        "key": "A",
        "en": "A printing shop down the street",
        "zh": "街角打印店"
      },
      {
        "key": "B",
        "en": "A shared conference room rented for one charity lunch",
        "zh": "租来开一次公益午餐的会议室"
      },
      {
        "key": "C",
        "en": "An office conducting order execution/market making, structuring offerings, final approval of new accounts/retail comms, or holding customer funds/securities",
        "zh": "开展订单执行/做市、承销架构、新开户/零售广告最终审批或保管客户资产的办公室"
      },
      {
        "key": "D",
        "en": "A representative's remote hotel room used once during vacation",
        "zh": "度假时临时用一次的酒店房间"
      }
    ],
    "answer": "C",
    "expEn": "An **OSJ** performs core supervisory/operational functions (order execution, market making, underwriting structuring, holding funds/securities, final approval of new accounts/ads) and must be inspected **at least annually**.",
    "expZh": "**OSJ** 是执行核心审批/保管/做市/承销功能的最高级别分支，须有常驻主管且通常至少**每年检查一次**！",
    "corePoint": "OSJ = 核心审批/保管/执行办公室（须**每年检查**）。",
    "tip": "对比非 OSJ 普通分支（Non-OSJ Branch Office）一般每 **3 年** 检查一次！"
  },
  {
    "id": "S4-053",
    "section": 4,
    "topic": "Form U4",
    "topicZh": "U4 仲裁协议条款",
    "difficulty": "core",
    "qEn": "When signing Form U4 to register with a FINRA member firm, what does the candidate agree to regarding employment disputes between themselves and the firm?",
    "qZh": "在签署 Form U4 注册时，从业人员就自己与所属券商之间的一般行业纠纷做出了哪一项强制约定？",
    "options": [
      {
        "key": "A",
        "en": "To avoid disclosing bankruptcies",
        "zh": "不用披露破产"
      },
      {
        "key": "B",
        "en": "To settle disputes exclusively in criminal court",
        "zh": "仅在刑事法院解决"
      },
      {
        "key": "C",
        "en": "To forfeit all future salary",
        "zh": "放弃未来工资"
      },
      {
        "key": "D",
        "en": "To resolve qualifying securities industry disputes through binding FINRA arbitration (pre-dispute arbitration clause)",
        "zh": "通过具有约束力的 FINRA 仲裁 解决符合条件的相关行业纠纷（争议前仲裁条款）"
      }
    ],
    "answer": "D",
    "expEn": "Form U4 contains a **pre-dispute arbitration clause** binding associated persons to arbitrate qualifying disputes with firms/members under FINRA's Code of Arbitration Procedure (note: statutory discrimination claims are exempt unless agreed separately).",
    "expZh": "Form U4 内嵌**强制仲裁条款**，大多数券商与从业人员之间的业务/薪酬纠纷均须走 FINRA 仲裁（法定歧视诉讼除外）。",
    "corePoint": "Form U4 包含 **Pre-Dispute Arbitration Clause**（争议前仲裁条款）。",
    "tip": "仲裁终局、无陪审团、**30 天内**履行！"
  },
  {
    "id": "S4-054",
    "section": 4,
    "topic": "Books & Records",
    "topicZh": "Rule 4530 季报 vs 重大事件",
    "difficulty": "core",
    "qEn": "Match the FINRA Rule 4530 filing deadlines: (1) Quarterly summary of written customer complaints vs. (2) Prompt reporting of a specified serious event (e.g., felony charge or regulatory sanction).",
    "qZh": "请正确配对 FINRA Rule 4530 的两项上报时限：① 书面客户投诉季度汇总表；② 重大法定事件（如重罪指控或监管处罚）：",
    "options": [
      {
        "key": "A",
        "en": "(1) Within 15 calendar days after quarter-end; (2) Within 30 calendar days of discovery",
        "zh": "① 季末后 15 天内；② 知晓后 30 天内"
      },
      {
        "key": "B",
        "en": "Both within 90 days",
        "zh": "均为 90 天"
      },
      {
        "key": "C",
        "en": "Both annually on December 31",
        "zh": "均在年底报"
      },
      {
        "key": "D",
        "en": "(1) Within 30 days; (2) Within 15 days",
        "zh": "刚好相反"
      }
    ],
    "answer": "A",
    "expEn": "Rule 4530 dual timelines: **Quarterly complaint statistics** = **15 days** after quarter-end. **Specified serious events** = **30 calendar days** after the firm knows or should have known.",
    "expZh": "Rule 4530 经典双时限：常规投诉统计季报 = 季末后 **15 天**；重大受罚/舞弊事件 = 知晓后 **30 天**。",
    "corePoint": "**15 天季报 · 30 天大事**（另记：投诉档案保存 **FINRA 4 年 / MSRB 6 年**）。",
    "tip": "考前最后一天把 `15 / 30` 再过一眼，绝不记反！"
  }
);
