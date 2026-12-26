window.SIE_QUESTIONS.push(
  {
    "id": "S3-094",
    "section": 3,
    "topic": "Settlement Rules",
    "topicZh": "When-Issued 发行前交易",
    "difficulty": "core",
    "qEn": "Securities that have been authorized but not yet issued may trade on a 'when-issued' (WI) basis. When do when-issued trades settle?",
    "qZh": "已获批准但尚未正式发行的证券可进行“发行前交易（When-Issued）”。这类交易何时交收？",
    "options": [
      {
        "key": "A",
        "en": "Exactly T+1 from the rumor date",
        "zh": "传闻日起 T+1"
      },
      {
        "key": "B",
        "en": "On a date to be determined by FINRA / the exchange once the security is issued",
        "zh": "由 FINRA 或交易所于证券正式发行后另行指定日期交收"
      },
      {
        "key": "C",
        "en": "Same day (T+0)",
        "zh": "当日交收"
      },
      {
        "key": "D",
        "en": "Never settles",
        "zh": "永不交收"
      }
    ],
    "answer": "B",
    "expEn": "When-issued trades (common in municipal bond deals or upcoming stock splits) settle on a future date determined by the exchange/FINRA after actual issuance.",
    "expZh": "发行前交易（常见于市政债新发或拆股）无法提前确定交收日，须由交易所/FINRA 在正式发行后另行指定交收日。",
    "corePoint": "When-Issued = 发行后由交易所/FINRA 指定日交收；Regular-Way = T+1。",
    "tip": "记住：常见于市政债和公司拆股公告后的过渡期！"
  },
  {
    "id": "S3-095",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "Market-on-Close 订单",
    "difficulty": "core",
    "qEn": "An institutional trader who wants their order filled as close as possible to the official closing price at 4:00 PM ET should enter a:",
    "qZh": "机构交易员希望订单尽量按美东时间 4:00 PM 的官方收盘价成交，应下达哪种订单？",
    "options": [
      {
        "key": "A",
        "en": "Buy stop order",
        "zh": "买入止损单"
      },
      {
        "key": "B",
        "en": "Market-on-Close (MOC) order",
        "zh": "收盘市价单 (MOC)"
      },
      {
        "key": "C",
        "en": "Good-til-canceled (GTC) order",
        "zh": "长期有效单 (GTC)"
      },
      {
        "key": "D",
        "en": "Immediate-or-cancel (IOC) order",
        "zh": "立即成交否则取消 (IOC)"
      }
    ],
    "answer": "B",
    "expEn": "A **Market-on-Close (MOC)** order executes as a market order right at the closing auction (4:00 PM ET). Similarly, **MOO (Market-on-Open)** executes at the opening auction (9:30 AM ET).",
    "expZh": "**MOC（收盘市价单）**在 4:00 PM 收盘竞价成交；**MOO（开盘市价单）**在 9:30 AM 开盘竞价成交。",
    "corePoint": "MOC = 收盘价（4:00 PM）；MOO = 开盘价（9:30 AM）。",
    "tip": "指数基金为了紧贴每日收盘净值，最常用 **MOC** 调仓！"
  },
  {
    "id": "S3-096",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "Not Held 委托",
    "difficulty": "core",
    "qEn": "A customer enters a 'Not Held' (NH) order telling the floor broker: 'Buy 50,000 shares today, use your judgment on timing and price.' Is this a discretionary account?",
    "qZh": "客户下达了一笔 `Not Held (NH)` 订单并说：“今天帮我买 5 万股，时间和价格由你酌情把握。”这是否构成全权委托账户？",
    "options": [
      {
        "key": "A",
        "en": "Yes, written discretionary POA is required immediately",
        "zh": "是，必须立刻签书面全权委托"
      },
      {
        "key": "B",
        "en": "Illegal under Rule 10b-5",
        "zh": "违反 Rule 10b-5"
      },
      {
        "key": "C",
        "en": "No—choosing ONLY time and/or price on the same day is NOT discretionary authority",
        "zh": "否——仅在当日自行决定时间与/或价格不构成全权委托"
      },
      {
        "key": "D",
        "en": "Allowed only for penny stocks",
        "zh": "仅限低价股"
      }
    ],
    "answer": "C",
    "expEn": "The customer already specified **Asset**, **Action**, and **Amount** (the 3 As). Letting the broker decide **time and price** ONLY is NOT discretionary—and lasts only for that **same day**.",
    "expZh": "客户已定好 **Asset（标的）、Action（方向）、Amount（数量）**，仅让经纪人当日挑**时间和价格**不算 Discretionary！但该权限**仅限当日有效**。",
    "corePoint": "3A = Discretionary；Time & Price = Not Held / 非全权（仅当日有效）。",
    "tip": "如果跨到明天还没买完，必须重新向客户确认！"
  },
  {
    "id": "S3-097",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "Buy Stop vs Buy Limit",
    "difficulty": "high-yield",
    "qEn": "A stock is currently trading at $40. An investor wants to buy ONLY if the stock breaks out above resistance at $45 (momentum strategy). Which order should they place?",
    "qZh": "某股票现价 $40，投资者采取动量策略，希望**仅在股价向上突破 $45 阻力位后**才触发买入。应下达哪种订单？",
    "options": [
      {
        "key": "A",
        "en": "Sell limit at $35",
        "zh": "卖出限价单 $35"
      },
      {
        "key": "B",
        "en": "Buy stop at $45",
        "zh": "买入止损单 $45 (Buy Stop)"
      },
      {
        "key": "C",
        "en": "Sell stop at $45",
        "zh": "卖出止损单 $45"
      },
      {
        "key": "D",
        "en": "Buy limit at $45",
        "zh": "买入限价单 $45"
      }
    ],
    "answer": "B",
    "expEn": "Using **SLoBS over BLiSS**, a **Buy Stop** is placed **ABOVE** the current market ($45 > $40). If the stock rises to $45, it triggers a market buy order. (A Buy Limit at $45 would execute immediately at $40!)",
    "expZh": "根据 **SLoBS / BLiSS**，现价**上方**的买单一定是 **Buy Stop**！如果在现价 $40 上方错挂 Buy Limit @ $45，它会**立即以 $40 成交**。",
    "corePoint": "现价上方买突破 = **Buy Stop**；现价下方低吸 = **Buy Limit**。",
    "tip": "口诀再巩固：上方 = **S**ell **L**imit / **B**uy **S**top；下方 = **B**uy **L**imit / **S**ell **S**top！"
  },
  {
    "id": "S3-098",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "委托单必填项",
    "difficulty": "core",
    "qEn": "Which of the following items is REQUIRED on every customer order ticket under SEC Rule 17a-3?",
    "qZh": "根据 SEC Rule 17a-3，以下哪一项是每一张客户委托单（Order Ticket）上的**必填项**？",
    "options": [
      {
        "key": "A",
        "en": "Customer's favorite movie",
        "zh": "客户最喜欢的电影"
      },
      {
        "key": "B",
        "en": "Customer's account number, security symbol, buy/sell/short, quantity, order type, time of entry, and rep ID",
        "zh": "客户账号、证券代码、买/卖/卖空方向、数量、订单类型、下单时间及代表编号"
      },
      {
        "key": "C",
        "en": "Expected 1-year profit guarantee",
        "zh": "预期一年保本盈利承诺"
      },
      {
        "key": "D",
        "en": "Issuer's CEO home address",
        "zh": "发行公司 CEO 家庭住址"
      }
    ],
    "answer": "B",
    "expEn": "Order tickets must record account ID, security, action (long/short/buy/sell), quantity, price/order type, solicited/unsolicited status, **time of entry/execution/cancellation**, and executing rep ID—retained for **3 years**.",
    "expZh": "委托单须记录账号、代码、买卖/卖空、数量、价格类型、主动/非招揽标记、**下单/成交/撤单时间**及代表 ID，保存 **3 年**。",
    "corePoint": "Order Ticket 保存期限 = **3 年**；必须包含 **Solicited/Unsolicited** 与 **时间戳**！",
    "tip": "注意：委托单**不需要**客户每次签字！"
  },
  {
    "id": "S3-099",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "保证金追加期限",
    "difficulty": "core",
    "qEn": "If a customer's margin account drops below FINRA's minimum maintenance requirement and triggers a 'maintenance call', what happens if the customer fails to deposit additional funds or securities promptly?",
    "qZh": "如果客户的保证金账户跌破 FINRA 最低维持保证金比例并触发“追保（Maintenance Call）”，而客户未能及时补缴资金，券商会怎么做？",
    "options": [
      {
        "key": "A",
        "en": "SIPC pays the maintenance call",
        "zh": "由 SIPC 代付追保款"
      },
      {
        "key": "B",
        "en": "The broker-dealer must wait 90 days before doing anything",
        "zh": "券商必须等 90 天"
      },
      {
        "key": "C",
        "en": "The SEC forgives the debt",
        "zh": "SEC 豁免该笔债务"
      },
      {
        "key": "D",
        "en": "The broker-dealer may liquidate securities in the account WITHOUT the customer's prior consent",
        "zh": "券商有权在无需事先征得客户同意的情况下强制平仓卖出证券"
      }
    ],
    "answer": "D",
    "expEn": "Under the margin agreement, broker-dealers may liquidate customer positions **without notice or consent** (and may choose which securities to sell) to satisfy a maintenance call.",
    "expZh": "根据保证金协议，追保未补时券商有权**无需通知或客户同意**直接强平仓位，且有权自行决定卖出哪只股票！",
    "corePoint": "Maintenance Call 不可申请延期（Unlike Reg T call which allows extension requests）；券商可**不通知强平**。",
    "tip": "高危风险：客户不能在强平后起诉券商“没先打电话问我”！"
  },
  {
    "id": "S3-100",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "保证金再质押上限 140%",
    "difficulty": "core",
    "qEn": "Under SEC hypothecation rules, what is the MAXIMUM amount of a customer's margined securities that a broker-dealer may rehypothecate (pledge to a bank) as collateral?",
    "qZh": "根据 SEC 质押规则，券商最多可以将客户保证金账户中价值多少的证券“再质押”给银行借款？",
    "options": [
      {
        "key": "A",
        "en": "100% of the debit balance",
        "zh": "借方余额的 100%"
      },
      {
        "key": "B",
        "en": "50% of the debit balance",
        "zh": "借方余额的 50%"
      },
      {
        "key": "C",
        "en": "140% of the customer's debit balance",
        "zh": "客户借方余额（Debit Balance）的 140%"
      },
      {
        "key": "D",
        "en": "200% of the total market value",
        "zh": "总市值的 200%"
      }
    ],
    "answer": "C",
    "expEn": "A firm may rehypothecate customer margin securities valued up to **140% of the customer's debit balance** to a bank. Any amount **above 140%** is considered **excess margin securities** and MUST be **segregated**!",
    "expZh": "券商最多可再质押客户借款余额（Debit）**140%** 的证券；超过 140% 的部分叫**超额保证金证券（Excess Margin Securities）**，必须隔离保管！",
    "corePoint": "再质押上限 = **140% of Debit**；超过 140% 必须 Segregate（隔离）。",
    "tip": "记住数字 **140%**！若客户欠 $10,000，最多只可质押 $14,000 股票。"
  },
  {
    "id": "S3-101",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "短期与长期保证金空头权益",
    "difficulty": "core",
    "qEn": "An investor sells short $10,000 of stock in a new margin account and deposits the required 50% Reg T cash ($5,000). What is the total CREDIT balance in the short margin account?",
    "qZh": "投资者在新开的保证金账户中融券卖空 $10,000 股票，并存入 Reg T 要求的 50%（$5,000）保证金。此时空头账户的总贷方余额（Credit Balance）是多少？",
    "options": [
      {
        "key": "A",
        "en": "$20,000",
        "zh": "$20,000"
      },
      {
        "key": "B",
        "en": "$5,000",
        "zh": "$5,000"
      },
      {
        "key": "C",
        "en": "$10,000",
        "zh": "$10,000"
      },
      {
        "key": "D",
        "en": "$15,000",
        "zh": "$15,000"
      }
    ],
    "answer": "D",
    "expEn": "In a short margin account: **Credit Balance = Short Sale Proceeds ($10,000) + Reg T Deposit ($5,000) = $15,000**. Equity = Credit ($15,000) − Short Market Value ($10,000) = $5,000.",
    "expZh": "空头账户贷方余额（Credit）= **卖空所得款 ($10,000) + 保证金存款 ($5,000) = $15,000**；权益 = $15,000 − 空头市值 $10,000 = $5,000。",
    "corePoint": "Short Margin：Credit − SMV = Equity（Credit = 卖空款 + 保证金）。",
    "tip": "记住空头公式是 **C − S = E**（对比多头 **L − D = E**）！"
  },
  {
    "id": "S3-102",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "全权委托账户审批与审查",
    "difficulty": "core",
    "qEn": "Before a registered representative places the FIRST discretionary trade in a customer's account, what must be in place?",
    "qZh": "在注册代表为客户执行**第一笔**全权委托交易之前，必须具备什么条件？",
    "options": [
      {
        "key": "A",
        "en": "SEC Commissioner signature",
        "zh": "SEC 委员签字"
      },
      {
        "key": "B",
        "en": "Nothing if the client is wealthy",
        "zh": "富裕客户无需手续"
      },
      {
        "key": "C",
        "en": "Verbal permission from the client over the phone",
        "zh": "客户电话口头同意"
      },
      {
        "key": "D",
        "en": "Written authorization signed by the customer AND written acceptance/approval by a principal",
        "zh": "客户签署的书面授权以及注册主管（Principal）的书面批准"
      }
    ],
    "answer": "D",
    "expEn": "Discretionary accounts require (1) **prior written authorization** from the customer (POA) and (2) **written principal approval** before the first discretionary order—plus prompt ongoing review for churning/excessive trading.",
    "expZh": "全权委托交易前必须双具备：① 客户签字的**书面授权书**；② 主管（Principal）的**书面批准**；且事后须由主管定期审查是否过度交易。",
    "corePoint": "Discretionary = 客户书面签字 + 主管书面批准（缺一不可，口头绝不行！）。",
    "tip": "口头授权哪怕是“我明天再补签”也绝对**违规**！"
  },
  {
    "id": "S3-103",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "TOD 账户受益人",
    "difficulty": "core",
    "qEn": "What is the primary advantage of adding a 'Transfer on Death' (TOD) designation to an individual brokerage account?",
    "qZh": "为个人证券账户添加“身故转移（TOD）”指定受益人条款的主要优势是什么？",
    "options": [
      {
        "key": "A",
        "en": "The beneficiary can trade while the owner is alive",
        "zh": "受益人在持有人生前就可自由下单"
      },
      {
        "key": "B",
        "en": "All federal income taxes are eliminated forever",
        "zh": "永久免除一切联邦所得税"
      },
      {
        "key": "C",
        "en": "Assets bypass probate and pass directly to the named beneficiary upon death",
        "zh": "资产在持有人去世后可绕过遗嘱认证（Probate），直接转移给指定受益人"
      },
      {
        "key": "D",
        "en": "It turns the account into a Roth IRA",
        "zh": "账户自动变成 Roth IRA"
      }
    ],
    "answer": "C",
    "expEn": "A TOD designation allows assets to transfer directly to named beneficiaries **avoiding probate**, though it does **NOT** avoid estate taxes. Beneficiaries have NO access while the owner is alive.",
    "expZh": "TOD 可让资产**免除繁琐的遗嘱认证（Probate）**直接过户给受益人（但**不免遗产税**，且持有人生前受益人无权动用账户）。",
    "corePoint": "TOD = 绕过 Probate，不免 Estate Tax；生前无权限。",
    "tip": "记住：如果是**共同账户 JTWROS**，本来就自动转移给生存者，无需 TOD。"
  },
  {
    "id": "S3-104",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "可撤销 vs 不可撤销信托",
    "difficulty": "core",
    "qEn": "Who has the authority to place trades and manage investments inside a trust brokerage account?",
    "qZh": "在信托（Trust）证券账户中，谁有权下达交易指令并管理账户投资？",
    "options": [
      {
        "key": "A",
        "en": "The trustee (acting in accordance with the trust agreement)",
        "zh": "受托人（Trustee，须依信托协议行事）"
      },
      {
        "key": "B",
        "en": "Any family friend",
        "zh": "任何亲友"
      },
      {
        "key": "C",
        "en": "FINRA",
        "zh": "FINRA"
      },
      {
        "key": "D",
        "en": "The beneficiary",
        "zh": "受益人 (Beneficiary)"
      }
    ],
    "answer": "A",
    "expEn": "The **trustee** manages the trust assets as a **fiduciary** for the benefit of the beneficiary, following the powers defined in the **trust agreement**. Trustees generally may NOT trade on margin or speculate unless expressly allowed by the trust document.",
    "expZh": "**受托人（Trustee）**作为信义受托人依据信托协议管理资产、为受益人利益服务（**受益人**不能自行下单）。除非协议明确允许，受托人通常不得融资或高风险投机。",
    "corePoint": "Trust 账户下单人 = **Trustee**；开户必收 = Trust Agreement / Certification of Trust。",
    "tip": "信托三角色：Grantor（设立人/出钱）、Trustee（管理人/下单）、Beneficiary（受益人/收钱）。"
  },
  {
    "id": "S3-105",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "非美国居民开户",
    "difficulty": "core",
    "qEn": "Under CIP rules, if a non-U.S. citizen without a Social Security Number wants to open a U.S. brokerage account, what may the broker-dealer accept as identification?",
    "qZh": "根据 CIP 规则，没有美国社会安全号（SSN）的非美国公民想开立美国证券账户，券商可以接受什么作为身份证明文件？",
    "options": [
      {
        "key": "A",
        "en": "Non-U.S. persons are banned from owning U.S. stocks",
        "zh": "非美国公民禁止持有美股"
      },
      {
        "key": "B",
        "en": "Only a verbal promise of identity",
        "zh": "仅需口头承诺身份"
      },
      {
        "key": "C",
        "en": "A gym membership card",
        "zh": "健身房会员卡"
      },
      {
        "key": "D",
        "en": "Passport number and country of issuance, alien ID card, or other government-issued document showing nationality/residence and bearing a photograph (plus Form W-8BEN for tax status)",
        "zh": "有效护照号及签发国、外国人身份证或其他带照片的政府身份证件（并附税务表 W-8BEN）"
      }
    ],
    "answer": "D",
    "expEn": "Non-U.S. persons provide a valid government-issued photo ID (passport/alien ID/foreign taxpayer ID) plus **Form W-8BEN** to certify foreign tax status.",
    "expZh": "非美国居民可使用**护照/外国人证件**完成 CIP 核验，并签署 **Form W-8BEN** 确认外国居民税务身份。",
    "corePoint": "美国人报税 = W-9；非美国居民 = **W-8BEN**。",
    "tip": "W-8BEN 常用于避免按美国人最高比例做备用预扣税！"
  },
  {
    "id": "S3-106",
    "section": 3,
    "topic": "Suitability & Reg BI",
    "topicZh": "Reasonable-Basis 适当性",
    "difficulty": "core",
    "qEn": "A representative recommends a complex structured note to a client without ever reading the prospectus or understanding how the product works. Which suitability obligation has been violated?",
    "qZh": "一名代表在从未阅读招股书、也不了解产品机制的情况下，向客户推荐了一款复杂的结构性票据。他违反了哪一项适当性义务？",
    "options": [
      {
        "key": "A",
        "en": "Reasonable-basis suitability",
        "zh": "合理基础适当性 (Reasonable-Basis Suitability)"
      },
      {
        "key": "B",
        "en": "Quantitative suitability",
        "zh": "定量适当性"
      },
      {
        "key": "C",
        "en": "Rule 144 holding period",
        "zh": "Rule 144 锁定期"
      },
      {
        "key": "D",
        "en": "Reg S-P privacy",
        "zh": "Reg S-P 隐私"
      }
    ],
    "answer": "A",
    "expEn": "FINRA Rule 2111 has three prongs: (1) **Reasonable-basis** (understand the product first!), (2) **Customer-specific** (fits THIS client), (3) **Quantitative** (no excessive trading/churning).",
    "expZh": "FINRA 适当性三大支柱：① **Reasonable-Basis**（先彻底懂产品）；② **Customer-Specific**（匹配具体客户）；③ **Quantitative**（交易频率合理，防 Churning）。",
    "corePoint": "不懂就卖 = 违 **Reasonable-Basis**；推错客户 = 违 **Customer-Specific**；刷单 = 违 **Quantitative**。",
    "tip": "题干出现 “did not understand the product” → 秒选 **Reasonable-Basis**！"
  },
  {
    "id": "S3-107",
    "section": 3,
    "topic": "Suitability & Reg BI",
    "topicZh": "Reg BI 四大义务",
    "difficulty": "core",
    "qEn": "Which of the following is NOT one of the four component obligations under SEC Regulation Best Interest (Reg BI)?",
    "qZh": "以下哪一项**不属于** SEC 最佳利益规则（Reg BI）的四大组成部分？",
    "options": [
      {
        "key": "A",
        "en": "Care Obligation",
        "zh": "审慎义务 (Care)"
      },
      {
        "key": "B",
        "en": "Conflict of Interest Obligation",
        "zh": "利益冲突管理义务 (Conflict of Interest)"
      },
      {
        "key": "C",
        "en": "Profit Guarantee Obligation",
        "zh": "保证盈利义务 (Profit Guarantee)"
      },
      {
        "key": "D",
        "en": "Disclosure Obligation",
        "zh": "披露义务 (Disclosure)"
      }
    ],
    "answer": "C",
    "expEn": "Reg BI's four obligations are: **Disclosure**, **Care**, **Conflict of Interest**, and **Compliance**. No rule requires guaranteeing investment profits.",
    "expZh": "Reg BI 四大义务：**Disclosure（披露）**、**Care（审慎）**、**Conflict of Interest（利益冲突）**、**Compliance（合规）**。绝对没有“保证盈利”义务！",
    "corePoint": "Reg BI 四义务：D-C-C-C（Disclosure / Care / Conflict / Compliance）。",
    "tip": "排除法：凡是带 “Guarantee profit” 的选项永远是错的！"
  },
  {
    "id": "S3-108",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "RMD 逾期罚金",
    "difficulty": "core",
    "qEn": "If a Traditional IRA owner fails to take their Required Minimum Distribution (RMD) starting at age 73, what happens to the amount NOT withdrawn?",
    "qZh": "如果传统 IRA 持有人满 73 岁后未能按时提取强制最低提取额（RMD），未提取的部分会面临什么后果？",
    "options": [
      {
        "key": "A",
        "en": "Funds transfer to FINRA",
        "zh": "资金转给 FINRA"
      },
      {
        "key": "B",
        "en": "Account turns into a Roth IRA",
        "zh": "自动转为 Roth IRA"
      },
      {
        "key": "C",
        "en": "Nothing happens",
        "zh": "无任何影响"
      },
      {
        "key": "D",
        "en": "An IRS excise tax penalty (25% under SECURE 2.0, reducible to 10% if corrected timely)",
        "zh": "面临 IRS 高额罚金（现行 SECURE 2.0 下为未提额的 25%，及时补救可降至 10%）"
      }
    ],
    "answer": "D",
    "expEn": "Under SECURE 2.0, missing an RMD (starting at **age 73**) incurs a **25%** excise tax on the shortfall (reduced to **10%** if corrected within the correction window). Prior to SECURE 2.0, it was 50%.",
    "expZh": "现行 SECURE 2.0 规定：RMD 起始年龄为 **73 岁**；逾期未提面临未提额 **25%** 的罚金（及时补提可降至 **10%**；旧法曾为 50%）。",
    "corePoint": "RMD = **73 岁**（仅 Traditional IRA 等税前账户；**Roth IRA 生前无 RMD**）。",
    "tip": "注意区分旧教材上的 70½/72 岁与 50% 罚金，现行标准已更新为 **73 岁 / 25%（补救 10%）**！"
  },
  {
    "id": "S3-109",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "SEP 与 SIMPLE IRA",
    "difficulty": "core",
    "qEn": "A self-employed graphic designer with zero employees wants a tax-advantaged retirement plan with much higher annual contribution limits than a standard IRA. Which plan is BEST?",
    "qZh": "一位没有雇员的自雇平面设计师希望开设一个供款上限远高于普通 IRA 的税收优惠退休计划。以下哪一个最合适？",
    "options": [
      {
        "key": "A",
        "en": "SEP-IRA (Simplified Employee Pension)",
        "zh": "SEP-IRA（简化雇员养老金）"
      },
      {
        "key": "B",
        "en": "Coverdell ESA",
        "zh": "Coverdell ESA"
      },
      {
        "key": "C",
        "en": "UGMA account",
        "zh": "UGMA 托管账户"
      },
      {
        "key": "D",
        "en": "Money market checking account",
        "zh": "支票账户"
      }
    ],
    "answer": "A",
    "expEn": "**SEP-IRA** is built for self-employed individuals and small businesses—allowing employer-only contributions up to 25% of compensation (far higher than a standard IRA). **SIMPLE IRA** is for small businesses with **≤ 100 employees**.",
    "expZh": "**SEP-IRA** 适合自雇人士与小微企业（雇主供款，上限远高于普通 IRA）；**SIMPLE IRA** 适合员工 **≤ 100 人** 的中小企业。",
    "corePoint": "自雇高额度 = **SEP-IRA**；≤100 人小企业 = **SIMPLE IRA**；学校/非营利 = **403(b)**。",
    "tip": "记住：SEP-IRA 供款是 **100% 立即归属（Immediate Vesting）**！"
  },
  {
    "id": "S3-110",
    "section": 3,
    "topic": "Communications",
    "topicZh": "通讯分类 - 机构客户",
    "difficulty": "core",
    "qEn": "Under FINRA Rule 2210, a written presentation distributed exclusively to 100 pension funds and insurance companies is classified as:",
    "qZh": "根据 FINRA Rule 2210，一份**专门**发送给 100 家养老基金和保险公司的书面推介材料属于：",
    "options": [
      {
        "key": "A",
        "en": "Retail communication (requires pre-use approval)",
        "zh": "零售沟通（须事前审批）"
      },
      {
        "key": "B",
        "en": "Public appearance",
        "zh": "公开露面"
      },
      {
        "key": "C",
        "en": "Correspondence",
        "zh": "一般函件"
      },
      {
        "key": "D",
        "en": "Institutional communication (does NOT require principal pre-approval before use)",
        "zh": "机构沟通（无需使用前主管事前审批）"
      }
    ],
    "answer": "D",
    "expEn": "Any communication sent **solely** to **institutional investors** (banks, pension funds, mutual funds, insurance companies, or entities with ≥$50M assets) is an **Institutional Communication**—NO pre-use principal approval required (firm must still maintain written review procedures).",
    "expZh": "只要受众**全部**是机构投资者（银行、养老金、保险、基金或资产 ≥$50M 实体），无论发给 100 家还是 10,000 家，都属于 **Institutional Communication**，**无需事前审批**！",
    "corePoint": "25 人门槛**只管 Retail 散户**；纯机构沟通不限人数且免事前审批。",
    "tip": "陷阱：只要那 100 个收件人里混进了 **1 个散户**，就不再是 Institutional！"
  },
  {
    "id": "S3-111",
    "section": 3,
    "topic": "Communications",
    "topicZh": "通讯分类 - 函件",
    "difficulty": "core",
    "qEn": "A representative sends the same personalized email recommending an ETF to 18 existing retail clients within a 30-day period. Under Rule 2210, this is:",
    "qZh": "一名代表在 30 天内向 18 名现有零售客户发送了同一封推荐某 ETF 的个性化邮件。根据 Rule 2210，这属于：",
    "options": [
      {
        "key": "A",
        "en": "Institutional communication",
        "zh": "机构沟通"
      },
      {
        "key": "B",
        "en": "Retail communication (must be pre-approved)",
        "zh": "零售沟通（须事前审批）"
      },
      {
        "key": "C",
        "en": "Illegal front-running",
        "zh": "违法抢跑"
      },
      {
        "key": "D",
        "en": "Correspondence (subject to supervision/post-use review, no pre-approval required)",
        "zh": "函件 Correspondence（事后监督即可，无需事前审批）"
      }
    ],
    "answer": "D",
    "expEn": "≤ **25** retail investors in any **30-calendar-day** period = **Correspondence**. Pre-use principal approval is NOT required, though firms must supervise, review, and archive it for **3 years**.",
    "expZh": "30 天内发送给 **≤ 25 名** 零售投资者 = **Correspondence**，无需事前审批，但须事后监督并存档 **3 年**。",
    "corePoint": "18 ≤ 25 → Correspondence；26 > 25 → Retail Communication。",
    "tip": "考试最爱拿 **20 / 25 / 26 / 30** 这几个边缘数字设陷阱！"
  },
  {
    "id": "S3-112",
    "section": 3,
    "topic": "Communications",
    "topicZh": "冷电话 DNC 名单",
    "difficulty": "core",
    "qEn": "A prospective customer tells a representative during a cold call, 'Please do not call me again.' What must the firm do?",
    "qZh": "一位潜在客户在陌拜电话中对代表说：“请不要再给我打电话了。”券商必须怎么做？",
    "options": [
      {
        "key": "A",
        "en": "Ignore the request unless submitted by certified mail",
        "zh": "除非挂号信书面申请否则忽略"
      },
      {
        "key": "B",
        "en": "Call back next month with a better deal",
        "zh": "下个月换个更好的产品再打"
      },
      {
        "key": "C",
        "en": "Wait 5 years",
        "zh": "等待 5 年"
      },
      {
        "key": "D",
        "en": "Promptly add the person to the firm's internal Do-Not-Call (DNC) list and never call them again to solicit",
        "zh": "立即将其加入公司内部拒接名单（Firm-Specific DNC），此后不再拨打推销电话"
      }
    ],
    "answer": "D",
    "expEn": "Firms must maintain a **firm-specific internal DNC list** and honor opt-out requests immediately (kept indefinitely/at least 5 years per rules). Firms must also scrub against the **National DNC list** (existing business relationship = 18 months post-transaction / 3 months post-inquiry).",
    "expZh": "客户口头要求拒接后，必须立即写入**公司内部 DNC 名单**！此外记住国家 DNC 名单的“已有业务关系”豁免期：交易后 **18 个月**、主动询价后 **3 个月**。",
    "corePoint": "内部 DNC（客户说别打）> 一切！哪怕之前有交易也不能再打！",
    "tip": "牢记：交易后 **18 个月**，询价后 **3 个月**！"
  },
  {
    "id": "S3-113",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "FinCEN 与 BSA",
    "difficulty": "core",
    "qEn": "To which U.S. Treasury bureau are both Currency Transaction Reports (CTRs) and Suspicious Activity Reports (SARs) filed?",
    "qZh": "现金交易报告（CTR）与可疑活动报告（SAR）均须提交给美国财政部下属的哪一个机构？",
    "options": [
      {
        "key": "A",
        "en": "SIPC",
        "zh": "SIPC"
      },
      {
        "key": "B",
        "en": "OCC",
        "zh": "OCC"
      },
      {
        "key": "C",
        "en": "FINRA",
        "zh": "FINRA"
      },
      {
        "key": "D",
        "en": "FinCEN (Financial Crimes Enforcement Network)",
        "zh": "金融犯罪执法网络 (FinCEN)"
      }
    ],
    "answer": "D",
    "expEn": "Both **CTRs** (> $10,000 cash, 15 days) and **SARs** (≥ $5,000 suspicious, 30 days) are filed electronically with **FinCEN** (part of the U.S. Treasury).",
    "expZh": "**CTR** 与 **SAR** 均须通过电子方式报送至美国财政部下属的 **FinCEN**。",
    "corePoint": "CTR & SAR 接收机构 = **FinCEN**（不是 SEC，不是 FINRA，不是 IRS！）。",
    "tip": "高频送分题，千万别误选 FINRA 或 SEC！"
  },
  {
    "id": "S3-114",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "AML 计划四大支柱",
    "difficulty": "core",
    "qEn": "Under FINRA Rule 3310, which of the following is NOT one of the required core pillars of a broker-dealer's Anti-Money Laundering (AML) compliance program?",
    "qZh": "根据 FINRA Rule 3310，以下哪一项**不属于**券商反洗钱（AML）合规计划的核心支柱？",
    "options": [
      {
        "key": "A",
        "en": "Written internal policies, procedures, and controls",
        "zh": "书面内部政策、程序与控制措施"
      },
      {
        "key": "B",
        "en": "Publishing customer SSNs on the firm's public website",
        "zh": "在公司官网公开展示客户 SSN"
      },
      {
        "key": "C",
        "en": "Designation of an AML Compliance Officer",
        "zh": "指定一名专职 AML 合规官"
      },
      {
        "key": "D",
        "en": "Ongoing employee training and independent annual testing",
        "zh": "持续员工培训与年度独立审计测试"
      }
    ],
    "answer": "B",
    "expEn": "Rule 3310 AML pillars include: (1) written policies/controls, (2) designated AML Compliance Officer, (3) ongoing training, (4) independent testing (annually for most firms), and (5) customer due diligence (CDD/beneficial ownership).",
    "expZh": "AML 核心支柱包括：书面制度、专职 AML 合规官、持续培训、**独立**年度测试及客户尽职调查（CDD）。",
    "corePoint": "AML 五要素：Policies / Officer / Training / Independent Testing / CDD。",
    "tip": "记住测试必须是 **Independent（独立）** 的！"
  },
  {
    "id": "S3-115",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "内幕交易罚金与责任",
    "difficulty": "core",
    "qEn": "A corporate insider secretly tells her brother about an upcoming surprise merger before it is publicly announced. Her brother buys the target stock and makes $100,000. Under federal insider trading laws, who can be held liable?",
    "qZh": "一名公司内部人在并购公告前偷偷告诉了弟弟，弟弟提前买入目标股赚了 $100,000。根据联邦内幕交易法，谁须承担法律责任？",
    "options": [
      {
        "key": "A",
        "en": "BOTH the sister (tipper) and the brother (tippee), facing up to 3x civil penalties ($300,000) plus criminal prosecution",
        "zh": "姐姐（泄密者）与弟弟（受密者）均须担责，最高可处 3 倍民事罚款（$300,000）及刑事追责"
      },
      {
        "key": "B",
        "en": "Only the sister (tipper), because she worked at the company",
        "zh": "只有姐姐，因为她在公司工作"
      },
      {
        "key": "C",
        "en": "Only the brother (tippee), because he placed the trade",
        "zh": "只有弟弟，因为是他下的单"
      },
      {
        "key": "D",
        "en": "Neither, because they are related",
        "zh": "均无责任，因为是亲属"
      }
    ],
    "answer": "A",
    "expEn": "Under the Insider Trading and Securities Fraud Enforcement Act (ITSFEA), **both tipper and tippee** are liable—even if the tipper did NOT trade! Civil treble damages can reach **3× the profit gained or loss avoided**.",
    "expZh": "**泄密者（Tipper，即使自己没买卖！）** 与 **受密者（Tippee）** 同罪，最高面临获利或避损 **3 倍** 的民事罚款及监禁！",
    "corePoint": "Tipper & Tippee 同罪；民事罚款高达 **3x（Treble Damages）**。",
    "tip": "计算题陷阱：赚了 $100K → 除退回违法所得外，民事罚款最高可达 **$300,000**！"
  },
  {
    "id": "S3-116",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "尾盘拉抬 Marking the Close",
    "difficulty": "core",
    "qEn": "A hedge fund manager intentionally buys small lots of an illiquid stock at 3:59 PM ET every quarter-end solely to push up the closing price and make their fund's performance look better. This is:",
    "qZh": "某对冲基金经理故意在每季末的 3:59 PM ET 小笔高价买入一只冷门股，纯粹为了拉高收盘价美化基金净值。这种行为称为：",
    "options": [
      {
        "key": "A",
        "en": "Marking the close (illegal manipulation)",
        "zh": "尾盘操纵 / 做收盘价 (Marking the Close)"
      },
      {
        "key": "B",
        "en": "Tax-loss harvesting",
        "zh": "税务亏损收割"
      },
      {
        "key": "C",
        "en": "Dollar-cost averaging",
        "zh": "定投"
      },
      {
        "key": "D",
        "en": "Rebalancing",
        "zh": "再平衡"
      }
    ],
    "answer": "A",
    "expEn": "**Marking the close** (or marking the open) is trading near the close/open specifically to artificially inflate or depress the closing/opening price—an illegal manipulative practice.",
    "expZh": "**Marking the Close（做收盘价）**是在临近收盘时故意交易以人为影响收盘价，属于违法的市场操纵！",
    "corePoint": "3:59 PM 拉/砸收盘价 = **Marking the Close**。",
    "tip": "类似手法在开盘叫 **Marking the Open**！"
  },
  {
    "id": "S3-117",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "卖空压低股价散布谣言",
    "difficulty": "core",
    "qEn": "Spreading false negative rumors about a company's solvency after taking a huge short position—to trigger panic selling and profit on the drop—is called:",
    "qZh": "在重仓卖空某公司后，故意散布关于该公司破产的虚假负面谣言以制造恐慌抛售获利，这种行为称为：",
    "options": [
      {
        "key": "A",
        "en": "Short and distort",
        "zh": "做空并歪曲造谣 (Short and Distort)"
      },
      {
        "key": "B",
        "en": "Covered call writing",
        "zh": "备兑看涨"
      },
      {
        "key": "C",
        "en": "Arbitrage",
        "zh": "套利"
      },
      {
        "key": "D",
        "en": "Good delivery",
        "zh": "良好交割"
      }
    ],
    "answer": "A",
    "expEn": "**Short and distort** is the bearish mirror image of **pump and dump**—illegally manipulating prices downward via false rumors after shorting.",
    "expZh": "**Short and Distort（做空造谣）**是 **Pump and Dump（拉高出货）**的反向镜像，利用假利空砸盘谋利，绝对违法！",
    "corePoint": "涨方向造谣 = Pump & Dump；跌方向造谣 = Short & Distort。",
    "tip": "一对反义词，非常好记！"
  },
  {
    "id": "S3-118",
    "section": 3,
    "topic": "Trading & Confirmations",
    "topicZh": "代理 vs 自营加价",
    "difficulty": "core",
    "qEn": "On a customer trade confirmation, when MUST a broker-dealer disclose the exact dollar markup/markdown on a riskless principal equity trade?",
    "qZh": "在客户交易确认单上，券商什么时候必须明确列明收取的佣金或加价/减价（Markup/Markdown）？",
    "options": [
      {
        "key": "A",
        "en": "Never",
        "zh": "从不需要"
      },
      {
        "key": "B",
        "en": "Only when the trade exceeds $1 million",
        "zh": "仅当金额超过 100 万美元"
      },
      {
        "key": "C",
        "en": "Only at year-end",
        "zh": "仅在年底"
      },
      {
        "key": "D",
        "en": "On agency trades (commission) and applicable principal/riskless principal trades (markup/markdown) per SEC Rule 10b-10",
        "zh": "代理交易（佣金）以及规则要求的自营/无风险自营交易（加价/减价）均须依据 Rule 10b-10 如实披露"
      }
    ],
    "answer": "D",
    "expEn": "Rule 10b-10 mandates disclosing firm capacity (**agency vs principal**), exact **commission** (for agency), and **markup/markdown** on riskless principal equity trades and certain retail corporate/muni bond trades.",
    "expZh": "SEC Rule 10b-10 要求确认单必须披露交易身份（代理/自营）以及代理佣金或规定范围内的自营加减价。",
    "corePoint": "Confirmation 必含：身份（Agency/Principal）+ 费用（Commission / Markup）。",
    "tip": "送达时间：**不晚于交收日（T+1）**！"
  },
  {
    "id": "S3-119",
    "section": 3,
    "topic": "Corporate Actions",
    "topicZh": "Rule 5130 例外",
    "difficulty": "tricky",
    "qEn": "A registered representative of a FINRA member firm wants to purchase a newly issued corporate **bond** and a newly issued **preferred stock** at the public offering price. Is this allowed under FINRA Rule 5130?",
    "qZh": "一名 FINRA 会员券商的注册代表想按公开发行价申购一只新发行的**公司债**和一只新发行的**优先股**。根据 FINRA Rule 5130，这是否被允许？",
    "options": [
      {
        "key": "A",
        "en": "No—employees cannot buy any new securities ever",
        "zh": "不允许，员工禁买一切新证券"
      },
      {
        "key": "B",
        "en": "Only allowed if held for 10 years",
        "zh": "只有持有 10 年才允许"
      },
      {
        "key": "C",
        "en": "Yes—Rule 5130 restricts ONLY new equity IPOs, NOT debt, preferred stock, REITs, or closed-end funds",
        "zh": "允许——Rule 5130 仅限制新股普通股 IPO，不限制债券、优先股、REIT 或封闭式基金"
      },
      {
        "key": "D",
        "en": "Only allowed on Nasdaq",
        "zh": "仅限纳斯达克"
      }
    ],
    "answer": "C",
    "expEn": "FINRA Rule 5130 applies strictly to **new equity IPOs** ('new issues'). Debt offerings, preferred stock, REITs, BDCs, closed-end funds, and secondary offerings are **exempt**!",
    "expZh": "Rule 5130 的受限范围**仅限 Equity IPO**。新发债券、优先股、封闭式基金、REIT、二次增发全部**豁免**！",
    "corePoint": "受限人士禁买 = **Equity IPO**；可买 = 债/优先股/REIT/CEF/二次增发。",
    "tip": "非常高频的反套路题！看到“new issue **bond** / **preferred**”立即放行！"
  },
  {
    "id": "S3-120",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "机构账户定义",
    "difficulty": "core",
    "qEn": "Under FINRA Rule 4512, an individual or entity must hold at least what amount in total assets to be classified as an 'institutional account'?",
    "qZh": "根据 FINRA Rule 4512，一个自然人或实体至少须拥有多少总资产，才可被归类为“机构账户（Institutional Account）”？",
    "options": [
      {
        "key": "A",
        "en": "$500 million",
        "zh": "$5 亿"
      },
      {
        "key": "B",
        "en": "$5 million",
        "zh": "$500 万"
      },
      {
        "key": "C",
        "en": "$1 million",
        "zh": "$100 万"
      },
      {
        "key": "D",
        "en": "$50 million",
        "zh": "$5,000 万"
      }
    ],
    "answer": "D",
    "expEn": "Institutional accounts include banks, S&Ls, insurance companies, registered investment companies, registered investment advisers, and **any other person/entity with total assets of at least $50 million**.",
    "expZh": "机构账户包括银行、保险、注册基金/投顾，以及总资产至少 **$5,000 万（$50M）** 的任何其他实体或自然人。",
    "corePoint": "Institutional 资产门槛 = **≥ $50M**（对比 Accredited 个人 = > $1M 净资产）。",
    "tip": "两个数字千万别混：**$1M** = Accredited，**$50M** = Institutional，**$100M** = QIB (Rule 144A)！"
  },
  {
    "id": "S3-121",
    "section": 3,
    "topic": "Taxation",
    "topicZh": "资本亏损结转",
    "difficulty": "high-yield",
    "qEn": "During the tax year, an investor realizes $10,000 in net capital losses and $0 in capital gains. How much of the loss may be deducted against ordinary income (wages) this year, and what happens to the rest?",
    "qZh": "某投资者本纳税年度净资本亏损 $10,000（无任何资本利得）。当年最多可用多少亏损抵扣普通工资收入？剩余部分怎么办？",
    "options": [
      {
        "key": "A",
        "en": "Deduct $3,000 against ordinary income; carry forward $7,000 indefinitely",
        "zh": "今年最多抵扣 $3,000 普通收入；剩余 $7,000 无限期向后结转"
      },
      {
        "key": "B",
        "en": "Deduct all $10,000 immediately",
        "zh": "立即全额抵扣 $10,000"
      },
      {
        "key": "C",
        "en": "Deduct $0; losses are forfeited",
        "zh": "不可抵扣，全部作废"
      },
      {
        "key": "D",
        "en": "Carry back 5 years only",
        "zh": "仅可向前追溯 5 年"
      }
    ],
    "answer": "A",
    "expEn": "Net capital losses offset ordinary income up to **$3,000 per year** ($1,500 married filing separately). Any excess carries forward **indefinitely** to future tax years.",
    "expZh": "净资本亏损每年最多抵扣 **$3,000** 普通收入（夫妻分开报税各 $1,500），其余 **$7,000 无限期向后结转**。",
    "corePoint": "资本亏损规则：先抵资本利得 → 再抵 **$3,000 普通收入** → 余款**无限结转**。",
    "tip": "先抵利得、再抵 $3,000！别忘了顺序！"
  },
  {
    "id": "S3-122",
    "section": 3,
    "topic": "Taxation",
    "topicZh": "FIFO 默认成本法",
    "difficulty": "core",
    "qEn": "An investor buys 100 shares of XYZ at $20 in January and another 100 shares at $30 in June. Later, they sell 100 shares at $35 without specifying which tax lot to sell. Which accounting method does the IRS use by default?",
    "qZh": "投资者 1 月以 $20 买了 100 股 XYZ，6 月又以 $30 买了 100 股。之后以 $35 卖出 100 股且未指定卖出哪一批。IRS 默认采用哪种方法计税？",
    "options": [
      {
        "key": "A",
        "en": "LIFO (last-in, first-out)",
        "zh": "后进先出 (LIFO)"
      },
      {
        "key": "B",
        "en": "Zero cost basis",
        "zh": "成本按零算"
      },
      {
        "key": "C",
        "en": "FIFO (first-in, first-out — using the $20 cost basis, resulting in a $1,500 gain)",
        "zh": "先进先出 (FIFO — 按 $20 成本计算，盈利 $1,500)"
      },
      {
        "key": "D",
        "en": "Highest price only",
        "zh": "一律按最高价"
      }
    ],
    "answer": "C",
    "expEn": "Unless the investor selects **Specific Identification** at the time of sale, the IRS defaults to **FIFO** (First-In, First-Out): selling the $20 January lot first → ($35 − $20) × 100 = **$1,500** gain.",
    "expZh": "若未提前指定特定批次（Specific ID），IRS 默认采用 **FIFO（先进先出）**，按 1 月的 $20 成本结转，盈利 ($35 − $20) × 100 = **$1,500**。",
    "corePoint": "默认股票成本法 = **FIFO**（对比：非合格年金部分取款 = **LIFO**！）。",
    "tip": "记住一对相反默认：**卖股默认 FIFO，年金部分取款默认 LIFO**！"
  },
  {
    "id": "S3-123",
    "section": 3,
    "topic": "Taxation",
    "topicZh": "赠与与继承成本基础",
    "difficulty": "tricky",
    "qEn": "An investor inherits shares of stock originally bought by their late parent for $10/share. On the parent's date of death, the stock was worth $100/share. What is the heir's new cost basis?",
    "qZh": "投资者继承了已故父母当年以每股 $10 买入的股票。在父母去世当天，该股市价为每股 $100。继承人的新成本基础（Cost Basis）是多少？",
    "options": [
      {
        "key": "A",
        "en": "$10 per share",
        "zh": "每股 $10"
      },
      {
        "key": "B",
        "en": "$55 per share",
        "zh": "每股 $55"
      },
      {
        "key": "C",
        "en": "$0 per share",
        "zh": "每股 $0"
      },
      {
        "key": "D",
        "en": "$100 per share (step-up in basis to date-of-death fair market value)",
        "zh": "每股 $100（按身故日公允市价做“成本上调 Step-Up”）"
      }
    ],
    "answer": "D",
    "expEn": "For **inherited** securities, the cost basis **steps up** to the fair market value on the **date of death** ($100), and the holding period is automatically **long-term**! (By contrast, **gifted** securities carry over the donor's original cost basis for gains.)",
    "expZh": "**继承（Inherited）**：成本基础按身故日市价 **Step-Up 至 $100**，且持有期自动视为**长期**！对比：**生前赠与（Gifted）**：盈利时沿用赠与人的原成本（$10）。",
    "corePoint": "Inherited = 身故日市价 Step-Up + 自动长期；Gifted = 沿用原成本（盈利时）。",
    "tip": "区分题非常经典：死了留给你 = **Step-Up（省巨额资本利得税）**！"
  },
  {
    "id": "S3-124",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "向无权配偶泄露持仓",
    "difficulty": "core",
    "qEn": "Which of the following constitutes an improper disclosure of customer account information?",
    "qZh": "以下哪一项构成对客户账户信息的不当泄露？",
    "options": [
      {
        "key": "A",
        "en": "Confirming a client's holdings with the client's spouse who is NOT a joint owner and has NO written POA",
        "zh": "向既非联名持有人也无书面 POA 授权的客户配偶披露客户持仓"
      },
      {
        "key": "B",
        "en": "Providing records to FINRA under Rule 8210",
        "zh": "依 Rule 8210 向 FINRA 提供记录"
      },
      {
        "key": "C",
        "en": "Responding to a federal court subpoena",
        "zh": "响应联邦法院传票"
      },
      {
        "key": "D",
        "en": "Sending a statement to the account holder's verified address",
        "zh": "向客户核实地址寄送对账单"
      }
    ],
    "answer": "A",
    "expEn": "Without **written authorization (POA)** or joint ownership, a broker-dealer may **NOT** disclose account details or take orders even from a **spouse**!",
    "expZh": "没有书面授权（POA）且非联名持有人时，哪怕对方是**客户配偶**，券商也**严禁**泄露余额/持仓或接受指令！",
    "corePoint": "非联名 + 无书面 POA = 哪怕配偶也不能告知信息或下单！",
    "tip": "注意：同样，若 **Trusted Contact** 问余额，只能按 Rule 2165 处理疑似欺诈，不能随便泄露账户明细！"
  },
  {
    "id": "S4-028",
    "section": 4,
    "topic": "Registration & U4",
    "topicZh": "指纹采集要求",
    "difficulty": "core",
    "qEn": "Under SEC Rule 17f-2, which broker-dealer personnel must be fingerprinted?",
    "qZh": "根据 SEC Rule 17f-2，券商的哪类人员必须采集指纹？",
    "options": [
      {
        "key": "A",
        "en": "All registered representatives and employees who handle securities, monies, or original books/records",
        "zh": "所有注册代表以及接触证券、资金或原始账簿档案的员工"
      },
      {
        "key": "B",
        "en": "Only part-time interns",
        "zh": "仅限兼职实习生"
      },
      {
        "key": "C",
        "en": "Nobody",
        "zh": "无需任何人"
      },
      {
        "key": "D",
        "en": "Only the CEO",
        "zh": "仅限 CEO"
      }
    ],
    "answer": "A",
    "expEn": "Fingerprints are submitted via FINRA CRD to the **FBI** for background checks on associated persons handling trades, funds, securities, or original records.",
    "expZh": "涉及交易、资金、证券或原始档案的所有关联员工须采集指纹，经 CRD 提交 **FBI** 做背景核查。",
    "corePoint": "Fingerprint = 经 FINRA/CRD 提交 **FBI** 查犯罪记录（Rule 17f-2）。",
    "tip": "只要题目问“Who receives fingerprints for background check?”→ **FBI**！"
  },
  {
    "id": "S4-029",
    "section": 4,
    "topic": "Registration & U5",
    "topicZh": "Form U5 离职管辖权",
    "difficulty": "high-yield",
    "qEn": "A registered representative resigns from a FINRA member firm after suspected rule violations and stops working in the industry. For how long does FINRA retain jurisdiction to investigate and sanction them?",
    "qZh": "一名注册代表因涉嫌违规从 FINRA 会员券商辞职并离开行业。FINRA 在其离职后多久内仍保留对其调查和处罚的管辖权？",
    "options": [
      {
        "key": "A",
        "en": "2 years from the Form U5 termination date",
        "zh": "自 Form U5 终止注册日起 2 年"
      },
      {
        "key": "B",
        "en": "0 days—jurisdiction ends immediately on resignation",
        "zh": "0 天，辞职即刻免责"
      },
      {
        "key": "C",
        "en": "30 days",
        "zh": "30 天"
      },
      {
        "key": "D",
        "en": "1 year",
        "zh": "1 年"
      }
    ],
    "answer": "A",
    "expEn": "FINRA retains disciplinary jurisdiction for **2 years** after the effective date of Form U5 termination (and can initiate proceedings during that window under Rule 8210).",
    "expZh": "自 Form U5 提交生效日起 **2 年内**，FINRA 依然保留对其调查与处罚的管辖权！",
    "corePoint": "U5 离职提交 = 30 天内；离职后 FINRA 管辖权 = **2 年**。",
    "tip": "别把 **SIE 成绩有效期（4 年）** 与 **FINRA 追责管辖权（2 年）** 搞混！"
  },
  {
    "id": "S4-030",
    "section": 4,
    "topic": "Continuing Education",
    "topicZh": "Firm Element 内容",
    "difficulty": "core",
    "qEn": "What is the primary focus of the 'Firm Element' of FINRA Continuing Education (CE)?",
    "qZh": "FINRA 继续教育（CE）中的“券商内部部分（Firm Element）”主要聚焦于什么？",
    "options": [
      {
        "key": "A",
        "en": "Personal tax filing advice",
        "zh": "个人报税指导"
      },
      {
        "key": "B",
        "en": "Annual firm-designed training tailored to the firm's specific products, services, risks, and customer base",
        "zh": "由券商结合自身产品、服务、风险与客户特点每年定制的内部培训"
      },
      {
        "key": "C",
        "en": "Retaking the SIE exam every year",
        "zh": "每年重考一次 SIE"
      },
      {
        "key": "D",
        "en": "Uniform computer training run strictly by FINRA",
        "zh": "由 FINRA 统一命题的线上合规课（那是 Regulatory Element）"
      }
    ],
    "answer": "B",
    "expEn": "**Regulatory Element** = uniform annual FINRA-run compliance module. **Firm Element** = annual firm-tailored training covering the firm's products, risks, and sales practices (based on an annual Needs Analysis).",
    "expZh": "**Regulatory Element** = FINRA 统一线上年度监管课程；**Firm Element** = 券商根据自身年度需求分析（Needs Analysis）定制的产品与合规培训。",
    "corePoint": "两大 CE 均为**每年一次 (Annually)**：Reg = FINRA 统一；Firm = 券商定制。",
    "tip": "对比清楚谁来出题：FINRA 出 → Regulatory；Firm 出 → Firm Element！"
  },
  {
    "id": "S4-031",
    "section": 4,
    "topic": "Customer Complaints",
    "topicZh": "书面 vs 口头投诉",
    "difficulty": "high-yield",
    "qEn": "Which of the following constitutes a reportable 'customer complaint' under FINRA Rule 4530?",
    "qZh": "根据 FINRA Rule 4530，以下哪一项构成必须正式上报与存档的“客户投诉”？",
    "options": [
      {
        "key": "A",
        "en": "A client verbally grumbling about market drops over coffee",
        "zh": "客户喝咖啡时口头抱怨大盘下跌"
      },
      {
        "key": "B",
        "en": "A polite request to buy a different ETF",
        "zh": "客户礼貌要求换买一只 ETF"
      },
      {
        "key": "C",
        "en": "Any written (including email/text) grievance from a customer alleging a violation, theft, or misconduct involving the firm or rep",
        "zh": "客户通过书面（含电子邮件/短信）提出的涉及违规、盗窃或不当行为的任何不满申诉"
      },
      {
        "key": "D",
        "en": "A client asking how to reset their website login",
        "zh": "客户询问如何重置网页密码"
      }
    ],
    "answer": "C",
    "expEn": "Under FINRA rules, a formal customer complaint must be in **writing** (which includes emails, texts, and social media messages!). Verbal complaints should be noted internally but do not trigger Rule 4530 quarterly written-complaint reporting.",
    "expZh": "FINRA 正式投诉须为**书面形式（包括 Email、短信、社交媒体消息！）**。纯口头抱怨无需按 Rule 4530 季报统计（但应上报主管留意）。",
    "corePoint": "Email / Text = **Written（书面）**！季报提交 = 季末后 **15 天**；保存 **4 年**（MSRB 6 年）。",
    "tip": "记住：只要变成文字留痕，就是 Written Complaint！"
  },
  {
    "id": "S4-032",
    "section": 4,
    "topic": "FINRA Rules",
    "topicZh": "Rule 3270 现行 OBA",
    "difficulty": "core",
    "qEn": "Under currently effective FINRA Rule 3270 (in effect prior to Rule 3290's October 25, 2027 effective date), a registered representative who takes a paid weekend job as a bartender must:",
    "qZh": "根据**现行有效**的 FINRA Rule 3270（新 Rule 3290 要到 2027 年 10 月 25 日才生效），一名注册代表在周末做有偿调酒师兼职前必须：",
    "options": [
      {
        "key": "A",
        "en": "Register as a bartender with MSRB",
        "zh": "向 MSRB 注册调酒师"
      },
      {
        "key": "B",
        "en": "Obtain SEC approval",
        "zh": "获得 SEC 批准"
      },
      {
        "key": "C",
        "en": "Provide prior written notice to their employing broker-dealer",
        "zh": "向所属券商提交事先书面通知（Prior Written Notice）"
      },
      {
        "key": "D",
        "en": "Resign from the broker-dealer permanently",
        "zh": "永久辞职"
      }
    ],
    "answer": "C",
    "expEn": "Under currently effective **Rule 3270**, ANY outside compensated business activity (even non-securities like bartending or driving) requires **prior written notice** to the firm. (Note: FINRA's future Rule 3290 will narrow scope to investment-related activities when it takes effect Oct 25, 2027.)",
    "expZh": "现行 **Rule 3270** 规定：**任何**有偿外部商业活动（即便是非证券兼职）都须向所属券商做**事先书面通知**。（新 Rule 3290 仅限投资相关，但要到 2027-10-25 才生效，当前考试仍按现行 3270！）",
    "corePoint": "2026 现行有效：**Rule 3270（OBA 书面通知）** & **Rule 3280（PST 书面批准）**。",
    "tip": "记住考试考的是**现行规则**，非证券有偿兼职也要通知！"
  },
  {
    "id": "S4-033",
    "section": 4,
    "topic": "Regulatory Framework",
    "topicZh": "SRO 含义与示例",
    "difficulty": "core",
    "qEn": "Which of the following is an example of a Self-Regulatory Organization (SRO) overseen by the SEC?",
    "qZh": "以下哪一项是受 SEC 监督的“自律组织（SRO）”？",
    "options": [
      {
        "key": "A",
        "en": "FDIC",
        "zh": "FDIC"
      },
      {
        "key": "B",
        "en": "U.S. Department of Labor",
        "zh": "美国劳工部"
      },
      {
        "key": "C",
        "en": "FINRA (and national exchanges like NYSE / CBOE)",
        "zh": "FINRA（以及纽交所 NYSE、芝加哥期权交易所 CBOE 等）"
      },
      {
        "key": "D",
        "en": "IRS",
        "zh": "IRS"
      }
    ],
    "answer": "C",
    "expEn": "SROs are non-governmental organizations exercising regulatory authority over their members under SEC oversight—examples include **FINRA**, **NYSE**, **Nasdaq**, **CBOE**, and **MSRB** (rulemaking only).",
    "expZh": "SRO 是受 SEC 监管的非政府自律组织，代表包括 **FINRA、NYSE、Nasdaq、CBOE、MSRB（仅立法无执法）**。",
    "corePoint": "SRO ≠ 政府机关！但对会员具有强制自律处罚权。",
    "tip": "记住：**SIPC** 既不是政府机构，也不是 SRO（它是非营利破产保护公司）。"
  },
  {
    "id": "S4-034",
    "section": 4,
    "topic": "Books & Records",
    "topicZh": "记录保存 3 vs 6 年",
    "difficulty": "high-yield",
    "qEn": "Under SEC Rule 17a-4, customer account statements and trade blotters must be retained for at least how many years (and in an easily accessible location for the first 2 years)?",
    "qZh": "根据 SEC Rule 17a-4，客户对账单与交易总账（Blotters）至少必须保存多少年（且前 2 年须置于随时可取处）？",
    "options": [
      {
        "key": "A",
        "en": "4 years",
        "zh": "4 年"
      },
      {
        "key": "B",
        "en": "3 years",
        "zh": "3 年"
      },
      {
        "key": "C",
        "en": "Lifetime",
        "zh": "终身"
      },
      {
        "key": "D",
        "en": "6 years",
        "zh": "6 年"
      }
    ],
    "answer": "D",
    "expEn": "**6-year records** (first 2 years easily accessible): trade blotters, general ledgers, customer account ledgers/statements, and new account forms (6 years after account closure!). **3-year**: emails, order tickets, confirmations, ads.",
    "expZh": "**6 年档案**（前 2 年须随时可调取）：交易总账（Blotters）、总分类账、客户对账单与新开户表（销户后 6 年）。**3 年档案**：邮件、委托单、确认单、广告。",
    "corePoint": "6 年：Blotters / Ledgers / Statements；3 年：Emails / Orders / Confirms / Ads；4 年：FINRA Complaints。",
    "tip": "口诀：“**3 流水 4 投诉 6 账本，前 2 年随时拿**”！"
  },
  {
    "id": "S4-035",
    "section": 4,
    "topic": "Employee Conduct",
    "topicZh": "禁止承诺与静默",
    "difficulty": "core",
    "qEn": "A FINRA member firm discovers that one of its employees stole $50,000 from a customer's account and terminates the representative immediately. Under Rule 4530 and Form U5 requirements, the firm must:",
    "qZh": "一家 FINRA 会员券商发现某员工盗取了客户账户中的 $50,000，并立即将其解雇。根据 Rule 4530 与 Form U5 要求，该券商必须：",
    "options": [
      {
        "key": "A",
        "en": "Only tell the employee's spouse",
        "zh": "只通知员工配偶"
      },
      {
        "key": "B",
        "en": "Promptly report the event to FINRA within 30 calendar days (and file Form U5 within 30 days detailing the cause)",
        "zh": "在 30 个自然日内迅速向 FINRA 上报，并在 30 天内如实提交 Form U5 说明原因"
      },
      {
        "key": "C",
        "en": "Quietly fire the employee and keep it secret to avoid bad PR",
        "zh": "悄悄开除员工并保密以免影响声誉"
      },
      {
        "key": "D",
        "en": "Wait until next year's audit",
        "zh": "等明年年审再说"
      }
    ],
    "answer": "B",
    "expEn": "Two separate obligations apply: (1) under FINRA Rule 4530, report the internal discovery/theft event to FINRA promptly (no later than 30 calendar days); and (2) because the rep was terminated, file Form U5 within 30 calendar days stating the reason (and concurrently provide a copy to the departing rep).",
    "expZh": "需分开履行两项义务：① 按 Rule 4530 在发现后 30 个日历日内向 FINRA 报告重大盗窃事件；② 因已解除注册/解雇，须在 30 个日历日内提交 Form U5 说明原因（并同步交付本人副本）。",
    "corePoint": "重大违规/挪用 = 30 天内 Rule 4530 + 30 天内 Form U5（如实写明）。",
    "tip": "记住：绝不可为了“给员工留面子”而在 U5 上谎报为“自愿离职”！"
  },
  {
    "id": "S4-036",
    "section": 4,
    "topic": "Statutory Disqualification",
    "topicZh": "失格申请 MC-400",
    "difficulty": "core",
    "qEn": "If a FINRA member firm wishes to hire or retain an individual who is subject to statutory disqualification, what process may the firm pursue?",
    "qZh": "如果某 FINRA 会员券商仍希望聘用或留用一名处于“法定失格（Statutory Disqualification）”状态的人员，须启动哪一程序？",
    "options": [
      {
        "key": "A",
        "en": "Hire them secretly without telling FINRA",
        "zh": "瞒着 FINRA 私下录用"
      },
      {
        "key": "B",
        "en": "Submit a FINRA eligibility proceeding application (Form MC-400) seeking approval under heightened supervision",
        "zh": "向 FINRA 提交 MC-400 资格豁免申请，接受特别强化监管审批"
      },
      {
        "key": "C",
        "en": "Ask the client to sign a waiver",
        "zh": "让客户签免责书"
      },
      {
        "key": "D",
        "en": "Have them pay a $100 fee directly to the SEC",
        "zh": "向 SEC 交 $100 即可"
      }
    ],
    "answer": "B",
    "expEn": "A firm seeking to associate with a statutorily disqualified person must file **Form MC-400** with FINRA (Eligibility Proceeding), proposing heightened supervisory controls—subject to FINRA/SEC approval.",
    "expZh": "券商若想留用/聘用法定失格人员，必须通过 **Form MC-400** 申请资格审查（Eligibility Proceeding）并落实强化监管措施，经批准后方可执业。",
    "corePoint": "法定失格 ≠ 永远零机会；须通过 **Form MC-400** 审批。",
    "tip": "注意：绝大多数券商实际很少替人申请 MC-400，但考试要知道这个合规途径存在！"
  }
);
