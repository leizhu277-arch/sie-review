window.SIE_QUESTIONS.push(
  {
    "id": "S2-285",
    "section": 2,
    "topic": "Bond Pricing & Yields",
    "topicZh": "债券提前赎回条款",
    "difficulty": "core",
    "qEn": "The call provision of a bond stipulates which of the following factors?",
    "qZh": "债券的提前赎回条款规定了以下哪些要素？",
    "options": [
      {"key":"A","en":"Maturity date","zh":"到期日"},
      {"key":"B","en":"Call date and call price","zh":"赎回日期和赎回价格"},
      {"key":"C","en":"Original issue discount","zh":"原始发行折价"},
      {"key":"D","en":"Coupon rate and call date","zh":"票面利率和赎回日期"}
    ],
    "answer": "B",
    "expEn": "B. The call provision specifies when the issuer may redeem the bond before maturity and at what price. D includes the date but substitutes the coupon rate, which determines interest payments. A gives the scheduled maturity date. C concerns pricing at issuance.",
    "expZh": "选 B。赎回条款规定发行人何时可以提前赎回债券（call date），以及按什么价格赎回（call price）。易误选 D，它答对了日期，却把赎回价格换成了计算利息的票面利率。A 是原定到期日，C 是发行时的折价。",
    "corePoint": "假设一张 10 年期债券面值 1,000 美元，票面利率 6%，每年利息为 60 美元。若条款允许发行人在第 5 年末以 1,050 美元赎回，第 5 年末和 1,050 美元就是题目要找的两个要素。超出面值的 50 美元是赎回溢价。",
    "tip": "Stipulate 表示明确规定。看到 call provision（赎回条款），先问 When（何时赎回），再问 How much（赎回价多少）。"
  },
  {
    "id": "S2-284",
    "section": 2,
    "topic": "Common Stock",
    "topicZh": "库存股与未发行股",
    "difficulty": "core",
    "qEn": "Which of the following statements is true about treasury stock?",
    "qZh": "以下关于库存股的说法，哪一项正确？",
    "options": [
      {"key":"A","en":"It has voting rights.","zh":"它有投票权。"},
      {"key":"B","en":"It receives dividends.","zh":"它能获得股息。"},
      {"key":"C","en":"It is issued stock that has been subsequently reacquired by the corporation.","zh":"它是公司已经发行、随后又回购的股票。"},
      {"key":"D","en":"It is authorized stock that has not been issued and is held in the corporation's treasury.","zh":"它是公司已获授权但尚未发行、存放在公司金库中的股票。"}
    ],
    "answer": "C",
    "expEn": "C. Treasury shares were issued and later reacquired by the company without being retired. They remain issued but are no longer outstanding. They carry no voting rights and receive no dividends. D describes unissued shares.",
    "expZh": "选 C。库存股曾经发给股东，后来被公司买回并保留，尚未注销。公司持有期间，这些股份没有投票权（排除 A），也不分红（排除 B）。D 容易误选，因为 treasury 有金库的意思。关键看 has not been issued，这些股份从未发行，属于未发行股。",
    "corePoint": "发行在外股数（Outstanding）= 已发行股数（Issued）− 库存股数（Treasury）。例如公司获准发行 100 万股，已发行 80 万股，回购并保留 10 万股。此时发行在外 70 万股，库存股 10 万股，另有 20 万股尚未发行。",
    "tip": "Acquire 是获得，reacquire 是重新获得。看到 subsequently reacquired（随后买回），就知道股票曾经发过。库存股记四点：发过、买回、不投票、不分红。"
  },
  {
    "id": "S2-001",
    "section": 2,
    "topic": "Common Stock",
    "topicZh": "普通股",
    "difficulty": "high-yield",
    "qEn": "Which of the following rights is granted to common stockholders of a corporation?",
    "qZh": "公司的普通股股东享有以下哪一项权利？",
    "options": [
      {
        "key": "A",
        "en": "The right to vote on corporate matters",
        "zh": "对公司重大事项的投票权"
      },
      {
        "key": "B",
        "en": "A fixed, cumulative annual dividend payment",
        "zh": "固定且可累积的年度股息"
      },
      {
        "key": "C",
        "en": "The right to vote directly on cash dividend declarations",
        "zh": "对现金股息宣告进行直接投票的权利"
      },
      {
        "key": "D",
        "en": "Priority over bondholders in corporate liquidation",
        "zh": "在公司清算时优先于债券持有人受偿"
      }
    ],
    "answer": "A",
    "expEn": "Common shareholders have voting rights (e.g., board elections, stock splits, mergers) and limited liability (can only lose what they invested). They have NO guaranteed dividend and stand LAST in liquidation priority.",
    "expZh": "普通股股东拥有投票权（选举董事、拆股、并购等）和有限责任（最多亏掉投入的本金）。普通股不保证派息，且在破产清算时受偿顺位排在**最后**。",
    "corePoint": "清算顺位：有担保债 → 无担保债 → 次级债 → 优先股 → 普通股（最后）。",
    "tip": "排除法：股东只能查年度财报和股东名册，不能查商业机密或日常工资单！"
  },
  {
    "id": "S2-002",
    "section": 2,
    "topic": "Common Stock",
    "topicZh": "普通股",
    "difficulty": "core",
    "qEn": "A corporation announces a stock dividend, requiring an increase in authorized shares. What must happen before this increase can occur?",
    "qZh": "一家公司计划增加其授权股本（Authorized Shares）以派发股票股利。在增加之前必须满足什么条件？",
    "options": [
      {
        "key": "A",
        "en": "Approval by the Federal Reserve",
        "zh": "获得美联储批准"
      },
      {
        "key": "B",
        "en": "Consent of the company's bondholders",
        "zh": "获得公司债券持有人同意"
      },
      {
        "key": "C",
        "en": "A vote of approval by the common stockholders",
        "zh": "获得普通股股东投票批准"
      },
      {
        "key": "D",
        "en": "Approval by the NYSE Designated Market Maker",
        "zh": "获得纽交所指定做市商批准"
      }
    ],
    "answer": "C",
    "expEn": "Changing the number of authorized shares requires amending the corporate charter, which must be voted on by common stockholders. By contrast, declaring cash dividends and issuing stock splits (if enough authorized shares exist) are board decisions.",
    "expZh": "增加授权股本需要修改公司章程，必须由普通股股东投票批准。而决定是否派发现金股息、发行公司债券等通常只需董事会决议。",
    "corePoint": "股东投什么票？选董事、改章程（增加授权股本）、并购、拆股；不投现金股息票。",
    "tip": "经典陷阱：普通股股东对“Cash Dividend（现金股息）”**没有**投票权！董事会决定。"
  },
  {
    "id": "S2-003",
    "section": 2,
    "topic": "Common Stock",
    "topicZh": "普通股",
    "difficulty": "core",
    "qEn": "Under cumulative voting, how many total votes does a shareholder owning 200 shares have when 4 board seats are being filled?",
    "qZh": "在累积投票制（Cumulative Voting）下，一名持有 200 股的股东在改选 4 名董事席位时共有多少张投票权？",
    "options": [
      {
        "key": "A",
        "en": "200 votes total",
        "zh": "总计 200 票"
      },
      {
        "key": "B",
        "en": "200 votes per candidate only",
        "zh": "每位候选人最多只能投 200 票"
      },
      {
        "key": "C",
        "en": "400 votes total",
        "zh": "总计 400 票"
      },
      {
        "key": "D",
        "en": "800 votes total",
        "zh": "总计 800 票"
      }
    ],
    "answer": "D",
    "expEn": "Cumulative voting multiplies shares × open seats (200 × 4 = 800 votes), and lets the shareholder concentrate all votes on a single candidate—benefiting smaller/minority shareholders. Statutory voting caps each candidate at 200 votes.",
    "expZh": "累积投票制总票数 = 持股数 × 竞选席位 = 200 × 4 = 800 票，且可全部集中投给一人，更有利于**中小股东**。法定投票制（Statutory）则每席最多投 200 票，利于大股东。",
    "corePoint": "Cumulative = 利小股东（可集中投票）；Statutory = 利大股东（每席限每股一票）。",
    "tip": "记忆联想：Cumulative（累积）= 把所有票“累计”砸给一个心仪的董事候选人！"
  },
  {
    "id": "S2-004",
    "section": 2,
    "topic": "Common Stock",
    "topicZh": "普通股",
    "difficulty": "core",
    "qEn": "Treasury stock is best described as stock that has been:",
    "qZh": "库藏股（Treasury Stock）最准确的定义是：",
    "options": [
      {
        "key": "A",
        "en": "Issued by the U.S. Treasury Department",
        "zh": "由美国财政部发行的股票"
      },
      {
        "key": "B",
        "en": "Authorized by the charter but never issued",
        "zh": "章程授权但从未发行的股票"
      },
      {
        "key": "C",
        "en": "Issued and held inside a corporate pension fund",
        "zh": "公司发行并存放在养老金计划中的股票"
      },
      {
        "key": "D",
        "en": "Issued and repurchased by the corporation",
        "zh": "公司发行后又自行回购的股票"
      }
    ],
    "answer": "D",
    "expEn": "Treasury stock = Issued shares repurchased by the company. It has NO voting rights and receives NO dividends. Outstanding shares = Issued shares − Treasury shares.",
    "expZh": "库藏股是公司发行后又从市场上回购的自家股票。库藏股**没有投票权**、**不分红**，且使流通股（Outstanding Shares）减少，从而提高每股收益（EPS）。",
    "corePoint": "Issued − Treasury = Outstanding；库藏股无投票权、无股息。",
    "tip": "陷阱：不要看到“Treasury”就想到美国财政部！股票里的 Treasury Stock 是公司回购的库存股。"
  },
  {
    "id": "S2-005",
    "section": 2,
    "topic": "Preferred Stock",
    "topicZh": "优先股",
    "difficulty": "high-yield",
    "qEn": "Why is preferred stock considered more interest-rate sensitive than common stock?",
    "qZh": "为什么优先股通常被认为比普通股对利率变动更敏感？",
    "options": [
      {
        "key": "A",
        "en": "Superior voting rights in board elections",
        "zh": "在董事会选举中拥有超级投票权"
      },
      {
        "key": "B",
        "en": "It pays a fixed dividend, similar to a bond",
        "zh": "它支付固定股息，特征类似债券"
      },
      {
        "key": "C",
        "en": "Par value resets with market yields",
        "zh": "面值随市场收益率重置"
      },
      {
        "key": "D",
        "en": "Mandatory short-term maturity date",
        "zh": "设有强制性短期到期日"
      }
    ],
    "answer": "B",
    "expEn": "Preferred stock pays a fixed dividend (stated as % of par, usually $100 par) and carries no growth participation or voting rights. When market interest rates rise, preferred stock prices fall—just like bonds.",
    "expZh": "优先股支付固定股息（按面值百分比，通常面值 $100），没有投票权也无成长弹性，因此行为特征类似永续债券。市场利率上升时，优先股价格下跌。",
    "corePoint": "优先股 = 固定股息 + 无投票权 + 利率敏感（利率↑股价↓）+ 破产顺位高于普通股但低于债券。",
    "tip": "考题常把“利率↑ → 优先股价格↓”作为知识点！公司买其他公司优先股还可享受 50% 股息免税扣除。"
  },
  {
    "id": "S2-006",
    "section": 2,
    "topic": "Preferred Stock",
    "topicZh": "优先股",
    "difficulty": "core",
    "qEn": "ABC's cumulative preferred stock pays an annual dividend of $6 per share. ABC missed the last two annual payments, and this year's dividend is now due. How much must ABC pay per preferred share before it can pay a dividend on its common stock?",
    "qZh": "ABC 公司的累积优先股每股每年应付股息 6 美元。过去两年的股息尚未支付，今年的股息也已到期。向普通股股东分红前，ABC 必须先为每股优先股支付多少股息？",
    "options": [
      {
        "key": "A",
        "en": "$18",
        "zh": "$18"
      },
      {
        "key": "B",
        "en": "$12",
        "zh": "$12"
      },
      {
        "key": "C",
        "en": "$6",
        "zh": "$6"
      },
      {
        "key": "D",
        "en": "$0",
        "zh": "$0"
      }
    ],
    "answer": "A",
    "expEn": "The two missed dividends total $12 per preferred share. This year's $6 dividend is also due, so ABC must pay $18 per preferred share before paying a common dividend.",
    "expZh": "每股优先股过去两年的欠付股息合计 12 美元，加上本期已到期的 6 美元，合计应付 **18 美元**。",
    "corePoint": "累积优先股的应付股息包括以前各期的欠付股息及本期已到期的股息。",
    "tip": "圈出 per share（每股）和 is now due（现已到期）。本题有三期股息需要计算。"
  },
  {
    "id": "S2-007",
    "section": 2,
    "topic": "Preferred Stock",
    "topicZh": "优先股",
    "difficulty": "core",
    "qEn": "Which type of preferred stock allows holders to benefit from rising common stock prices by exchanging their preferred shares for a fixed number of common shares?",
    "qZh": "哪种优先股允许持有人将其转换为固定数量的普通股，从而分享普通股上涨的收益？",
    "options": [
      {
        "key": "A",
        "en": "Callable preferred",
        "zh": "可赎回优先股 (Callable)"
      },
      {
        "key": "B",
        "en": "Adjustable-rate preferred",
        "zh": "浮动利率优先股 (Adjustable-rate)"
      },
      {
        "key": "C",
        "en": "Convertible preferred",
        "zh": "可转换优先股 (Convertible)"
      },
      {
        "key": "D",
        "en": "Cumulative preferred",
        "zh": "累积优先股 (Cumulative)"
      }
    ],
    "answer": "C",
    "expEn": "Convertible preferred stock benefits the investor by providing conversion upside into common stock—so issuers can pay a lower fixed dividend rate. Callable preferred benefits the issuer.",
    "expZh": "可转换优先股（Convertible）赋予投资者转换为普通股的权利（利好投资者），因此发行公司通常可以支付较低的固定股息率。可赎回（Callable）则利好发行人。",
    "corePoint": "Convertible = 利好投资者（股息率更低）；Callable = 利好发行人（股息率更高）。",
    "tip": "记住规律：凡是送给“投资者”的甜头，发行人都会降低票息；凡是对“发行人”有利的条款（如 Callable），发行人须给更高的票息补偿！"
  },
  {
    "id": "S2-008",
    "section": 2,
    "topic": "ADRs",
    "topicZh": "美国存托凭证 ADR",
    "difficulty": "high-yield",
    "qEn": "An investor buys an American Depositary Receipt (ADR) representing shares of a Japanese automaker. Which risk does the investor still face despite the ADR trading in U.S. dollars on the NYSE?",
    "qZh": "投资者在纽交所用美元购买了一家日本车企的美国存托凭证（ADR）。尽管以美元交易，该投资者仍面临哪种风险？",
    "options": [
      {
        "key": "A",
        "en": "Interest rate risk on U.S. Treasury bonds",
        "zh": "美国国债的利率风险"
      },
      {
        "key": "B",
        "en": "Reinvestment risk on fixed bond coupons",
        "zh": "固定债券票息的再投资风险"
      },
      {
        "key": "C",
        "en": "Call risk on mandatory bond redemptions",
        "zh": "债券强制赎回引发的赎回风险"
      },
      {
        "key": "D",
        "en": "Currency and foreign political risk",
        "zh": "汇率与境外政治风险"
      }
    ],
    "answer": "D",
    "expEn": "ADRs facilitate trading of foreign equities on U.S. exchanges in USD (paying dividends in USD), simplifying settlement. However, the investor still bears foreign currency risk (when dividends/stock values translate back to USD) and foreign political risk.",
    "expZh": "ADR 使投资者能用美元在美国交易所买卖外国公司股票并收取美元股息，但投资者**依然承担**汇率风险（底层外币对美元波动）以及发行国政治/主权风险。",
    "corePoint": "ADR = 美元交易、美元派息、有美股投票权（通常），但仍承担**汇率风险 + 政治风险**，且外国政府可能扣缴股息税（可抵免美国税收）。",
    "tip": "高危陷阱：看到“ADR 消除汇率风险（Eliminates currency risk）”直接判错！"
  },
  {
    "id": "S2-009",
    "section": 2,
    "topic": "Rights & Warrants",
    "topicZh": "认股权与认股权证",
    "difficulty": "high-yield",
    "qEn": "Which statement accurately compares stock RIGHTS versus WARRANTS?",
    "qZh": "以下哪项准确对比了“配股权（Rights）”与“认股权证（Warrants）”？",
    "options": [
      {
        "key": "A",
        "en": "Both rights and warrants pay fixed dividends until they expire",
        "zh": "Rights 和 Warrants 在到期前均派发固定股息"
      },
      {
        "key": "B",
        "en": "Rights are long-term and issued above market price; warrants are short-term and issued below market price",
        "zh": "Rights 是长期且行权价高于市价；Warrants 是短期且行权价低于市价"
      },
      {
        "key": "C",
        "en": "Rights are short-term and issued below market price; warrants are long-term and issued above market price",
        "zh": "Rights 为短期且认购价低于市价；Warrants 为长期且行权价高于市价"
      },
      {
        "key": "D",
        "en": "Rights trade on exchanges, whereas warrants are non-transferable",
        "zh": "Rights 可在交易所交易，而 Warrants 不可转让"
      }
    ],
    "answer": "C",
    "expEn": "Preemptive rights are short-term (30–45 days), exercisable BELOW current market price, letting existing shareholders maintain proportional ownership. Warrants are long-term (often 5+ years), issued ABOVE market price, frequently bundled as a 'sweetener' with bonds or preferred stock.",
    "expZh": "配股权（Rights）是**短期**（30-45天）、行权价**低于**当前市价，发给老股东以维持持股比例（防止稀释）。认股权证（Warrants）是**长期**（通常数年或永续）、行权价**高于**市价，常作为“甜头（Sweetener）”搭配债券或优先股发行以降低票息。",
    "corePoint": "Rights：短、低、老股东防稀释；Warrants：长、高、Sweetener 甜头。",
    "tip": "口诀：“R 短低，W 长高”。两者都不派息，但都可以在二级市场交易！"
  },
  {
    "id": "S2-010",
    "section": 2,
    "topic": "Corporate Dividends",
    "topicZh": "股息与除息日",
    "difficulty": "high-yield",
    "qEn": "Under the T+1 settlement cycle, when is the ex-dividend date for a regular-way corporate stock dividend?",
    "qZh": "在现行 T+1 交收制度下，股票常规现金分红的“除息日（Ex-Dividend Date）”是哪一天？",
    "options": [
      {
        "key": "A",
        "en": "Two business days BEFORE the Record Date",
        "zh": "股权登记日的前两个营业日"
      },
      {
        "key": "B",
        "en": "The same day as the Record Date",
        "zh": "与股权登记日为同一天"
      },
      {
        "key": "C",
        "en": "One business day AFTER the Record Date",
        "zh": "股权登记日的后一个营业日"
      },
      {
        "key": "D",
        "en": "One business day BEFORE the Record Date",
        "zh": "股权登记日的前一个营业日"
      }
    ],
    "answer": "B",
    "expEn": "Following the May 2024 transition to T+1 settlement, the ex-dividend date for regular-way stock transactions is the SAME business day as the Record Date (previously T+2 meant 1 business day prior). Buyers on or after the ex-date do NOT receive the dividend.",
    "expZh": "自 2024 年 5 月美国实施 **T+1 交收**后，常规分红的除息日（Ex-Dividend Date）已改为**与股权登记日（Record Date）同一天**！在除息日当天及之后买入的投资者不能获得本期股息（只有前一个营业日及之前买入并 T+1 交收才能上名册）。",
    "corePoint": "T+1 规则下：Ex-Date = Record Date（同一天）；Ex-Date 当天股价通常下调等额股息。",
    "tip": "极重要的 2024–2026 更新点！很多旧书仍写“Record Date 前 1 天”，现行 T+1 制度下已变为“同一天”！"
  },
  {
    "id": "S2-011",
    "section": 2,
    "topic": "Corporate Dividends",
    "topicZh": "股息流程",
    "difficulty": "core",
    "qEn": "Which of the following is the correct chronological sequence of dividend dates for a cash dividend?",
    "qZh": "现金股息分配的四个关键日期的正确先后顺序是什么？",
    "options": [
      {
        "key": "A",
        "en": "Declaration → Record/Ex-Date → Payable",
        "zh": "宣告日 → 登记日/除息日 → 派发日"
      },
      {
        "key": "B",
        "en": "Declaration → Payable → Ex-Date → Record",
        "zh": "宣告日 → 派发日 → 除息日 → 登记日"
      },
      {
        "key": "C",
        "en": "Ex-Date → Declaration → Payable → Record",
        "zh": "除息日 → 宣告日 → 派发日 → 登记日"
      },
      {
        "key": "D",
        "en": "Record → Declaration → Ex-Date → Payable",
        "zh": "登记日 → 宣告日 → 除息日 → 派发日"
      }
    ],
    "answer": "A",
    "expEn": "D-E-R-P order! Under T+1, Ex-Date falls on the same business day as Record Date. Remember: Board sets Declaration, Record, and Payable dates; FINRA/exchange sets the Ex-Date.",
    "expZh": "标准顺序为 D-E-R-P：宣告日（Declaration）→ 除息日/股权登记日（Ex-Date / Record Date，T+1 下同日）→ 派发日（Payable）。其中 D、R、P 由公司董事会决定，E 由交易所/FINRA 设定。",
    "corePoint": "DERP 顺序；D/R/P = 董事会设定；E = 交易所/FINRA 设定。",
    "tip": "若是大额股票股息或拆股（≥25%），Ex-Date 在 **Payable Date 之后的第一个营业日**！"
  },
  {
    "id": "S2-012",
    "section": 2,
    "topic": "Stock Splits",
    "topicZh": "拆股与合股",
    "difficulty": "high-yield",
    "qEn": "An investor owns 100 shares of XYZ stock trading at $60 per share. After a 3-for-2 stock split takes effect, what does the investor hold?",
    "qZh": "投资者持有 100 股、股价为 $60 的 XYZ 股票。执行“3 送 2（3-for-2）”拆股后，该投资者持有多少股、股价约为多少？",
    "options": [
      {
        "key": "A",
        "en": "300 shares at $20 per share",
        "zh": "300 股，每股 $20"
      },
      {
        "key": "B",
        "en": "67 shares at $90 per share",
        "zh": "67 股，每股 $90"
      },
      {
        "key": "C",
        "en": "150 shares at $60 per share",
        "zh": "150 股，每股 $60"
      },
      {
        "key": "D",
        "en": "150 shares at $40 per share",
        "zh": "150 股，每股 $40"
      }
    ],
    "answer": "D",
    "expEn": "In a 3-for-2 split: shares = 100 × (3/2) = 150 shares; price = $60 × (2/3) = $40. Total market value remains unchanged ($6,000 before and after). Stock splits are NOT taxable events.",
    "expZh": "3-for-2 拆股：股数乘以 3/2 = 150 股；股价乘以 2/3 = $40。总市值不变（前后均为 $6,000），且拆股不触发当期纳税。",
    "corePoint": "a-for-b 拆股：新股数 = 旧股数 × (a/b)；新股价 = 旧股价 × (b/a)；总市值不变、不征税。",
    "tip": "做完马上验算：股数 × 股价是否仍等于 $6,000？150 × 40 = $6,000，稳了！"
  },
  {
    "id": "S2-013",
    "section": 2,
    "topic": "Corporate Bonds",
    "topicZh": "公司债券基础",
    "difficulty": "high-yield",
    "qEn": "Which type of corporate bond is backed ONLY by the issuer's creditworthiness, with no specific assets pledged as collateral?",
    "qZh": "哪类公司债券仅靠发行人的信用支持，没有以特定资产作抵押？",
    "options": [
      {
        "key": "A",
        "en": "Mortgage bond",
        "zh": "抵押债券 (Mortgage Bond)"
      },
      {
        "key": "B",
        "en": "Debenture",
        "zh": "信用债券 / 无担保公司债 (Debenture)"
      },
      {
        "key": "C",
        "en": "Equipment trust certificate",
        "zh": "设备信托凭证 (ETC)"
      },
      {
        "key": "D",
        "en": "Collateral trust bond",
        "zh": "担保信托债券 (Collateral Trust Bond)"
      }
    ],
    "answer": "B",
    "expEn": "A debenture is an unsecured corporate bond backed solely by the issuing company's creditworthiness. Mortgage bonds are backed by real estate; collateral trust bonds by securities; ETCs by rolling stock/aircraft/equipment.",
    "expZh": "Debenture（无担保公司债/信用债）仅以公司整体信用为担保。抵押债（Mortgage）以不动产担保；担保信托债（Collateral Trust）以其他有价证券担保；设备信托凭证（ETC）以飞机/火车等设备担保。",
    "corePoint": "Debenture = 无担保信用债；Mortgage = 房产；Collateral Trust = 证券；ETC = 交通设备。",
    "tip": "联想记忆：Debenture 的“D”代表“Debt only（只凭信用债，无实物抵押）”。"
  },
  {
    "id": "S2-014",
    "section": 2,
    "topic": "Bond Pricing & Yields",
    "topicZh": "债券价格与利率关系",
    "difficulty": "high-yield",
    "qEn": "If market interest rates RISE sharply, what happens to the market price of an existing bond with a fixed 5% coupon?",
    "qZh": "如果市场利率大幅**上升**，一只现存的固定票息 5% 的债券的市场价格会怎样变化？",
    "options": [
      {
        "key": "A",
        "en": "It remains unchanged at $1,000 par",
        "zh": "保持 $1,000 面值不变"
      },
      {
        "key": "B",
        "en": "It rises above par value",
        "zh": "上涨并高于面值"
      },
      {
        "key": "C",
        "en": "It falls below par value",
        "zh": "下跌并低于面值"
      },
      {
        "key": "D",
        "en": "Its coupon rate automatically resets upward",
        "zh": "其票面利率自动上调"
      }
    ],
    "answer": "C",
    "expEn": "Bond prices and interest rates move INVERSELY. When prevailing rates rise above a bond's 5% fixed coupon, the existing bond is less attractive, so its price drops to a discount to match market yields.",
    "expZh": "债券价格与市场利率呈**反向变动**。当市场新发利率升至高于旧债 5% 票息时，旧债吸引力下降，市场价格必须下跌（折价交易）才能提供同等收益率。",
    "corePoint": "利率 ↑ → 债券价格 ↓；久期/到期时间越长、票息越低，价格对利率越敏感！",
    "tip": "考题常把“利率方向”与“债券久期（长期 vs 短期）”结合起来考：利率变动时，长期债/零息债波动最剧烈！"
  },
  {
    "id": "S2-015",
    "section": 2,
    "topic": "Bond Pricing & Yields",
    "topicZh": "债券收益率排序",
    "difficulty": "high-yield",
    "qEn": "A corporate bond with a 6% coupon, callable at par prior to maturity, is currently trading at 105 ($1,050). Which of the following correctly ranks its yields from HIGHEST to LOWEST?",
    "qZh": "一只票息 6%、**可提前按面值赎回**的公司债当前市价为 105（即 $1,050 溢价交易）。以下哪项从**高到低**正确排列了它的各收益率？",
    "options": [
      {
        "key": "A",
        "en": "YTM > CY > Coupon > YTC",
        "zh": "YTM > CY > 票面利率 > YTC"
      },
      {
        "key": "B",
        "en": "Coupon (Nominal Yield) > CY > YTM > YTC",
        "zh": "票面利率 (NY) > CY > YTM > YTC"
      },
      {
        "key": "C",
        "en": "YTC > YTM > CY > Coupon (Nominal Yield)",
        "zh": "YTC > YTM > CY > 票面利率"
      },
      {
        "key": "D",
        "en": "CY > Coupon > YTM > YTC",
        "zh": "CY > 票面利率 > YTM > YTC"
      }
    ],
    "answer": "B",
    "expEn": "For a **premium bond** (price > $1,000) that is **callable at par** prior to maturity, the investor loses the premium sooner if called early, so yields step **down**: Nominal Yield (Coupon) > Current Yield > YTM > YTC. Without an early call-at-par assumption, YTC is **not** always lowest (for example, a 6% annual bond at 105 callable in 1 year at 110 has YTC ≈ (6 + 110 − 105) ÷ 105 = 10.48%, above CY of 5.71%).",
    "expZh": "对于**溢价债（市价 > $1,000）**，在**可提前按面值赎回**的前提下，越早被赎回溢价亏损摊得越快，因此收益率依次递减：**NY（票面利率）> CY（当期收益率）> YTM（到期收益率）> YTC（赎回收益率）**。注意：若赎回价高于面值（如市价 105、票息 6%、1 年后按 110 赎回），YTC 反而可能高于 CY（≈10.48% vs 5.71%），不能无条件背成“YTC 永远最低”。",
    "corePoint": "可按面值提前赎回的溢价债：NY > CY > YTM > YTC；折价债相反。",
    "tip": "记住前提：**可提前按面值赎回**！若赎回价是高溢价，YTC 未必最低。"
  },
  {
    "id": "S2-016",
    "section": 2,
    "topic": "Bond Pricing & Yields",
    "topicZh": "债券计算",
    "difficulty": "high-yield",
    "qEn": "A bond has a 5% coupon rate ($50 annual interest) and is currently selling at $800. What is the bond's current yield (CY)?",
    "qZh": "一只债券票面利率 5%（年息 $50），当前市价为 $800。它的当期收益率（Current Yield）是多少？",
    "options": [
      {
        "key": "A",
        "en": "4.00%",
        "zh": "4.00%"
      },
      {
        "key": "B",
        "en": "5.00%",
        "zh": "5.00%"
      },
      {
        "key": "C",
        "en": "6.25%",
        "zh": "6.25%"
      },
      {
        "key": "D",
        "en": "8.00%",
        "zh": "8.00%"
      }
    ],
    "answer": "C",
    "expEn": "Current Yield (CY) = Annual Interest ÷ Market Price = $50 ÷ $800 = 0.0625 = 6.25%.",
    "expZh": "当期收益率公式：CY = 年利息 ÷ 当前市价 = $50 ÷ $800 = 6.25%。",
    "corePoint": "CY = Annual Coupon ($) ÷ Current Market Price ($)。",
    "tip": "快速验算：这是折价债（$800 < $1,000），所以 CY 一定高于票面利率 5%！瞬间排除 4.00% 和 5.00%。"
  },
  {
    "id": "S2-017",
    "section": 2,
    "topic": "Bond Quotes",
    "topicZh": "债券报价",
    "difficulty": "core",
    "qEn": "A corporate bond is quoted at 98½. How much is the dollar price of one bond?",
    "qZh": "一只公司债券报价为 98½。这一张债券的美元价格是多少？",
    "options": [
      {
        "key": "A",
        "en": "$985.50",
        "zh": "$985.50"
      },
      {
        "key": "B",
        "en": "$985.00",
        "zh": "$985.00"
      },
      {
        "key": "C",
        "en": "$980.50",
        "zh": "$980.50"
      },
      {
        "key": "D",
        "en": "$98.50",
        "zh": "$98.50"
      }
    ],
    "answer": "B",
    "expEn": "Corporate and municipal bonds are quoted as a percentage of $1,000 par in eighths (1/8 = $1.25). 98½% of $1,000 = 98.5% × $1,000 = $985.00.",
    "expZh": "公司债与市政债按面值 $1,000 的百分比报价，小数以 1/8 为单位（1 点 = $10，1/8 = $1.25）。98½% × $1,000 = **$985.00**。",
    "corePoint": "公司/市政债：1 点 = $10，1/8 = $1.25；美国国债 (T-Notes/Bonds)：1/32 点 = $0.3125。",
    "tip": "若见到冒号报价如 `98:16`（国债），16/32 = 0.5 → $985.00；若是 `98:08`，8/32 = 0.25 → $982.50。"
  },
  {
    "id": "S2-018",
    "section": 2,
    "topic": "Bond Ratings",
    "topicZh": "信用评级",
    "difficulty": "high-yield",
    "qEn": "Which of the following S&P bond ratings is the LOWEST 'investment-grade' rating?",
    "qZh": "在标普（S&P）债券信用评级中，以下哪一个是“投资级（Investment Grade）”的最低档位？",
    "options": [
      {
        "key": "A",
        "en": "BBB",
        "zh": "BBB"
      },
      {
        "key": "B",
        "en": "B",
        "zh": "B"
      },
      {
        "key": "C",
        "en": "A",
        "zh": "A"
      },
      {
        "key": "D",
        "en": "BB",
        "zh": "BB"
      }
    ],
    "answer": "A",
    "expEn": "Investment-grade bonds are rated AAA, AA, A, or BBB (S&P) / Aaa, Aa, A, or Baa (Moody's). Anything rated BB/Ba or lower is speculative / non-investment grade ('high-yield' or 'junk' bond).",
    "expZh": "投资级债券为标普 **AAA–BBB**（穆迪 **Aaa–Baa**）。低于 BBB（即 BB/Ba 及以下）均为投机级（高收益债 / 垃圾债 Junk Bond）。",
    "corePoint": "投资级底线：S&P = BBB；Moody's = Baa。BB/Ba 及以下 = Junk Bond。",
    "tip": "口诀：“三个 B 保底，跌到两个 B 就是垃圾债（Junk）”。"
  },
  {
    "id": "S2-019",
    "section": 2,
    "topic": "Zero-Coupon Bonds",
    "topicZh": "零息债券",
    "difficulty": "tricky",
    "qEn": "What is 'phantom income' associated with corporate zero-coupon bonds held in a taxable account?",
    "qZh": "在应税账户中持有公司零息债券（Zero-Coupon Bond）时，“幽灵收入（Phantom Income）”指的是什么？",
    "options": [
      {
        "key": "A",
        "en": "A deferred capital gain taxed only when sold",
        "zh": "仅在卖出时确认纳税的递延资本利得"
      },
      {
        "key": "B",
        "en": "Annual accreted discount taxed with no cash received",
        "zh": "未收到现金但每年仍须纳税的折价摊销额"
      },
      {
        "key": "C",
        "en": "Interest exempt from federal tax until maturity",
        "zh": "到期前免征联邦税的利息"
      },
      {
        "key": "D",
        "en": "The discount below par taxed only at maturity",
        "zh": "仅在到期时纳税的折价差额"
      }
    ],
    "answer": "B",
    "expEn": "Zero-coupon bonds are issued at a deep discount and pay no periodic interest. However, holders in taxable accounts must pay federal tax each year on the annual imputed interest (accreted discount, known as 'phantom income'). Thus they are ideal for tax-deferred accounts like IRAs.",
    "expZh": "零息债折价发行、期间不付息、到期一次性兑付面值。但在应税账户中，投资者每年仍须就折价摊销的隐含利息（Accreted Discount）缴纳联邦所得税，称为“幽灵收入”。因此零息债更适合放在 IRA 等免税/延税账户中。",
    "corePoint": "零息债 = 无再投资风险 + 利率敏感度极高 + 产生 Phantom Income（适合放 IRA/529）。",
    "tip": "例外：市政零息债（Municipal Zero）的折价摊销免联邦税！"
  },
  {
    "id": "S2-020",
    "section": 2,
    "topic": "Convertible Bonds",
    "topicZh": "可转债",
    "difficulty": "core",
    "qEn": "A corporate bond has a par value of $1,000 and a conversion price of $25. What is its conversion ratio?",
    "qZh": "一张面值 $1,000 的可转换公司债，转股价为 $25。它的转股比率（Conversion Ratio）是多少？",
    "options": [
      {
        "key": "A",
        "en": "20 shares",
        "zh": "20 股"
      },
      {
        "key": "B",
        "en": "40 shares",
        "zh": "40 股"
      },
      {
        "key": "C",
        "en": "50 shares",
        "zh": "50 股"
      },
      {
        "key": "D",
        "en": "25 shares",
        "zh": "25 股"
      }
    ],
    "answer": "B",
    "expEn": "Conversion Ratio = Par Value ÷ Conversion Price = $1,000 ÷ $25 = 40 shares per bond.",
    "expZh": "转股比率 = 债券面值 ÷ 转股价 = $1,000 ÷ $25 = **40 股/张**。",
    "corePoint": "Conversion Ratio = $1,000 ÷ Conversion Price；平价 Parity Price = 债市价 ÷ 转股比率。",
    "tip": "接着可算平价：如果股价涨到 $30，这张债的转换价值（Parity Value）就是 40 × $30 = $1,200！"
  },
  {
    "id": "S2-021",
    "section": 2,
    "topic": "Callable Bonds",
    "topicZh": "可赎回债券",
    "difficulty": "high-yield",
    "qEn": "When is a corporation MOST likely to call its outstanding callable bonds?",
    "qZh": "公司在什么时候**最有可能**提前赎回其发行的可赎回债券（Callable Bonds）？",
    "options": [
      {
        "key": "A",
        "en": "When market interest rates have FALLEN significantly",
        "zh": "当市场利率大幅下降时"
      },
      {
        "key": "B",
        "en": "When inflation surges sharply above expectations",
        "zh": "当通胀远超预期大幅飙升时"
      },
      {
        "key": "C",
        "en": "When the issuer's credit rating is downgraded",
        "zh": "当发行人的信用评级被下调时"
      },
      {
        "key": "D",
        "en": "When market interest rates have RISEN sharply",
        "zh": "当市场利率大幅上升时"
      }
    ],
    "answer": "A",
    "expEn": "Just like refinancing a mortgage, issuers call high-coupon bonds when market interest rates FALL so they can reissue new debt at a lower rate. This creates 'call risk' and 'reinvestment risk' for investors.",
    "expZh": "就像利率下跌时房主会重新贷款（Refinance）一样，当市场利率**大幅下降**时，公司会赎回旧的高息债，改发新的低息债，从而省下利息成本。这给投资者带来赎回风险（Call Risk）与再投资风险。",
    "corePoint": "利率 ↓ → 触发赎回（Call Risk + Reinvestment Risk）；赎回保护期利好投资者。",
    "tip": "Call Protection（赎回保护期）越长、Call Premium 越高，对投资者越有利。"
  },
  {
    "id": "S2-022",
    "section": 2,
    "topic": "U.S. Government Securities",
    "topicZh": "美国国债",
    "difficulty": "high-yield",
    "qEn": "Which U.S. Treasury security is issued at a discount, pays no periodic interest, and matures in one year or less?",
    "qZh": "以下哪种美国国债以折价发行、不支付周期性利息，且期限在一年及以内？",
    "options": [
      {
        "key": "A",
        "en": "Treasury Note (T-Note)",
        "zh": "中期国债 (T-Note)"
      },
      {
        "key": "B",
        "en": "TIPS",
        "zh": "通胀保值国债 (TIPS)"
      },
      {
        "key": "C",
        "en": "Treasury Bond (T-Bond)",
        "zh": "长期国债 (T-Bond)"
      },
      {
        "key": "D",
        "en": "Treasury Bill (T-Bill)",
        "zh": "短期国库券 (T-Bill)"
      }
    ],
    "answer": "D",
    "expEn": "T-Bills mature in 1 year or less (e.g., 4, 13, 26, 52 weeks), are issued at a discount, and pay par at maturity. T-Notes mature in 2–10 years; T-Bonds in 20–30 years; both pay semi-annual interest.",
    "expZh": "T-Bill（短期国库券）期限 ≤ 1 年，折价发行、到期兑付面值、不付期间利息。T-Note（2-10年）和 T-Bond（20-30年）均按半年付息。",
    "corePoint": "国债期限：T-Bill ≤1年（折价）；T-Note 2-10年；T-Bond 20-30年；均免**州税和地方税**（征联邦税）。",
    "tip": "税务高频考点：U.S. Treasury 利息 = **要交联邦税，免州/地方税**！与市政债相反。"
  },
  {
    "id": "S2-023",
    "section": 2,
    "topic": "U.S. Government Securities",
    "topicZh": "TIPS 通胀保值国债",
    "difficulty": "high-yield",
    "qEn": "How do Treasury Inflation-Protected Securities (TIPS) protect investors against rising inflation?",
    "qZh": "美国通胀保值国债（TIPS）是如何保护投资者免受通货膨胀侵蚀的？",
    "options": [
      {
        "key": "A",
        "en": "Principal adjusts daily by the CPI Index Ratio; coupon rate stays fixed",
        "zh": "本金按每日 CPI 指数比率调整；票面利率保持固定"
      },
      {
        "key": "B",
        "en": "Principal adjusts semi-annually; the coupon rate resets daily to CPI",
        "zh": "本金每半年调整一次；票面利率每日随 CPI 重置"
      },
      {
        "key": "C",
        "en": "The coupon rate changes semi-annually while principal stays fixed at $1,000",
        "zh": "票面利率每半年随 CPI 调整，本金固定 $1,000"
      },
      {
        "key": "D",
        "en": "Both principal and coupon are fixed, with interest exempt from federal tax",
        "zh": "本金与票面利率均固定，且利息免征联邦税"
      }
    ],
    "answer": "A",
    "expEn": "TIPS have a FIXED coupon rate, but the principal adjusts DAILY based on the CPI Index Ratio (interest is paid semi-annually on the adjusted principal). At maturity, investors receive the inflation-adjusted principal or original par ($1,000), whichever is higher.",
    "expZh": "TIPS 的票面利率固定，但本金按每日 CPI 指数比率向上或向下调整（每半年按调整后本金支付利息）。到期按调整后本金与原始面值 $1,000 取较高者偿付。",
    "corePoint": "TIPS：票息固定，本金按每日 CPI 指数比率调整，每半年付息！",
    "tip": "极高频陷阱：选项会互换“本金固定”和“利率固定”，一定牢记 **Principal adjusts, Coupon stays fixed**！"
  },
  {
    "id": "S2-024",
    "section": 2,
    "topic": "Agency Securities",
    "topicZh": "政府机构债",
    "difficulty": "core",
    "qEn": "Which mortgage-backed agency security carries the explicit full faith and credit guarantee of the U.S. government?",
    "qZh": "以下哪种抵押贷款支持机构证券享有美国政府的**明确全面信用担保（Full Faith & Credit）**？",
    "options": [
      {
        "key": "A",
        "en": "Freddie Mac (FHLMC)",
        "zh": "房地美 (FHLMC)"
      },
      {
        "key": "B",
        "en": "Federal Home Loan Bank (FHLB)",
        "zh": "联邦住房贷款银行 (FHLB)"
      },
      {
        "key": "C",
        "en": "Fannie Mae (FNMA)",
        "zh": "房利美 (FNMA)"
      },
      {
        "key": "D",
        "en": "Ginnie Mae (GNMA)",
        "zh": "吉利美 (GNMA)"
      }
    ],
    "answer": "D",
    "expEn": "Ginnie Mae (GNMA) is the ONLY mortgage-backed pass-through issuer backed by the explicit full faith and credit of the U.S. government. Its interest is taxable at ALL levels (federal, state, local), and it pays monthly (principal + interest).",
    "expZh": "吉利美（GNMA）是唯一拥有美国政府**直接/明确全面信用担保**的住房抵押支持证券发行机构。其特点包括：按**月**付息并摊还本金、面临提前还款风险（Prepayment Risk），且利息在联邦/州/地方**全部应税**。",
    "corePoint": "GNMA = 唯一政府直接担保 + 按月付息还本 + 全部应税 + Prepayment Risk。",
    "tip": "记忆联想：“G”innie Mae = “G”overnment guaranteed（真·政府担保）！"
  },
  {
    "id": "S2-025",
    "section": 2,
    "topic": "Municipal Bonds",
    "topicZh": "市政债券",
    "difficulty": "high-yield",
    "qEn": "Which type of municipal bond is backed by the full faith, credit, and taxing power of the issuing municipality and typically requires voter approval?",
    "qZh": "哪种市政债券以发行政府的全面信用与征税权做担保，且通常需要选民投票批准？",
    "options": [
      {
        "key": "A",
        "en": "General Obligation (GO) bond",
        "zh": "一般责任债 (GO Bond)"
      },
      {
        "key": "B",
        "en": "Revenue bond",
        "zh": "收益债 (Revenue Bond)"
      },
      {
        "key": "C",
        "en": "Corporate debenture",
        "zh": "公司信用债"
      },
      {
        "key": "D",
        "en": "Industrial Development Revenue (IDR) bond",
        "zh": "工业发展收益债 (IDR)"
      }
    ],
    "answer": "A",
    "expEn": "GO bonds are backed by the issuer's full faith, credit, and taxing power (e.g., property taxes for municipalities, income/sales taxes for states). Voter approval is generally required. Revenue bonds are backed by user fees from a specific project and do NOT require voter approval.",
    "expZh": "一般责任债（GO Bond）以政府全面信用和征税权（地方主要靠房产税，州主要靠所得税/销售税）作担保，发行前通常须**选民投票批准**。收益债（Revenue Bond）依靠特定项目收费（如高速通行费、机场）偿付，无需选民投票。",
    "corePoint": "GO = 征税权 + 选民投票 + 风险更低；Revenue = 项目收费 + 无需投票 + 看 DSCR 比率。",
    "tip": "题干出现“Toll road / Airport / Water & sewer / Hospital”一定是 Revenue Bond；出现“Property tax / Public school / Voter approval”一定是 GO Bond。"
  },
  {
    "id": "S2-026",
    "section": 2,
    "topic": "Municipal Bonds",
    "topicZh": "市政债税务等效收益率",
    "difficulty": "high-yield",
    "qEn": "An investor in the 25% federal tax bracket is considering a tax-exempt municipal bond yielding 3%. What is its Tax-Equivalent Yield (TEY)?",
    "qZh": "处于 25% 联邦边际税率档位的投资者正在考虑一只免税收益率为 3% 的市政债。它的税前等效收益率（TEY）是多少？",
    "options": [
      {
        "key": "A",
        "en": "5.25%",
        "zh": "5.25%"
      },
      {
        "key": "B",
        "en": "2.25%",
        "zh": "2.25%"
      },
      {
        "key": "C",
        "en": "4.00%",
        "zh": "4.00%"
      },
      {
        "key": "D",
        "en": "3.75%",
        "zh": "3.75%"
      }
    ],
    "answer": "C",
    "expEn": "Tax-Equivalent Yield (TEY) = Municipal Yield ÷ (1 − Tax Bracket) = 3% ÷ (1 − 0.25) = 3% ÷ 0.75 = 4.00%. That means a taxable corporate bond must yield over 4.00% to beat the 3% muni.",
    "expZh": "税前等效收益率公式：TEY = 市政债免税收益率 ÷ (1 − 联邦边际税率) = 3% ÷ (1 − 0.25) = 3% ÷ 0.75 = **4.00%**。也就是说，应税公司债必须提供高于 4% 的收益率才能跑赢这只 3% 的市政债。",
    "corePoint": "TEY = Muni Yield ÷ (1 − Tax Rate)；求税后收益率则是 Taxable Yield × (1 − Tax Rate)。",
    "tip": "检查常识：免税债的等效税前收益率一定**高于**票面免税率！所以 2.25% 直接排除。"
  },
  {
    "id": "S2-027",
    "section": 2,
    "topic": "Municipal Bonds",
    "topicZh": "市政债税务",
    "difficulty": "tricky",
    "qEn": "An investor purchases a municipal bond issued by their own home state and holds it to maturity, receiving annual interest. Which statement about taxes is TRUE?",
    "qZh": "一位投资者购买了**自己居住州**发行的市政债并持有到期。关于税务处理，以下哪项正确？",
    "options": [
      {
        "key": "A",
        "en": "The interest is taxable at the federal level but exempt at the state level",
        "zh": "联邦征税、州免税"
      },
      {
        "key": "B",
        "en": "Interest is generally exempt from federal, state, and local taxes",
        "zh": "利息通常免征联邦、州及地方所得税"
      },
      {
        "key": "C",
        "en": "Interest becomes taxable if held outside a Traditional IRA",
        "zh": "若不放入传统 IRA 账户，利息将变为应税收入"
      },
      {
        "key": "D",
        "en": "Capital gains from trading municipal bonds are also tax-exempt",
        "zh": "买卖市政债产生的资本利得同样免税"
      }
    ],
    "answer": "B",
    "expEn": "Interest on in-state municipal bonds (and U.S. territory bonds like Puerto Rico/Guam) is generally triple tax-exempt (federal, state, local). HOWEVER, capital gains on munis ARE taxable, and munis should NOT be put in tax-deferred IRAs.",
    "expZh": "购买本州发行的市政债（或波多黎各/关岛等美属领地债），其**利息**通常享有“三重免税（联邦/州/地方）”。但要注意：市政债的**资本利得（Capital Gain）依然应税**！且不要把免税市政债放进本就延税的 IRA 里。",
    "corePoint": "本州/领地市政债利息 = 三重免税；市政债资本利得 = 照常征税；严禁推荐放 IRA（除非极特殊情况）。",
    "tip": "如果题干问“适合哪个高净值客户？”选高税率档位客户；问“哪个产品不适合放 IRA？”秒选 Municipal Bond！"
  },
  {
    "id": "S2-028",
    "section": 2,
    "topic": "Money Market Instruments",
    "topicZh": "货币市场工具",
    "difficulty": "high-yield",
    "qEn": "Which of the following is NOT considered a money market instrument?",
    "qZh": "以下哪一项**不属于**货币市场工具（Money Market Instrument）？",
    "options": [
      {
        "key": "A",
        "en": "Commercial paper",
        "zh": "商业票据 (Commercial Paper)"
      },
      {
        "key": "B",
        "en": "Banker's acceptance (BA)",
        "zh": "银行承兑汇票 (BA)"
      },
      {
        "key": "C",
        "en": "10-year corporate bond",
        "zh": "10 年期公司债券"
      },
      {
        "key": "D",
        "en": "Treasury Bill (T-Bill)",
        "zh": "短期国库券 (T-Bill)"
      }
    ],
    "answer": "C",
    "expEn": "Money market instruments are short-term debt securities maturing in 1 year or less (high liquidity, low risk), including T-Bills, commercial paper (max 270 days), banker's acceptances, negotiable CDs, repos, and Fed funds. A 10-year bond is a capital market instrument.",
    "expZh": "货币市场工具是指期限在 **1 年及以内**的高流动性短期债务工具，如 T-Bill、商业票据（最长 270 天）、银行承兑汇票、可转让大额存单、回购协议（Repo）等。10 年期公司债属于资本市场工具。",
    "corePoint": "货币市场 = 期限 ≤1 年债务；Commercial Paper 最长 270 天（免 SEC 1933 注册）。",
    "tip": "看到“Commercial Paper”记住两个高频点：① 公司发行的无担保短期票据；② 最长 **270 天**。"
  },
  {
    "id": "S2-029",
    "section": 2,
    "topic": "Money Market Instruments",
    "topicZh": "货币市场工具",
    "difficulty": "core",
    "qEn": "Banker's acceptances (BAs) are primarily used to finance which type of activity?",
    "qZh": "银行承兑汇票（Banker's Acceptance）主要用于资助以下哪类经济活动？",
    "options": [
      {
        "key": "A",
        "en": "International import and export trade",
        "zh": "国际进出口贸易"
      },
      {
        "key": "B",
        "en": "Long-term municipal highway construction",
        "zh": "长期市政高速公路建设"
      },
      {
        "key": "C",
        "en": "Residential 30-year mortgages",
        "zh": "30 年期住宅按揭贷款"
      },
      {
        "key": "D",
        "en": "Corporate leveraged buyouts",
        "zh": "企业杠杆收购"
      }
    ],
    "answer": "A",
    "expEn": "A Banker's Acceptance is a short-term time draft guaranteed by a bank, primarily used to finance international trade (import/export of goods).",
    "expZh": "银行承兑汇票是由银行担保兑付的短期远期汇票，主要用于为**国际进出口贸易**提供短期融资。",
    "corePoint": "Banker's Acceptance (BA) = 国际贸易 (Import/Export) 融资。",
    "tip": "关键词配对：看到 `Import / Export / International trade`，直接秒选 Banker's Acceptance！"
  },
  {
    "id": "S2-030",
    "section": 2,
    "topic": "Bond Characteristics",
    "topicZh": "债券清算与应计利息",
    "difficulty": "tricky",
    "qEn": "Which of the following bonds typically trades 'flat' (without accrued interest)?",
    "qZh": "以下哪种债券通常采用“平价/净价且不含应计利息（Trading Flat）”的方式交易？",
    "options": [
      {
        "key": "A",
        "en": "Bonds in default and zero-coupon bonds",
        "zh": "违约债券以及零息债券"
      },
      {
        "key": "B",
        "en": "Investment-grade corporate debentures",
        "zh": "投资级公司信用债"
      },
      {
        "key": "C",
        "en": "U.S. Treasury Notes",
        "zh": "美国中期国债"
      },
      {
        "key": "D",
        "en": "General Obligation municipal bonds",
        "zh": "一般责任市政债"
      }
    ],
    "answer": "A",
    "expEn": "Bonds trade 'flat' (no accrued interest added to price) when they are: (1) in default, (2) zero-coupon bonds, (3) income (adjustment) bonds, or (4) trading on the exact interest payment date.",
    "expZh": "债券在以下情况下按“不含应计利息（Flat）”交易：① 处于**违约状态**的债券；② **零息债券**（Zero-Coupon）；③ **收益债券/调整债**（Income/Adjustment Bond）；④ 付息日当天。",
    "corePoint": "Trade Flat = 不算应计利息（违约债、零息债、Income Bond）。",
    "tip": "常规公司债与市政债按 30/360 计算应计利息；美国国债按实际天数 Actual/Actual 计算。"
  },
  {
    "id": "S2-031",
    "section": 2,
    "topic": "Structured Notes & Asset-Backed",
    "topicZh": "结构性票据与ABS",
    "difficulty": "core",
    "qEn": "What is the primary risk of investing in unsecured structured notes linked to a stock index?",
    "qZh": "投资于挂钩股指的无担保结构性票据（Structured Notes）的主要风险是什么？",
    "options": [
      {
        "key": "A",
        "en": "Reinvestment risk on fixed monthly coupons",
        "zh": "固定月度票息带来的再投资风险"
      },
      {
        "key": "B",
        "en": "Sovereign default risk of the U.S. Treasury",
        "zh": "美国财政部的主权违约风险"
      },
      {
        "key": "C",
        "en": "Default risk of the issuing financial institution",
        "zh": "发行金融机构的违约风险"
      },
      {
        "key": "D",
        "en": "Prepayment risk from underlying mortgage pools",
        "zh": "底层按揭贷款池的提前还款风险"
      }
    ],
    "answer": "C",
    "expEn": "Structured notes are unsecured debt obligations issued by banks/financial institutions whose return depends on a derivative/underlying index with complex payoff formulas. If the issuer defaults, investors may lose principal even if the underlying index performs well; secondary markets are often illiquid.",
    "expZh": "结构性票据是银行等金融机构发行的无担保债务，其收益挂钩底层指数或衍生品，并带有复杂的收益公式。即便挂钩指数大涨，如果发行银行违约，投资者仍可能本金受损，且二手市场流动性极差。",
    "corePoint": "Structured Notes = 无担保债 + 发行人信用风险 + 流动性差 + 结构复杂。",
    "tip": "牢记：任何“看似保本挂钩股市”的银行票据，其本质还是**债券**，都怕发行银行倒闭！"
  },
  {
    "id": "S2-032",
    "section": 2,
    "topic": "CMOs & Prepayment",
    "topicZh": "CMO 与提前还款风险",
    "difficulty": "core",
    "qEn": "In a Collateralized Mortgage Obligation (CMO), what does the division into 'tranches' accomplish?",
    "qZh": "在担保抵押债务（CMO）中，将抵押贷款池划分为不同“分层（Tranches）”的作用是什么？",
    "options": [
      {
        "key": "A",
        "en": "It eliminates interest rate and prepayment risk for investors",
        "zh": "为投资者消除利率风险与提前还款风险"
      },
      {
        "key": "B",
        "en": "It converts fixed-rate mortgages into corporate equity shares",
        "zh": "将固定利率抵押贷款转换为公司股权"
      },
      {
        "key": "C",
        "en": "It sets different maturities and principal payout priorities",
        "zh": "设定不同的期限与本金偿付顺位"
      },
      {
        "key": "D",
        "en": "It backs each class with explicit U.S. government guarantees",
        "zh": "为每个分层提供明确的美国政府信用担保"
      }
    ],
    "answer": "C",
    "expEn": "CMOs pool mortgage-backed securities and split cash flows into sequential tranches. Earlier tranches receive principal repayments first (shorter maturity), while later tranches absorb extension/prepayment risk differently.",
    "expZh": "CMO 将抵押支持证券打包后按顺序切分为不同“分层（Tranches）”。靠前的分层优先收回本金（期限短），靠后的分层承担更长的期限与延展风险（Extension Risk）。",
    "corePoint": "CMO 两大核心风险：利率降 → Prepayment Risk（提前还款）；利率升 → Extension Risk（展期风险）。",
    "tip": "CMO 主要面相成熟投资者/机构，利息**联邦、州、地方全部应税**。"
  },
  {
    "id": "S2-033",
    "section": 2,
    "topic": "Municipal Bonds",
    "topicZh": "市政债类型",
    "difficulty": "core",
    "qEn": "Which municipal security is a short-term note issued to bridge the gap until expected property or income tax collections arrive?",
    "qZh": "哪种市政短期票据用于弥补政府在预计房产税或所得税到账前的资金缺口？",
    "options": [
      {
        "key": "A",
        "en": "RAN (Revenue Anticipation Note)",
        "zh": "预期收益票据 (RAN)"
      },
      {
        "key": "B",
        "en": "BAN (Bond Anticipation Note)",
        "zh": "预期发债票据 (BAN)"
      },
      {
        "key": "C",
        "en": "TAN (Tax Anticipation Note)",
        "zh": "预期税收票据 (TAN)"
      },
      {
        "key": "D",
        "en": "Treasury Bill",
        "zh": "短期国库券 (T-Bill)"
      }
    ],
    "answer": "C",
    "expEn": "Municipal short-term notes match their expected funding source: TAN = Tax Anticipation Note; RAN = Revenue Anticipation Note; BAN = Bond Anticipation Note (paid off from proceeds of a future long-term bond issue).",
    "expZh": "市政短期过渡票据按未来偿债来源命名：**TAN**（税收预期票据）、**RAN**（收入预期票据）、**BAN**（长期债券发行预期票据）。",
    "corePoint": "TAN = Taxes；RAN = Revenues；BAN = Long-term Bond proceeds；均为短期（通常 ≤1 年）。",
    "tip": "首字母直接翻译即可拿分！另外记住市政债评级中短票用 MIG（Moody's Investment Grade）。"
  },
  {
    "id": "S2-034",
    "section": 2,
    "topic": "Equity Concepts",
    "topicZh": "市值与 EPS",
    "difficulty": "core",
    "qEn": "If a corporation buys back 10% of its outstanding common shares using excess cash, what is the immediate effect on Earnings Per Share (EPS), assuming net income stays constant?",
    "qZh": "假设净利润不变，若公司动用多余现金回购并注销了 10% 的流通普通股，对每股收益（EPS）的直接影响是什么？",
    "options": [
      {
        "key": "A",
        "en": "EPS decreases",
        "zh": "EPS 下降"
      },
      {
        "key": "B",
        "en": "EPS remains unchanged",
        "zh": "EPS 不变"
      },
      {
        "key": "C",
        "en": "EPS cannot be determined",
        "zh": "无法确定 EPS 变化"
      },
      {
        "key": "D",
        "en": "EPS increases",
        "zh": "EPS 上升"
      }
    ],
    "answer": "D",
    "expEn": "EPS = (Net Income − Preferred Dividends) ÷ Weighted Average Common Shares Outstanding. Reducing the denominator (fewer shares outstanding) increases EPS.",
    "expZh": "EPS = （净利润 − 优先股股息）÷ 流通普通股股数。回购减少分母（流通股数），净利润不变时 **EPS 上升**。",
    "corePoint": "回购 → 流通股减少 → EPS 上升（利好剩余股东）。",
    "tip": "用分数直觉：分子不变，分母变小，结果一定变大！"
  },
  {
    "id": "S2-035",
    "section": 2,
    "topic": "Corporate Bonds",
    "topicZh": "破产清算顺位",
    "difficulty": "high-yield",
    "qEn": "In a corporate bankruptcy liquidation, which security holder is paid FIRST among the following?",
    "qZh": "在公司破产清算时，以下哪一类证券持有人最先获得清偿？",
    "options": [
      {
        "key": "A",
        "en": "First mortgage bondholders",
        "zh": "第一抵押债券持有人"
      },
      {
        "key": "B",
        "en": "Subordinated debenture holders",
        "zh": "次级信用债持有人"
      },
      {
        "key": "C",
        "en": "Preferred stockholders",
        "zh": "优先股股东"
      },
      {
        "key": "D",
        "en": "Common stockholders",
        "zh": "普通股股东"
      }
    ],
    "answer": "A",
    "expEn": "Liquidation priority: Secured debt (mortgage/equipment bonds) → Unsecured senior debt (debentures) → Subordinated debentures → Preferred stock → Common stock.",
    "expZh": "公司清算受偿顺位：有担保债权（如第一抵押债）→ 无担保优先债权（一般信用债）→ 次级信用债 → 优先股 → 普通股（最后）。",
    "corePoint": "Secured → Senior Unsecured → Subordinated → Preferred → Common。",
    "tip": "考试也常在前面加“IRS 税务局 & 员工工资”，那是法定的更靠前优先顺位；证券中永远是 Mortgage/Secured 最先。"
  },
  {
    "id": "S2-036",
    "section": 2,
    "topic": "Trust Indenture Act",
    "topicZh": "1939信托契约法",
    "difficulty": "core",
    "qEn": "Which federal act requires corporate bond issues of a certain size to appoint an independent trustee to protect bondholders' interests?",
    "qZh": "哪一部联邦法案要求一定规模的公司债券发行必须指定一名独立受托人（Trustee）来保护债权人利益？",
    "options": [
      {
        "key": "A",
        "en": "Securities Act of 1933",
        "zh": "《1933 年证券法》"
      },
      {
        "key": "B",
        "en": "Investment Company Act of 1940",
        "zh": "《1940 年投资公司法》"
      },
      {
        "key": "C",
        "en": "Trust Indenture Act of 1939",
        "zh": "《1939 年信托契约法》"
      },
      {
        "key": "D",
        "en": "USA PATRIOT Act",
        "zh": "《美国爱国者法案》"
      }
    ],
    "answer": "C",
    "expEn": "The Trust Indenture Act of 1939 applies to non-exempt public corporate debt offerings above a size threshold, mandating a written indenture and an independent trustee representing bondholders. Exempt: Treasury and municipal securities.",
    "expZh": "《1939 年信托契约法》适用于超过一定规模的非豁免公开公司债发行，要求签署信托契约并指定独立受托人保护债权人。国债与市政债豁免。",
    "corePoint": "1939 Act = 公司债受托人 (Trustee) & Indenture；市政债与国债豁免。",
    "tip": "看到“Trustee / Indenture / Protect Bondholders”，直接选 **1939**！"
  },
  {
    "id": "S2-037",
    "section": 2,
    "topic": "Eurodollar & Foreign Bonds",
    "topicZh": "欧洲美元债与扬基债",
    "difficulty": "core",
    "qEn": "A bond issued in the United States, denominated in U.S. dollars, by a foreign corporation or government is known as a:",
    "qZh": "由外国公司或外国政府在**美国本土**发行、以**美元**计价的债券称作：",
    "options": [
      {
        "key": "A",
        "en": "Samurai bond",
        "zh": "武士债券"
      },
      {
        "key": "B",
        "en": "Eurodollar bond",
        "zh": "欧洲美元债券"
      },
      {
        "key": "C",
        "en": "Treasury bond",
        "zh": "美国国债"
      },
      {
        "key": "D",
        "en": "Yankee bond",
        "zh": "扬基债券"
      }
    ],
    "answer": "D",
    "expEn": "Yankee bonds are USD-denominated bonds issued IN the U.S. by foreign entities (registered with the SEC). Eurodollar bonds are USD-denominated bonds issued OUTSIDE the U.S.",
    "expZh": "扬基债（Yankee Bond）是外国发行人在**美国境内**发行的美元债（须向 SEC 注册）。欧洲美元债（Eurodollar Bond）则是发行在**美国境外**的美元债（不限于欧洲，如日本/新加坡发行也叫 Eurodollar）。",
    "corePoint": "Yankee = 外国人来美国发美元债；Eurodollar = 在美国以外发美元债。",
    "tip": "联想：“Yankee”就是老美本土nickname，外国人来到老美家里发债叫 Yankee！"
  },
  {
    "id": "S2-038",
    "section": 2,
    "topic": "Bond Characteristics",
    "topicZh": "债券保护条款",
    "difficulty": "core",
    "qEn": "What is the purpose of a 'sinking fund' provision in a corporate bond indenture?",
    "qZh": "公司债券契约中的“偿债基金（Sinking Fund）”条款的主要目的是什么？",
    "options": [
      {
        "key": "A",
        "en": "To allow investors to convert the bond into common stock",
        "zh": "允许投资者将债券转为普通股"
      },
      {
        "key": "B",
        "en": "To insure investors against rising interest rates",
        "zh": "为投资者提供防范利率上升的保险"
      },
      {
        "key": "C",
        "en": "To defer federal income tax on coupon payments",
        "zh": "将债券票息的联邦所得税递延"
      },
      {
        "key": "D",
        "en": "To retire portions of the debt before maturity",
        "zh": "在到期前分批偿还部分债务"
      }
    ],
    "answer": "D",
    "expEn": "A sinking fund requires the issuer to periodically set aside funds to systematically pay down debt over time, lowering credit/default risk rather than facing one massive balloon payment at maturity.",
    "expZh": "偿债基金要求发行人定期划拨资金分批回购或偿还债券，避免到期日出现巨额集中兑付压力，从而显著降低**违约风险（Credit Risk）**。",
    "corePoint": "Sinking Fund = 分批还本，降低信用/违约风险（但可能带来部分 Call Risk）。",
    "tip": "对比：Term Bond（一次性到期还本）风险更高，若配 Sinking Fund 则更安全；Serial Bond（分期到期）则天然分年还本。"
  },
  {
    "id": "S2-039",
    "section": 2,
    "topic": "Bond Pricing & Yields",
    "topicZh": "债券基点计算",
    "difficulty": "core",
    "qEn": "If a bond's yield increases by 50 basis points (bps), from 4.25%, what is the new yield?",
    "qZh": "若一只债券的收益率从 4.25% 上升了 50 个基点（bps），新的收益率是多少？",
    "options": [
      {
        "key": "A",
        "en": "4.75%",
        "zh": "4.75%"
      },
      {
        "key": "B",
        "en": "9.25%",
        "zh": "9.25%"
      },
      {
        "key": "C",
        "en": "4.255%",
        "zh": "4.255%"
      },
      {
        "key": "D",
        "en": "4.30%",
        "zh": "4.30%"
      }
    ],
    "answer": "A",
    "expEn": "1 basis point (bp) = 0.01% (1/100th of 1%). Therefore, 50 bps = 0.50%. New yield = 4.25% + 0.50% = 4.75%.",
    "expZh": "1 个基点（bp）= 0.01%（即 100 bps = 1%）。50 bps = 0.50%，因此新收益率 = 4.25% + 0.50% = **4.75%**。",
    "corePoint": "100 basis points = 1%；1 bp = 0.01%（在 $1,000 债券上相当于每年 $0.10 利息）。",
    "tip": "常用换算：25 bps = 0.25%（俗称一码），50 bps = 0.50%，100 bps = 1%。"
  },
  {
    "id": "S2-040",
    "section": 2,
    "topic": "Municipal Bonds",
    "topicZh": "市政债发行类型",
    "difficulty": "core",
    "qEn": "Which type of municipal bond is backed by the revenue of a private corporation (e.g., an airport hangar or factory) and may subject certain investors to the Alternative Minimum Tax (AMT)?",
    "qZh": "哪种市政债券由私营企业项目收入支撑（如机场机库或工厂），并可能使部分投资者面临替代性最低税（AMT）？",
    "options": [
      {
        "key": "A",
        "en": "Industrial Development Revenue bond",
        "zh": "工业发展收益债"
      },
      {
        "key": "B",
        "en": "Limited-tax General Obligation bond",
        "zh": "有限税一般责任债"
      },
      {
        "key": "C",
        "en": "Double-barreled municipal bond",
        "zh": "双重担保市政债"
      },
      {
        "key": "D",
        "en": "Public-purpose municipal revenue bond",
        "zh": "公共用途市政收益债"
      }
    ],
    "answer": "A",
    "expEn": "Industrial Development Revenue (IDR) bonds / Private Activity Bonds finance facilities leased to private corporations. Their credit rating depends on the corporate lessee, and their interest is often a tax-preference item subject to AMT.",
    "expZh": "工业发展收益债（IDR）等私人活动债券用于资助出租给私营企业的设施，其信用质量取决于承租企业本身，且利息往往属于**替代性最低税（AMT）**偏好项目。",
    "corePoint": "IDR / Private Activity Bond → 信用看私营承租企业 + 可能触发 AMT。",
    "tip": "考试看到“AMT”在市政债题里，立刻找 **Private Activity / IDR**！"
  },
  {
    "id": "S2-041",
    "section": 2,
    "topic": "Municipal Bonds",
    "topicZh": "MSRB 规则",
    "difficulty": "core",
    "qEn": "When a bond matures or is called, what happens to the bond's interest payments?",
    "qZh": "当债券到期或被提前赎回时，债券的利息支付会怎样？",
    "options": [
      {
        "key": "A",
        "en": "Interest converts into common stock dividends",
        "zh": "转化为普通股股息"
      },
      {
        "key": "B",
        "en": "Interest continues at half the coupon rate until redeemed",
        "zh": "在兑付前按原票面利率的一半继续计息"
      },
      {
        "key": "C",
        "en": "Interest continues accruing for 30 extra days",
        "zh": "继续计息 30 天"
      },
      {
        "key": "D",
        "en": "Interest ceases to accrue on the maturity or call date",
        "zh": "自到期日或赎回日起停止计息"
      }
    ],
    "answer": "D",
    "expEn": "Interest stops accruing on the maturity date or call date—regardless of when the investor actually turns in the bond certificate for payment.",
    "expZh": "无论投资者何时实际交回债券兑付，自到期日或赎回日当天起，债券**立即停止计息**。",
    "corePoint": "到期日 / 赎回日 = 停止计息日。",
    "tip": "做题注意：持有人拖着不去兑付不会多拿一分钱利息！"
  },
  {
    "id": "S2-042",
    "section": 2,
    "topic": "Preferred Stock",
    "topicZh": "优先股计算",
    "difficulty": "core",
    "qEn": "An 8% preferred stock with a $100 par value pays how much in annual dividends per share?",
    "qZh": "一只面值为 $100、股息率为 8% 的优先股，每股每年的股息是多少？",
    "options": [
      {
        "key": "A",
        "en": "Depends on the current market price of the preferred stock",
        "zh": "取决于当前市价"
      },
      {
        "key": "B",
        "en": "$8.00",
        "zh": "$8.00"
      },
      {
        "key": "C",
        "en": "$80.00",
        "zh": "$80.00"
      },
      {
        "key": "D",
        "en": "$4.00",
        "zh": "$4.00"
      }
    ],
    "answer": "B",
    "expEn": "Preferred stock dividends are always calculated as a percentage of PAR VALUE (not market price). 8% × $100 = $8.00 per year ($2.00 quarterly).",
    "expZh": "优先股股息永远按**面值（Par Value）**计算，与市价无关：8% × $100 = **$8.00/年**（即每季度 $2.00）。",
    "corePoint": "优先股年股息 = 股息率 × 面值（通常面值 $100，若题目给了 $50/$25 面值要以题目为准）。",
    "tip": "和债券一样，无论市价涨到 $120 还是跌到 $70，固定派息额永远基于面值算！"
  },
  {
    "id": "S2-043",
    "section": 2,
    "topic": "Equity Concepts",
    "topicZh": "成长股与价值股",
    "difficulty": "core",
    "qEn": "Which characteristic is MOST typical of a growth stock?",
    "qZh": "以下哪一项最符合“成长股（Growth Stock）”的典型特征？",
    "options": [
      {
        "key": "A",
        "en": "Low beta and low price volatility",
        "zh": "低 Beta 值与低价格波动"
      },
      {
        "key": "B",
        "en": "High dividend payout and low P/E ratio",
        "zh": "高股息派发率与低市盈率 (P/E)"
      },
      {
        "key": "C",
        "en": "High book-to-market and dividend yield",
        "zh": "高账面市值比与高股息率"
      },
      {
        "key": "D",
        "en": "Low dividend payout and a higher P/E ratio",
        "zh": "低分红比例与较高的市盈率 (P/E)"
      }
    ],
    "answer": "D",
    "expEn": "Growth companies retain and reinvest earnings to fund expansion rather than paying large dividends, typically trading at higher P/E multiples. Value/income stocks tend to have lower P/Es and higher dividend yields.",
    "expZh": "成长型公司倾向于留存利润再投资以支持高速扩张，因此**少分红或不分红**，且通常具有**较高的市盈率（P/E）**。价值股/收益股则通常 P/E 较低、股息率较高。",
    "corePoint": "Growth = 高 P/E + 低/零股息 + 资本利得为主；Value = 低 P/E + 高股息率。",
    "tip": "如果题干说客户目标为“Current Income（当期现金流）”，绝对不能推荐 Growth Stock！"
  },
  {
    "id": "S2-044",
    "section": 2,
    "topic": "U.S. Government Securities",
    "topicZh": "STRIPS 分离国债",
    "difficulty": "core",
    "qEn": "Treasury STRIPS are created by separating the coupon payments and principal of Treasury notes/bonds. What kind of security are STRIPS?",
    "qZh": "美国国债 STRIPS 是通过将中长期国债的息票和本金剥离后形成的。它们属于哪一类证券？",
    "options": [
      {
        "key": "A",
        "en": "Tax-exempt municipal bonds",
        "zh": "免税市政债券"
      },
      {
        "key": "B",
        "en": "Callable government agency bonds",
        "zh": "可赎回政府机构债"
      },
      {
        "key": "C",
        "en": "Zero-coupon Treasury securities",
        "zh": "零息美国国债"
      },
      {
        "key": "D",
        "en": "Convertible corporate debentures",
        "zh": "可转换公司信用债"
      }
    ],
    "answer": "C",
    "expEn": "STRIPS (Separate Trading of Registered Interest and Principal of Securities) are zero-coupon Treasury securities sold at a deep discount, maturing at par. Like corporate zeros, they generate phantom income taxable federally (exempt from state/local tax).",
    "expZh": "STRIPS（本息分离国债）实质是美国政府发行的**零息债券**，折价发行、到期按面值兑付。应税账户中每年同样产生“幽灵收入”（仅征联邦税，免州和地方税）。",
    "corePoint": "STRIPS = 政府零息债（适合教育金/退休账户锁定到期现金流）。",
    "tip": "没有中间利息，所以 STRIPS **没有再投资风险**，但价格对利率波动极其敏感！"
  }
);
