window.SIE_QUESTIONS.push(
  {
    "id": "S3-063",
    "section": 3,
    "topic": "Settlement Rules",
    "topicZh": "现金交收 Cash Settlement",
    "difficulty": "core",
    "qEn": "A buyer and seller explicitly agree to settle a stock transaction on a 'cash settlement' basis. When does this trade settle?",
    "qZh": "买卖双方明确约定以“现金交收（Cash Settlement）”方式达成一笔股票交易。该交易何时交收？",
    "options": [
      {
        "key": "A",
        "en": "Next business day (T+1)",
        "zh": "下一个营业日 (T+1)"
      },
      {
        "key": "B",
        "en": "Same day (T+0)",
        "zh": "交易日当天 (T+0)"
      },
      {
        "key": "C",
        "en": "Seller's option up to 60 days",
        "zh": "卖方选择期最长 60 天"
      },
      {
        "key": "D",
        "en": "T+3",
        "zh": "T+3"
      }
    ],
    "answer": "B",
    "expEn": "Cash settlement means **same-day (T+0)** delivery and payment (requires mutual agreement). Regular-way settlement is **T+1**. **Seller's option** allows settlement on a negotiated future date (up to 60 days for stocks).",
    "expZh": "**Cash Settlement** 为当日交收（T+0，须双方同意）；常规交收为 **T+1**；**Seller's Option** 为卖方在约定日（股票常见最长 60 天）交割。",
    "corePoint": "三大交收：Regular-Way = T+1；Cash Settlement = T+0（当日）；Seller's Option = 约定日。",
    "tip": "不要把“Cash Account（现金账户，交易仍按 T+1）”与“Cash Settlement（当日交收 T+0）”混淆！"
  },
  {
    "id": "S3-064",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "止损限价单 Stop-Limit",
    "difficulty": "high-yield",
    "qEn": "An investor owns ABC stock at $50 and places a 'Sell Stop-Limit at $45 / $43'. If ABC gaps overnight straight from $50 down to $40 and stays at $40, what happens?",
    "qZh": "投资者持有现价 $50 的 ABC，挂了一笔 `Sell Stop-Limit @ $45 / $43`。如果次日股价隔夜直接跳空低开至 $40 并一直在 $40 徘徊，会发生什么？",
    "options": [
      {
        "key": "A",
        "en": "The order executes immediately at the $45 stop price",
        "zh": "订单立即按 $45 止损价成交"
      },
      {
        "key": "B",
        "en": "The order executes automatically at the $43 limit price",
        "zh": "订单自动按 $43 限价成交"
      },
      {
        "key": "C",
        "en": "The order turns into a Sell Limit at $43 and goes unfilled",
        "zh": "订单转为 $43 卖出限价单，且在股价低于 $43 时不会成交"
      },
      {
        "key": "D",
        "en": "The order triggers at $40 and fills as a market order",
        "zh": "订单在 $40 触发并转为市价单成交"
      }
    ],
    "answer": "C",
    "expEn": "Once price hits or passes the Stop ($45), a Stop-Limit becomes a **Limit** order at the limit price ($43). Because $40 is BELOW the $43 sell limit, it cannot execute until/unless the stock rebounds to $43 or higher.",
    "expZh": "股价跌穿 $45 触发止损后，订单变成 **$43 卖出限价单（只接受 ≥$43 卖出）**。因市场仅 $40，所以订单**不会成交**，直到反弹回 $43 以上。",
    "corePoint": "Stop-Limit = 触发后变 Limit 单（保底价，但跳空时存在**完全卖不掉**的风险！）。",
    "tip": "普通 Sell Stop 跳空到 $40 会按市价 $40 成交；Sell Stop-Limit 则卡死在 ≥$43 不成交！"
  },
  {
    "id": "S3-065",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "订单有效期 Day vs GTC",
    "difficulty": "core",
    "qEn": "Unless a customer specifies otherwise, how long does a standard stock order remain active?",
    "qZh": "如果客户未特别指定有效期，一笔标准的股票订单默认有效多久？",
    "options": [
      {
        "key": "A",
        "en": "For five trading days from entry",
        "zh": "自委托起五个交易日"
      },
      {
        "key": "B",
        "en": "Good-til-canceled until filled",
        "zh": "长期有效直至成交或撤销"
      },
      {
        "key": "C",
        "en": "For sixty calendar days from entry",
        "zh": "自委托起六十个自然日"
      },
      {
        "key": "D",
        "en": "Until the end of the current trading day",
        "zh": "仅限当日正常交易收盘前有效"
      }
    ],
    "answer": "D",
    "expEn": "All orders are **Day Orders** by default—expiring automatically at the close of regular trading (4:00 PM ET) unless marked GTC or another duration.",
    "expZh": "所有订单默认均为 **Day Order（当日有效）**，美东时间 4:00 PM 收盘未成交即自动失效。",
    "corePoint": "默认 = Day Order（4:00 PM 失效）；GTC 须客户明确指定。",
    "tip": "注意：Day Order 不包括盘后交易时段（除非特别下达 Extended-Hours Limit Order）。"
  },
  {
    "id": "S3-066",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "主推 vs 客户主动",
    "difficulty": "core",
    "qEn": "A client calls their representative and says, 'Please buy 200 shares of Tesla right now—I saw it on the news.' How must the order ticket be marked?",
    "qZh": "客户致电代表说：“我刚看到新闻，现在帮我买 200 股特斯拉。”这张委托单必须标记为：",
    "options": [
      {
        "key": "A",
        "en": "Solicited",
        "zh": "主动推介单 (Solicited)"
      },
      {
        "key": "B",
        "en": "Unsolicited",
        "zh": "客户主动单 (Unsolicited)"
      },
      {
        "key": "C",
        "en": "Short sale",
        "zh": "卖空单 (Short Sale)"
      },
      {
        "key": "D",
        "en": "Discretionary",
        "zh": "全权委托单 (Discretionary)"
      }
    ],
    "answer": "B",
    "expEn": "Because the trade idea originated entirely with the customer—not the representative—it must be marked **Unsolicited**. Marking a solicited trade as unsolicited (to evade suitability rules) is a serious violation.",
    "expZh": "因为交易想法完全源于客户而非代表推荐，委托单须标记为 **Unsolicited（非招揽/客户主动单）**。绝不可把推荐单伪装成 Unsolicited 以逃避适当性检查！",
    "corePoint": "代表推荐 = Solicited；客户自选 = Unsolicited（委托单必标）。",
    "tip": "委托单上即使客户主动要求买风险极高产品，代表也可标记 Unsolicited 后执行（仍须保留真实记录）。"
  },
  {
    "id": "S3-067",
    "section": 3,
    "topic": "Penny Stocks",
    "topicZh": "低价股/仙股规则",
    "difficulty": "high-yield",
    "qEn": "Under SEC penny stock rules (Rule 15g-9), a penny stock is generally defined as an equity security trading at BELOW what price per share (and not listed on a national exchange like NYSE/Nasdaq)?",
    "qZh": "根据 SEC 低价股规则（Rule 15g-9），“仙股/低价股（Penny Stock）”通常是指未在全国性交易所上市且股价低于多少的非上市股票？",
    "options": [
      {
        "key": "A",
        "en": "$5.00 per share",
        "zh": "每股 $5.00"
      },
      {
        "key": "B",
        "en": "$3.00 per share",
        "zh": "每股 $3.00"
      },
      {
        "key": "C",
        "en": "$1.00 per share",
        "zh": "每股 $1.00"
      },
      {
        "key": "D",
        "en": "$10.00 per share",
        "zh": "每股 $10.00"
      }
    ],
    "answer": "A",
    "expEn": "A penny stock is a **non-exchange-listed** (OTC) equity trading **below $5.00**. Before soliciting a **new** penny stock customer, the firm must deliver a Risk Disclosure Document, obtain a **signed suitability statement**, and send **monthly** account statements.",
    "expZh": "低价股是指 **非主板上市（OTC）且股价 < $5.00** 的股票。向新客户推荐前，须交付风险披露文件、取得客户签字的适当性确认书，并须**每月**寄送对账单。",
    "corePoint": "Penny Stock = 非上市 OTC + **< $5.00** + 月度对账单 + 签字适当性声明。",
    "tip": "高危陷阱：如果在 **NYSE 或 Nasdaq** 上市的股票即使跌到 $3，**也不属于** SEC Penny Stock！"
  },
  {
    "id": "S3-068",
    "section": 3,
    "topic": "Senior Exploitation",
    "topicZh": "老年人保护 Rule 2165",
    "difficulty": "high-yield",
    "qEn": "Under FINRA Rule 2165, if a firm reasonably believes that financial exploitation of a specified adult (age 65+, or age 18+ with a mental or physical impairment rendering them unable to protect their own interests) is occurring, how long may it INITIALLY place a temporary hold on disbursements or transactions?",
    "qZh": "根据 FINRA Rule 2165，若券商有合理理由相信特定成年人（65 岁以上或 18 岁以上身心受损者）正遭遇金融诈骗/剥削，**首次**可临时冻结出金或可疑交易最长多少个营业日？",
    "options": [
      {
        "key": "A",
        "en": "5 business days",
        "zh": "5 个营业日"
      },
      {
        "key": "B",
        "en": "30 business days",
        "zh": "30 个营业日"
      },
      {
        "key": "C",
        "en": "15 business days",
        "zh": "15 个营业日"
      },
      {
        "key": "D",
        "en": "25 business days",
        "zh": "25 个营业日"
      }
    ],
    "answer": "C",
    "expEn": "Rule 2165 permits an initial temporary hold of up to 15 business days (extendable by 10 business days after internal review, and 30 more if reported to a state regulator/agency). The firm must notify authorized parties and the Trusted Contact within 2 business days unless unavailable or reasonably suspected of involvement in the exploitation.",
    "expZh": "Rule 2165 允许首次临时冻结最多 15 个营业日（内部核查可再延 10 天，上报州监管机构可再延 30 天），并须在 2 个营业日内通知相关方与可信联系人（若无法联系或疑涉金融剥削则有通知例外）。",
    "corePoint": "Rule 2165：65+ 岁（或 18+ 受损）| 首次冻结 **15 个营业日** | 2 个营业日内通知。",
    "tip": "保护对象年龄数字记牢：**65 岁**！可信联系人须满 **18 岁**！"
  },
  {
    "id": "S3-069",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "晚间交易 vs 择时交易",
    "difficulty": "tricky",
    "qEn": "Which mutual fund practice is ALWAYS strictly illegal under federal securities laws?",
    "qZh": "在共同基金交易中，以下哪一项行为在联邦证券法下**永远属于绝对违法**？",
    "options": [
      {
        "key": "A",
        "en": "Late trading",
        "zh": "晚间交易 (Late Trading)"
      },
      {
        "key": "B",
        "en": "Market timing",
        "zh": "择时交易 (Market Timing)"
      },
      {
        "key": "C",
        "en": "Rights of accumulation",
        "zh": "累积权益 (ROA)"
      },
      {
        "key": "D",
        "en": "Dollar-cost averaging",
        "zh": "定投"
      }
    ],
    "answer": "A",
    "expEn": "**Late trading**—allowing favored investors to trade after 4:00 PM ET at that day's already-known NAV—is **ALWAYS illegal** (violates forward pricing). **Market timing** (frequent short-term in-and-out trading) is NOT strictly illegal, though funds actively discourage and restrict it.",
    "expZh": "**Late Trading（晚间交易）**违反远期定价原则，让特权客户在 4:00 PM 后仍按当日已知净值成交，**永远违法**！而 **Market Timing（择时快进快出）**虽不被基金允许/受限制，但本身并非一律刑事违法。",
    "corePoint": "Late Trading = **绝对违法**；Market Timing = 通常违背基金政策但不绝对违法。",
    "tip": "区分题非常经典：问哪一个“always illegal”，秒选 **Late Trading**！"
  },
  {
    "id": "S3-070",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "晃单/拉抬砸盘",
    "difficulty": "core",
    "qEn": "Placing large fake limit orders with the intent to cancel them before execution solely to trick other market participants about supply and demand is called:",
    "qZh": "故意挂出大量虚假限价单、在成交前火速撤单以误导市场判断供求关系的行为称为：",
    "options": [
      {
        "key": "A",
        "en": "Front-running",
        "zh": "抢跑交易 (Front-Running)"
      },
      {
        "key": "B",
        "en": "Marking the close",
        "zh": "操纵收盘价 (Marking the Close)"
      },
      {
        "key": "C",
        "en": "Matched-order wash trading",
        "zh": "对倒洗售操纵 (Wash Trading)"
      },
      {
        "key": "D",
        "en": "Spoofing / Layering",
        "zh": "晃单 / 分层挂单操纵 (Spoofing / Layering)"
      }
    ],
    "answer": "D",
    "expEn": "**Spoofing** (and layering) involves entering non-bona fide orders with no intent to execute—canceling them to artificially push prices so the trader profits on the opposite side. It is illegal manipulation.",
    "expZh": "**Spoofing / Layering（晃单/虚假分层挂单）**是无真实成交意图、人为制造盘口假象的违法市场操纵行为。",
    "corePoint": "Spoofing = 假挂单真撤单误导方向；Marking the Close = 收盘前砸盘/拉尾盘改收盘价。",
    "tip": "只要看到“intent to cancel before execution / fake orders”，就是 **Spoofing**！"
  },
  {
    "id": "S3-071",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "研究报告前抢跑",
    "difficulty": "core",
    "qEn": "A brokerage firm's research analyst finishes a glowing 'Strong Buy' report on ABC stock scheduled for release tomorrow morning. Before publishing the report, the firm buys ABC for its own trading desk. This is:",
    "qZh": "券商研究部写完了一份看多 ABC 股票的“强力买入”研报，定于明早发布。在发布之前，券商自营部门提前买入 ABC。这属于：",
    "options": [
      {
        "key": "A",
        "en": "Prohibited trading ahead of a research report",
        "zh": "违规抢跑研究报告（Trading Ahead of Research）"
      },
      {
        "key": "B",
        "en": "Permitted proprietary risk hedging",
        "zh": "合规的自营风险对冲"
      },
      {
        "key": "C",
        "en": "Exempt stabilization under Regulation M",
        "zh": "Regulation M 豁免的稳定股价操作"
      },
      {
        "key": "D",
        "en": "Routine market making in the security",
        "zh": "该证券的常规做市行为"
      }
    ],
    "answer": "A",
    "expEn": "Trading ahead of an upcoming material research report (or leaking it to favored clients first) violates FINRA Rule 5280 and ethical standards. Information barriers must separate research from trading/investment banking.",
    "expZh": "在重大研报公开发布前抢先自营或透露给特定大客户，违反 FINRA Rule 5280。券商必须用**信息隔离墙（Information Barrier / Chinese Wall）**隔离研究部与自营/投行部！",
    "corePoint": "抢在客户大单前 = Front-Running；抢在研报发布前 = Trading Ahead of Research（同样禁止）。",
    "tip": "两者核心是一样的：利用**即将引发市场波动的未公开信息**抢跑谋利！"
  },
  {
    "id": "S3-072",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "Pump and Dump",
    "difficulty": "core",
    "qEn": "Spreading false rumors on social media to artificially inflate the price of a thinly traded micro-cap stock, then rapidly selling off shares at the peak, is known as:",
    "qZh": "在社交媒体上散布虚假利好谣言以人为抬高某只低流动性微盘股价格，随后在高位迅速抛售套现，这种骗局叫作：",
    "options": [
      {
        "key": "A",
        "en": "Matched orders",
        "zh": "对倒委托 (Matched Orders)"
      },
      {
        "key": "B",
        "en": "Marking the close",
        "zh": "操纵收盘价 (Marking the Close)"
      },
      {
        "key": "C",
        "en": "Pump and dump",
        "zh": "拉高出货骗局 (Pump and Dump)"
      },
      {
        "key": "D",
        "en": "Short covering",
        "zh": "空头回补"
      }
    ],
    "answer": "C",
    "expEn": "Pump and dump schemes use misleading hype/rumors to drive up illiquid stock prices ('pump'), then insiders sell their holdings ('dump'), crashing the stock and leaving retail investors with severe losses.",
    "expZh": "**Pump and Dump（拉高出货）**常见于低价微盘股：先造谣推高股价（Pump），庄家高位砸盘离场（Dump），留下散户接盘亏损。",
    "corePoint": "Pump and Dump = 散布虚假信息推高微盘股 + 高位倾销。",
    "tip": "常见于未上市主板、信息披露薄弱的 OTC 低价股！"
  },
  {
    "id": "S3-073",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "保证金追缴与股票权益",
    "difficulty": "core",
    "qEn": "An investor buys $10,000 of stock on margin (depositing $5,000 cash, borrowing $5,000). The stock later rises to $14,000. What is the investor's current equity?",
    "qZh": "投资者融资买入 $10,000 股票（自有资金 $5,000，向券商借款 $5,000）。后来股价涨至 $14,000。投资者当前的账户权益（Equity）是多少？",
    "options": [
      {
        "key": "A",
        "en": "$7,000",
        "zh": "$7,000"
      },
      {
        "key": "B",
        "en": "$5,000",
        "zh": "$5,000"
      },
      {
        "key": "C",
        "en": "$9,000",
        "zh": "$9,000"
      },
      {
        "key": "D",
        "en": "$14,000",
        "zh": "$14,000"
      }
    ],
    "answer": "C",
    "expEn": "Basic Long Margin Equation: **Market Value (LMV) − Debit Balance = Equity**. Here: $14,000 − $5,000 = **$9,000** (the debt stays fixed at $5,000!).",
    "expZh": "多头保证金核心公式：**权益 Equity = 当前市值 − 借款余额（Debit）** = $14,000 − $5,000 = **$9,000**（借款始终固定 $5,000，所有涨幅全归投资者！）。",
    "corePoint": "Long Margin：LMV − Debit = Equity（借款不变，市值涨跌全算在 Equity 里）。",
    "tip": "SIE 不考复杂的 SMA 计算，但一定掌握这个简单减法：`市值 − 欠款 = 自己净值`！"
  },
  {
    "id": "S3-074",
    "section": 3,
    "topic": "Margin Accounts",
    "topicZh": "保证金最低权益触发",
    "difficulty": "tricky",
    "qEn": "Using the same example ($5,000 debit), at what market value does a LONG margin account first hit the FINRA 25% minimum maintenance margin level?",
    "qZh": "承上例（固定借款 $5,000），在股票下跌到什么市值时，该多头保证金账户会恰好触及 FINRA 的 **25%** 最低维持保证金线？",
    "options": [
      {
        "key": "A",
        "en": "$6,667",
        "zh": "$6,667"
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
        "en": "$7,500",
        "zh": "$7,500"
      }
    ],
    "answer": "A",
    "expEn": "Shortcut formula for Long Maintenance Call trigger: **Debit Balance ÷ 0.75** = $5,000 ÷ 0.75 = **$6,666.67**. Check: ($6,667 − $5,000) ÷ $6,667 = 25%!",
    "expZh": "多头触及 25% 维持线速算公式：**借款额 ÷ 0.75** = $5,000 ÷ 0.75 = **$6,667**。验算：($6,667 − $5,000) ÷ $6,667 = 25%！",
    "corePoint": "Long 25% 维持线速算 = **Debit ÷ 0.75**（即 `4/3 × 借款额`）。",
    "tip": "考前背下这个 2 秒公式：**Debit ÷ 0.75**，再难的追保题都秒算！"
  },
  {
    "id": "S3-075",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "OFAC 名单筛查",
    "difficulty": "high-yield",
    "qEn": "Before accepting funds from a new customer, a broker-dealer must check the customer's name against which government list to prevent doing business with sanctioned individuals or terrorists?",
    "qZh": "在接收新客户资金之前，券商必须核对哪一份政府名单，以防止与受制裁人员或恐怖分子开展业务？",
    "options": [
      {
        "key": "A",
        "en": "National Do-Not-Call (DNC) Registry",
        "zh": "国家拒接推销电话名单（DNC）"
      },
      {
        "key": "B",
        "en": "FINRA BrokerCheck disciplinary database",
        "zh": "FINRA BrokerCheck 纪律处分数据库"
      },
      {
        "key": "C",
        "en": "OFAC Specially Designated Nationals (SDN) list",
        "zh": "美国财政部 OFAC 特别指定国民（SDN）制裁名单"
      },
      {
        "key": "D",
        "en": "SEC Regulation D accredited investor list",
        "zh": "SEC Regulation D 合格投资者名单"
      }
    ],
    "answer": "C",
    "expEn": "The Office of Foreign Assets Control (**OFAC**), part of the U.S. Treasury, maintains the SDN list of blocked/sanctioned persons and countries. If a match occurs, firms must **block/freeze** the assets and notify OFAC—never accept or return the funds.",
    "expZh": "美国财政部下属 **OFAC（海外资产控制办公室）** 维护 SDN 制裁名单。一旦匹配命中，券商必须立即**冻结资产并上报 OFAC**，绝不可私自退还资金！",
    "corePoint": "OFAC 命中 = **冻结（Block）+ 上报**（不可退回给客户！）。",
    "tip": "别把 **National DNC**（防电话推销）与 **OFAC**（反恐/金融制裁）混淆！"
  },
  {
    "id": "S3-076",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "洗钱红旗信号 Red Flags",
    "difficulty": "core",
    "qEn": "Which of the following behaviors by a customer would be considered a classic AML 'red flag'?",
    "qZh": "以下哪一种客户行为会被视为典型的反洗钱（AML）“红旗警报（Red Flag）”？",
    "options": [
      {
        "key": "A",
        "en": "Wiring large deposits offshore shortly after opening with minimal trading",
        "zh": "开户后几乎不做交易就迅速将大额入金电汇至离岸账户"
      },
      {
        "key": "B",
        "en": "Requesting a prospectus and expense breakdown before investing $50,000",
        "zh": "在投入 $50,000 前索取招股说明书和费用明细"
      },
      {
        "key": "C",
        "en": "Transferring $150,000 from an existing brokerage account via ACATS",
        "zh": "通过 ACATS 从既有券商账户转入 $150,000"
      },
      {
        "key": "D",
        "en": "Depositing monthly payroll sums into a target-date retirement fund",
        "zh": "每月通过工资定投目标日期退休基金"
      }
    ],
    "answer": "A",
    "expEn": "Common AML red flags include evasiveness about ID/source of funds, structuring deposits near $10,000, using the brokerage account merely as a pass-through bank/wire hub with no genuine investing, or sudden activity inconsistent with the client's profile.",
    "expZh": "典型 AML 红旗信号：回避身份核验/资金来源、频繁在 $10,000 附近拆分存现、将证券账户纯粹当“过账跳板”迅速转往无关离岸账户、交易规模远超个人财务状况等。",
    "corePoint": "AML 四大红旗：逃避 CIP、拆分 $10K、账户无投资只转钱、资金与身份严重不符。",
    "tip": "遇到红旗信号怎么办？内部上报 **AML 合规官**，由其评估是否 30 天内向 FinCEN 报 **SAR**（绝不通知客户！）。"
  },
  {
    "id": "S3-077",
    "section": 3,
    "topic": "Communications",
    "topicZh": "成立首年预审 10 天",
    "difficulty": "core",
    "qEn": "For a FINRA member broker-dealer during its FIRST year of operations, when must it file most retail communications with FINRA's Advertising Regulation Department?",
    "qZh": "对于成立**第一年**的新 FINRA 会员券商，其绝大多数零售沟通材料（Retail Communications）须在什么时候提交给 FINRA 预审？",
    "options": [
      {
        "key": "A",
        "en": "Within 30 calendar days AFTER first use",
        "zh": "首次使用后 30 个自然日内"
      },
      {
        "key": "B",
        "en": "Within 10 business days AFTER first use",
        "zh": "首次使用后 10 个营业日内"
      },
      {
        "key": "C",
        "en": "Within 30 calendar days AFTER year-end",
        "zh": "年底后 30 个自然日内"
      },
      {
        "key": "D",
        "en": "At least 10 business days PRIOR to use",
        "zh": "至少在首次使用前 10 个营业日"
      }
    ],
    "answer": "D",
    "expEn": "New member firms (in their **first year**) must pre-file most retail communications with FINRA at least **10 business days prior** to first use. Established firms file certain categories (e.g., mutual fund/VA ads) within **10 business days after** use.",
    "expZh": "新成立第一年的券商须在首次使用**前 10 个营业日**报送预审；成熟券商对部分特定产品广告（如共同基金/变额年金）则为首次使用**后 10 个营业日内**备案。",
    "corePoint": "新券商首年 = **10 个营业日前预审**；老券商特定产品 = **10 个营业日后备案**。",
    "tip": "记忆：“新人先批后用（Before），老人先用后报（After）”，都是 **10 个营业日**！"
  },
  {
    "id": "S3-078",
    "section": 3,
    "topic": "Communications",
    "topicZh": "历史业绩与承诺",
    "difficulty": "core",
    "qEn": "Which of the following is REQUIRED when showing past performance in a mutual fund retail communication?",
    "qZh": "在共同基金零售宣传材料中展示历史业绩时，必须遵守哪项要求？",
    "options": [
      {
        "key": "A",
        "en": "Project comparable returns for the next 12 months",
        "zh": "预测未来 12 个月获得类似回报"
      },
      {
        "key": "B",
        "en": "Highlight the single best-performing calendar year",
        "zh": "仅重点展示表现最好的单个日历年"
      },
      {
        "key": "C",
        "en": "State that past results do not guarantee future returns",
        "zh": "明确披露过往业绩不保证未来表现"
      },
      {
        "key": "D",
        "en": "Present annualized returns gross of fees and sales loads",
        "zh": "剔除费用和销售费展示年化回报"
      }
    ],
    "answer": "C",
    "expEn": "Rule 2210 requires fair, balanced, non-misleading communications: past performance must state it does NOT guarantee future results, present standardized periods (1-, 5-, 10-year or since inception), and reflect fees/loads.",
    "expZh": "Rule 2210 要求沟通须公平、平衡、无误导：必须标注“过往业绩不保证未来结果”，展示标准时段（1/5/10 年），且必须扣除相关费用与销售费。",
    "corePoint": "公平平衡原则：风险与收益并重，严禁挑拣最好年份（Cherry-Picking）或预测保证回报。",
    "tip": "考试看到 “balanced / disclose risks / not guarantee future” 通常就是正确合规表述！"
  },
  {
    "id": "S3-079",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "Form CRS 交付",
    "difficulty": "high-yield",
    "qEn": "What is the purpose of SEC Form CRS (Customer Relationship Summary) delivered to retail investors under Regulation Best Interest?",
    "qZh": "在 Reg BI 框架下，向零售投资者交付的 **Form CRS（客户关系摘要）** 的作用是什么？",
    "options": [
      {
        "key": "A",
        "en": "To replace the statutory prospectus for equity and bond IPOs",
        "zh": "替代股票与债券 IPO 的法定招股说明书"
      },
      {
        "key": "B",
        "en": "To report daily customer cash transactions exceeding $10,000",
        "zh": "上报单日超 $10,000 的客户现金交易"
      },
      {
        "key": "C",
        "en": "To register a new broker-dealer representative on Web CRD",
        "zh": "在 Web CRD 上为新券商代表办理从业注册"
      },
      {
        "key": "D",
        "en": "To summarize services, fees, conflicts, and discipline",
        "zh": "简明总结服务类型、收费、利益冲突与受处罚记录"
      }
    ],
    "answer": "D",
    "expEn": "Form CRS is a brief (max 2–4 pages), plain-English summary covering (1) relationships and services, (2) fees/costs, (3) conflicts of interest & standard of conduct, and (4) disciplinary history—with conversation starter questions.",
    "expZh": "Form CRS 是一份 2-4 页的通俗摘要，列明服务范围、费用、利益冲突/行为标准及合规纪律记录，帮助散户一眼看懂券商与投顾的区别。",
    "corePoint": "Form CRS = 面向 Retail 客户 + 2~4 页通俗摘要（开户前交付）。",
    "tip": "区别：**Form CRS** 给散户看；**Form U4** 是员工注册；**Form BD** 是券商注册！"
  },
  {
    "id": "S3-080",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "联名账户支票签发",
    "difficulty": "core",
    "qEn": "Two spouses hold a JTWROS joint account. One spouse calls to request a $5,000 withdrawal check sent from the account. How must the check be made payable?",
    "qZh": "一对夫妻共同持有 JTWROS 联名账户，其中一方致电要求提取 $5,000 支票。该支票抬头必须怎么开具？",
    "options": [
      {
        "key": "A",
        "en": "Payable to bearer or cash for immediate pickup",
        "zh": "开具为不记名或现金支票供立即提取"
      },
      {
        "key": "B",
        "en": "Payable jointly to all named account owners",
        "zh": "必须写明全部联名账户持有人的姓名"
      },
      {
        "key": "C",
        "en": "Payable solely to the spouse requesting funds",
        "zh": "仅开给提出提取请求的那一方配偶"
      },
      {
        "key": "D",
        "en": "Payable to the rep's firm for further credit",
        "zh": "开给代表所属券商代为入账"
      }
    ],
    "answer": "B",
    "expEn": "In any joint account, **either owner may enter trades alone**, but **checks/withdrawals MUST be made payable to ALL owners jointly** (unless all owners sign written authorization otherwise).",
    "expZh": "在所有联名账户中：**任何一方均可单独下单交易**，但**出金支票抬头必须写上所有联名人的姓名**（除非全体共同书面授权）。",
    "corePoint": "联名账户口诀：“下单可单人，开票须全员”。",
    "tip": "同样禁止将支票直接开给“Cash”或开到经纪人个人账户！"
  },
  {
    "id": "S3-081",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "遗产账户开户与死亡",
    "difficulty": "core",
    "qEn": "Upon learning that a sole individual account holder has died, what must the broker-dealer do IMMEDIATELY?",
    "qZh": "一旦得知个人独资账户（Individual Account）的持有人已经去世，券商必须**立即**做什么？",
    "options": [
      {
        "key": "A",
        "en": "Freeze the account, cancel open orders, and terminate any POA",
        "zh": "立即冻结账户、撤销未成交挂单并终止一切授权（POA）"
      },
      {
        "key": "B",
        "en": "Transfer assets to the client's attorney upon verbal request",
        "zh": "仅凭口头要求将资产转给客户律师"
      },
      {
        "key": "C",
        "en": "Liquidate all equity holdings to cash to preserve account value",
        "zh": "立即将全部股票清仓变现以保全价值"
      },
      {
        "key": "D",
        "en": "Continue honoring orders entered under a durable POA on file",
        "zh": "继续执行已留档的持久授权书（Durable POA）下单"
      }
    ],
    "answer": "A",
    "expEn": "On death of an account holder: (1) freeze the account and mark it deceased, (2) cancel open orders, (3) **any POA immediately terminates**, (4) obtain certified death certificate, letters testamentary (executor authority), and estate tax ID/waiver.",
    "expZh": "客户身故处理三步：① **冻结账户**；② **撤销所有未成交挂单**；③ **终止一切授权（包括 Durable POA！）**。待收到死亡证明与遗嘱执行书（Letters Testamentary）后交由遗产执行人处理。",
    "corePoint": "身故 = 冻结 + 撤单 + 废除全部 POA + 查 Letters Testamentary。",
    "tip": "若是 **TOD（Transfer on Death）** 个人账户，则可绕过遗嘱认证程序（Probate），直接转给指定受益人！"
  },
  {
    "id": "S3-082",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "UGMA / UTMA 账户规则",
    "difficulty": "core",
    "qEn": "A grandparent opens a UTMA custodial account for their 10-year-old grandchild and deposits $20,000. Which statement is TRUE?",
    "qZh": "祖父母为 10 岁的孙子开立了一个 UTMA 托管账户并存入 $20,000。以下哪项陈述是正确的？",
    "options": [
      {
        "key": "A",
        "en": "The gift is irrevocable and transfers outright at the age of majority",
        "zh": "赠与不可撤销，且在未成年人成年后须全额移交给本人"
      },
      {
        "key": "B",
        "en": "Two custodians may jointly manage funds for multiple minor beneficiaries",
        "zh": "可由两名托管人共同为多名未成年受益人管理同一账户"
      },
      {
        "key": "C",
        "en": "The custodian may trade on margin to pursue higher long-term growth",
        "zh": "托管人可使用融资杠杆以追求更高的长期增长"
      },
      {
        "key": "D",
        "en": "The grandparent may reclaim the $20,000 gift at any time before age 18",
        "zh": "祖父母在孙子年满 18 岁前可随时取回 $20,000 赠与"
      }
    ],
    "answer": "A",
    "expEn": "UGMA/UTMA rules: **1 custodian, 1 minor** per account; gifts are **irrevocable**; taxed under the **minor's SSN** (kiddie tax may apply); **no margin/shorting/uncovered options**; transfers outright at majority (18–21 depending on state, UTMA up to 25 in some states).",
    "expZh": "UGMA/UTMA 规则：**一户一名托管人 + 一名未成年人**；赠与**不可撤销**；用**未成年人 SSN** 报税；**禁止融资融券**；成年后无条件移交本人（即使不想给也不行！）。",
    "corePoint": "UGMA/UTMA = 1-to-1 + 不可撤销 + 禁 Margin + 成年移交。",
    "tip": "如果父母想保留“不让孩子乱花钱”的控制权，选 **529 Plan**，不要选 UGMA/UTMA！"
  },
  {
    "id": "S3-083",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "DB vs DC 退休计划",
    "difficulty": "core",
    "qEn": "Which statement correctly distinguishes a Defined Benefit (DB) pension plan from a Defined Contribution (DC) plan like a 401(k)?",
    "qZh": "以下哪项准确区分了“固定给付型（DB）养老金”与“固定缴费型（DC，如 401(k)）”退休计划？",
    "options": [
      {
        "key": "A",
        "en": "Both DB and DC plans strictly prohibit matching employer contributions",
        "zh": "DB 与 DC 计划均严格禁止雇主匹配缴费"
      },
      {
        "key": "B",
        "en": "DB plans cover only self-employed workers; DC plans cover corporations",
        "zh": "DB 计划仅限自雇人士；DC 计划仅限企业员工"
      },
      {
        "key": "C",
        "en": "Employer bears risk in a DB plan; employee bears risk in a DC plan",
        "zh": "DB 计划由雇主承担投资风险；DC 计划由员工承担投资风险"
      },
      {
        "key": "D",
        "en": "DB plans tie payouts to market returns; DC plans guarantee fixed payouts",
        "zh": "DB 计划给付挂钩市场回报；DC 计划保证固定给付"
      }
    ],
    "answer": "C",
    "expEn": "Defined **Benefit** promises a fixed retirement benefit (formula based on salary/years of service)—employer bears investment risk. Defined **Contribution** (401(k), 403(b)) specifies contribution amounts—**employee** chooses investments and bears investment risk.",
    "expZh": "**DB（固定给付）**承诺退休领多少钱，投资亏损由**雇主**兜底；**DC（固定缴费，如 401k/403b）**仅确定存多少钱，投资盈亏由**员工**自负！",
    "corePoint": "DB = 雇主担风险（传统养老金）；DC (401k/403b) = 员工担风险。",
    "tip": "记住：403(b) 是给**公立学校、非营利医院/机构**员工用的类似 401(k) 计划！"
  },
  {
    "id": "S3-084",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "IRA 间接转存 60 天",
    "difficulty": "high-yield",
    "qEn": "If a customer withdraws money directly from one Traditional IRA intending to perform an indirect 'rollover' into another Traditional IRA, within how many days must the funds be redeposited—and how often is this allowed?",
    "qZh": "如果客户从传统 IRA 直接取出资金，打算通过“间接转存（Indirect Rollover）”存入另一家传统 IRA，必须在多少天内重新存入？每 12 个月最多允许几次？",
    "options": [
      {
        "key": "A",
        "en": "30 calendar days; unlimited times yearly",
        "zh": "30 个自然日内；每年不限次数"
      },
      {
        "key": "B",
        "en": "365 calendar days; once per lifetime",
        "zh": "365 个自然日内；终身仅限 1 次"
      },
      {
        "key": "C",
        "en": "60 calendar days; once per 12-month period",
        "zh": "60 个自然日内；每 12 个月仅限 1 次"
      },
      {
        "key": "D",
        "en": "90 calendar days; twice per year",
        "zh": "90 个自然日内；每年最多 2 次"
      }
    ],
    "answer": "C",
    "expEn": "An **indirect rollover** (money touches the client's hands) must be completed within **60 calendar days** and is limited to **once per 12 months**. A **direct trustee-to-trustee transfer** has NO limit on frequency and NO tax withholding.",
    "expZh": "**间接转存（Rollover）**：须在 **60 个自然日内**重新存入，且每 **12 个月仅限 1 次**！若是**机构间直接转户（Direct Transfer）**，则**次数不限且无预扣税**。",
    "corePoint": "Rollover = **60 天 + 每年 1 次**；Direct Trustee-to-Trustee Transfer = **无限次**。",
    "tip": "考题陷阱：若钱从公司 **401(k)** 间接转出给本人支票，会触发 **20% 强制预扣税**——所以永远优先选 Direct Rollover！"
  },
  {
    "id": "S3-085",
    "section": 3,
    "topic": "Trading & Market Rules",
    "topicZh": "交易大厅与 NBBO",
    "difficulty": "core",
    "qEn": "Under SEC Regulation NMS (Order Protection Rule / Rule 611), broker-dealers must execute customer orders at prices no worse than the:",
    "qZh": "根据 SEC Regulation NMS（订单保护规则），券商执行客户订单时不得劣于：",
    "options": [
      {
        "key": "A",
        "en": "Opening auction price of the day",
        "zh": "当日开盘集合竞价价格"
      },
      {
        "key": "B",
        "en": "Highest trade price of the past year",
        "zh": "过去一年最高成交价"
      },
      {
        "key": "C",
        "en": "Previous day's closing midpoint",
        "zh": "前一日收盘中间价"
      },
      {
        "key": "D",
        "en": "National Best Bid and Offer (NBBO)",
        "zh": "全国最优买卖报价（NBBO）"
      }
    ],
    "answer": "D",
    "expEn": "Reg NMS protects investors against 'trade-throughs'—meaning orders must execute at the **National Best Bid and Offer (NBBO)** (highest bid across all exchanges for sellers, lowest ask across all exchanges for buyers).",
    "expZh": "Reg NMS（防穿仓保护规则）确保客户按全市场最优报价 **NBBO** 成交：卖出拿到全网最高 Bid，买入付全网最低 Ask。",
    "corePoint": "NBBO = National Best Bid (最高买价) and Offer (最低卖价)。",
    "tip": "在“Best Execution（最佳执行）”考点里，最核心的基准就是 NBBO！"
  },
  {
    "id": "S3-086",
    "section": 3,
    "topic": "Trading & Quotes",
    "topicZh": "整手与零股",
    "difficulty": "core",
    "qEn": "In equity trading, a 'round lot' normally consists of how many shares?",
    "qZh": "在股票交易中，一个标准的“整手（Round Lot）”通常是多少股？",
    "options": [
      {
        "key": "A",
        "en": "10 shares",
        "zh": "10 股"
      },
      {
        "key": "B",
        "en": "1,000 shares",
        "zh": "1,000 股"
      },
      {
        "key": "C",
        "en": "100 shares",
        "zh": "100 股"
      },
      {
        "key": "D",
        "en": "50 shares",
        "zh": "50 股"
      }
    ],
    "answer": "C",
    "expEn": "A standard round lot for stocks is **100 shares** (less than 100 shares is an **odd lot**; 100+ non-multiples like 140 shares are **mixed lots**). A block trade is typically **10,000+ shares** or $200,000+.",
    "expZh": "股票标准整手 = **100 股**；不足 100 股为**零股（Odd Lot）**；如 140 股为**混合手（Mixed Lot）**；**大宗交易（Block Trade）**通常指 ≥10,000 股或 ≥$200,000。",
    "corePoint": "Round Lot = 100 股；Odd Lot < 100 股；Block = ≥10,000 股。",
    "tip": "对于债券，通常 1 张（$1,000 面值）即可成交，机构大额交易常以 $1M 为单位。"
  },
  {
    "id": "S3-087",
    "section": 3,
    "topic": "Records & Electronic Delivery",
    "topicZh": "电子交付三原则",
    "difficulty": "core",
    "qEn": "When delivering required documents (such as prospectuses or statements) electronically instead of on paper, what three SEC requirements must be met?",
    "qZh": "券商以电子方式（而非纸质）交付招股说明书或对账单等法定文件时，必须满足 SEC 哪三项要求？",
    "options": [
      {
        "key": "A",
        "en": "Prior approval from FINRA and the IRS",
        "zh": "事先取得 FINRA 与 IRS 批准"
      },
      {
        "key": "B",
        "en": "Notice, Access, and Evidence of delivery",
        "zh": "通知（Notice）、可获取（Access）与交付证据（Evidence）"
      },
      {
        "key": "C",
        "en": "Registration, Encryption, and Archiving",
        "zh": "注册、加密与归档"
      },
      {
        "key": "D",
        "en": "Signed consent and encrypted archiving",
        "zh": "签字同意与加密归档"
      }
    ],
    "answer": "B",
    "expEn": "SEC electronic delivery guidance requires **Notice** (alert customer document is available), **Access** (easy, non-burdensome access comparable to paper), and **Evidence** (reasonable assurance of receipt/consent).",
    "expZh": "电子交付三原则：**Notice（及时通知）**、**Access（便捷获取且与纸质同等容易）**、**Evidence（留存客户同意与送达证据）**。",
    "corePoint": "E-Delivery = Notice + Access + Evidence（且客户随时有权要求免费换回纸质版！）。",
    "tip": "记住助记词：**N-A-E**（Notice, Access, Evidence）。"
  },
  {
    "id": "S3-088",
    "section": 3,
    "topic": "Books & Records",
    "topicZh": "WORM 存档格式",
    "difficulty": "core",
    "qEn": "Under SEC Rule 17a-4, electronic broker-dealer records historically must be preserved in a non-rewriteable, non-erasable format known as:",
    "qZh": "根据 SEC Rule 17a-4，券商电子档案通常必须以不可篡改、不可擦除的哪种格式保存（或符合等效审计追踪标准）？",
    "options": [
      {
        "key": "A",
        "en": "WORM (Write Once, Read Many)",
        "zh": "WORM（一次写入、多次读取）"
      },
      {
        "key": "B",
        "en": "Editable spreadsheet archive",
        "zh": "可编辑的电子表格存档"
      },
      {
        "key": "C",
        "en": "Compressed cloud backup file",
        "zh": "压缩的云端备份文件"
      },
      {
        "key": "D",
        "en": "Encrypted ephemeral chat log",
        "zh": "加密的临时聊天记录"
      }
    ],
    "answer": "A",
    "expEn": "Rule 17a-4 requires electronic records to be preserved in **WORM** format (Write Once, Read Many)—or an approved audit-trail alternative—so records cannot be altered or deleted. Using unauthorized apps like personal WhatsApp/texting for business violates recordkeeping rules!",
    "expZh": "电子档案须采用 **WORM（一次写入、多次读取）** 防篡改格式（或合规审计追踪替代方案）。**严禁**用私人微信、WhatsApp 或短信开展未留痕业务沟通！",
    "corePoint": "WORM = 不可改不可删；严禁使用未监控的私人聊天软件沟通业务。",
    "tip": "近年来 FINRA/SEC 开出的巨额罚单很多就是因为员工用“off-channel communications（私人短信/聊天工具）”！"
  },
  {
    "id": "S3-089",
    "section": 3,
    "topic": "Privacy & Reg S-P",
    "topicZh": "隐私退出豁免",
    "difficulty": "core",
    "qEn": "Under Regulation S-P, in which situation is a broker-dealer permitted to share a customer's nonpublic personal information (NPI) WITHOUT giving the customer an opt-out right?",
    "qZh": "根据 Regulation S-P，在以下哪一种情形下，券商可以**无需**给予客户“选择退出（Opt-Out）”权而提供客户非公开个人信息（NPI）？",
    "options": [
      {
        "key": "A",
        "en": "Sharing Social Security numbers with a nonaffiliated insurer",
        "zh": "向非关联保险机构提供客户 SSN"
      },
      {
        "key": "B",
        "en": "Responding to a court subpoena or FINRA/SEC regulatory examination",
        "zh": "响应法院传票或 FINRA/SEC 监管检查"
      },
      {
        "key": "C",
        "en": "Providing account data to a nonaffiliated lender for offers",
        "zh": "向非关联贷款机构提供账户数据以作营销"
      },
      {
        "key": "D",
        "en": "Selling client email lists to an unaffiliated marketer",
        "zh": "将客户邮箱名单出售给非关联营销公司"
      }
    ],
    "answer": "B",
    "expEn": "Exceptions to Reg S-P opt-out include legal/regulatory requests (subpoenas, SEC/FINRA exams, IRS), clearing/servicing the customer's own account (e.g., clearing firm), and fraud prevention.",
    "expZh": "Reg S-P 豁免情形包括：履行法律/监管要求（法院传票、SEC/FINRA 检查、IRS）、为完成客户交易必须交由清算券商处理，以及防范欺诈。",
    "corePoint": "监管检查 / 法院传票 / 清算行服务 → 无需 Opt-Out；无关第三方营销 → 必须提供 Opt-Out。",
    "tip": "常识就能秒选：绝不可能让客户“Opt-Out 拒绝接受 SEC/FINRA 调查”！"
  },
  {
    "id": "S3-090",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "混同资产 Commingling",
    "difficulty": "core",
    "qEn": "A broker-dealer places customers' fully paid cash securities into the same collateral pool as the firm's own inventory stocks to secure a bank loan. This illegal practice is:",
    "qZh": "券商将客户已全额付清的股票与券商自有库存股票混放在一起质押给银行贷款。这种违法行为称为：",
    "options": [
      {
        "key": "A",
        "en": "Front-running",
        "zh": "抢跑交易 (Front-Running)"
      },
      {
        "key": "B",
        "en": "Permitted rehypothecation",
        "zh": "合规再质押"
      },
      {
        "key": "C",
        "en": "Freeriding",
        "zh": "空手套白狼 (Freeriding)"
      },
      {
        "key": "D",
        "en": "Commingling",
        "zh": "混同资产 (Commingling)"
      }
    ],
    "answer": "D",
    "expEn": "Fully paid customer securities must be **segregated** from firm assets and may NEVER be pledged for loans. Mixing customer and firm securities/funds is prohibited **commingling** (a hypothecation violation).",
    "expZh": "客户**全额付清的证券（Fully Paid Securities）**必须与券商自有资产**严格隔离托管（Segregated）**，严禁质押或混放！",
    "corePoint": "Commingling = 客户资产与券商自有资产混放（绝对禁止）；Excess margin securities 也须隔离！",
    "tip": "记忆：只有客户**欠券商钱的保证金股票**（按 140% 限额）才可合法再质押。"
  },
  {
    "id": "S3-091",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "客户账户更新 36 个月",
    "difficulty": "core",
    "qEn": "For retail accounts with suitability information on file, how often must a broker-dealer send the account record to the customer to verify accuracy?",
    "qZh": "对于留有适当性资料的零售账户，券商至少须多久向客户发送一次账户记录以核对信息准确性？",
    "options": [
      {
        "key": "A",
        "en": "Every 60 months",
        "zh": "每 60 个月"
      },
      {
        "key": "B",
        "en": "Every 6 months",
        "zh": "每 6 个月"
      },
      {
        "key": "C",
        "en": "Every 12 months",
        "zh": "每 12 个月"
      },
      {
        "key": "D",
        "en": "Every 36 months",
        "zh": "每 36 个月"
      }
    ],
    "answer": "D",
    "expEn": "Under SEC Rule 17a-3, firms must send a copy of the account record to the customer within **30 days** of opening and then at least every **36 months (3 years)** thereafter to confirm accuracy.",
    "expZh": "根据 SEC Rule 17a-3，开户后 **30 天内**须发一份账户记录给客户核对，此后至少每 **36 个月（3 年）** 重新发送核验一次！",
    "corePoint": "账户信息核对：开户后 **30 天** + 此后每 **36 个月（3 年）**。",
    "tip": "对比其他时间：对账单 = 月/季；CE 与 AML 测试 = 每年；账户记录核对 = 每 3 年！"
  },
  {
    "id": "S3-092",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "其他会员公司雇员开户",
    "difficulty": "core",
    "qEn": "A prospective client reveals on the new account form that they are an employee of another FINRA member broker-dealer. Before opening the account, what must the executing broker-dealer ensure?",
    "qZh": "一位潜在客户在新开户表上披露自己是另一家 FINRA 会员券商的员工。在为其开户前，执行券商必须确保做到什么？",
    "options": [
      {
        "key": "A",
        "en": "Report the new account directly to the IRS and SEC prior to approval",
        "zh": "在批准开户前直接向 IRS 和 SEC 报告"
      },
      {
        "key": "B",
        "en": "Treat the client as a standard retail customer with no added controls",
        "zh": "按普通零售客户处理，无需额外管控"
      },
      {
        "key": "C",
        "en": "Confirm employer written consent and send duplicates upon request",
        "zh": "确认雇主券商书面同意，并在要求时抄送确认单与对账单"
      },
      {
        "key": "D",
        "en": "Permanently decline the account due to FINRA conflict restrictions",
        "zh": "因 FINRA 利益冲突限制永久拒绝开户"
      }
    ],
    "answer": "C",
    "expEn": "FINRA Rule 3210 requires associated persons of another member firm to obtain **prior written consent** from their employer before opening a securities account, and the executing firm must provide duplicate confirms/statements if requested.",
    "expZh": "FINRA Rule 3210 规定，他家券商从业人员开户须获其雇主**事先书面同意**，执行券商应按要求向对方合规部门抄送对账单与交易确认单。",
    "corePoint": "Rule 3210 双方责任：员工拿书面同意，执行券商抄送对账单/确认单。",
    "tip": "这条同样适用于员工的**配偶、未成年子女**及其他受其财务关联控制的账户！"
  },
  {
    "id": "S3-093",
    "section": 3,
    "topic": "Trading & Market Structure",
    "topicZh": "市场订单 vs 盘后风险",
    "difficulty": "core",
    "qEn": "Which order type is MOST appropriate—and typically REQUIRED—when trading during extended-hours (pre-market or after-hours) sessions?",
    "qZh": "在美股盘前或盘后延长交易时段（Extended-Hours）下单时，哪一种订单类型最为合适且通常为券商强制要求？",
    "options": [
      {
        "key": "A",
        "en": "Trailing stop market order",
        "zh": "跟踪止损市价单"
      },
      {
        "key": "B",
        "en": "Limit order",
        "zh": "限价单 (Limit Order)"
      },
      {
        "key": "C",
        "en": "Market order",
        "zh": "市价单"
      },
      {
        "key": "D",
        "en": "Fill-or-kill market order",
        "zh": "市价 FOK 单"
      }
    ],
    "answer": "B",
    "expEn": "Extended-hours trading suffers from **lower liquidity, wider bid-ask spreads, and higher volatility**. Therefore, broker-dealers generally accept **Limit Orders only** to protect investors from terrible executions.",
    "expZh": "盘前/盘后时段流动性低、买卖价差大、波动剧烈，因此券商通常只允许下达 **Limit Order（限价单）** 以保护客户免受极端滑点伤害。",
    "corePoint": "延长时段三大风险：低流动性 + 宽价差 + 高波动 → 只能用 **Limit Order**。",
    "tip": "同样道理，买**低流动性场外股**或**盘后股**，永远优先推荐限价单！"
  },
  {
    "id": "S4-019",
    "section": 4,
    "topic": "Statutory Disqualification",
    "topicZh": "法定失格 vs 需披露",
    "difficulty": "high-yield",
    "qEn": "Which of the following misdemeanor convictions within the past 10 years triggers AUTOMATIC statutory disqualification from registering with a FINRA member firm?",
    "qZh": "在过去 10 年内，以下哪一种**轻罪（Misdemeanor）**定罪会触发 FINRA 的**自动法定失格（Statutory Disqualification）**？",
    "options": [
      {
        "key": "A",
        "en": "A personal bankruptcy filing within the past 10 years",
        "zh": "过去 10 年内申请个人破产"
      },
      {
        "key": "B",
        "en": "A misdemeanor traffic or municipal parking violation",
        "zh": "交通轻罪或市政违章停车"
      },
      {
        "key": "C",
        "en": "A misdemeanor DUI conviction (driving under the influence)",
        "zh": "酒驾轻罪定罪 (DUI)"
      },
      {
        "key": "D",
        "en": "A misdemeanor involving theft, fraud, or securities",
        "zh": "涉及盗窃、欺诈或证券的轻罪定罪"
      }
    ],
    "answer": "D",
    "expEn": "For **felonies**, ANY felony conviction in the past 10 years disqualifies. For **misdemeanors**, ONLY convictions involving **money, fraud, theft, false statements, bribery, or securities** within 10 years disqualify. A misdemeanor DUI must be disclosed on U4 (no automatic disqualification).",
    "expZh": "**重罪（Felony）**：10 年内**任何**重罪均失格；**轻罪（Misdemeanor）**：10 年内仅限涉**资金/欺诈/盗窃/虚假陈述/证券**的轻罪才失格。酒驾轻罪通常不自动失格（但**重罪 DUI** 会！）。",
    "corePoint": "10 年回顾期：任何 Felony 失格；仅涉钱/欺诈/证券的 Misdemeanor 失格。",
    "tip": "考试高频陷阱：故意写“Misdemeanor DUI”让你误选失格，记住只要不是 Felony、且不涉钱财证券，就不自动失格！"
  },
  {
    "id": "S4-020",
    "section": 4,
    "topic": "Registration & U4",
    "topicZh": "Form U4 变更时限",
    "difficulty": "high-yield",
    "qEn": "A registered representative changes their residential address (a routine update). Within how many calendar days must they amend their Form U4? What if it involves a statutory disqualification event?",
    "qZh": "注册代表搬家更换了住址（常规变更），须在多少天内更新 Form U4？如果发生的是**法定失格重大事件**，则须在多少天内更新？",
    "options": [
      {
        "key": "A",
        "en": "90 days for both",
        "zh": "两者均为 90 天"
      },
      {
        "key": "B",
        "en": "10 days routine; 30 days statutory disqualification",
        "zh": "常规 10 天；重大失格 30 天"
      },
      {
        "key": "C",
        "en": "Annually on December 31",
        "zh": "每年 12 月 31 日统一更新"
      },
      {
        "key": "D",
        "en": "30 days routine; 10 days statutory disqualification",
        "zh": "常规变更 30 天内；法定失格重大事件 10 天内"
      }
    ],
    "answer": "D",
    "expEn": "Routine Form U4 updates (e.g., address change, name change) must be filed within **30 days**. Updates involving a **statutory disqualification** event must be filed promptly—within **10 days**!",
    "expZh": "Form U4 常规信息变更（搬家、改名等）= **30 天内**；涉及法定失格的重大事件 = **10 天内**紧急上报！",
    "corePoint": "U4 双数字：普通变更 **30 天**；法定失格事件 **10 天**。",
    "tip": "记忆：“大事加急 **10 天**，小事常规 **30 天**”。"
  },
  {
    "id": "S4-021",
    "section": 4,
    "topic": "BrokerCheck",
    "topicZh": "FINRA BrokerCheck 透明度",
    "difficulty": "core",
    "qEn": "What is the purpose of FINRA BrokerCheck?",
    "qZh": "FINRA **BrokerCheck** 系统的主要用途是什么？",
    "options": [
      {
        "key": "A",
        "en": "To administer SIPC insurance claims for customers of failed brokerages",
        "zh": "用于处理倒闭券商客户的 SIPC 保险理赔"
      },
      {
        "key": "B",
        "en": "To let investors check rep and firm backgrounds free of charge",
        "zh": "供投资者免费查询券商及从业人员的执业背景"
      },
      {
        "key": "C",
        "en": "To report corporate and agency bond trades publicly via FINRA TRACE",
        "zh": "用于通过 FINRA TRACE 公开上报公司债及机构债成交"
      },
      {
        "key": "D",
        "en": "To store issuers' quarterly and annual SEC filings such as Form 10-K",
        "zh": "用于存储发行人季报和年报（如 Form 10-K）等 SEC 文件"
      }
    ],
    "answer": "B",
    "expEn": "FINRA BrokerCheck is a **free online tool** helping investors research the background, registrations, exams, and reportable customer complaints/disciplinary actions of firms and registered reps (firms must link to BrokerCheck on their website!).",
    "expZh": "BrokerCheck 是 FINRA 提供的**免费公开查询工具**，供投资者核查券商和代表背景（且券商官网必须提供显眼的 BrokerCheck 链接！）。",
    "corePoint": "BrokerCheck = 免费公开查背景/投诉/处罚（官网必挂链接）。",
    "tip": "注意区分：**CRD** 是后台内部注册数据库，**BrokerCheck** 是面向公众的查询前台！"
  },
  {
    "id": "S4-022",
    "section": 4,
    "topic": "FINRA Rule 8210",
    "topicZh": "监管调查配合义务",
    "difficulty": "high-yield",
    "qEn": "FINRA sends a formal Rule 8210 request to a registered representative asking for bank records and testimony during an investigation. What happens if the representative simply ignores the request?",
    "qZh": "FINRA 在调查中依据 Rule 8210 向一名注册代表发出正式函件要求提供银行记录并配合作证。若代表置之不理、拒绝配合，会有什么后果？",
    "options": [
      {
        "key": "A",
        "en": "Suspension or permanent bar from the securities industry",
        "zh": "暂停执业或被证券行业永久禁入"
      },
      {
        "key": "B",
        "en": "Mandatory retesting on the SIE within 90 calendar days",
        "zh": "须在 90 个自然日内强制重考 SIE"
      },
      {
        "key": "C",
        "en": "An automatic FINRA administrative fine capped at $2,500",
        "zh": "自动处以上限 $2,500 的 FINRA 行政罚款"
      },
      {
        "key": "D",
        "en": "No penalty, because FINRA lacks government subpoena power",
        "zh": "无处罚，因为 FINRA 不具备政府传票权"
      }
    ],
    "answer": "A",
    "expEn": "Even though FINRA is an SRO (not the government) and lacks subpoena power, **all member firms and associated persons are contractually obligated to cooperate** under Rule 8210. Failing to respond violates Rule 8210 itself and commonly results in suspension or a **permanent bar** from the industry—even within **2 years after leaving the firm**!",
    "expZh": "虽然 FINRA 不是政府机构（无司法传票权），但所有会员及离职 2 年内的从业人员都有**强制配合义务**。拒不配合 Rule 8210 往往直接导致**行业永久禁入（Bar）**！",
    "corePoint": "Rule 8210 = 强制配合调查（离职后 **2 年** 内仍受 FINRA 管辖）。",
    "tip": "如果题干问“辞职是不是就逃过 FINRA 处罚了？”→ **错！** 2 年内照样追责！"
  },
  {
    "id": "S4-023",
    "section": 4,
    "topic": "Gifts & Gratuities",
    "topicZh": "Rule 3220 例外项",
    "difficulty": "core",
    "qEn": "Under FINRA Rule 3220 (amended effective March 30, 2026 to $300/person/year), which of the following is generally EXCLUDED from counting toward the annual gift limit?",
    "qZh": "根据 FINRA Rule 3220（2026 年 3 月 30 日起上限调至每人每年 $300），以下哪一项通常**不计入**年度礼品限额？",
    "options": [
      {
        "key": "A",
        "en": "A $400 luxury watch mailed to an institutional trader",
        "zh": "邮寄给机构交易对手的价值 $400 的名表"
      },
      {
        "key": "B",
        "en": "Unaccompanied Super Bowl tickets valued at $2,000",
        "zh": "不陪同出席的价值 $2,000 的超级碗门票"
      },
      {
        "key": "C",
        "en": "Ordinary business entertainment attended by the host",
        "zh": "代表亲自陪同出席的正常商务招待"
      },
      {
        "key": "D",
        "en": "A $350 prepaid cash gift card mailed to a client",
        "zh": "邮寄给客户的 $350 预付现金礼品卡"
      }
    ],
    "answer": "C",
    "expEn": "Exclusions from Rule 3220's $300 annual limit include ordinary business entertainment (host attends!), de minimis promotional items bearing a firm logo (pens, mugs), bereavement gifts, and personal gifts unrelated to business (e.g., wedding gift to a brother-in-law).",
    "expZh": "不计入 $300 限额的常见例外：**亲自陪同**的正常商业招待、小额带公司 **Logo** 的宣传品、丧葬慰问品，以及与业务无关的纯粹私人礼金。",
    "corePoint": "礼品上限现行 **$300/人/年**（2026-03-30 起）；陪同招待/Logo 小物件/私人婚丧另算。",
    "tip": "记住：无论金额多少，**现金或现金等价物（Gift Card）**永远敏感且不得绕开监管！"
  },
  {
    "id": "S4-024",
    "section": 4,
    "topic": "Unregistered Persons",
    "topicZh": "未注册人员与讲座",
    "difficulty": "core",
    "qEn": "An unregistered marketing assistant helps organize an educational retirement seminar for prospective clients. Which task is this assistant PROHIBITED from performing?",
    "qZh": "一名未注册的市场助理协助筹备了一场面向潜在客户的退休理财科普讲座。以下哪一项是该助理**禁止**做的？",
    "options": [
      {
        "key": "A",
        "en": "Distributing pre-approved firm brochures to attendees",
        "zh": "向来宾分发经合规部批准的宣传册"
      },
      {
        "key": "B",
        "en": "Recommending mutual funds or taking client orders",
        "zh": "推荐具体共同基金或接受客户下单"
      },
      {
        "key": "C",
        "en": "Greeting attendees and collecting workshop sign-in sheets",
        "zh": "迎接来宾并收集讲座签到表"
      },
      {
        "key": "D",
        "en": "Booking the conference venue and arranging refreshments",
        "zh": "预订会议场地并安排茶歇"
      }
    ],
    "answer": "B",
    "expEn": "Unregistered employees are strictly limited to clerical/administrative tasks. They may NEVER recommend investments, answer product-suitability questions, or accept orders.",
    "expZh": "未注册人员仅可从事行政与后勤工作，**严禁**推荐具体产品、解答产品适当性问题或接受任何订单。",
    "corePoint": "未注册人员三禁：不推销、不谈具体证券、不接任何订单。",
    "tip": "考题里只要看到“greet / mail / schedule / print / distribute approved brochure”，都是合法行政动作！"
  },
  {
    "id": "S4-025",
    "section": 4,
    "topic": "Regulatory Framework",
    "topicZh": "州蓝天法 Blue Sky Laws",
    "difficulty": "core",
    "qEn": "What is the primary purpose of state securities laws, commonly referred to as 'Blue Sky Laws'?",
    "qZh": "被称为“蓝天法（Blue Sky Laws）”的美国各州证券法的主要目的是什么？",
    "options": [
      {
        "key": "A",
        "en": "To collect state franchise and federal capital gains taxes",
        "zh": "征收州特许税及联邦资本利得税"
      },
      {
        "key": "B",
        "en": "To regulate national exchanges and clearinghouse margins",
        "zh": "监管全国性交易所及清算所保证金"
      },
      {
        "key": "C",
        "en": "To replace SEC registration rules for interstate offerings",
        "zh": "替代跨州股票发行的 SEC 注册规则"
      },
      {
        "key": "D",
        "en": "To protect state residents from fraud and oversee local registration",
        "zh": "保护本州居民免受欺诈并管理州内证券与从业注册"
      }
    ],
    "answer": "D",
    "expEn": "State securities laws ('Blue Sky Laws', coordinated by **NASAA**) prevent fraud inside state borders and require broker-dealers, agents, and non-exempt securities to register in every state where they conduct business.",
    "expZh": "蓝天法（由 **NASAA** 协调各州统一）旨在打击州内证券欺诈。券商及注册代表必须在**开展业务的每一个州**分别完成州级注册（仅靠 FINRA 注册不够！）。",
    "corePoint": "NASAA = 协调各州 Blue Sky Laws；券商与个人须在**居住地所在州及开展业务州**注册。",
    "tip": "常考场景：纽约注册代表想给佛罗里达新客户打电话推销 → **必须先在佛罗里达州注册**！"
  },
  {
    "id": "S4-026",
    "section": 4,
    "topic": "Supervisory Controls",
    "topicZh": "分支主管 Principal 职责",
    "difficulty": "core",
    "qEn": "Which of the following actions MUST be approved in writing by a registered principal (supervisor) of the broker-dealer?",
    "qZh": "以下哪一项行为**必须**获得券商注册主管（Principal）的书面批准？",
    "options": [
      {
        "key": "A",
        "en": "Executing an unsolicited market order in a standard cash account",
        "zh": "在标准现金账户中执行客户主动市价单"
      },
      {
        "key": "B",
        "en": "Delivering a final prospectus via Access Equals Delivery on EDGAR",
        "zh": "通过 EDGAR 可获取即视为交付规则交付最终招股书"
      },
      {
        "key": "C",
        "en": "Updating a client's mailing address after receiving written notice",
        "zh": "收到书面通知后更新客户邮寄地址"
      },
      {
        "key": "D",
        "en": "Approving a new account, retail ads, and discretionary authority",
        "zh": "批准新开户、审批零售广告及批准全权委托权限"
      }
    ],
    "answer": "D",
    "expEn": "A registered principal must approve new accounts, pre-approve retail communications (Rule 2210), approve discretionary/options accounts, and review customer complaints and trade blotters.",
    "expZh": "注册主管（Principal）核心书面审批职责：新开户、零售宣传材料事前审批、全权委托/期权账户批准、客户投诉与交易监督。",
    "corePoint": "Principal 必审：New Account / Retail Comm / Discretionary / Options / Complaints。",
    "tip": "注意：SIE 考点只考“谁要批准（Principal）”，不考复杂的主管内部细则！"
  },
  {
    "id": "S4-027",
    "section": 4,
    "topic": "Arbitration",
    "topicZh": "仲裁裁决履行期限",
    "difficulty": "core",
    "qEn": "If a FINRA member firm or associated person loses a FINRA arbitration case and receives a monetary award against them, within how many days must they pay the award?",
    "qZh": "如果某 FINRA 会员券商或从业人员在 FINRA 仲裁中败诉并被裁决赔偿，必须在多少天内履行赔付？",
    "options": [
      {
        "key": "A",
        "en": "10 days",
        "zh": "10 天"
      },
      {
        "key": "B",
        "en": "1 year",
        "zh": "1 年"
      },
      {
        "key": "C",
        "en": "30 days",
        "zh": "30 天"
      },
      {
        "key": "D",
        "en": "90 days",
        "zh": "90 天"
      }
    ],
    "answer": "C",
    "expEn": "FINRA arbitration awards are **final and legally binding** and must be paid within **30 calendar days** (otherwise FINRA may suspend the firm/rep's registration). Small claims (≤ $50,000) qualify for **simplified arbitration**.",
    "expZh": "FINRA 仲裁裁决为终局具约束力，败诉方须在 **30 个自然日内**支付赔偿（逾期可被暂停执业资格！）。涉及金额 ≤ **$50,000** 的纠纷适用简易仲裁（Simplified Arbitration）。",
    "corePoint": "仲裁赔付期限 = **30 天**；简易仲裁门槛 = **≤ $50,000**。",
    "tip": "记住：仲裁一般**不可上诉（No Appeal）**，只有极少数法定程序瑕疵才能申请法院撤销！"
  }
);