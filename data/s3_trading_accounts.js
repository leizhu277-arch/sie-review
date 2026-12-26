window.SIE_QUESTIONS.push(
  {
    "id": "S3-001",
    "section": 3,
    "topic": "Settlement Rules",
    "topicZh": "T+1 交收规则",
    "difficulty": "high-yield",
    "qEn": "Under current U.S. market rules (effective May 28, 2024), what is the regular-way settlement cycle for corporate stocks, corporate bonds, municipal bonds, U.S. Treasuries, and listed options?",
    "qZh": "根据现行美国市场规则（2024 年 5 月 28 日起实施），公司股、公司债、市政债、美国国债及上市期权的常规交收周期（Regular-Way Settlement）是多少？",
    "options": [
      {
        "key": "A",
        "en": "Same day (T+0)",
        "zh": "当日交收 (T+0)"
      },
      {
        "key": "B",
        "en": "Three business days after trade date (T+3)",
        "zh": "交易日后第 3 个营业日 (T+3)"
      },
      {
        "key": "C",
        "en": "Two business days after trade date (T+2)",
        "zh": "交易日后第 2 个营业日 (T+2)"
      },
      {
        "key": "D",
        "en": "One business day after trade date (T+1)",
        "zh": "交易日后第 1 个营业日 (T+1)"
      }
    ],
    "answer": "D",
    "expEn": "Effective May 28, 2024, the U.S. securities market moved to T+1 regular-way settlement across equities, corporate bonds, municipal bonds, U.S. Treasuries, ETFs, and listed options.",
    "expZh": "自 2024 年 5 月 28 日起，美国证券市场全面实行 **T+1 常规交收**，股票、公司债、市政债、国债、ETF 和上市期权统一为 T+1。",
    "corePoint": "Regular-Way Settlement = T+1；Cash Settlement = Same Day (T+0，须双方同意)。",
    "tip": "千万别被旧资料里的 T+2 误导！现行 2025/2026 SIE 考试全部按 **T+1** 考核。"
  },
  {
    "id": "S3-002",
    "section": 3,
    "topic": "Settlement & Reg T",
    "topicZh": "Reg T 付款期限",
    "difficulty": "high-yield",
    "qEn": "An investor buys stock on Monday (regular-way T+1 settlement). Under Federal Reserve Regulation T, when is the customer's payment deadline (S+2)?",
    "qZh": "投资者在周一常规买入股票（T+1 交收）。根据美联储 Regulation T（S+2 规则），客户的法定付款截止日是哪一天？",
    "options": [
      {
        "key": "A",
        "en": "Monday (Trade Date)",
        "zh": "周一（交易日）"
      },
      {
        "key": "B",
        "en": "Tuesday (T+1)",
        "zh": "周二 (T+1)"
      },
      {
        "key": "C",
        "en": "Wednesday (T+2)",
        "zh": "周三 (T+2)"
      },
      {
        "key": "D",
        "en": "Thursday (T+3)",
        "zh": "周四 (T+3)"
      }
    ],
    "answer": "D",
    "expEn": "Under Reg T, customers must pay within one payment period = settlement date + 2 business days (S+2). With T+1 settlement (Tuesday), S+2 falls on Thursday (T+3). Failure to pay triggers a sell-out and a 90-day cash account freeze.",
    "expZh": "Reg T 付款期限为 **交收日后 2 个营业日（S+2）**。在 T+1 交收下即为 **T+3**。周一成交 → 周二交收 (T+1) → **周四 (T+3) 付款截止**！逾期将被强平并冻结现金账户 90 天。",
    "corePoint": "Reg T = S+2 = T+3（T+1 + 2 个营业日）；逾期惩罚 = 强制平仓 + 90 天冻结。",
    "tip": "注意：如果题干问“券商间交收（Regular-Way Settlement）”，答 **T+1**；问“Reg T 客户付款截止日”，答 **T+3**！"
  },
  {
    "id": "S3-003",
    "section": 3,
    "topic": "Cash Account Violations",
    "topicZh": "空手套白狼 Freeriding",
    "difficulty": "high-yield",
    "qEn": "In a cash account, a customer buys $10,000 of stock on Monday without having settled funds, then sells the same stock on Wednesday before paying for the purchase. What violation occurred and what is the penalty?",
    "qZh": "在现金账户中，客户在周一未入金的情况下买入 $10,000 股票，并在付款前于周三卖出了这批股票。这构成什么违规？处罚是什么？",
    "options": [
      {
        "key": "A",
        "en": "No violation since the position was closed",
        "zh": "因已平仓故无违规"
      },
      {
        "key": "B",
        "en": "Front-running; 30-day suspension",
        "zh": "抢跑；暂停 30 天"
      },
      {
        "key": "C",
        "en": "Freeriding; the cash account is frozen for 90 calendar days (must have cash on hand before buying)",
        "zh": "空手套白狼（Freeriding）；账户冻结 90 个自然日（买入前须全额备足现金）"
      },
      {
        "key": "D",
        "en": "Churning; permanent account closure",
        "zh": "过度交易；永久销户"
      }
    ],
    "answer": "C",
    "expEn": "Buying securities in a cash account and selling them before paying for the initial purchase is prohibited 'freeriding'. Penalty: a 90-calendar-day freeze (the client may still buy and sell, but MUST have full cash upfront before executing buys).",
    "expZh": "在现金账户中未付买款即卖出同一证券属于违规 **Freeriding（空手套白狼）**，处罚为 **90 个自然日冻结**（注意：冻结**不是**禁止交易，而是要求买入前账户内必须先备足全额现金！）。",
    "corePoint": "Freeriding = 90 天冻结（需先有现金才能买入，可正常卖出）。",
    "tip": "常见陷阱：选项说“90 天内完全禁止买卖”——**错！** 是必须 upfront cash before buying！"
  },
  {
    "id": "S3-004",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "市价单与限价单",
    "difficulty": "high-yield",
    "qEn": "Which order guarantees IMMEDIATE execution at the best available price, but does NOT guarantee the execution price?",
    "qZh": "哪种订单保证以当前最优可得价格**立即成交**，但**不保证**成交价格？",
    "options": [
      {
        "key": "A",
        "en": "Market order",
        "zh": "市价单 (Market Order)"
      },
      {
        "key": "B",
        "en": "All-or-none order",
        "zh": "全额或取消单 (AON)"
      },
      {
        "key": "C",
        "en": "Stop-limit order",
        "zh": "止损限价单 (Stop-Limit Order)"
      },
      {
        "key": "D",
        "en": "Limit order",
        "zh": "限价单 (Limit Order)"
      }
    ],
    "answer": "A",
    "expEn": "A Market Order guarantees execution (immediately at the best bid/ask) but NOT price. A Limit Order guarantees price (or better) but NOT execution.",
    "expZh": "**市价单（Market Order）**保证**立即成交**，但不保证成交价；**限价单（Limit Order）**保证成交**价格**（或更优），但不保证一定能成交。",
    "corePoint": "Market = 保成交不保价；Limit = 保价不保成交。",
    "tip": "口诀：“市价保快不保价，限价保价不保快”！"
  },
  {
    "id": "S3-005",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "止损单与限价单位置",
    "difficulty": "high-yield",
    "qEn": "An investor owns ABC stock currently trading at $50 and wants to automatically sell if the stock drops to $45 to limit downside losses. Which order should be placed?",
    "qZh": "投资者持有现价 $50 的 ABC 股票，希望在股价跌到 $45 时自动触发卖出以限制亏损。应下达哪一种订单？",
    "options": [
      {
        "key": "A",
        "en": "Sell limit at $45",
        "zh": "卖出限价单 $45"
      },
      {
        "key": "B",
        "en": "Buy stop at $45",
        "zh": "买入止损单 $45"
      },
      {
        "key": "C",
        "en": "Buy limit at $45",
        "zh": "买入限价单 $45"
      },
      {
        "key": "D",
        "en": "Sell stop at $45",
        "zh": "卖出止损单 $45 (Sell Stop)"
      }
    ],
    "answer": "D",
    "expEn": "Remember **SLoBS / BLiSS**: Sell Limit & Buy Stop are placed ABOVE current market price; Buy Limit & Sell Stop are placed BELOW current market price. To protect a long position against a drop below $50, place a **Sell Stop** below the market ($45).",
    "expZh": "用经典口诀 **BLiSS / SLoBS**：现价**上方**放 Sell Limit 和 Buy Stop；现价**下方**放 Buy Limit 和 Sell Stop。要在 $50 下方 $45 触发止损卖出，必须下达 **Sell Stop @ $45**。",
    "corePoint": "SLoBS over BLiSS：上方 = Sell Limit / Buy Stop；下方 = Buy Limit / Sell Stop。",
    "tip": "如果误下 Sell Limit @ $45（低于市价 $50），它会**立即以 $50 成交**！"
  },
  {
    "id": "S3-006",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "空头保护 Buy Stop",
    "difficulty": "core",
    "qEn": "A trader who has SOLD SHORT 100 shares of XYZ at $60 wants to protect against a sharp price spike. Which order is placed ABOVE the current market price?",
    "qZh": "一名以 $60 **融券卖空**了 100 股 XYZ 的交易员希望防范股价暴涨。他应在现价**上方**挂什么订单？",
    "options": [
      {
        "key": "A",
        "en": "Sell limit at $50",
        "zh": "卖出限价单 $50"
      },
      {
        "key": "B",
        "en": "Buy limit at $70",
        "zh": "买入限价单 $70"
      },
      {
        "key": "C",
        "en": "Buy stop at $70",
        "zh": "买入止损单 $70 (Buy Stop)"
      },
      {
        "key": "D",
        "en": "Sell stop at $70",
        "zh": "卖出止损单 $70"
      }
    ],
    "answer": "C",
    "expEn": "Short sellers profit when prices fall and face unlimited losses when prices rise. Placing a **Buy Stop** above the market ($70) triggers a market buy order to cover the short if the stock climbs to $70.",
    "expZh": "卖空者怕股价暴涨，因此在现价上方（如 $70）挂 **Buy Stop（买入止损单）**，一旦触及 $70 即触发市价买回平仓止损。",
    "corePoint": "保护多头 = Sell Stop（下方）；保护空头 = Buy Stop（上方）。",
    "tip": "遇到止损单被触发：普通 Stop 单会变成 **Market Order**（保证成交但可能滑点）；Stop-Limit 单会变成 **Limit Order**（保价但不保证成交）。"
  },
  {
    "id": "S3-007",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "GTC 订单与除息调整",
    "difficulty": "tricky",
    "qEn": "A customer enters an open Buy Limit order below the market (GTC - Good-Til-Canceled). On the ex-dividend date for a $1.00 cash dividend, what automatically happens to the order price?",
    "qZh": "客户在现价下方挂了一笔长期有效买单（GTC Buy Limit）。当公司迎来 $1.00 现金分红的除息日（Ex-Date）时，该挂单价格会自动发生什么变化？",
    "options": [
      {
        "key": "A",
        "en": "It is reduced by $1.00 (unless marked DNR — Do Not Reduce)",
        "zh": "自动下调 $1.00（除非客户特别注明 DNR“不调整”）"
      },
      {
        "key": "B",
        "en": "It is increased by $1.00",
        "zh": "自动上调 $1.00"
      },
      {
        "key": "C",
        "en": "It is automatically canceled",
        "zh": "自动撤销"
      },
      {
        "key": "D",
        "en": "It converts into a market order",
        "zh": "自动转为市价单"
      }
    ],
    "answer": "A",
    "expEn": "Remember **OBaLoSS**: Open Buy Limits, Sell Stops, and Sell Stop-Limits placed below the market are automatically reduced by the dividend amount on the ex-dividend date (rounded down to the nearest penny), unless marked DNR. Orders ABOVE the market (Sell Limits, Buy Stops) are NOT adjusted.",
    "expZh": "记住 **OBaLoSS**（现价下方的挂单）：Buy Limit、Sell Stop、Sell Stop-Limit 在除息日自动按股息额**下调**（除非注明 **DNR / Do Not Reduce**）。现价上方的挂单（Sell Limit、Buy Stop）**不调整**！",
    "corePoint": "OBaLoSS：Open Below = Buy Limit / Sell Stop / Sell Stop-Limit 除息自动下调。",
    "tip": "只要记住“现价下面的单会下调，上面的不动”，秒杀全部除息挂单题！"
  },
  {
    "id": "S3-008",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "DNR / FOK / IOC / AON",
    "difficulty": "core",
    "qEn": "Which special order instruction requires immediate execution of the ENTIRE order quantity, or else cancels the entire order?",
    "qZh": "以下哪种特殊订单指令要求**立即**按**全部数量**成交，否则整笔订单立即撤销？",
    "options": [
      {
        "key": "A",
        "en": "Immediate-or-Cancel (IOC)",
        "zh": "立即成交否则取消 (IOC，可部分成交)"
      },
      {
        "key": "B",
        "en": "All-or-None (AON)",
        "zh": "全额或取消 (AON，可等待)"
      },
      {
        "key": "C",
        "en": "Not Held (NH)",
        "zh": "不拘束委托 (NH)"
      },
      {
        "key": "D",
        "en": "Fill-or-Kill (FOK)",
        "zh": "立即全部成交否则取消 (FOK)"
      }
    ],
    "answer": "D",
    "expEn": "FOK (Fill-or-Kill) = All + Immediate (full size immediately, else cancel). AON = All only (can wait). IOC = Immediate only (allows partial fill, cancels remainder).",
    "expZh": "**FOK（Fill-or-Kill）** = **全部 + 立即**；**AON** = 只要全部（不要求立即，可挂着等）；**IOC** = 只要立即（允许部分成交，剩余撤销）。",
    "corePoint": "FOK = Full + Immediate；IOC = Immediate（可部分）；AON = Full（可等待）。",
    "tip": "口诀：“FOK 最狠——要么立刻全杀（Fill），要么全毙（Kill）”！"
  },
  {
    "id": "S3-009",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "保证金 Reg T",
    "difficulty": "high-yield",
    "qEn": "An investor opens a brand-new margin account and buys $20,000 of marginable stock. Under Federal Reserve Regulation T (50%), what is the minimum cash deposit required?",
    "qZh": "投资者新开保证金账户并融资买入 $20,000 可融资股票。根据 Reg T（50%）规定，最低须存入多少现金？",
    "options": [
      {
        "key": "A",
        "en": "$2,000",
        "zh": "$2,000"
      },
      {
        "key": "B",
        "en": "$20,000",
        "zh": "$20,000"
      },
      {
        "key": "C",
        "en": "$10,000",
        "zh": "$10,000"
      },
      {
        "key": "D",
        "en": "$5,000",
        "zh": "$5,000"
      }
    ],
    "answer": "C",
    "expEn": "Reg T initial margin is 50% of the purchase price ($20,000 × 50% = $10,000). Note: the minimum equity requirement to open a margin account is $2,000 (or 100% of purchase if less than $2,000).",
    "expZh": "Reg T 初始保证金比例为 **50%**：$20,000 × 50% = **$10,000**。若购买额不足 $4,000，则按最低门槛 **$2,000**（或购买额不足 $2,000 时付 100%）。",
    "corePoint": "Reg T = 50%；FINRA 最低开户门槛 = $2,000（小额买股取 100% 购买额与 $2,000 的较低者）。",
    "tip": "举个陷阱例：只买 $1,500 股票，需要存多少？不是 $2,000 也不是 $750，而是 **$1,500（100%）**！"
  },
  {
    "id": "S3-010",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "维持保证金",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 4210(c) (ignoring higher house requirements), what are the minimum percentage maintenance margin requirements for a LONG stock position and a SHORT stock position trading at $40 per share?",
    "qZh": "根据 FINRA Rule 4210(c)（不考虑券商更高的内部要求），股价为 **$40/股** 的普通股多头与空头仓位，最低维持保证金比例分别是多少？",
    "options": [
      {
        "key": "A",
        "en": "25% for long; 30% for short",
        "zh": "多头 25%；空头 30%"
      },
      {
        "key": "B",
        "en": "20% for long; 25% for short",
        "zh": "多头 20%；空头 25%"
      },
      {
        "key": "C",
        "en": "50% for long; 50% for short",
        "zh": "多头 50%；空头 50%"
      },
      {
        "key": "D",
        "en": "30% for long; 25% for short",
        "zh": "多头 30%；空头 25%"
      }
    ],
    "answer": "A",
    "expEn": "FINRA minimum maintenance margin is 25% of market value for long equity positions and 30% for short equity positions trading at ≥$5/share (Rule 4210(c) also imposes per-share minimums: for short stocks ≥$5, the greater of $5/share or 30%; for short stocks <$5, the greater of $2.50/share or 100%). House requirements may be higher.",
    "expZh": "FINRA 最低维持保证金：多头 25%，空头 30%（Rule 4210(c) 同时设每股底线：股价 ≥$5 时取每股 $5 与 30% 较大值；<$5 时取每股 $2.50 与 100% 较大值）。券商内部标准可更高。",
    "corePoint": "初始保证金 Reg T = 50%；维持保证金 FINRA = 多 25% / 空 30%。",
    "tip": "记住空头风险更高 → 要求更高（30% > 25%）！"
  },
  {
    "id": "S3-011",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "保证金文件与质押",
    "difficulty": "core",
    "qEn": "Which margin account document allows a broker-dealer to pledge a customer's margined securities as collateral to a bank for a broker loan?",
    "qZh": "在保证金开户文件中，哪一份协议允许券商将客户的融资证券**再质押**给银行以获取券商融资贷款？",
    "options": [
      {
        "key": "A",
        "en": "Loan consent form",
        "zh": "出借同意书 (Loan Consent Form)"
      },
      {
        "key": "B",
        "en": "Hypothecation agreement",
        "zh": "质押协议 (Hypothecation Agreement)"
      },
      {
        "key": "C",
        "en": "Arbitration agreement",
        "zh": "仲裁协议"
      },
      {
        "key": "D",
        "en": "Credit agreement",
        "zh": "信贷协议 (Credit Agreement)"
      }
    ],
    "answer": "B",
    "expEn": "The **Hypothecation Agreement** (mandatory) pledges customer securities to the broker-dealer (and allows rehypothecation to a bank up to 140% of the debit balance). The **Loan Consent Form** (optional!) lets the broker lend shares to short sellers. The **Credit Agreement** (mandatory) discloses loan terms and interest rates.",
    "expZh": "**质押协议（Hypothecation Agreement，必签）**允许券商将客户证券质押给银行融资（最高达借方余额的 140%）。**信贷协议（Credit Agreement，必签）**披露借款利率与条款。**出借同意书（Loan Consent Form，选签！）**允许券商将股票借给他人做空。",
    "corePoint": "必签：Credit + Hypothecation；选签：Loan Consent（同意借券做空）。",
    "tip": "SIE 高频考点：问“哪个保证金文件是 Optional（可选非强制）？”→ **Loan Consent Form**！"
  },
  {
    "id": "S3-012",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "不可融资证券",
    "difficulty": "core",
    "qEn": "Which of the following securities is generally NOT eligible to be purchased on margin (though it may serve as collateral after being held 30 days)?",
    "qZh": "以下哪种证券通常**不能**使用保证金融资购买（但持有满 30 天后可作为担保品）？",
    "options": [
      {
        "key": "A",
        "en": "Open-end mutual fund shares and IPO new issues",
        "zh": "开放式共同基金份额与新股 IPO"
      },
      {
        "key": "B",
        "en": "Closed-end funds",
        "zh": "封闭式基金"
      },
      {
        "key": "C",
        "en": "NYSE-listed blue-chip stock",
        "zh": "纽交所上市蓝筹股"
      },
      {
        "key": "D",
        "en": "Listed ETFs",
        "zh": "上市 ETF"
      }
    ],
    "answer": "A",
    "expEn": "Under Reg T, **new issues (IPOs)** and **open-end mutual fund shares** may NOT be purchased on margin (30-day seasoning rule applies before using them as loan value collateral). Closed-end funds and ETFs CAN be bought on margin.",
    "expZh": "Reg T 禁止融资购买**新发行证券（IPO）**与**开放式共同基金**（必须全额现金购买，持有满 **30 天** 后才可作为融资担保品）。封闭式基金和 ETF 可以直接融资购买。",
    "corePoint": "禁止融资买入：IPO、开放式基金、场外低价粉单股、期权（普通期权买方须全款）。",
    "tip": "记数字：**30 days**（新股与共同基金持有满 30 天才能拿去抵押）！"
  },
  {
    "id": "S3-013",
    "section": 3,
    "topic": "Short Selling",
    "topicZh": "融券卖空规则",
    "difficulty": "high-yield",
    "qEn": "Before executing a short sale of an equity security, what must a broker-dealer satisfy under Regulation SHO?",
    "qZh": "在执行股票融券卖空之前，券商根据 Regulation SHO 必须满足什么条件？",
    "options": [
      {
        "key": "A",
        "en": "Locate the shares to be borrowed (reasonable grounds to believe the stock can be borrowed and delivered)",
        "zh": "落实券源定位（Locate requirement：有合理理由相信能借到并交割股票）"
      },
      {
        "key": "B",
        "en": "Wait until the market closes",
        "zh": "等待收盘后再下单"
      },
      {
        "key": "C",
        "en": "Obtain SEC pre-approval for every trade",
        "zh": "逐笔获取 SEC 事先批准"
      },
      {
        "key": "D",
        "en": "Notify the company's CEO",
        "zh": "通知上市公司的 CEO"
      }
    ],
    "answer": "A",
    "expEn": "Regulation SHO's 'locate' rule requires broker-dealers to locate borrowable shares before entering a short sale—preventing 'naked short selling' and fails-to-deliver.",
    "expZh": "Regulation SHO 的“券源定位（Locate）”要求券商在卖空前确认有可借证券，以杜绝裸卖空（Naked Short Selling）和交割失败。",
    "corePoint": "Reg SHO = 卖空前必须 Locate（防裸卖空）；所有卖空订单须标记“Short”。",
    "tip": "卖空风险提示：空头最大亏损理论**无限**；且卖空期间公司派发的**现金股息**须由卖空者自己掏腰包赔付给借出股票的原股东！"
  },
  {
    "id": "S3-014",
    "section": 3,
    "topic": "Short Selling",
    "topicZh": "卖空与股息",
    "difficulty": "tricky",
    "qEn": "An investor is short 100 shares of ABC when the stock goes ex-dividend for a $1.00 cash dividend. Who is responsible for paying the dividend to the lender of the shares?",
    "qZh": "投资者融券卖空了 100 股 ABC，恰逢公司除息每股派发 $1.00 现金股息。谁负责向出借股票的原股东支付这 $100 股息？",
    "options": [
      {
        "key": "A",
        "en": "The short seller must pay the $100 ('payment in lieu of dividend') to the lender",
        "zh": "卖空者必须自掏腰包向出借方支付 $100（股息补偿款）"
      },
      {
        "key": "B",
        "en": "Nobody; the lender forfeits the dividend",
        "zh": "无人支付，出借方放弃股息"
      },
      {
        "key": "C",
        "en": "The broker-dealer absorbs the dividend",
        "zh": "券商自行承担"
      },
      {
        "key": "D",
        "en": "ABC Corporation pays both the new buyer and the lender",
        "zh": "ABC 公司同时向新买家和出借方各付一次"
      }
    ],
    "answer": "A",
    "expEn": "A corporation pays a dividend only once (to the new buyer on record). Therefore, the short seller owes a 'payment in lieu of dividend' ($100) to the investor from whom the shares were borrowed.",
    "expZh": "公司只会向最新的在册股东派发**一次**股息，因此卖空者必须向借出股票的原股东支付 **$100 等额股息补偿（Payment in lieu of dividend）**。",
    "corePoint": "Short Seller 必须向股票出借人补付股息！",
    "tip": "记住：卖空不仅怕暴涨、还要付融券利息、还要赔股息！"
  },
  {
    "id": "S3-015",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "保证金账户年龄与权限",
    "difficulty": "core",
    "qEn": "Which type of account is strictly PROHIBITED from using margin borrowing?",
    "qZh": "以下哪一类账户**严格禁止**使用保证金（Margin）融资交易？",
    "options": [
      {
        "key": "A",
        "en": "Individual taxable account",
        "zh": "个人应税账户"
      },
      {
        "key": "B",
        "en": "Corporate brokerage account",
        "zh": "公司证券账户"
      },
      {
        "key": "C",
        "en": "Joint Tenants with Right of Survivorship (JTWROS)",
        "zh": "生存者继承联名账户 (JTWROS)"
      },
      {
        "key": "D",
        "en": "UGMA / UTMA custodial accounts for minors and most IRAs",
        "zh": "未成年人托管账户 (UGMA/UTMA) 及大多数 IRA"
      }
    ],
    "answer": "D",
    "expEn": "Custodial accounts (UGMA/UTMA) and IRAs may NOT trade on margin (no borrowing, no short selling, no uncovered options). Limited margin IRAs may exist only to avoid cash-account freeriding violations, not for borrowing.",
    "expZh": "未成年人托管账户（UGMA/UTMA）与传统/Roth IRA 原则上**禁止融资融券和裸卖期权**（部分 IRA 仅允许“有限保证金”以方便无延迟交易，不可借钱买股）。",
    "corePoint": "UGMA/UTMA 禁令：禁 Margin、禁 Short、禁高风险期权、禁与托管人资产混同。",
    "tip": "此外记住：UGMA/UTMA 资产**不可撤销（Irrevocable）**地归未成年人所有，成年后（18/21 岁，视州而定）必须移交给本人！"
  },
  {
    "id": "S3-016",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "新开户必收信息",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 4512 (Know Your Customer / New Account Form), which of the following is REQUIRED to open a new individual cash brokerage account?",
    "qZh": "根据 FINRA Rule 4512，开立新的个人现金证券账户时，以下哪一项是**必填项**？",
    "options": [
      {
        "key": "A",
        "en": "Client's high school GPA and favorite sports team",
        "zh": "客户高中 GPA 与喜爱的球队"
      },
      {
        "key": "B",
        "en": "Client's name, address, date of birth, tax ID/SSN, and whether associated with another FINRA firm",
        "zh": "客户姓名、住址、出生日期、税号/SSN，以及是否受雇于其他 FINRA 会员券商"
      },
      {
        "key": "C",
        "en": "Customer's signature on the cash account form (mandatory before first trade)",
        "zh": "客户在现金账户开户表上的亲笔签名（首笔交易前强制要求）"
      },
      {
        "key": "D",
        "en": "Full copy of client's last 10 tax returns",
        "zh": "过去 10 年的完整报税单"
      }
    ],
    "answer": "B",
    "expEn": "To open a cash account, FINRA requires name, residential address (NOT just a P.O. Box), DOB (must be legal age), SSN/TIN, and affiliation status—plus a **principal's approval** signature. Notably, the **customer's signature is NOT required** to open a cash account (it IS required for margin and options accounts!).",
    "expZh": "开立现金账户必收：姓名、真实居住地址（不能仅填邮箱信箱 P.O. Box）、出生日期、SSN/税号、以及是否关联 FINRA 会员，且必须有**分支主管（Principal）签字批准**。注意：**现金账户开户不强制要求客户签字**（但**保证金与期权账户必须客户签字**）！",
    "corePoint": "新开户必签 = Principal（主管）；客户签字：Cash 可不签，Margin/Options/Discretionary 必签！",
    "tip": "极高频考点！且券商须每 **36 个月** 向客户核对更新一次账户资料。"
  },
  {
    "id": "S3-017",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "联名账户 JTWROS vs TIC",
    "difficulty": "high-yield",
    "qEn": "Two business partners open a joint account as Tenants in Common (TIC) with 70% / 30% ownership. If the 70% partner passes away, what happens to their share of the account?",
    "qZh": "两位商业伙伴以按份共有联名账户（TIC）持股，比例为 70% / 30%。如果占 70% 的合伙人去世，其份额会怎样处理？",
    "options": [
      {
        "key": "A",
        "en": "It is seized by FINRA",
        "zh": "由 FINRA 没收"
      },
      {
        "key": "B",
        "en": "It passes to the deceased partner's estate",
        "zh": "归入已故合伙人的遗产（Estate）"
      },
      {
        "key": "C",
        "en": "It automatically transfers to the surviving 30% partner",
        "zh": "自动转移给在世的 30% 合伙人"
      },
      {
        "key": "D",
        "en": "It is split 50/50 between the broker and the survivor",
        "zh": "由券商与在世合伙人平分"
      }
    ],
    "answer": "B",
    "expEn": "In **Tenants in Common (TIC)**, ownership percentages can be unequal, and upon death the deceased's share goes to their **estate**. In **JTWROS (Joint Tenants with Right of Survivorship)**, ownership is equal (undivided) and the deceased's share automatically passes to the surviving owner(s).",
    "expZh": "**TIC（按份共有）**：持股比例可以**不等**，一方去世其份额归其**遗产（Estate）**（适合商业伙伴）。**JTWROS（生存者继承）**：权益**不可分割均等**，一方去世自动归**在世联名方**（适合夫妻）。",
    "corePoint": "TIC = 可不等比例 + 去世进 Estate；JTWROS = 均等 + 去世归 Survivor。",
    "tip": "共同点：两种联名账户下，**任何一方都可以单独下单**，但开出的支票必须**写上所有联名持有人姓名**！"
  },
  {
    "id": "S3-018",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "授权委托 POA",
    "difficulty": "high-yield",
    "qEn": "A customer wants to grant a trusted friend limited authority to buy and sell securities in their account, but NOT withdraw cash or securities. What document is required?",
    "qZh": "客户希望授权一位信赖的朋友代其买卖股票，但**无权提取现金或转出证券**。需要签署哪一份文件？",
    "options": [
      {
        "key": "A",
        "en": "Form U4",
        "zh": "Form U4"
      },
      {
        "key": "B",
        "en": "Full Power of Attorney (Full POA)",
        "zh": "全权授权书 (Full POA)"
      },
      {
        "key": "C",
        "en": "Limited Power of Attorney (Limited POA)",
        "zh": "有限授权书 (Limited POA)"
      },
      {
        "key": "D",
        "en": "Letter of Intent (LOI)",
        "zh": "投资意向书 (LOI)"
      }
    ],
    "answer": "C",
    "expEn": "A **Limited POA** grants trading authority only (no withdrawals). A **Full POA** allows BOTH trading AND withdrawing funds/securities. Both terminate automatically upon the account holder's death (unless Durable POA continues during **incapacity**—still ends at death!).",
    "expZh": "**有限授权（Limited POA）**仅允许代为交易（不能提现转券）；**全权授权（Full POA）**允许交易及提现转券。无论哪种 POA（包括**持久授权 Durable POA**），一旦账户持有人**去世**都会立即失效！",
    "corePoint": "Limited = 仅交易；Full = 交易 + 提现；Durable = 失能时仍有效；**任何 POA 去世必失效**。",
    "tip": "常见陷阱：“Durable POA 在客户去世后继续有效吗？”**错！** 只有失能（Incapacitated）继续有效，去世仍须按遗嘱/遗产处理！"
  },
  {
    "id": "S3-019",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "全权委托账户 Discretionary",
    "difficulty": "high-yield",
    "qEn": "What three elements (the '3 As') require written discretionary authorization before a registered representative may execute trades without consulting the client first?",
    "qZh": "注册代表在未事先联系客户的情况下，只要自行决定“3 个 A”中的**任意一项**，就必须事先获得客户的书面全权委托授权。这 3 个 A 是？",
    "options": [
      {
        "key": "A",
        "en": "Account number, Address, and Age",
        "zh": "账号、地址、年龄"
      },
      {
        "key": "B",
        "en": "Asset (security), Action (buy/sell), and Amount (quantity)",
        "zh": "标的（Asset）、方向（Action）、数量（Amount）"
      },
      {
        "key": "C",
        "en": "Amount, Ask price, and Approval",
        "zh": "数量、卖价、审批"
      },
      {
        "key": "D",
        "en": "Time and Price only",
        "zh": "仅限时间与价格"
      }
    ],
    "answer": "B",
    "expEn": "Choosing **Asset** (which stock), **Action** (buy or sell), or **Amount** (how many shares) requires written **discretionary authorization** AND written principal approval. Choosing **Price** and/or **Time** alone is NOT discretionary ('time and price discretion' lasts only the current day!).",
    "expZh": "自行决定**标的（Asset）**、**买卖方向（Action）**或**数量（Amount）**中的任何一项，即构成全权委托（Discretionary），必须有客户书面授权和主管审批！若仅由代表决定**时间（Time）与价格（Price）**，则**不算**全权委托（但仅限当日有效）。",
    "corePoint": "3A = 全权委托（须书面）；Time & Price = 非全权（仅当日有效）。",
    "tip": "记住：客户说“帮我按合适价格买 100 股苹果，今天什么时候买你定”→ **不算 Discretionary**！"
  },
  {
    "id": "S3-020",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "IRA 退休账户对比",
    "difficulty": "high-yield",
    "qEn": "Which of the following statements correctly compares a Traditional IRA and a Roth IRA?",
    "qZh": "以下哪项正确对比了传统 IRA（Traditional IRA）与罗斯 IRA（Roth IRA）？",
    "options": [
      {
        "key": "A",
        "en": "For someone born 1951–1959, Traditional IRA RMDs start at age 73 (age 75 for born 1960+); Roth IRA has NO RMDs during the original owner's lifetime",
        "zh": "1951–1959 年出生者的传统 IRA 自 73 岁起有 RMD（1960 年及以后出生为 75 岁）；Roth IRA 在原持有人生前无 RMD"
      },
      {
        "key": "B",
        "en": "Traditional IRA has tax-free withdrawals; Roth IRA has tax-deductible contributions",
        "zh": "传统 IRA 提取免税；Roth IRA 供款抵税"
      },
      {
        "key": "C",
        "en": "Only corporate employees may open an IRA",
        "zh": "仅公司雇员可开立 IRA"
      },
      {
        "key": "D",
        "en": "Both allow unlimited annual contributions with no earned income requirement",
        "zh": "两者均无供款上限且无需劳动收入"
      }
    ],
    "answer": "A",
    "expEn": "Traditional IRAs offer tax-deferred growth, possible tax-deductible contributions, taxable withdrawals, and RMDs starting at age 73 for individuals born 1951–1959 (age 75 for those born in 1960 or later under SECURE 2.0 / IRS Notice 2024-33). Roth IRAs use after-tax contributions, grow tax-free, offer tax-free qualified withdrawals (5-year rule + age 59½), and have no RMDs for the original owner.",
    "expZh": "传统 IRA：税前/可抵扣供款、延税增长、取出按普通所得税计税、1951–1959 年出生者 73 岁起强制 RMD（1960 年及以后出生者为 75 岁）。Roth IRA：税后供款、免税增长、合格取出全免税、原持有人生前无 RMD。",
    "corePoint": "供款前提 = 劳动收入（Earned Income）；59½ 前早取罚 10%；RMD = 73 岁（1951–1959）/ 75 岁（1960+）。",
    "tip": "记住陷阱：一个只靠投资收股息的退休老人，能不能往 IRA 供款？**不能！** 因为没有 Earned Income！"
  },
  {
    "id": "S3-021",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "IRA 提前取款豁免",
    "difficulty": "core",
    "qEn": "Which of the following early withdrawals (prior to age 59½) from a Traditional IRA is EXEMPT from the 10% IRS early-withdrawal penalty?",
    "qZh": "以下哪一种在 59½ 岁前从传统 IRA 提前取款的情形，可以**免除 10% 的 IRS 提前取款罚金**？",
    "options": [
      {
        "key": "A",
        "en": "Paying off credit card bills from shopping",
        "zh": "偿还购物信用卡账单"
      },
      {
        "key": "B",
        "en": "Funding a regular brokerage stock account",
        "zh": "转入普通股票账户炒股"
      },
      {
        "key": "C",
        "en": "Buying a luxury vacation boat",
        "zh": "购买豪华游艇度假"
      },
      {
        "key": "D",
        "en": "Up to $10,000 for a qualified first-time home purchase or qualified higher education expenses",
        "zh": "最高 $10,000 用于首次购房，或用于合格高等教育支出"
      }
    ],
    "answer": "D",
    "expEn": "Penalty exceptions (income tax still applies on Traditional IRAs!): death, permanent disability, qualified higher education, first-time home purchase (up to $10,000 lifetime), certain unreimbursed medical expenses, and health insurance premiums while unemployed.",
    "expZh": "免除 **10% 罚金**（传统 IRA 仍需交普通所得税！）的常见例外：身故、永久残障、合格高等教育费用、**首次购房（终身限 $10,000）**、超额医疗费、失业期间医保保费。",
    "corePoint": "豁免只免 **10% 罚金**，传统 IRA 取款仍须缴纳普通所得税！",
    "tip": "注意：60 天内完成一次 IRA 转存（Rollover）免税免罚，且每人每 12 个月仅限 1 次间接 Rollover。"
  },
  {
    "id": "S3-022",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "对账单发送频率",
    "difficulty": "high-yield",
    "qEn": "How often must a broker-dealer send account statements to a customer who holds securities in an account with NO trading activity during the quarter?",
    "qZh": "对于账户内持有证券但本季度**没有任何交易活动**的客户，券商至少须多久发送一次对账单（Account Statement）？",
    "options": [
      {
        "key": "A",
        "en": "Annually",
        "zh": "每年一次"
      },
      {
        "key": "B",
        "en": "Weekly",
        "zh": "每周"
      },
      {
        "key": "C",
        "en": "Monthly",
        "zh": "每月"
      },
      {
        "key": "D",
        "en": "Quarterly",
        "zh": "每季度至少一次"
      }
    ],
    "answer": "D",
    "expEn": "FINRA Rule 2231 requires **quarterly** statements at minimum for inactive accounts holding assets, and **monthly** statements for any month with account activity (or penny stock holdings).",
    "expZh": "FINRA Rule 2231 规定：有交易活动（或持有低价股 Penny Stock）的月份必须**每月**寄送对账单；无交易活动但有持仓的账户至少**每季度**寄送一次。",
    "corePoint": "无交易 = Quarterly（每季）；有交易或 Penny Stock = Monthly（每月）；Trade Confirmation = 不晚于交收日（T+1）发送。",
    "tip": "极易混淆的两个文件：确认单（Confirmation）针对**单笔成交**（T+1 前发出）；对账单（Statement）是**账户总表**（月/季）。"
  },
  {
    "id": "S3-023",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "可信联系人 Trusted Contact",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 4512 & Rule 2165, what is the purpose of asking a retail customer to designate a 'Trusted Contact Person'?",
    "qZh": "根据 FINRA Rule 4512 与 Rule 2165，要求零售客户填写“可信联系人（Trusted Contact Person）”的目的是什么？",
    "options": [
      {
        "key": "A",
        "en": "To allow the trusted contact to place buy and sell orders in the account",
        "zh": "允许可信联系人代为买卖股票"
      },
      {
        "key": "B",
        "en": "To pay the customer's margin calls",
        "zh": "替客户补足保证金追缴"
      },
      {
        "key": "C",
        "en": "To automatically inherit the account upon death",
        "zh": "在客户去世后自动继承账户资产"
      },
      {
        "key": "D",
        "en": "To serve as a resource to address possible financial exploitation, confirm contact info, health status, or legal representative identity",
        "zh": "在疑似发生金融诈骗/剥削时用于核实情况、确认联系方式、健康状况或法定代理人身份"
      }
    ],
    "answer": "D",
    "expEn": "A Trusted Contact Person (must be age 18+) is NOT a POA and CANNOT trade or withdraw funds. The firm makes a reasonable effort to obtain one (customer may decline). Under Rule 2165, firms may place a temporary hold on disbursements for up to 15 business days (extendable) if senior (65+) exploitation is suspected.",
    "expZh": "可信联系人（须满 18 岁）**没有**交易权、提现权或继承权！客户也可拒绝提供（券商只需尽合理努力询问）。在怀疑 65 岁以上老人遭遇金融诈骗时，根据 **Rule 2165** 券商可**临时冻结出金最多 15 个营业日**（必要时可再延长）。",
    "corePoint": "Trusted Contact ≠ POA；Rule 2165 临时冻结：先 15 个营业日（可再延 10/30 个营业日）。",
    "tip": "选项说“Trusted contact can trade/withdraw”直接判错！"
  },
  {
    "id": "S3-024",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "账户转户 ACATS",
    "difficulty": "core",
    "qEn": "Under FINRA Rule 11870 (ACATS), once a receiving broker-dealer submits a customer account transfer request, how quickly must the carrying firm validate and complete the transfer?",
    "qZh": "根据 FINRA Rule 11870（ACATS 自动化转户系统），接收券商发起客户转户请求后，原托管券商须在多长时间内验证并完成转户？",
    "options": [
      {
        "key": "A",
        "en": "90 calendar days total",
        "zh": "总计 90 个自然日"
      },
      {
        "key": "B",
        "en": "1 business day to validate; 3 business days to complete",
        "zh": "1 个营业日验证；3 个营业日完成"
      },
      {
        "key": "C",
        "en": "5 business days to validate; 15 business days to complete",
        "zh": "5 个营业日验证；15 个营业日完成"
      },
      {
        "key": "D",
        "en": "30 calendar days total",
        "zh": "总计 30 个自然日"
      }
    ],
    "answer": "B",
    "expEn": "ACATS timelines: the carrying firm has **1 business day** to validate (or take exception to) the transfer instruction, and **3 business days** following validation to complete the transfer of assets.",
    "expZh": "ACATS 标准时限：**1 个营业日**完成验证（或提出异议），验证后 **3 个营业日**内完成资产划转。",
    "corePoint": "ACATS = 1 天验证 + 3 天完成（均指营业日 Business Days）。",
    "tip": "记忆口诀：“**1 验 3 转**”。"
  },
  {
    "id": "S3-025",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "客户隐私 Reg S-P",
    "difficulty": "core",
    "qEn": "Under SEC Regulation S-P, when must a broker-dealer deliver its privacy notice to a customer, and what right must it offer?",
    "qZh": "根据 SEC Regulation S-P，券商何时必须向客户交付隐私政策通知，且必须提供哪项权利？",
    "options": [
      {
        "key": "A",
        "en": "Never, since customer info is public record",
        "zh": "无需交付，因为客户资料是公开记录"
      },
      {
        "key": "B",
        "en": "Only upon customer death",
        "zh": "仅在客户去世时"
      },
      {
        "key": "C",
        "en": "At account opening (and annually if practices change/sharing occurs), offering an 'opt-out' right before sharing nonpublic info with non-affiliated third parties",
        "zh": "开户时交付（符合条件时每年更新），并在向非关联第三方共享非公开信息前提供“选择退出（Opt-Out）”权"
      },
      {
        "key": "D",
        "en": "Firms may freely sell SSNs without notifying customers",
        "zh": "券商可自由出售客户 SSN 而无需通知"
      }
    ],
    "answer": "C",
    "expEn": "Reg S-P protects customers' nonpublic personal information (NPI). Firms must deliver an initial privacy notice at account opening and give customers a reasonable opportunity to **opt out** before sharing NPI with non-affiliated third parties.",
    "expZh": "Reg S-P 保护客户的非公开个人信息（NPI）。券商必须在开户时提供隐私声明，并在向**非关联第三方**披露信息前给予客户**选择退出（Opt-Out）**的权利。",
    "corePoint": "Reg S-P = 保护 NPI + Opt-Out（选择退出权）。",
    "tip": "记住：如果是**监管机构（SEC/FINRA/IRS）**或法院传票调取信息，不需要客户 Opt-Out！"
  },
  {
    "id": "S3-026",
    "section": 3,
    "topic": "Suitability & Reg BI",
    "topicZh": "最佳利益规则 Reg BI",
    "difficulty": "high-yield",
    "qEn": "Under SEC Regulation Best Interest (Reg BI), what standard applies when a broker-dealer makes a recommendation to a retail customer?",
    "qZh": "根据 SEC《最佳利益规则》（Reg BI），券商向零售客户提供投资建议时须遵守哪一项标准？",
    "options": [
      {
        "key": "A",
        "en": "Recommend only proprietary firm products",
        "zh": "仅推荐公司自有产品"
      },
      {
        "key": "B",
        "en": "Guarantee positive annual returns",
        "zh": "保证每年取得正收益"
      },
      {
        "key": "C",
        "en": "Act in the retail customer's best interest without placing the firm's or rep's financial interest ahead of the customer's",
        "zh": "以零售客户的最佳利益行事，不得将券商或自身的财务利益置于客户之上"
      },
      {
        "key": "D",
        "en": "Place the broker-dealer's commission revenue first",
        "zh": "优先考虑券商佣金收入"
      }
    ],
    "answer": "C",
    "expEn": "Reg BI (supported by **Form CRS**, Customer Relationship Summary) requires broker-dealers to act in the retail customer's best interest across four obligations: Disclosure, Care, Conflict of Interest, and Compliance.",
    "expZh": "Reg BI（配套向零售客户交付 **Form CRS** 客户关系摘要）要求券商履行披露、审慎、利益冲突管理与合规四大义务，**不得将自身或券商利益置于客户之上**。",
    "corePoint": "Reg BI 适用对象 = Retail Customers；配套文件 = Form CRS（不超过 2-4 页）。",
    "tip": "区分：FINRA Suitability 三大支柱为 Reasonable-Basis（产品合理）、Customer-Specific（匹配客户）、Quantitative（交易频率合理，防 Churning）。"
  },
  {
    "id": "S3-027",
    "section": 3,
    "topic": "Suitability & Reg BI",
    "topicZh": "定量适当性与过度交易",
    "difficulty": "core",
    "qEn": "A representative has discretionary control over a conservative retiree's account and executes 40 stock trades per month generating $18,000 in commissions while the account balance drops. This violates:",
    "qZh": "一名拥有全权委托权的代表每月在保守型退休客户的账户中频繁交易 40 次，赚取 $18,000 佣金，而账户余额却不断缩水。这违反了：",
    "options": [
      {
        "key": "A",
        "en": "The Trust Indenture Act",
        "zh": "《1939 年信托契约法》"
      },
      {
        "key": "B",
        "en": "Rule 144",
        "zh": "Rule 144"
      },
      {
        "key": "C",
        "en": "Regulation S-P",
        "zh": "Reg S-P"
      },
      {
        "key": "D",
        "en": "Quantitative suitability (prohibition against churning / excessive trading)",
        "zh": "定量适当性（禁止过度交易 / Churning）"
      }
    ],
    "answer": "D",
    "expEn": "Churning is excessive trading in a customer's account primarily to generate commissions. For non-Reg BI / institutional contexts it violates Quantitative Suitability (FINRA Rule 2111); for retail customer recommendations covered by Reg BI, Rule 2111.08 excludes dual application and Reg BI's Care Obligation governs instead.",
    "expZh": "以赚取佣金为主要目的在客户账户中过度交易称为 Churning。注：依据 Rule 2111.08，对适用 Reg BI 的零售客户同一建议，不再同时适用 2111，而由 Reg BI（Care Obligation）管辖；非 Reg BI 场景则适用定量适当性（Rule 2111）。",
    "corePoint": "Churning 认定两大要素：控制权（Control）+ 过度交易（Excessive Trading，衡量换手率/成本权益比）。",
    "tip": "记住：即使没有正式签 Discretionary，只要客户盲信代表“听你的”，也算具备事实控制权（De Facto Control）！"
  },
  {
    "id": "S3-028",
    "section": 3,
    "topic": "Suitability & Reg BI",
    "topicZh": "投资目标与产品匹配",
    "difficulty": "core",
    "qEn": "A 68-year-old retiree in a low tax bracket needs steady current income and preservation of principal. Which investment is MOST suitable?",
    "qZh": "一位处于低税率档位的 68 岁退休老人需要稳定的当期收入和本金保值。以下哪种投资最合适？",
    "options": [
      {
        "key": "A",
        "en": "Short-to-intermediate-term investment-grade corporate/Treasury bond fund",
        "zh": "中短期投资级公司债/国债基金"
      },
      {
        "key": "B",
        "en": "Non-traded oil and gas DPP",
        "zh": "非上市油气 DPP"
      },
      {
        "key": "C",
        "en": "3x leveraged Nasdaq ETF",
        "zh": "3 倍做多纳斯达克杠杆 ETF"
      },
      {
        "key": "D",
        "en": "Tax-free municipal bond fund",
        "zh": "免税市政债基金"
      }
    ],
    "answer": "A",
    "expEn": "Low tax bracket investors do NOT benefit from tax-exempt munis (which yield less). Investment-grade short/intermediate bonds provide steady income and strong principal protection without excessive volatility or illiquidity.",
    "expZh": "低税率客户买免税市政债很不划算（名义收益率偏低），而杠杆 ETF 和非上市 DPP 风险/流动性极差。**中短期投资级债券/国债基金**最契合“稳健收入 + 保本”。",
    "corePoint": "低税率 = 不推荐市政债；高税率 = 可推荐市政债；老人/退休 = 不推荐长期高退保费年金或高风险产品。",
    "tip": "做适当性题先看 **税率、年龄、流动性、目标** 四个关键词！"
  },
  {
    "id": "S3-029",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "客户财务档案信息",
    "difficulty": "core",
    "qEn": "Which factor is considered a 'non-financial' consideration when determining investment suitability for a customer?",
    "qZh": "在评估客户投资适当性时，以下哪一项属于**非财务（Non-Financial）**考量因素？",
    "options": [
      {
        "key": "A",
        "en": "Investment experience, risk tolerance, age, and time horizon",
        "zh": "投资经验、风险承受能力、年龄与投资期限"
      },
      {
        "key": "B",
        "en": "Tax bracket",
        "zh": "边际税率档位"
      },
      {
        "key": "C",
        "en": "Liquid assets available",
        "zh": "可变现流动资产"
      },
      {
        "key": "D",
        "en": "Annual income and net worth",
        "zh": "年收入与净资产"
      }
    ],
    "answer": "A",
    "expEn": "Financial factors involve dollar/quantitative metrics (income, net worth, tax status, liquid net worth). Non-financial factors involve qualitative/personal metrics (risk tolerance, experience, age, goals, marital status, dependents, time horizon).",
    "expZh": "财务因素是可量化的金钱指标（收入、净资产、流动净资产、税率）；**非财务因素**是定性与个人背景（年龄、风险偏好、投资经验、投资期限、家庭状况等）。",
    "corePoint": "Financial = 钱（Income/Net worth/Tax）；Non-financial = 人（Age/Risk/Experience/Horizon）。",
    "tip": "一眼区分法：带“美元金额或税率”的都是 Financial，其它都是 Non-Financial！"
  },
  {
    "id": "S3-030",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "持有邮件 Hold Mail",
    "difficulty": "core",
    "qEn": "Under FINRA rules, if a customer travels abroad and asks the broker-dealer to hold their mail (statements/confirmations), what is the firm permitted to do?",
    "qZh": "根据 FINRA 规则，客户出国旅行期间要求券商暂存邮寄对账单和确认单（Hold Mail），券商应当如何合规处理？",
    "options": [
      {
        "key": "A",
        "en": "Hold mail only upon WRITTEN customer instruction stating the time period, generally limited (no more than 3 months without acceptable reason)",
        "zh": "须凭客户书面指示及明确期限暂存，通常不得超过 3 个月（无合理理由不可无限延期）"
      },
      {
        "key": "B",
        "en": "Mail them to the registered representative's home address",
        "zh": "寄送到注册代表的家庭住址"
      },
      {
        "key": "C",
        "en": "Hold the mail indefinitely upon verbal request",
        "zh": "凭口头要求无限期暂存"
      },
      {
        "key": "D",
        "en": "Throw away the statements after 30 days",
        "zh": "30 天后直接销毁"
      }
    ],
    "answer": "A",
    "expEn": "FINRA Rule 3150 requires a customer's **written** instruction specifying the time period for holding mail. Periods longer than 3 months require an acceptable reason (convenience alone is not enough), and the firm must verify at reasonable intervals that instructions remain valid.",
    "expZh": "FINRA Rule 3150 规定：暂存邮件必须有客户的**书面指示**并写明期限；超过 **3 个月**须有合理正当理由（不能仅图方便），且券商严禁将客户账单寄往代表个人地址或邮箱！",
    "corePoint": "Hold Mail = 书面指示 + ≤3 个月；严禁寄到代表地址！",
    "tip": "原因：防止不良代表拦截客户对账单以掩盖挪用资金或私自交易（Unauthorized Trading）！"
  },
  {
    "id": "S3-031",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "抢跑交易 Front-Running",
    "difficulty": "high-yield",
    "qEn": "A broker-dealer learns that a large mutual fund is about to buy 1,000,000 shares of XYZ stock. Before executing the client's block order, the firm buys 10,000 shares of XYZ for its proprietary account. This is illegal:",
    "qZh": "券商得知一家大型共同基金即将买入 100 万股 XYZ 股票。在替客户执行这笔大单之前，券商抢先为自营账户买入 1 万股 XYZ。这种违法行为称作：",
    "options": [
      {
        "key": "A",
        "en": "Front-running",
        "zh": "抢跑交易 (Front-Running)"
      },
      {
        "key": "B",
        "en": "Churning",
        "zh": "过度交易 (Churning)"
      },
      {
        "key": "C",
        "en": "Freeriding",
        "zh": "空手套白狼 (Freeriding)"
      },
      {
        "key": "D",
        "en": "Wash trading",
        "zh": "对倒交易 (Wash Trading)"
      }
    ],
    "answer": "A",
    "expEn": "Front-running (FINRA Rule 5270) is trading ahead of an imminent, market-moving customer block order to profit from the expected price move caused by that customer order.",
    "expZh": "抢跑交易（**Front-Running**，FINRA Rule 5270）是指在已知客户即将下达足以影响股价的大额订单时，抢在客户成交前提前交易获利。",
    "corePoint": "Front-Running = 在客户**大单之前**抢先交易（无论自营或员工个人账户）。",
    "tip": "区分：若券商在“看多研究报告发布前”先买股，叫 **Trading Ahead of Research**，同样违规！"
  },
  {
    "id": "S3-032",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "内幕交易 Insider Trading",
    "difficulty": "high-yield",
    "qEn": "Which of the following elements defines illegal insider trading under SEC Rule 10b-5?",
    "qZh": "根据 SEC Rule 10b-5，构成非法内幕交易（Insider Trading）的核心要素是什么？",
    "options": [
      {
        "key": "A",
        "en": "Trading (or tipping others) while aware of material, nonpublic information in breach of a fiduciary duty",
        "zh": "在违反信义义务的前提下，利用重大非公开信息（MNPI）进行交易或泄密给他人"
      },
      {
        "key": "B",
        "en": "Only applies to corporate CEOs, never to friends or relatives",
        "zh": "仅适用于公司 CEO，从不适用于亲友"
      },
      {
        "key": "C",
        "en": "Buying stock just before a dividend announcement using technical charts",
        "zh": "通过技术图表在分红公告前买入"
      },
      {
        "key": "D",
        "en": "Trading solely based on publicly available SEC 10-K reports",
        "zh": "仅依据公开的 SEC 10-K 年报进行交易"
      }
    ],
    "answer": "A",
    "expEn": "Under Rule 10b-5, illegal insider trading involves **material, nonpublic information (MNPI)** combined with trading or tipping. Both the **tipper** AND the **tippee** are liable! Civil penalties can reach **3x** the profit gained or loss avoided (treble damages).",
    "expZh": "非法内幕交易须利用**重大非公开信息（MNPI）**进行交易或泄露（Tipping）。**泄密者（Tipper）与受密者（Tippee）均承担法律责任**！民事罚款最高可达获利或规避亏损金额的 **3 倍（Treble Damages）**。",
    "corePoint": "MNPI + 泄密/交易 → Tipper & Tippee 同罪；民事罚款高达 **3 倍**。",
    "tip": "注意：只要听到未公开重大消息（如即将并购）且知其来源不当，哪怕你只是“出租车司机或朋友”（Tippee），也不能买卖！"
  },
  {
    "id": "S3-033",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "市场操纵 对倒与尾盘",
    "difficulty": "core",
    "qEn": "Executing fictitious buy and sell trades between two cooperating accounts to create the false appearance of heavy trading volume is known as:",
    "qZh": "两个相互配合的账户之间进行虚假买卖以制造交易量活跃的假象，这种市场操纵行为称为：",
    "options": [
      {
        "key": "A",
        "en": "Short covering",
        "zh": "空头回补"
      },
      {
        "key": "B",
        "en": "Arbitrage",
        "zh": "套利交易"
      },
      {
        "key": "C",
        "en": "Matched orders / Wash sales (Painting the tape)",
        "zh": "对倒 / 洗盘操纵（画线操纵 Painting the Tape）"
      },
      {
        "key": "D",
        "en": "Dollar-cost averaging",
        "zh": "定投"
      }
    ],
    "answer": "C",
    "expEn": "Creating misleading appearances of active trading (no genuine change in beneficial ownership) via wash sales or matched orders ('painting the tape') is illegal market manipulation under the 1934 Act.",
    "expZh": "通过虚假对倒（Wash Sale / Matched Orders）制造活跃成交量假象（画线操纵 Painting the Tape），无实际所有权变更，违反 1934 年证券交易法。",
    "corePoint": "Wash Sale = 自己买自己卖；Matched Orders = 串通别人互买互卖；Marking the Close = 尾盘偷袭改收盘价。",
    "tip": "考试还常问 **Information Barrier（信息隔离墙 / Chinese Wall）**：用于隔离**投行部（IB）**与**研究/交易部**，防内幕信息泄露！"
  },
  {
    "id": "S3-034",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "保证收益与风险共担",
    "difficulty": "high-yield",
    "qEn": "A registered representative tells a hesitant client: 'Buy this stock now—if it drops, I promise to reimburse you out of my own pocket.' Is this permitted?",
    "qZh": "一名注册代表对犹豫的客户说：“现在就买这只股——如果跌了，我承诺自掏腰包赔给你。”这是否合规？",
    "options": [
      {
        "key": "A",
        "en": "Yes, if the client is a close friend",
        "zh": "合规，只要客户是好朋友"
      },
      {
        "key": "B",
        "en": "No—guaranteeing against loss or promising specific performance is strictly prohibited",
        "zh": "违规——严禁向客户承诺保本、免亏或保证收益"
      },
      {
        "key": "C",
        "en": "Yes, as long as the promise is only verbal",
        "zh": "合规，只要是口头承诺"
      },
      {
        "key": "D",
        "en": "Yes, if the loss is under $5,000",
        "zh": "合规，只要亏损低于 $5,000"
      }
    ],
    "answer": "B",
    "expEn": "FINRA Rule 2150 strictly prohibits member firms and associated persons from **guaranteeing a customer against loss** or promising specific returns. Sharing profits/losses with a customer is allowed ONLY with **prior written firm approval** AND in proportion to capital contributed (exception: immediate family).",
    "expZh": "FINRA Rule 2150 **严禁**任何保本或兜底承诺！与客户共担盈亏（Sharing in Account）原则上禁止，除非获得**券商事先书面批准**且严格**按各自出资比例**分担（直系亲属可豁免按比例限制）。",
    "corePoint": "Rule 2150：严禁保本/兜底；严禁混同资产（Commingling）；严禁挪用客户资金。",
    "tip": "记住“按出资比例（In proportion to financial contribution）”！不能客户出 90% 你出 10% 却五五分。"
  },
  {
    "id": "S3-035",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "做市商拒不履约 Backing Away",
    "difficulty": "core",
    "qEn": "When a market maker refuses to honor its own firm quote (bid or ask) for a normal unit of trading (100 shares), this violation is called:",
    "qZh": "当做市商拒绝按自己公布的确定报价（Firm Quote）以标准交易单位（100 股）成交时，这种违规称为：",
    "options": [
      {
        "key": "A",
        "en": "Backing away",
        "zh": "拒不履约 / 撤单赖账 (Backing Away)"
      },
      {
        "key": "B",
        "en": "Churning",
        "zh": "过度交易 (Churning)"
      },
      {
        "key": "C",
        "en": "Selling away",
        "zh": "私下销售 (Selling Away)"
      },
      {
        "key": "D",
        "en": "Freeriding",
        "zh": "空手套白狼 (Freeriding)"
      }
    ],
    "answer": "A",
    "expEn": "Backing away occurs when a market maker fails to honor a firm bid/ask quote for at least one normal unit of trading (100 shares for equities, 1 bond for bonds) unless the quote was 'subject' (qualified).",
    "expZh": "做市商拒绝履行其公布的 Firm Quote（标准单位：股票至少 100 股，债券至少 1 张），称为 **Backing Away**，属违规行为。",
    "corePoint": "Backing Away = 做市商拒不按自己报价成交；Nominal/Subject Quote = 仅供参考非确定报价。",
    "tip": "记忆：自己说出的报价“往后退缩（Back Away）”不认账！"
  },
  {
    "id": "S3-036",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "断点销售违规",
    "difficulty": "core",
    "qEn": "A mutual fund offers a breakpoint discount at $25,000 (sales charge drops from 5% to 4%). A representative recommends a client buy $24,500 without mentioning the breakpoint. This violation is:",
    "qZh": "某共同基金在 $25,000 处设有断点折扣（申购费从 5% 降至 4%）。代表建议客户只买 $24,500 且绝口不提断点优惠。该违规行为叫作：",
    "options": [
      {
        "key": "A",
        "en": "A breakpoint sale",
        "zh": "违规卡断点销售 (Breakpoint Sale)"
      },
      {
        "key": "B",
        "en": "Commingling",
        "zh": "混同资产"
      },
      {
        "key": "C",
        "en": "Dollar-cost averaging",
        "zh": "定投"
      },
      {
        "key": "D",
        "en": "Marking the close",
        "zh": "尾盘操纵"
      }
    ],
    "answer": "A",
    "expEn": "A breakpoint sale is deliberately selling mutual fund shares just BELOW a breakpoint threshold to earn a higher commission percentage—a prohibited practice under FINRA rules.",
    "expZh": "故意劝说客户在刚好低于断点门槛的金额下单以多赚取高比例佣金，属于违规的 **Breakpoint Sale**。",
    "corePoint": "Breakpoint Sale = 故意卡在断点下方一点点成交。",
    "tip": "反过来思考：代表**必须主动提醒**客户只差 $500 就能省更多手续费！"
  },
  {
    "id": "S3-037",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "IPO 受限人士 Rule 5130",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 5130, which of the following individuals is a 'restricted person' generally PROHIBITED from buying an equity IPO at the public offering price?",
    "qZh": "根据 FINRA Rule 5130，以下哪类人员属于“受限人士（Restricted Person）”，原则上**不得**按公开发行价购买新股 IPO？",
    "options": [
      {
        "key": "A",
        "en": "A software engineer at a non-financial company",
        "zh": "非金融企业的软件工程师"
      },
      {
        "key": "B",
        "en": "A registered representative of a FINRA member firm (and their immediate family members supported by them)",
        "zh": "FINRA 会员券商的注册代表（及其受扶养直系亲属）"
      },
      {
        "key": "C",
        "en": "A public school teacher with no brokerage affiliation",
        "zh": "无券商关联的公立学校教师"
      },
      {
        "key": "D",
        "en": "A retired nurse",
        "zh": "退休护士"
      }
    ],
    "answer": "B",
    "expEn": "Rule 5130 ensures fair public access to equity IPOs by restricting broker-dealers, associated persons, finders, fiduciaries, portfolio managers, and their supported immediate family members from buying new equity issues at the POP (note: applies ONLY to **equity IPOs**, NOT debt, preferred, or secondary offerings).",
    "expZh": "Rule 5130 规定券商、从业人员、投资组合经理及其受扶养直系亲属为受限人士，**禁止**以发行价申购**新股股权 IPO**（但**不影响**他们购买**债券新发、优先股、封闭式基金、REIT、二次增发**！）。",
    "corePoint": "Rule 5130 禁令 = 仅限 Equity IPO！债券/优先股/二次增发均可买。",
    "tip": "考试高频坑：问“券商员工能不能买新发行的公司债或市政债？”→ **能！** Rule 5130 只管 Equity IPO！"
  },
  {
    "id": "S3-038",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "现金交易报告 CTR",
    "difficulty": "high-yield",
    "qEn": "Under the Bank Secrecy Act (BSA), a broker-dealer must file a Currency Transaction Report (CTR) with FinCEN for cash transactions exceeding what amount in a single business day?",
    "qZh": "根据《银行保密法》（BSA），若客户在单一营业日内累计现金交易超过多少金额，券商必须向 FinCEN 提交现金交易报告（CTR）？",
    "options": [
      {
        "key": "A",
        "en": "$3,000",
        "zh": "$3,000"
      },
      {
        "key": "B",
        "en": "$10,000",
        "zh": "$10,000"
      },
      {
        "key": "C",
        "en": "$5,000",
        "zh": "$5,000"
      },
      {
        "key": "D",
        "en": "$25,000",
        "zh": "$25,000"
      }
    ],
    "answer": "B",
    "expEn": "A **CTR** must be filed within **15 calendar days** for single or aggregated cash transactions **OVER $10,000** in one business day (e.g., $6,000 + $5,000 = $11,000 triggers a CTR; exactly $10,000 does NOT!). Note: does NOT apply to checks or wire transfers—currency only!",
    "expZh": "同一营业日累计现金交易**超过 $10,000**（刚好 $10,000 不触发！），须在 **15 个自然日内**向 FinCEN 提交 CTR。注意：仅针对**现钞/现金（Currency）**，不含支票或电汇！",
    "corePoint": "CTR = 现金 **> $10,000**（15 天内报 FinCEN）；刚好 $10,000 不触发 CTR。",
    "tip": "如果客户故意拆成 $9,500 和 $9,500 存钱以避开 CTR，这种行为叫 **Structuring / Smurfing（拆分规避）**，立即触发 **SAR**！"
  },
  {
    "id": "S3-039",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "可疑活动报告 SAR",
    "difficulty": "high-yield",
    "qEn": "A customer deposits $9,000 cash on Monday and another $9,000 cash on Tuesday to avoid the $10,000 reporting threshold ('structuring'). Which report must the firm file, and may it notify the customer?",
    "qZh": "客户故意在周一存 $9,000 现金、周二再存 $9,000 现金以规避 $10,000 申报门槛（拆分 Structuring）。券商须提交什么报告？能否通知客户？",
    "options": [
      {
        "key": "A",
        "en": "Form U5; notify FINRA only",
        "zh": "Form U5；仅通知 FINRA"
      },
      {
        "key": "B",
        "en": "SAR within 30 days; STRICTLY PROHIBITED from tipping off the customer",
        "zh": "30 天内提交 SAR；严禁通知客户（No Tipping Off）"
      },
      {
        "key": "C",
        "en": "CTR within 15 days; must inform the customer in writing",
        "zh": "15 天内提交 CTR；须书面通知客户"
      },
      {
        "key": "D",
        "en": "No report required since each deposit was under $10,000",
        "zh": "无需上报，因为单笔未超 $10,000"
      }
    ],
    "answer": "B",
    "expEn": "Structuring triggers a **Suspicious Activity Report (SAR)** for transactions of **$5,000 or more**, filed with FinCEN within **30 calendar days**. Firms are **strictly prohibited from disclosing (tipping off)** the SAR filing to the customer! SAR records must be kept **5 years**.",
    "expZh": "拆分规避（Structuring）触发 **可疑活动报告（SAR）**：金额门槛 **≥ $5,000**，**30 个自然日内**报送 FinCEN，且**严禁向客户泄露（No Tipping Off）**！SAR 档案须保存 **5 年**。",
    "corePoint": "SAR = ≥ $5,000 | 30 天内报 FinCEN | 绝不能告知客户 | 保存 5 年。",
    "tip": "数字对比表：**CTR**：> $10K / 15 天 / 纯现金；**SAR**：≥ $5K / 30 天 / 禁止 Tip-Off！"
  },
  {
    "id": "S3-040",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "洗钱三阶段",
    "difficulty": "high-yield",
    "qEn": "Which of the following is the correct chronological order of the three stages of money laundering?",
    "qZh": "洗钱的三个阶段按正确先后顺序排列是：",
    "options": [
      {
        "key": "A",
        "en": "Layering → Placement → Structuring",
        "zh": "离析 → 放置 → 拆分"
      },
      {
        "key": "B",
        "en": "Placement → Layering → Integration",
        "zh": "放置 (Placement) → 离析/分层 (Layering) → 融合 (Integration)"
      },
      {
        "key": "C",
        "en": "Integration → Layering → Placement",
        "zh": "融合 → 离析 → 放置"
      },
      {
        "key": "D",
        "en": "Structuring → Placement → Integration",
        "zh": "拆分 → 放置 → 融合"
      }
    ],
    "answer": "B",
    "expEn": "**1. Placement**: injecting illicit cash into the financial system. **2. Layering**: executing complex transfers/trades to obscure the trail. **3. Integration**: reintroducing funds back into the economy as seemingly legitimate wealth.",
    "expZh": "① **Placement（放置）**：把黑钱现金存入金融体系；② **Layering（离析/分层）**：反复转账买卖以混淆资金来源；③ **Integration（融合）**：将洗白资金合法重新投入经济消费或投资。",
    "corePoint": "洗钱三步曲：**P-L-I**（Placement → Layering → Integration）。",
    "tip": "记忆联想：“放（P）进银行 → 拉（L）网绕圈 → 融（I）入正经生活”。"
  },
  {
    "id": "S3-041",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "CIP 客户身份识别",
    "difficulty": "core",
    "qEn": "Under the USA PATRIOT Act's Customer Identification Program (CIP), what four minimum pieces of identifying information must a firm obtain BEFORE opening a new account for a U.S. citizen?",
    "qZh": "根据《爱国者法案》客户身份识别计划（CIP），为美国公民开立新账户前必须获取的 4 项基本身份信息是什么？",
    "options": [
      {
        "key": "A",
        "en": "Name, Date of Birth, Residential Address, and Taxpayer ID (SSN)",
        "zh": "姓名、出生日期、居住地址、税号 (SSN)"
      },
      {
        "key": "B",
        "en": "Name, Driver's License, Bank Balance, and Political Party",
        "zh": "姓名、驾照、银行余额、政治党派"
      },
      {
        "key": "C",
        "en": "Name, Phone Number, Email, and Preferred Broker",
        "zh": "姓名、电话、邮箱、偏好券商"
      },
      {
        "key": "D",
        "en": "Name, Employer, Net Worth, and Credit Score",
        "zh": "姓名、雇主、净资产、信用分"
      }
    ],
    "answer": "A",
    "expEn": "Minimum CIP requirements for individuals: (1) Full Name, (2) Date of Birth, (3) Physical Residential/Street Address (no P.O. Box), and (4) SSN/TIN (or passport/alien ID for non-U.S. persons). Firms must also screen names against the **OFAC** sanctions list!",
    "expZh": "CIP 四要素：**姓名、出生日期、真实住址（非邮箱信箱）、SSN/税号**（非美国居民可用护照或外国税号）。开户同时还须比对财政部 **OFAC（海外资产控制办公室）** 制裁名单。",
    "corePoint": "CIP 四要素 + OFAC 制裁名单筛查；CIP 核验记录保存至销户后 **5 年**。",
    "tip": "如果题干问“美国公民用 P.O. Box 能开户吗？”→ **不行！** 必须是真实街道住址（Physical Street Address）。"
  },
  {
    "id": "S3-042",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "AML 独立审计频率",
    "difficulty": "core",
    "qEn": "Under FINRA Rule 3310, how often must most member broker-dealers conduct an independent test of their Anti-Money Laundering (AML) compliance program?",
    "qZh": "根据 FINRA Rule 3310，绝大多数会员券商必须多久对其反洗钱（AML）合规计划进行一次**独立测试/审计**？",
    "options": [
      {
        "key": "A",
        "en": "Every 3 years",
        "zh": "每 3 年一次"
      },
      {
        "key": "B",
        "en": "Every 5 years",
        "zh": "每 5 年一次"
      },
      {
        "key": "C",
        "en": "Only when FINRA sends an audit letter",
        "zh": "仅在收到 FINRA 抽查函时"
      },
      {
        "key": "D",
        "en": "Annually (every calendar year)",
        "zh": "每年一次（每个自然年）"
      }
    ],
    "answer": "D",
    "expEn": "Broker-dealers must conduct independent AML testing **annually** (every 2 years ONLY for firms that do NOT execute trades for customers or hold customer funds/securities, e.g., pure M&A boutiques). Every firm must also designate an AML Compliance Officer.",
    "expZh": "绝大多数券商必须**每年（Annually）**对其 AML 计划进行独立测试（仅完全不接触客户交易及资产的纯投行/并购顾问可放宽至每 2 年一次），并指定一名专职 AML 合规官。",
    "corePoint": "AML 独立测试 = 每年一次（Annually）；不可由 AML 合规官自己测自己（须独立）。",
    "tip": "常见陷阱：“由该券商的 AML 合规官自己完成年度测试”——**错！** 必须是 Independent（独立人员/外部机构）！"
  },
  {
    "id": "S3-043",
    "section": 3,
    "topic": "Communications",
    "topicZh": "三类客户沟通区分",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 2210, a written marketing brochure sent to 40 prospective retail investors within a 30-calendar-day period is classified as:",
    "qZh": "根据 FINRA Rule 2210，在 30 个自然日内发送给 40 名潜在零售投资者的书面营销宣传册属于哪一类沟通？",
    "options": [
      {
        "key": "A",
        "en": "Private placement memorandum",
        "zh": "私募备忘录"
      },
      {
        "key": "B",
        "en": "Correspondence (requires no pre-use principal approval)",
        "zh": "一般函件 Correspondence（无需事前主管审批）"
      },
      {
        "key": "C",
        "en": "Retail communication (requires principal pre-approval before first use)",
        "zh": "零售沟通 Retail Communication（使用前必须经主管事前批准）"
      },
      {
        "key": "D",
        "en": "Institutional communication",
        "zh": "机构沟通 Institutional Communication"
      }
    ],
    "answer": "C",
    "expEn": "Rule 2210 categories (based on a 30-calendar-day window): **Correspondence** = ≤ 25 retail investors (post-use review OK). **Retail Communication** = **> 25** retail investors (pre-use principal approval REQUIRED!). **Institutional Communication** = ONLY institutional investors (no pre-use approval required).",
    "expZh": "FINRA Rule 2210 三大类（均按 **30 个自然日** 统计）：\n- **Correspondence（函件）**：≤ 25 名零售投资者（可事后抽查）\n- **Retail Communication（零售沟通）**：**> 25 名**零售投资者（必须**事前主管批准**！）\n- **Institutional（机构沟通）**：仅发给机构投资者（无需事前审批）。",
    "corePoint": "30 天内 ≤25 零售 = Correspondence；>25 零售 = Retail（须事前审批）。",
    "tip": "数字死线：**25 人 / 30 天**！发给 26 个散户就从 Correspondence 升级成 Retail Communication！"
  },
  {
    "id": "S3-044",
    "section": 3,
    "topic": "Communications",
    "topicZh": "社交媒体合规",
    "difficulty": "core",
    "qEn": "A registered representative posts an investment recommendation on their public LinkedIn or Instagram profile. Under FINRA rules, how is this treated?",
    "qZh": "注册代表在自己的公开 LinkedIn 或 Instagram 主页上发布了一篇投资推荐帖子。根据 FINRA 规则，这会被视作：",
    "options": [
      {
        "key": "A",
        "en": "Institutional communication",
        "zh": "机构沟通"
      },
      {
        "key": "B",
        "en": "Permitted as long as hashtags are avoided",
        "zh": "只要不加话题标签就完全合规"
      },
      {
        "key": "C",
        "en": "Private personal speech exempt from FINRA",
        "zh": "私人言论，豁免 FINRA 监管"
      },
      {
        "key": "D",
        "en": "Retail communication (static content) requiring prior principal approval and record retention for 3 years",
        "zh": "零售沟通（静态内容），须经主管事前批准并留档保存 3 年"
      }
    ],
    "answer": "D",
    "expEn": "Static social media posts (profile, blog post, public status) are treated as **Retail Communications** needing pre-use principal approval. Interactive posts (live chat, real-time replies) are treated like public appearances / correspondence.",
    "expZh": "社交媒体上的静态内容（个人简介、公开发帖、博客）视为 **Retail Communication**，须经主管**事前审批**并存档 **3 年**；实时互动聊天则类似公开露面/函件，事后监督存档。",
    "corePoint": "Static Post = Retail Communication（事前审批）；Interactive Forum = 事后监督；全部留档 3 年。",
    "tip": "另外记住：若券商成立**不到 1 年**，其零售沟通通常须提前 **10 个营业日** 报送 FINRA 预审！"
  },
  {
    "id": "S3-045",
    "section": 3,
    "topic": "Communications",
    "topicZh": "电话推销 TCPA",
    "difficulty": "core",
    "qEn": "Under the Telephone Consumer Protection Act (TCPA), during which hours may a registered representative place cold-calling solicitation calls to a prospective retail client's residence (local time of the CALLED party)?",
    "qZh": "根据《电话消费者保护法》（TCPA），注册代表可以在**被叫方当地时间**的什么时段内向潜在散户家里拨打陌拜电话？",
    "options": [
      {
        "key": "A",
        "en": "24 hours a day",
        "zh": "全天 24 小时"
      },
      {
        "key": "B",
        "en": "Between 8:00 AM and 9:00 PM",
        "zh": "早上 8:00 至晚上 9:00"
      },
      {
        "key": "C",
        "en": "Between 9:00 AM and 5:00 PM only",
        "zh": "仅限早 9:00 至晚 5:00"
      },
      {
        "key": "D",
        "en": "Between 7:00 AM and 10:00 PM",
        "zh": "早上 7:00 至晚上 10:00"
      }
    ],
    "answer": "B",
    "expEn": "Cold-calling hours are **8:00 AM to 9:00 PM in the CALLED party's local time zone** (exemptions apply for existing customers with recent transactions or written permission). Representatives must also check both the firm's internal and National Do-Not-Call (DNC) lists.",
    "expZh": "陌拜时段为**被叫方当地时间 8:00 AM – 9:00 PM**（若客户已明确要求进入公司内部或国家拒接名单 DNC，则严禁拨打）。若已有业务关系（18 个月内有过交易）通常豁免国家 DNC。",
    "corePoint": "TCPA 陌拜时段：**8 AM – 9 PM**（**对方**当地时间！）；必查内部 & 国家 DNC 名单。",
    "tip": "易错点：纽约销售员早上 9 点给加州客户打电话，加州才早上 **6 点** → **违规！**"
  },
  {
    "id": "S3-046",
    "section": 3,
    "topic": "Trading & Quotes",
    "topicZh": "买卖价差 Bid-Ask",
    "difficulty": "high-yield",
    "qEn": "A market maker quotes XYZ stock at '$25.10 – $25.15, 5 × 10'. Which price does a retail customer PAY to BUY XYZ, and how many shares are available at that offer price?",
    "qZh": "某做市商对 XYZ 股票的报价为 `$25.10 – $25.15, 5 × 10`。散户客户若要市价**买入** XYZ，成交价是多少？该卖盘深度有多少股？",
    "options": [
      {
        "key": "A",
        "en": "$25.10; 500 shares",
        "zh": "$25.10；500 股"
      },
      {
        "key": "B",
        "en": "$25.15; 1,000 shares",
        "zh": "$25.15；1,000 股"
      },
      {
        "key": "C",
        "en": "$25.15; 500 shares",
        "zh": "$25.15；500 股"
      },
      {
        "key": "D",
        "en": "$25.10; 1,000 shares",
        "zh": "$25.10；1,000 股"
      }
    ],
    "answer": "B",
    "expEn": "Quotes are always from the MARKET MAKER'S perspective! Bid ($25.10, size 5 = 500 shares) is where the market maker buys (customer sells). Ask/Offer ($25.15, size 10 = 1,000 shares) is where the market maker sells (customer buys). Remember: 'Customer always pays the HIGHER price (Ask) and receives the LOWER price (Bid).'",
    "expZh": "报价永远站在**做市商角度**：Bid $25.10（做市商买价/客户卖价，5 手 = 500 股）；Ask $25.15（做市商卖价/客户买价，10 手 = **1,000 股**）。",
    "corePoint": "客户买入付 Ask（高价）；客户卖出拿 Bid（低价）；股票报价尺寸 × 100 股。",
    "tip": "记住：“买高卖低”的永远是做市商赚价差（Spread = $25.15 − $25.10 = $0.05）！"
  },
  {
    "id": "S3-047",
    "section": 3,
    "topic": "Trading & Quotes",
    "topicZh": "做市商 5% 政策",
    "difficulty": "core",
    "qEn": "FINRA's 5% Policy (Fair Prices and Commissions) serves as a general guideline for markups, markdowns, and commissions in which market?",
    "qZh": "FINRA 的“5% 政策”（公平价格与佣金原则）作为一般性指导标准，适用于哪一类市场交易的加价/减价或佣金？",
    "options": [
      {
        "key": "A",
        "en": "New IPO primary offerings sold with a prospectus",
        "zh": "附带招股书的一级市场 IPO 发行"
      },
      {
        "key": "B",
        "en": "Secondary market equity and corporate bond transactions (OTC/listed)",
        "zh": "二级市场股票及公司债交易"
      },
      {
        "key": "C",
        "en": "Open-end mutual fund shares",
        "zh": "开放式共同基金（上限为 8.5%）"
      },
      {
        "key": "D",
        "en": "Municipal bonds (regulated by MSRB)",
        "zh": "市政债券（归 MSRB 管）"
      }
    ],
    "answer": "B",
    "expEn": "The FINRA 5% Policy is a **guideline** (NOT a rigid rule/cap!) covering secondary market corporate equity and debt trades (agency commissions and principal markups/markdowns). It does NOT apply to IPOs, mutual funds (8.5% cap), or municipal bonds (MSRB Rule G-30).",
    "expZh": "FINRA 5% 政策是一条**指导原则（Guideline，非死线！）**，适用于**二级市场股票与公司债**交易的佣金及加减价。**不适用**于 IPO、共同基金（8.5% 上限）以及市政债（归 MSRB 管）。",
    "corePoint": "5% Policy = Guideline（非硬性上限）| 适用二级市场，不适用新发/基金/市政债。",
    "tip": "考试陷阱：如果出现“5% is a hard statutory maximum”，直接判错！"
  },
  {
    "id": "S3-048",
    "section": 3,
    "topic": "Trading & Market Rules",
    "topicZh": "熔断机制 Circuit Breakers",
    "difficulty": "core",
    "qEn": "Under market-wide circuit breakers (MWCB), what percentage single-day drop in the S&P 500 triggers a Level 1 (15-minute) trading halt?",
    "qZh": "在全市场熔断机制（Market-Wide Circuit Breakers）下，标普 500 指数单日下跌多少会触发一级（Level 1，暂停 15 分钟）熔断？",
    "options": [
      {
        "key": "A",
        "en": "20%",
        "zh": "20%"
      },
      {
        "key": "B",
        "en": "5%",
        "zh": "5%"
      },
      {
        "key": "C",
        "en": "13%",
        "zh": "13%"
      },
      {
        "key": "D",
        "en": "7%",
        "zh": "7%"
      }
    ],
    "answer": "D",
    "expEn": "Market-wide circuit breakers track the S&P 500: **Level 1 = 7% drop** (15-min halt if before 3:25 PM ET); **Level 2 = 13% drop** (15-min halt if before 3:25 PM ET); **Level 3 = 20% drop** (trading halted for the remainder of the day regardless of time).",
    "expZh": "美股全市场三级熔断（挂钩标普 500）：\n- **Level 1：跌 7%**（3:25 PM 前停盘 15 分钟）\n- **Level 2：跌 13%**（3:25 PM 前停盘 15 分钟）\n- **Level 3：跌 20%**（全天休市）",
    "corePoint": "熔断三数字：**7% / 13% / 20%**（基准指数 = **S&P 500**，不是道琼斯！）。",
    "tip": "背诵数字：“**7-13-20**”，注意基准是标普 500。"
  },
  {
    "id": "S3-049",
    "section": 3,
    "topic": "Trading & Delivery",
    "topicZh": "良好交割 Good Delivery",
    "difficulty": "core",
    "qEn": "For a corporate stock certificate to qualify as 'good delivery' in settlement, which of the following is required?",
    "qZh": "公司股票证书要满足交割中的“良好交割（Good Delivery）”标准，需要符合哪一项要求？",
    "options": [
      {
        "key": "A",
        "en": "Only valid for odd-lot trades of 17 shares",
        "zh": "仅限 17 股的零股交易"
      },
      {
        "key": "B",
        "en": "Co-signed by the SEC chair",
        "zh": "由 SEC 主席联合签署"
      },
      {
        "key": "C",
        "en": "Laminated in plastic",
        "zh": "进行塑封处理"
      },
      {
        "key": "D",
        "en": "Signed properly by the registered owner (or accompanied by a signed stock power) matching the name on the front",
        "zh": "由登记持有人正确背书签名（或附已签字的股票转让授权书 Stock Power），且签名与正面姓名一致"
      }
    ],
    "answer": "D",
    "expEn": "Good delivery requires proper endorsement (exact name match) or a stock power, unmutilated certificates, and delivery in acceptable round-lot denominations (e.g., multiples of 100 shares). Today, almost all securities are held in book-entry / street name via DTCC.",
    "expZh": "良好交割要求：持有人签名背书（或附 Stock Power）、姓名与票面严格一致、证书完好无损、面额符合整手要求（100 股整数倍）。如今绝大多数股票均为 **Street Name / Book-Entry（电子登记托管）**。",
    "corePoint": "若为联名账户的纸质证书，必须由**所有联名持有人**全部签字背书才算 Good Delivery！",
    "tip": "注意：单人遗失证书需向过户代理办理挂失，不可直接拿复印件交割。"
  },
  {
    "id": "S3-050",
    "section": 3,
    "topic": "Trade Confirmations",
    "topicZh": "交易确认单",
    "difficulty": "high-yield",
    "qEn": "When must a broker-dealer send a written trade confirmation to a customer?",
    "qZh": "券商必须在什么时候向客户发出书面交易确认单（Trade Confirmation）？",
    "options": [
      {
        "key": "A",
        "en": "At or before completion of the transaction (the settlement date, T+1)",
        "zh": "不晚于交易完成时（即常规交收日 T+1）"
      },
      {
        "key": "B",
        "en": "Only if the trade lost money",
        "zh": "仅在交易亏损时发送"
      },
      {
        "key": "C",
        "en": "Only once per year with tax forms",
        "zh": "每年随税表寄送一次"
      },
      {
        "key": "D",
        "en": "Within 30 days after month-end",
        "zh": "月底后 30 天内"
      }
    ],
    "answer": "A",
    "expEn": "Under SEC Rule 10b-10, trade confirmations must be sent at or before settlement (T+1 for regular-way trades), detailing trade date, quantity, price, capacity (agency/principal), and commission (or markup/markdown in applicable cases).",
    "expZh": "根据 SEC Rule 10b-10，交易确认单须**不晚于交收日（T+1）**发出，列明交易日、数量、价格、身份（代理/自营）及佣金/加价等信息。",
    "corePoint": "Trade Confirmation = 不晚于 **Settlement Date (T+1)** 发出（Rule 10b-10）。",
    "tip": "注意：确认单**必须写明**券商是 Agency 还是 Principal！若是代理交易，必须列明佣金金额。"
  },
  {
    "id": "S3-051",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "Street Name 托管",
    "difficulty": "core",
    "qEn": "When securities are held in 'street name', whose name appears as the registered owner on the issuer's books?",
    "qZh": "当客户的证券以“街头名义/代持名义（Street Name）”存放时，发行公司股东名册上登记的所有人是谁？",
    "options": [
      {
        "key": "A",
        "en": "FINRA's name",
        "zh": "FINRA 的名称"
      },
      {
        "key": "B",
        "en": "The broker-dealer's (or its nominee/DTCC's) name, while the customer remains the beneficial owner",
        "zh": "券商（或其托管机构 DTCC）的名称，而客户仍是实际受益所有人（Beneficial Owner）"
      },
      {
        "key": "C",
        "en": "The SEC's name",
        "zh": "SEC 的名称"
      },
      {
        "key": "D",
        "en": "The individual customer's name",
        "zh": "客户本人姓名"
      }
    ],
    "answer": "B",
    "expEn": "In street name, the broker-dealer is the owner of record for easy settlement and custody, while the customer remains the beneficial owner receiving all dividends, proxies, and annual reports.",
    "expZh": "Street Name 模式下，名义登记人（Owner of Record）是券商/DTCC（便于快速交收），但客户依然是**受益所有人（Beneficial Owner）**，享有全部股息、投票代理权与财报。",
    "corePoint": "Street Name = 登记在券商名下；保证金账户的证券**必须**放在 Street Name！",
    "tip": "记住：客户的股息、投票权（Proxy）**丝毫不会减少**，只是由券商转发给客户。"
  },
  {
    "id": "S3-052",
    "section": 3,
    "topic": "Corporate Actions",
    "topicZh": "要约收购 Tender Offer",
    "difficulty": "core",
    "qEn": "A bidder announces a tender offer to purchase shares of a target company at $50 per share. Under the Williams Act, what is the MINIMUM number of business days a tender offer must remain open?",
    "qZh": "收购方宣布以每股 $50 发起要约收购（Tender Offer）。根据《威廉姆斯法案》（Williams Act），要约收购期限至少须开放多少个营业日？",
    "options": [
      {
        "key": "A",
        "en": "10 business days",
        "zh": "10 个营业日"
      },
      {
        "key": "B",
        "en": "5 business days",
        "zh": "5 个营业日"
      },
      {
        "key": "C",
        "en": "60 business days",
        "zh": "60 个营业日"
      },
      {
        "key": "D",
        "en": "20 business days",
        "zh": "20 个营业日"
      }
    ],
    "answer": "D",
    "expEn": "Under the Williams Act (1968), tender offers must remain open for at least **20 business days**. If the terms (price/quantity) change, the offer must stay open at least **10 additional business days** from the change. Also, acquiring **>5%** ownership triggers Schedule 13D/13G filing.",
    "expZh": "《威廉姆斯法案》规定要约收购至少开放 **20 个营业日**；若中途变更条款（如改价或改数量），自变更起须再延至少 **10 个营业日**。此外持股超 **5%** 须申报 13D/13G！",
    "corePoint": "Tender Offer = 至少 **20 个营业日**（改条款再加 **10 个营业日**）；>5% 举牌报 13D/13G。",
    "tip": "另记：参与要约收购时，客户**不能卖空（Short Tendering 禁止）**自己不持有的股票去套利！"
  },
  {
    "id": "S3-053",
    "section": 3,
    "topic": "Reporting Requirements",
    "topicZh": "SEC 财报 10-K / 10-Q / 8-K",
    "difficulty": "high-yield",
    "qEn": "Which SEC filing must a publicly traded company submit to report unscheduled material events (such as CEO resignation, merger, or bankruptcy)?",
    "qZh": "上市公司在发生突发重大事件（如 CEO 辞职、并购或破产）时，必须向 SEC 提交哪一份临时报告？",
    "options": [
      {
        "key": "A",
        "en": "Form 8-K",
        "zh": "Form 8-K（重大事件临时报告）"
      },
      {
        "key": "B",
        "en": "Form 144",
        "zh": "Form 144"
      },
      {
        "key": "C",
        "en": "Form 10-K",
        "zh": "Form 10-K（年报）"
      },
      {
        "key": "D",
        "en": "Form 10-Q",
        "zh": "Form 10-Q（季报）"
      }
    ],
    "answer": "A",
    "expEn": "**Form 10-K** = audited annual report. **Form 10-Q** = unaudited quarterly report. **Form 8-K** = current report filed within **4 business days** of major unscheduled material events.",
    "expZh": "**10-K** = 经审计年报；**10-Q** = 未经审计季报；**8-K** = 突发重大事件临时报告（须在事件发生后 **4 个营业日内** 提交）。",
    "corePoint": "10-K（年报/审计）；10-Q（季报/未审计）；8-K（重大事件/4 个营业日）。",
    "tip": "记忆口诀：“**K 年 Q 季 8 突发**”。"
  },
  {
    "id": "S3-054",
    "section": 3,
    "topic": "Restricted Stock",
    "topicZh": "Rule 144 受限股转售",
    "difficulty": "high-yield",
    "qEn": "Under SEC Rule 144, how long must restricted securities of a REPORTING public company be held before they may be resold into the public market?",
    "qZh": "根据 SEC Rule 144，一家定期披露信息的上市公司的**受限证券（Restricted Securities）**在公开市场转售前必须至少持有（锁定期）多久？",
    "options": [
      {
        "key": "A",
        "en": "1 year",
        "zh": "1 年"
      },
      {
        "key": "B",
        "en": "30 days",
        "zh": "30 天"
      },
      {
        "key": "C",
        "en": "6 months",
        "zh": "6 个月"
      },
      {
        "key": "D",
        "en": "2 years",
        "zh": "2 年"
      }
    ],
    "answer": "C",
    "expEn": "Rule 144 holding period for restricted stock: **6 months** for reporting companies (1 year for non-reporting companies). Affiliates selling control stock face volume limits (greater of **1%** of outstanding shares OR **4-week average weekly volume**) per 90-day period and must file Form 144 if > 5,000 shares or > $50,000.",
    "expZh": "Rule 144 受限股锁定期：定期报送财报的上市公司为 **6 个月**（非报告公司为 1 年）。关联人（内部人）出售控制股须受每 90 天销量限制（**流通股 1%** 与 **过去 4 周周均成交量** 取高者），且卖出超 5,000 股或 $50,000 时须提交 Form 144。",
    "corePoint": "Rule 144：6 个月锁定期；销量上限 = Max(1%, 4周周均量) / 90 天；门槛 > 5,000 股或 $50,000。",
    "tip": "记住口诀：“**6 个月锁定期，90 天卖 1% 或 4 周均量，5千股 / 5万刀报 144**”。"
  },
  {
    "id": "S3-055",
    "section": 3,
    "topic": "Corporate Actions",
    "topicZh": "公司清算/并购与内幕短线",
    "difficulty": "core",
    "qEn": "Under Section 16(b) of the Securities Exchange Act of 1934, if a corporate officer buys and sells company stock for a profit within a 6-month period, what must happen to that profit?",
    "qZh": "根据《1934 年证券交易法》Section 16(b)，如果公司高管在 **6 个月内**买卖本公司股票获得短线利润（Short-Swing Profit），这笔利润该如何处理？",
    "options": [
      {
        "key": "A",
        "en": "The profit is donated to SIPC",
        "zh": "捐赠给 SIPC"
      },
      {
        "key": "B",
        "en": "The officer only pays a 1% fee to FINRA",
        "zh": "只需向 FINRA 缴纳 1% 费用"
      },
      {
        "key": "C",
        "en": "The profit must be returned (disgorged) to the issuing corporation",
        "zh": "该利润必须全额吐出退还给发行公司"
      },
      {
        "key": "D",
        "en": "The officer keeps it tax-free",
        "zh": "高管免税保留"
      }
    ],
    "answer": "C",
    "expEn": "Officers, directors, and 10%+ beneficial owners ('Section 16 insiders') are prohibited from keeping short-swing profits (any matching buy-and-sell or sell-and-buy within 6 months); profits must be disgorged back to the company regardless of whether MNPI was used.",
    "expZh": "董监高及持股 ≥10% 的大股东（Section 16 内部人）在 **6 个月内**低买高卖或高卖低买产生的短线利润（Short-Swing Profit），**无论是否涉及内幕消息**，一律须退还给公司！",
    "corePoint": "Section 16 内部人 = 董监高 + ≥10% 股东；6 个月内短线利润必退还公司。",
    "tip": "记住两个数字陷阱：**5%** = 威廉姆斯法案举牌线（13D）；**10%** = 内部人短线利润线（Section 16）！"
  },
  {
    "id": "S3-056",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "误导性销售与免责",
    "difficulty": "core",
    "qEn": "Which of the following statements is strictly PROHIBITED in a registered representative's sales presentation?",
    "qZh": "在注册代表的销售推介中，以下哪一种说法是被**严格禁止**的？",
    "options": [
      {
        "key": "A",
        "en": "Discussing both potential risks and rewards of an ETF",
        "zh": "同时说明 ETF 的潜在风险与收益"
      },
      {
        "key": "B",
        "en": "Stating that FINRA approval of a filing means FINRA endorses or guarantees the investment's merits",
        "zh": "声称“某产品经过 SEC/FINRA 注册批准，说明监管机构担保其安全与质量”"
      },
      {
        "key": "C",
        "en": "Delivering a prospectus prior to purchase",
        "zh": "购买前交付招股说明书"
      },
      {
        "key": "D",
        "en": "Explaining historical market volatility",
        "zh": "解释历史市场波动性"
      }
    ],
    "answer": "B",
    "expEn": "Implying that SEC registration or FINRA review equals endorsement, approval of merits, or a guarantee against loss is a serious violation under federal securities laws.",
    "expZh": "任何暗示“SEC 注册生效”或“FINRA 审核”代表监管机构**背书、推荐、保证投资质量或本金安全**的表述都是严重违法的！",
    "corePoint": "SEC 仅审查信息披露是否充分真实，从不评判投资好坏或背书担保！",
    "tip": "招股书封面都会印有一段大写免责声明强调“SEC 既未批准也未否定这些证券的价值”。"
  },
  {
    "id": "S3-057",
    "section": 3,
    "topic": "Trading Mechanics",
    "topicZh": "做空订单与 Tick 测试",
    "difficulty": "core",
    "qEn": "When a stock drops by 10% or more in a single day compared to the prior close, SEC Rule 201 (alternative uptick rule) triggers which restriction?",
    "qZh": "当某只股票单日较前收盘价下跌 **10% 或以上**时，SEC Rule 201（替代报高规则）会触发什么限制？",
    "options": [
      {
        "key": "A",
        "en": "Dividends are automatically doubled",
        "zh": "股息自动翻倍"
      },
      {
        "key": "B",
        "en": "Short sales may only be executed above the National Best Bid (NBB) for the remainder of that day and the next trading day",
        "zh": "在当日剩余时间及下一个交易日内，卖空成交价必须高于全国最优买价（NBB）"
      },
      {
        "key": "C",
        "en": "A permanent ban on buying the stock",
        "zh": "永久禁止买入该股"
      },
      {
        "key": "D",
        "en": "Margin requirements drop to 10%",
        "zh": "保证金比例降至 10%"
      }
    ],
    "answer": "B",
    "expEn": "SEC Rule 201 acts as a short-sale circuit breaker: after a 10% intraday drop from the previous close, short sales may execute only at a price above the current National Best Bid for the rest of that day and the entire next trading day.",
    "expZh": "SEC Rule 201 是个股**卖空熔断器**：股价较前收跌 ≥10% 时，当日剩余时段及次日全天，卖空成交价须**高于全国最优买价（Above NBB）**，以抑制恶意砸盘。",
    "corePoint": "Rule 201 = 单股跌 ≥10% → 当日 + 次日卖空只能 Above NBB。",
    "tip": "对比：全市场熔断挂钩 **S&P 500（7/13/20%）**；个股卖空限制挂钩 **10%**！"
  },
  {
    "id": "S3-058",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "信托与受托人账户",
    "difficulty": "core",
    "qEn": "Before opening a brokerage account for a trust or a corporation, which document must the broker-dealer obtain to verify who is authorized to trade?",
    "qZh": "为**信托（Trust）**或**公司（Corporation）**开立证券账户前，券商必须获取什么文件以确认谁有权代表账户下达交易指令？",
    "options": [
      {
        "key": "A",
        "en": "Only a verbal statement from an employee",
        "zh": "仅需一名员工口头说明"
      },
      {
        "key": "B",
        "en": "A personal birthday card",
        "zh": "个人生日贺卡"
      },
      {
        "key": "C",
        "en": "The trust agreement (or certification of trust) / corporate resolution",
        "zh": "信托协议（或信托证明书）/ 公司董事会决议（Corporate Resolution）"
      },
      {
        "key": "D",
        "en": "A Form U5",
        "zh": "Form U5"
      }
    ],
    "answer": "C",
    "expEn": "Corporate accounts require a **corporate resolution** (and corporate charter if opening margin). Trust accounts require the **trust agreement / certification of trust**. Estate accounts require **letters testamentary** and a death certificate.",
    "expZh": "机构/特殊账户开户必备文件：\n- **公司账户**：公司决议（Corporate Resolution，做融资还须公司章程）\n- **信托账户**：信托协议/证明（Trust Agreement）\n- **遗产账户**：死亡证明 + 遗嘱执行授权书（Letters Testamentary）",
    "corePoint": "Company = Resolution；Trust = Trust Agreement；Estate = Letters Testamentary。",
    "tip": "一一配对题，考前看一眼稳稳拿分！"
  },
  {
    "id": "S3-059",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "退休金 ERISA 原则",
    "difficulty": "core",
    "qEn": "Which federal law establishes fiduciary standards and vesting rules for private-sector employer-sponsored retirement plans (such as 401(k)s and pensions)?",
    "qZh": "哪一部联邦法律规定了私营部门雇主退休计划（如 401(k) 和养老金）的受托人信义标准及归属（Vesting）规则？",
    "options": [
      {
        "key": "A",
        "en": "Trust Indenture Act of 1939",
        "zh": "《1939 年信托契约法》"
      },
      {
        "key": "B",
        "en": "ERISA (Employee Retirement Income Security Act of 1974)",
        "zh": "《1974 年雇员退休收入保障法》(ERISA)"
      },
      {
        "key": "C",
        "en": "Blue Sky Laws",
        "zh": "州级蓝天法"
      },
      {
        "key": "D",
        "en": "Glass-Steagall Act",
        "zh": "格拉斯-斯蒂格尔法案"
      }
    ],
    "answer": "B",
    "expEn": "ERISA regulates private-sector employer retirement plans (NOT government plans or personal IRAs), setting strict fiduciary standards, participation, vesting, and reporting rules.",
    "expZh": "ERISA 监管**私营雇主**发起的退休计划（401(k)、传统养老金等），制定严格的受托人责任、归属（Vesting）及披露规则。注意：**不适用于政府员工计划或个人自建 IRA**。",
    "corePoint": "ERISA = 私营雇主退休计划（管 401(k)/DB，不管政府计划与个人 IRA）。",
    "tip": "区分：Defined Benefit（固定给付，雇主担投资风险） vs Defined Contribution（固定缴费如 401k，**员工**担投资风险）。"
  },
  {
    "id": "S3-060",
    "section": 3,
    "topic": "Trading & Cost Basis",
    "topicZh": "洗售税务规则 Wash Sale",
    "difficulty": "tricky",
    "qEn": "An investor sells XYZ stock at a $2,000 loss on May 10. To avoid triggering the IRS 'wash sale' rule (which disallows claiming the capital loss), how long must the investor wait before buying back XYZ (or a substantially identical security)?",
    "qZh": "投资者在 5 月 10 日以亏损 $2,000 卖出 XYZ 股票。为避免触发 IRS“洗售规则（Wash Sale）”（导致该亏损当期不得抵税），投资者须等待至少多久再买回 XYZ 或实质相同证券？",
    "options": [
      {
        "key": "A",
        "en": "More than 30 days (avoid buying within 30 days before OR 30 days after the sale)",
        "zh": "超过 30 天（卖出前 30 天及卖出后 30 天内均不得买回）"
      },
      {
        "key": "B",
        "en": "7 days",
        "zh": "7 天"
      },
      {
        "key": "C",
        "en": "60 days",
        "zh": "60 天"
      },
      {
        "key": "D",
        "en": "1 year",
        "zh": "1 年"
      }
    ],
    "answer": "A",
    "expEn": "Under the IRS Wash Sale rule, if you sell at a loss and repurchase the same or 'substantially identical' security (including buying a Call option!) within **30 days BEFORE or 30 days AFTER** the sale (61-day total window), the loss is disallowed now and added to the cost basis of the new purchase.",
    "expZh": "IRS **洗售规则（Wash Sale）**：亏本卖出前后各 **30 天**（合计 **61 天** 窗口）内若买回相同或实质相同证券（**包括买入该股的 Call 期权！**），当期亏损**不能抵税**（会加回到新买入股份的成本基础里）。",
    "corePoint": "Wash Sale = 卖出**前 30 天 ~ 后 30 天**（61 天窗口）| 仅适用**亏损**卖出，不适用盈利！",
    "tip": "注意：同样亏损卖出 XYZ 后买 **Call** 会触发 Wash Sale；而把 XYZ 卖掉换成**另一家同行公司**（如买完可口可乐换百事可乐）通常**不触发**！"
  },
  {
    "id": "S3-061",
    "section": 3,
    "topic": "Taxation",
    "topicZh": "长短期资本利得",
    "difficulty": "high-yield",
    "qEn": "To qualify for favorable long-term capital gains tax rates, an investor must hold a security for what minimum period?",
    "qZh": "要享受更优惠的“长期资本利得税率”，投资者必须持有证券至少多长时间？",
    "options": [
      {
        "key": "A",
        "en": "5 years or more",
        "zh": "5 年及以上"
      },
      {
        "key": "B",
        "en": "Exactly 1 year (12 months)",
        "zh": "恰好 1 年（12 个月）"
      },
      {
        "key": "C",
        "en": "More than 1 year (at least 1 year and 1 day)",
        "zh": "超过 1 年（至少 1 年零 1 天）"
      },
      {
        "key": "D",
        "en": "6 months or more",
        "zh": "6 个月及以上"
      }
    ],
    "answer": "C",
    "expEn": "Long-term capital gains require holding **MORE than 1 year** (1 year + 1 day). Gains on holdings of 1 year or less are short-term and taxed at ordinary income tax rates. Net capital losses may offset up to **$3,000** of ordinary income per year (remainder carries forward indefinitely).",
    "expZh": "长期资本利得须持有**超过 1 年**（至少 1 年零 1 天）；1 年及以内为短期，按普通所得税率计税。若当年净资本亏损，每年最多可抵扣 **$3,000 普通收入**，超额亏损可无限期向后结转！",
    "corePoint": "长期 = > 1 年（1 年零 1 天）；净资本亏损抵普通收入上限 = **$3,000/年**（其余无限结转）。",
    "tip": "陷阱：恰好持有“整 1 年”卖掉仍按**短期**算！一定要 **More than 1 year**。"
  },
  {
    "id": "S3-062",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "商业连续性计划 BCP",
    "difficulty": "core",
    "qEn": "Under FINRA Rule 4370, every member firm must maintain a Business Continuity Plan (BCP) and provide customers with what?",
    "qZh": "根据 FINRA Rule 4370，每家会员券商都必须制定业务连续性计划（BCP），并向客户提供什么？",
    "options": [
      {
        "key": "A",
        "en": "Nothing; BCPs are strictly secret internal memos",
        "zh": "无需披露，BCP 属于机密"
      },
      {
        "key": "B",
        "en": "A guaranteed 10% disaster insurance payout",
        "zh": "保证 10% 的灾难保险赔付"
      },
      {
        "key": "C",
        "en": "Backup physical gold bars in every branch",
        "zh": "在每个分支存放备用金条"
      },
      {
        "key": "D",
        "en": "A BCP disclosure at account opening (and on the firm's website, or by mail on request) explaining how significant business disruptions will be handled",
        "zh": "在开户时书面披露（及官网刊登/应要求邮寄）重大业务中断应对方案说明"
      }
    ],
    "answer": "D",
    "expEn": "Under FINRA Rule 4370(e)-(f), customers receive a BCP disclosure summary at account opening, on the firm's website, and by mail upon request explaining how significant business disruptions will be handled. Two emergency contact persons are reported SEPARATELY to FINRA (not to customers).",
    "expZh": "Rule 4370(e)–(f)：客户收到的是重大业务中断应对说明（开户书面披露、官网刊登、应要求邮寄）。两名应急联系人资料则另行报备给 FINRA（而非发给客户）。",
    "corePoint": "BCP (Rule 4370)：给客户 = 中断应对说明；报 FINRA = 两名应急联系人。",
    "tip": "与 AML 一样，BCP 也是 **Annually（每年）** 必须审查更新！"
  }
);
