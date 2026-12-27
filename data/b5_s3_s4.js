window.SIE_QUESTIONS.push(
  {
    "id": "S3-156",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "日内交易 PDT（旧制/过渡期）",
    "difficulty": "high-yield",
    "qEn": "Under FINRA's LEGACY Pattern Day Trader (PDT) rule (applicable at firms still transitioning under Regulatory Notice 26-10), what triggers PDT status and what is the MINIMUM equity requirement?",
    "qZh": "在 FINRA **旧制**模式日内交易者（PDT）规则下（适用于 FINRA 26-10 过渡期内尚未切换的券商），触发 PDT 认定及最低权益要求是什么？",
    "options": [
      {
        "key": "A",
        "en": "10+ day trades in 5 business days (>10% of trades); $2,000 minimum equity",
        "zh": "5 个营业日内 ≥10 次日内交易（占比 >10%）；最低权益 $2,000"
      },
      {
        "key": "B",
        "en": "4+ day trades in 5 business days (>6% of trades); $25,000 minimum equity",
        "zh": "5 个营业日内 ≥4 次日内交易（占比 >6%）；最低权益 $25,000"
      },
      {
        "key": "C",
        "en": "6+ day trades in 10 business days (>8% of trades); $10,000 minimum equity",
        "zh": "10 个营业日内 ≥6 次日内交易（占比 >8%）；最低权益 $10,000"
      },
      {
        "key": "D",
        "en": "2+ day trades in 5 business days (>5% of trades); $50,000 minimum equity",
        "zh": "5 个营业日内 ≥2 次日内交易（占比 >5%）；最低权益 $50,000"
      }
    ],
    "answer": "B",
    "expEn": "Under the **LEGACY PDT rule**: **4+ day trades in 5 business days** representing **>6% of total trades** in a margin account triggered PDT status and a **$25,000 minimum equity** requirement. **2026 Update (FINRA Regulatory Notice 26-10):** Effective **June 4, 2026** (firm transition window through **Oct 20, 2027**), firms adopting the new framework eliminate the uniform PDT count threshold and $25,000 minimum, replacing them with intraday margin requirements allowing **real-time OR discrete/single-point intraday margin monitoring**.",
    "expZh": "【2026 新旧过渡说明】**旧制** PDT：5 个营业日内 **≥4 次**日内交易且**占总交易次数 >6%**，须维持 **$25,000** 最低权益。**FINRA Notice 26-10 新制**已于 **2026-06-04** 生效（过渡期至 **2027-10-20**），取消统一 PDT 次数门槛与 $25,000 要求，改用盘中保证金监管（**允许实时监控，也允许离散/单点计算**）。",
    "corePoint": "旧制 PDT = 4 次/5 天（>6%）+ $25,000；新制 26-10 取消门槛，允实时或单点盘中监控（过渡至 2027-10-20）。",
    "tip": "看清题干采用哪套规则！旧制 PDT 最低权益 **$25,000**（普通 Margin 开户为 $2,000）；新制允许实时或单点计算。"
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
    "topicZh": "Manning Rule 客户订单优先",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 5320 (Manning Rule), a market maker holding a customer's limit order to buy 500 shares at $25.00 may NOT buy shares for its own proprietary account at $25.00 (or lower) without:",
    "qZh": "根据 FINRA Rule 5320，做市商持有客户以 $25.00 限价买入 500 股的订单。若未满足以下哪项条件，做市商不得为自营账户以 $25.00 或更低价买入同一股票？",
    "options": [
      {
        "key": "A",
        "en": "Charging a higher commission on the customer's trade",
        "zh": "向该客户交易收取更高的佣金费率"
      },
      {
        "key": "B",
        "en": "Reporting the proprietary trade to FINRA within 15 minutes",
        "zh": "在 15 分钟内将该自营交易上报 FINRA"
      },
      {
        "key": "C",
        "en": "Immediately filling the corresponding quantity at the proprietary price or better",
        "zh": "立即按自营成交价或更优价格为客户成交相应数量"
      },
      {
        "key": "D",
        "en": "Canceling and re-entering the customer's open limit order",
        "zh": "先取消再重新录入该客户的未成交限价单"
      }
    ],
    "answer": "C",
    "expEn": "**Rule 5320** generally protects held customer equity orders, including market and limit orders. If the firm trades the same stock on the same side at a price that satisfies the order, it must immediately fill the customer at that price or better, up to the smaller of the proprietary trade size and the remaining order size.",
    "expZh": "**Manning Rule（5320）** 一般保护尚未成交的客户股票订单，包括市价单和限价单。客户限价 $25 买 500 股，券商自营以 $24.90 买入同一股票 100 股，就须立即为客户以 **$24.90 或更低价**买入 **100 股**。按 $25 成交仍会让客户吃亏。",
    "corePoint": "同股同向，自营价满足客户订单时，立即按自营价或更优价成交。数量取自营成交量和客户剩余量中的较小值。买入越低越好，卖出越高越好。",
    "tip": "**5320** 看已有客户订单和自营成交价，无须是大单。**5270 Front Running** 看是否利用即将发生的大宗交易的重大非公开信息抢先交易。"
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
        "en": "Spinning",
        "zh": "新股旋转配售"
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
        "zh": "不当插入第三方中介"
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
        "en": "No; SEC Rule 14e-4 strictly prohibits short tendering",
        "zh": "禁止；SEC Rule 14e-4 严禁卖空应约"
      },
      {
        "key": "B",
        "en": "Yes; investors may tender borrowed shares with prior notice",
        "zh": "允许；事先通知后可用借入股份应约"
      },
      {
        "key": "C",
        "en": "Yes; permitted only for registered broker-dealer employees",
        "zh": "允许；仅限注册券商员工参与"
      },
      {
        "key": "D",
        "en": "Yes; permitted if covered by a margin deposit within T+1",
        "zh": "允许；只要在 T+1 内补足保证金即可"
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
        "en": "Parking",
        "zh": "代持藏匿"
      },
      {
        "key": "C",
        "en": "Rebalancing",
        "zh": "资产再平衡"
      },
      {
        "key": "D",
        "en": "Diversification",
        "zh": "分散化投资"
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
    "qEn": "A corporation announces a 2-for-1 stock split (a ≥25% distribution). Under FINRA Rule 11140, when is the EX-DATE for a distribution of 25% or more (including large cash dividends or stock splits)?",
    "qZh": "公司宣布 2 送 1 拆股（变动比例 ≥ 25%）。根据 FINRA Rule 11140，达到或超过 25% 的大额分派（含大额现金股息、拆股或股票股利）一般在哪一天除权/除息（Ex-Date）？",
    "options": [
      {
        "key": "A",
        "en": "Ten business days before declaration",
        "zh": "宣告日前 10 个营业日"
      },
      {
        "key": "B",
        "en": "The same day as the record date",
        "zh": "与股权登记日同一天"
      },
      {
        "key": "C",
        "en": "Thirty calendar days after record date",
        "zh": "登记日后 30 个自然日"
      },
      {
        "key": "D",
        "en": "The business day after payable date",
        "zh": "派发日之后的第一个营业日"
      }
    ],
    "answer": "D",
    "expEn": "Under **FINRA Rule 11140** (T+1 settlement): for ordinary distributions **<25%** (with timely notice and when Record Date is a business day), **Ex-Date = Record Date**. For distributions **≥25%**—including **large cash dividends**, stock splits, and large stock dividends—the **Ex-Date** is generally the **first business day AFTER Payable Date** (with due-bill trading in between).",
    "expZh": "依据 **FINRA Rule 11140**（T+1 交收）：信息及时且登记日为营业日时，普通 **<25%** 的分派通常在**登记日（Record Date）**除息；而 **≥25%** 的分派（**包括大额现金分派**、拆股与大比例股票股利），一般规则是在**支付日（Payable Date）之后的第一个营业日**除息/除权（期间附带 Due Bill）。",
    "corePoint": "<25% 普通分派（及时通知）= **同 Record Date**；≥25% 大额分派（含大额现金分派）= **Payable Date 后 1 个营业日**。",
    "tip": "别忘了 **≥25% 的大额现金分派**同样适用“支付日后下一个营业日”除息！"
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
        "en": "Churning violation",
        "zh": "过度交易违规"
      },
      {
        "key": "B",
        "en": "Good faith violation",
        "zh": "诚信违规"
      },
      {
        "key": "C",
        "en": "Freeriding violation",
        "zh": "空手套利违规"
      },
      {
        "key": "D",
        "en": "Selling away violation",
        "zh": "私下销售违规"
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
        "en": "$90",
        "zh": "$90"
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
    "qEn": "ABC stock is trading with a best bid of $60 for 1,000 shares. A customer mistakenly enters a 'Sell Limit at $55' for 100 shares. What happens immediately?",
    "qZh": "ABC 股票当前买一报价为 $60（数量 1,000 股）。客户不小心误下了一笔 100 股 `Sell Limit @ $55`（低于买价）。订单会立刻发生什么？",
    "options": [
      {
        "key": "A",
        "en": "Converts into a short sale at $55",
        "zh": "转换为 $55 的卖空委托"
      },
      {
        "key": "B",
        "en": "Rests unexecuted until shares hit $55",
        "zh": "等待股价跌至 $55 后再成交"
      },
      {
        "key": "C",
        "en": "Executes strictly at the $55 limit",
        "zh": "严格仅按 $55 限价成交"
      },
      {
        "key": "D",
        "en": "Executes immediately at $60 (best available bid)",
        "zh": "立即按最优可用买价 $60 成交"
      }
    ],
    "answer": "D",
    "expEn": "A **Sell Limit at $55** means \"sell at $55 **or higher**\". Because the best bid is **$60** with sufficient size (**1,000 shares ≥ 100 shares**), this marketable limit order fills immediately at **$60** (never worse than the $55 floor). Note: marketable limit orders depend on available counterparty quotes and depth.",
    "expZh": "Sell Limit @ $55 表示“只要 **≥ $55** 即可卖出”。当前买一价为 **$60** 且数量充足（**1,000 股 ≥ 100 股**），因此该可成交限价单会**立即按最优买价 $60 成交**（实际成交价优于 $55 限价）。注：能否立即成交取决于市场对手报价与深度。",
    "corePoint": "可成交限价单（低于买价挂 Sell Limit / 高于卖价挂 Buy Limit）取决于可用报价与数量，按更优价成交！",
    "tip": "记住 SLoBS / BLiSS，区分正常挂单与误下“可成交限价单（Marketable Limit Order）”！"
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
        "en": "Foreign shell banks",
        "zh": "外国空壳银行"
      },
      {
        "key": "B",
        "en": "Listed insurance firms",
        "zh": "上市保险公司"
      },
      {
        "key": "C",
        "en": "Domestic credit unions",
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
        "en": "The counterparty broker-dealer's trading desk",
        "zh": "对手方券商的交易台"
      },
      {
        "key": "B",
        "en": "The customer's joint account holder or spouse",
        "zh": "客户的联名账户持有人或配偶"
      },
      {
        "key": "C",
        "en": "The customer named as the subject of the report",
        "zh": "被列为报告对象的客户本人"
      },
      {
        "key": "D",
        "en": "FinCEN, law enforcement, and SEC/FINRA staff",
        "zh": "FinCEN、执法部门及 SEC/FINRA 监管人员"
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
        "en": "Call (refunding) risk",
        "zh": "赎回（再融资）风险"
      },
      {
        "key": "B",
        "en": "Concentration risk",
        "zh": "集中度风险"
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
    "expEn": "Holding excessive employer stock creates severe **concentration (non-systematic) risk**—losing both job income and retirement savings if the employer fails (remember Enron/Lehman!).",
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
        "en": "Buy out-of-the-money call options",
        "zh": "买入虚值看涨期权"
      },
      {
        "key": "B",
        "en": "Invest surplus funds in a 10-year DPP",
        "zh": "将资金投入 10 年锁定期 DPP"
      },
      {
        "key": "C",
        "en": "Build a 3–6 month liquid emergency reserve fund",
        "zh": "先建立 3–6 个月的高流动性应急储备金"
      },
      {
        "key": "D",
        "en": "Borrow on margin to diversify stock",
        "zh": "融资加杠杆以分散股票持仓"
      }
    ],
    "answer": "C",
    "expEn": "Financial planning basics require building a **3–6 month liquid emergency reserve (cash/CDs/MMF)** (and paying off high-interest credit card debt) BEFORE committing funds to volatile long-term investments.",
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
        "en": "529 savings plan",
        "zh": "529 计划"
      },
      {
        "key": "B",
        "en": "401(k) plan",
        "zh": "401(k) 计划"
      },
      {
        "key": "C",
        "en": "SEP-IRA plan",
        "zh": "SEP-IRA 计划"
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
        "en": "They are barred from making any Traditional IRA contributions",
        "zh": "禁止再向传统 IRA 进行任何供款"
      },
      {
        "key": "B",
        "en": "Deductibility phases out above IRS income (MAGI) thresholds",
        "zh": "税前抵扣资格在超过 IRS 收入门槛后逐步取消"
      },
      {
        "key": "C",
        "en": "All contributions trigger a mandatory 6% annual excess penalty",
        "zh": "所有供款每年均须缴纳 6% 超额罚款"
      },
      {
        "key": "D",
        "en": "Future earnings lose tax-deferred compounding inside the IRA",
        "zh": "账户未来收益丧失延税复利待遇"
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
        "en": "No; the firm must still verify and keep the real owner's CIP",
        "zh": "不能；券商仍须核验并留存真实所有人的 CIP 档案"
      },
      {
        "key": "B",
        "en": "Yes; full anonymity is permitted for accredited investors",
        "zh": "可以；合格投资者可开立完全匿名账户"
      },
      {
        "key": "C",
        "en": "Yes; exemptions apply to registered hedge fund partnerships",
        "zh": "可以；对冲基金合伙企业享有匿名豁免"
      },
      {
        "key": "D",
        "en": "Yes; anonymity is allowed if funded strictly with cash",
        "zh": "可以；仅使用现金入金开户时允许匿名"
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
        "en": "Partnership agreement",
        "zh": "合伙协议"
      },
      {
        "key": "B",
        "en": "Letters testamentary",
        "zh": "遗嘱执行书"
      },
      {
        "key": "C",
        "en": "Corporate resolution",
        "zh": "公司董事会决议"
      },
      {
        "key": "D",
        "en": "Certificate of incorporation",
        "zh": "公司注册证书"
      }
    ],
    "answer": "A",
    "expEn": "Match entity accounts to documents: **Corporation** → Corporate Resolution (+ Charter for margin); **Partnership** → Partnership Agreement (specifying authorized partners and any margin authority); **Trust** → Trust Agreement; **Estate** → Death Certificate + Letters Testamentary.",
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
        "en": "Retail correspondence",
        "zh": "零售一般函件"
      },
      {
        "key": "B",
        "en": "Institutional memo",
        "zh": "机构备忘录"
      },
      {
        "key": "C",
        "en": "Public appearance",
        "zh": "公开露面"
      },
      {
        "key": "D",
        "en": "Private placement",
        "zh": "私募发行"
      }
    ],
    "answer": "C",
    "expEn": "**Public appearances** (live seminars, radio/TV interviews, unscripted speeches) do not require pre-approval of unscripted remarks (though they must meet fair/balanced content standards and be supervised), though **written slides/handouts** handed to >25 retail investors DO require pre-approval as retail communications!",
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
        "en": "The rep's years of industry experience",
        "zh": "注册代表的证券从业年限"
      },
      {
        "key": "B",
        "en": "Security type, availability, price, and transaction size",
        "zh": "证券类型、可得性、单价及交易金额"
      },
      {
        "key": "C",
        "en": "Whether the order was solicited or not",
        "zh": "订单是否由代表主动推介"
      },
      {
        "key": "D",
        "en": "The firm's quarterly inventory losses",
        "zh": "券商当季自营库存亏损额度"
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
        "en": "Permitted with only the customer's verbal consent to share",
        "zh": "仅凭客户口头同意即可自由共担盈亏"
      },
      {
        "key": "B",
        "en": "Permitted without firm approval if profits stay under $10,000",
        "zh": "盈利不超过 $10,000 时无需公司批准"
      },
      {
        "key": "C",
        "en": "Prohibited unless firm-approved and shared proportionally",
        "zh": "禁止，除非获公司批准且严格按出资比例分担"
      },
      {
        "key": "D",
        "en": "Permitted for non-family clients holding options approval",
        "zh": "对于已获期权批准的非亲属客户允许使用"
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
    "qEn": "If a short sale creates a fail-to-deliver past settlement under Regulation SHO Rule 204, how must the clearing participant timely close out the fail position?",
    "qZh": "如果某笔卖空交易在交收后产生交割失败（Fail-to-Deliver），依据 Regulation SHO Rule 204，清算参与者须如何按期完成平仓（Close-Out）？",
    "options": [
      {
        "key": "A",
        "en": "Transfer the fail-to-deliver obligation to the OCC",
        "zh": "将交割失败义务转移给 OCC 承担"
      },
      {
        "key": "B",
        "en": "Borrow or buy in securities of like kind and quantity",
        "zh": "借入或买入同种同量证券完成平仓"
      },
      {
        "key": "C",
        "en": "Cancel the original short sale trade and refund fees",
        "zh": "直接撤销原卖空交易并退还手续费"
      },
      {
        "key": "D",
        "en": "Sell out the customer's long securities to add cash",
        "zh": "强行卖出客户多头证券以补充现金"
      }
    ],
    "answer": "B",
    "expEn": "Under **Regulation SHO Rule 204**, a clearing participant with a fail-to-deliver must timely close it out by **borrowing OR purchasing (buying in)** securities of **like kind and quantity**—for short sales, by the start of regular trading on the settlement day following settlement (under T+1, **T+2**; longer windows apply to certain long/market-making fails). Failing to close out **on time** triggers overdue **pre-borrow restrictions** (penalty box).",
    "expZh": "依据 **Regulation SHO Rule 204**，清算参与者须通过**借入或买入同种同量证券**按期平仓（T+1 下普通卖空通常须在交收日后的下一个结算日开盘前即 **T+2** 完成；部分多头/做市豁免期限更长）。若**逾期未平仓**，将触发**强制预借（Pre-Borrow）惩罚限制**。",
    "corePoint": "Reg SHO Rule 204 按期平仓 = **借入或买入同种同量证券**；逾期后果 = **预借限制**。",
    "tip": "区分两件事：① **期限内怎么平**：借入或买入（Buy-In）；② **逾期没平怎么办**：后续卖空须先预借！"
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
        "en": "It communicates with retail customers strictly online",
        "zh": "仅通过线上渠道与零售客户沟通"
      },
      {
        "key": "B",
        "en": "It has fewer than 100 registered representatives on staff",
        "zh": "公司名下注册代表人数少于 100 人"
      },
      {
        "key": "C",
        "en": "No opt-out sharing occurs and policies remain unchanged",
        "zh": "不涉及退选类共享且隐私政策未曾变更"
      },
      {
        "key": "D",
        "en": "It shares nonpublic data only with unaffiliated marketers",
        "zh": "仅向非关联营销机构共享非公开客户信息"
      }
    ],
    "answer": "C",
    "expEn": "Firms must ALWAYS deliver the **initial** privacy notice at account opening. They may skip the **annual** notice only if policies haven't changed and no non-exempt sharing of nonpublic personal information (NPI) occurs.",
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
        "en": "A dividend-paying stock declines sharply on its ex-dividend date",
        "zh": "高股息股票在除息日当天出现大幅下跌"
      },
      {
        "key": "B",
        "en": "Long stockholders sell into a rally to lock in modest profits",
        "zh": "多头持股者在反弹中卖出以锁定小额利润"
      },
      {
        "key": "C",
        "en": "Market makers widen spreads following a scheduled Fed rate cut",
        "zh": "做市商在美联储例行降息后扩大买卖价差"
      },
      {
        "key": "D",
        "en": "Rising prices force short sellers to buy back shares to cover",
        "zh": "股价飙升迫使空头不计成本买回股票平仓"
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
        "en": "Higher volume and liquidity than midday",
        "zh": "成交量与流动性均高于盘中时段"
      },
      {
        "key": "B",
        "en": "Market orders preferred over limit orders",
        "zh": "相比限价单更建议使用市价单"
      },
      {
        "key": "C",
        "en": "Wider spreads, thinner liquidity, and sharper volatility",
        "zh": "买卖价差更宽、流动性更薄且波动更剧烈"
      },
      {
        "key": "D",
        "en": "Execution fixed at the regular-day close",
        "zh": "保证按常规时段收盘价成交"
      }
    ],
    "answer": "C",
    "expEn": "Extended-hours trading is riskier than regular market hours (9:30 AM–4:00 PM ET) due to thin volume, wide spreads, and news-driven price gaps around earnings releases.",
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
        "en": "Hold both munis and high-yield corporates in the IRA",
        "zh": "市政债与高收益公司债全部放入 IRA"
      },
      {
        "key": "B",
        "en": "Munis in taxable; high-yield corporates in the IRA",
        "zh": "市政债放应税账户；高收益公司债放 IRA"
      },
      {
        "key": "C",
        "en": "Munis in the IRA; high-yield corporates in taxable",
        "zh": "市政债放 IRA；高收益公司债放应税账户"
      },
      {
        "key": "D",
        "en": "Either placement yields the exact same tax outcome",
        "zh": "无论如何放置均产生完全相同的税务结果"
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
        "en": "The client's net worth and exact account balance",
        "zh": "客户的净资产规模与具体账户余额"
      },
      {
        "key": "B",
        "en": "That average clients achieved comparable returns",
        "zh": "普通客户普遍取得了类似的投资回报"
      },
      {
        "key": "C",
        "en": "No special disclosure if the ad is sent online",
        "zh": "若在线上发布广告则无需额外披露事项"
      },
      {
        "key": "D",
        "en": "Not representative, no guarantee, and paid status",
        "zh": "不具代表性、不保证未来业绩及付费性质"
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
        "en": "Transferred to SIPC's reserve liquidation pool",
        "zh": "移交至 SIPC 储备清算资金池"
      },
      {
        "key": "B",
        "en": "Reclassified as permanent broker-dealer revenue",
        "zh": "重分类为券商的永久性营业收入"
      },
      {
        "key": "C",
        "en": "Turned over to the state under escheatment laws",
        "zh": "依法上缴至州级无人认领财产基金"
      },
      {
        "key": "D",
        "en": "Liquidated and distributed to current firm staff",
        "zh": "变现后按比例分配给券商在职员工"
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
    "qEn": "A registered representative invents a rumor that ABC, a Nasdaq-listed company, is about to be acquired. The representative presents the rumor to a client as fact and urges the client to buy ABC stock. Even if the client never trades, which statement is TRUE?",
    "qZh": "一名注册代表捏造了纳斯达克上市公司 ABC 即将被收购的传闻，把它当作事实告诉客户，并劝客户买入 ABC 股票。即使客户最终没有交易，以下哪项说法仍然正确？",
    "options": [
      {
        "key": "A",
        "en": "The statement is permitted because it was made orally.",
        "zh": "由于消息是口头传达的，该说法符合规定。"
      },
      {
        "key": "B",
        "en": "The representative violated FINRA rules by knowingly making a false statement about ABC stock.",
        "zh": "注册代表明知信息虚假，仍就 ABC 股票作出虚假陈述，违反了 FINRA 规则。"
      },
      {
        "key": "C",
        "en": "A violation occurs only if the client buys ABC stock.",
        "zh": "只有客户买入 ABC 股票才构成违规。"
      },
      {
        "key": "D",
        "en": "A violation occurs only if the rumor changes the price of ABC stock.",
        "zh": "只有传闻改变 ABC 股价才构成违规。"
      }
    ],
    "answer": "B",
    "expEn": "FINRA Rule 6140(e) covers false or misleading statements about an NMS stock when the speaker knows or has reasonable grounds to believe the statement is false or misleading. The representative made up the rumor. Neither a trade nor a price change is required here.",
    "expZh": "FINRA Rule 6140(e) 涉及对 NMS 股票作出的虚假或误导性陈述。本题中，注册代表亲自编造了传闻，明知陈述虚假。即使客户没有交易、股价没有变化，这一行为仍然违规。",
    "corePoint": "判断说话时是否明知或有合理理由相信陈述虚假或具有误导性。",
    "tip": "even if the client never trades 表示“即使客户最终没有交易”。主问题仍然问哪项正确。"
  },
  {
    "id": "S3-186",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "Rollover 20% 预扣税",
    "difficulty": "core",
    "qEn": "An employee requests an eligible rollover distribution from a pre-tax 401(k). The check is payable **to the employee**. What federal withholding generally applies?",
    "qZh": "员工从税前 401(k) 领取符合转存条件的款项，支票抬头为**员工本人**。通常须强制预扣多少联邦所得税？",
    "options": [
      {
        "key": "A",
        "en": "0% federal income tax withholding",
        "zh": "0% 联邦所得税预扣"
      },
      {
        "key": "B",
        "en": "50% federal income tax withholding",
        "zh": "50% 联邦所得税预扣"
      },
      {
        "key": "C",
        "en": "20% federal income tax withholding",
        "zh": "20% 联邦所得税预扣"
      },
      {
        "key": "D",
        "en": "24% federal income tax withholding",
        "zh": "24% 联邦所得税预扣"
      }
    ],
    "answer": "C",
    "expEn": "An eligible rollover distribution paid to the employee generally requires **20% federal withholding** on the taxable amount. A check payable to the receiving plan or IRA avoids withholding even if mailed to the employee.",
    "expZh": "看支票抬头。符合转存条件的款项付给本人，应税部分通常强制预扣 **20%**。若抬头是接收计划或 IRA，即使支票寄给本人转交，也不预扣。",
    "corePoint": "401(k) 可转存款项：付给本人通常预扣应税部分的 **20%**，直接转存 **不预扣**。",
    "tip": "数字记住：**20%**（对比 W-9 缺失备用预扣税是 **24%**）！"
  },
  {
    "id": "S4-046",
    "section": 4,
    "topic": "MSRB Rule G-37",
    "topicZh": "Pay-to-Play 政治献金",
    "difficulty": "high-yield",
    "qEn": "Under MSRB Rule G-37, what is the MAXIMUM total contribution covered by the de minimis exception for a municipal finance professional (MFP) who is **entitled to vote** for the municipal official?",
    "qZh": "根据 MSRB Rule G-37，市政融资专业人员（MFP）**有资格投票给某位市政官员**。向该官员捐款时，小额捐款豁免的累计上限是多少？",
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
    "expEn": "The exception covers **$250 per official per election** if the MFP is entitled to vote for that official. Primary and general elections count separately. Exceeding the limit, or giving even $1 without voting eligibility, can trigger a **two-year restriction on the dealer** with that issuer. It covers negotiated underwriting but excludes competitive bidding.",
    "expZh": "有资格投给该候选人时，MFP 对同一候选人每次选举累计捐款不超过 **$250** 可享小额豁免。超额捐款，或无投票资格时仅捐 $1，均可能触发业务禁令。自捐款日起 **2 年内**，所在券商不得为该发行人协商承销，仍可参与竞争性投标。捐款本身不因此自动违法。",
    "corePoint": "初选（Primary）和大选（General）分别计算。两次都有投票资格时，可各捐 $250。同一场选举分两笔捐 $200 和 $100，合计 $300，超出豁免额度。",
    "tip": "看清禁令对象和业务类型：所在券商与该发行人的协商承销（Negotiated Underwriting）受限，竞争性投标（Competitive Bidding）不受此禁令限制。"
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
        "en": "Red herring preliminary prospectus",
        "zh": "红鲱鱼初步招股书"
      },
      {
        "key": "B",
        "en": "Form U4 uniform registration filing",
        "zh": "Form U4 统一注册申报表"
      },
      {
        "key": "C",
        "en": "Letter of Acceptance, Waiver, and Consent (AWC)",
        "zh": "接受、放弃与同意书 (AWC)"
      },
      {
        "key": "D",
        "en": "Mutual fund Letter of Intent (LOI)",
        "zh": "共同基金投资意向书 (LOI)"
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
        "en": "Criminal prison or jail sentence",
        "zh": "判处刑事监禁或坐牢"
      },
      {
        "key": "B",
        "en": "Monetary fines and restitution",
        "zh": "处以罚款与客户赔付"
      },
      {
        "key": "C",
        "en": "Public censure and formal reprimand",
        "zh": "公开谴责与正式警告"
      },
      {
        "key": "D",
        "en": "Suspension or permanent industry bar",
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
        "en": "Yes; for unsolicited equity and bond orders only",
        "zh": "可以；仅限处理客户主动发起的股债委托"
      },
      {
        "key": "B",
        "en": "No; sponsorship and a top-off exam are required",
        "zh": "不能；仍须券商挂靠担保并通过配套考试"
      },
      {
        "key": "C",
        "en": "Yes; for transactions up to $10,000 per customer",
        "zh": "可以；每位客户交易限额不超过 $10,000"
      },
      {
        "key": "D",
        "en": "Yes; for mutual funds under principal supervision",
        "zh": "可以；在主管监督下可销售共同基金"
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
        "en": "Series 24",
        "zh": "Series 24"
      },
      {
        "key": "B",
        "en": "Series 7",
        "zh": "Series 7"
      },
      {
        "key": "C",
        "en": "Series 63",
        "zh": "Series 63"
      },
      {
        "key": "D",
        "en": "Series 6",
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
        "en": "No; unpaid charity work is not a reportable OBA",
        "zh": "通常不算；无偿公益活动不属须上报 OBA"
      },
      {
        "key": "B",
        "en": "Yes; requires filing an amended Form U5 notice",
        "zh": "算；须提交经修订的 Form U5 通知"
      },
      {
        "key": "C",
        "en": "Yes; requires prior written SEC approval first",
        "zh": "算；须事先取得 SEC 书面批准"
      },
      {
        "key": "D",
        "en": "Yes; triggers statutory disqualification review",
        "zh": "算；将触发法定失格资格审查"
      }
    ],
    "answer": "A",
    "expEn": "Rule 3270 targets **compensated** outside business activities (including reasonable expectation of compensation). Purely unpaid charity/volunteer coaching does NOT trigger Rule 3270 (though reps should still check firm internal policies).",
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
        "en": "A non-branch location used only for administrative paperwork",
        "zh": "仅用于处理行政文书工作的非分支办公点"
      },
      {
        "key": "B",
        "en": "A satellite sales office that forwards orders to headquarters",
        "zh": "仅将客户订单转发至总部的普通卫星营业部"
      },
      {
        "key": "C",
        "en": "An office giving final approval of new accounts or retail ads",
        "zh": "负责新开户或零售宣传最终审批的办公场所"
      },
      {
        "key": "D",
        "en": "A home office used strictly for non-public back-office emails",
        "zh": "仅用于处理非公开后台邮件的居家办公点"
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
        "en": "To waive all future statutory discrimination claims in court",
        "zh": "放弃未来在法院提起一切法定歧视诉讼的权利"
      },
      {
        "key": "B",
        "en": "To litigate all commission disputes strictly in federal court",
        "zh": "将全部佣金纠纷严格交由联邦法院诉讼解决"
      },
      {
        "key": "C",
        "en": "To obtain SEC approval before changing member-firm employers",
        "zh": "在更换所属会员券商前必须先获 SEC 批准"
      },
      {
        "key": "D",
        "en": "To settle qualifying disputes via binding FINRA arbitration",
        "zh": "通过具有约束力的 FINRA 仲裁解决相关行业纠纷"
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
        "en": "(1) 15 days post-quarter; (2) 30 days of discovery",
        "zh": "① 季末后 15 天内；② 知晓后 30 天内"
      },
      {
        "key": "B",
        "en": "(1) 90 days post-quarter; (2) 90 days of discovery",
        "zh": "① 季末后 90 天内；② 知晓后 90 天内"
      },
      {
        "key": "C",
        "en": "(1) 30 days post-quarter; (2) 15 days of discovery",
        "zh": "① 季末后 30 天内；② 知晓后 15 天内"
      },
      {
        "key": "D",
        "en": "(1) 10 days post-quarter; (2) 60 days of discovery",
        "zh": "① 季末后 10 天内；② 知晓后 60 天内"
      }
    ],
    "answer": "A",
    "expEn": "Rule 4530 dual timelines: **Quarterly complaint statistics** = **15 days** after quarter-end. **Specified serious events** = **30 calendar days** after the firm knows or should have known.",
    "expZh": "Rule 4530 经典双时限：常规投诉统计季报 = 季末后 **15 天**；重大受罚/舞弊事件 = 知晓后 **30 天**。",
    "corePoint": "**15 天季报 · 30 天大事**（另记：投诉档案保存 **FINRA 4 年 / MSRB 6 年**）。",
    "tip": "考前最后一天把 `15 / 30` 再过一眼，绝不记反！"
  }
);
