window.SIE_QUESTIONS.push(
  {
    "id": "S3-125",
    "section": 3,
    "topic": "Settlement & Reg T",
    "topicZh": "Reg T 延期申请",
    "difficulty": "core",
    "qEn": "If a customer has a legitimate reason (e.g., bank wire delay) for missing the Regulation T payment deadline (T+3), who has the authority to grant a short payment extension?",
    "qZh": "如果客户因合理原因（如银行电汇延迟）无法在 Reg T 期限（T+3）内付款，哪一机构有权批准短期延期？",
    "options": [
      {
        "key": "A",
        "en": "The customer's designated trusted contact person",
        "zh": "客户指定的信任联系人"
      },
      {
        "key": "B",
        "en": "The Securities Investor Protection Corporation",
        "zh": "证券投资者保护公司 (SIPC)"
      },
      {
        "key": "C",
        "en": "The assigned registered representative verbally",
        "zh": "负责该账户的注册代表口头批准"
      },
      {
        "key": "D",
        "en": "The firm's SRO, such as FINRA or an exchange",
        "zh": "券商所属自律组织（如 FINRA 或交易所）"
      }
    ],
    "answer": "D",
    "expEn": "Only a **broker-dealer's SRO (such as FINRA)**—or a clearing firm acting under approved procedures—may grant a **Reg T extension** (typically for small amounts ≤ $1,000, firms may skip selling out).",
    "expZh": "Reg T 延期必须由券商向 **FINRA / 交易所** 申请批准（代表个人绝无权私自答应延期！）。金额 ≤ **$1,000** 时券商可豁免强平。",
    "corePoint": "Reg T 延期审批权 = **FINRA / SRO**；≤ $1,000 可豁免卖出。",
    "tip": "对比：**Maintenance Call（维持追保）**不可向 FINRA 申请延期！"
  },
  {
    "id": "S3-126",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "DNR 指令范围",
    "difficulty": "tricky",
    "qEn": "A customer places a GTC Buy Limit order at $40 marked 'DNR' (Do Not Reduce). When the stock goes ex-dividend for a $1.00 cash dividend, what happens to the order price?",
    "qZh": "客户挂了一笔 GTC `Buy Limit @ $40`，并特别注明 **DNR（Do Not Reduce，不调整）**。当该股迎来 $1.00 现金分红除息日时，挂单价会怎样？",
    "options": [
      {
        "key": "A",
        "en": "It is canceled automatically on the ex-date",
        "zh": "在除息日自动撤单"
      },
      {
        "key": "B",
        "en": "It is reduced by the dividend to $39.00",
        "zh": "按股息金额自动下调至 $39.00"
      },
      {
        "key": "C",
        "en": "It remains open at the $40.00 limit price",
        "zh": "继续保持在 $40.00 限价不变"
      },
      {
        "key": "D",
        "en": "It is increased by the dividend to $41.00",
        "zh": "按股息金额自动上调至 $41.00"
      }
    ],
    "answer": "C",
    "expEn": "Marking an open order **DNR** prevents automatic downward adjustment on the ex-dividend date for **ordinary cash dividends**. (Note: **stock splits/stock dividends** STILL adjust even if marked DNR!)",
    "expZh": "**DNR** 仅阻止**普通现金股息**导致的自动下调（保持 $40）。但遇到**拆股或股票股利**时，即使标了 DNR 也**必须**按比例调整！",
    "corePoint": "DNR = 现金股息不调；拆股/股票股利 **照调**！",
    "tip": "常见陷阱：问“DNR 会不会阻止 2-for-1 拆股调整？”→ **不会！**"
  },
  {
    "id": "S3-127",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "LOC 与 LOO 订单",
    "difficulty": "core",
    "qEn": "A trader wants to buy stock at the closing auction ONLY if the closing price is $50 or lower. Which order should they submit?",
    "qZh": "交易员希望仅在当日收盘竞价价格 **≤ $50** 时才买入。应下达哪一种订单？",
    "options": [
      {
        "key": "A",
        "en": "Buy Stop order at $50.00",
        "zh": "买入止损单 $50.00"
      },
      {
        "key": "B",
        "en": "Market-on-Open (MOO) buy order",
        "zh": "开盘市价买单 (MOO)"
      },
      {
        "key": "C",
        "en": "Market-on-Close (MOC) buy order",
        "zh": "收盘市价买单 (MOC)"
      },
      {
        "key": "D",
        "en": "Limit-on-Close (LOC) at $50",
        "zh": "收盘限价买单 (LOC @ $50)"
      }
    ],
    "answer": "D",
    "expEn": "**LOC (Limit-on-Close)** participates in the closing auction only at the limit price or better. **LOO (Limit-on-Open)** works identically at the opening bell.",
    "expZh": "**LOC（收盘限价单）**结合了限价保护与收盘竞价；**LOO（开盘限价单）**则用于开盘竞价。",
    "corePoint": "MOC/LOC = 收盘竞价；MOO/LOO = 开盘竞价（L 带价格限制）。",
    "tip": "字面翻译即可秒选！"
  },
  {
    "id": "S3-128",
    "section": 3,
    "topic": "Order Types",
    "topicZh": "止损单滑点风险",
    "difficulty": "core",
    "qEn": "An investor places a 'Sell Stop at $45' on a stock trading at $50. Overnight, terrible earnings cause the stock to open at $38. At what price will the Sell Stop execute?",
    "qZh": "投资者在现价 $50 时挂了普通 `Sell Stop @ $45`。隔夜突发巨大利空导致次日直接低开 $38。该止损单会按什么价格成交？",
    "options": [
      {
        "key": "A",
        "en": "Near $38, at the best available market price",
        "zh": "在 $38 附近按最优可得市价成交"
      },
      {
        "key": "B",
        "en": "At the guaranteed $45 stop price or higher",
        "zh": "保证按 $45 止损价或更高价成交"
      },
      {
        "key": "C",
        "en": "At the prior $50 closing reference price",
        "zh": "按前收盘价 $50 成交"
      },
      {
        "key": "D",
        "en": "It remains unexecuted until price hits $45",
        "zh": "不会成交，直至股价反弹至 $45"
      }
    ],
    "answer": "A",
    "expEn": "A standard **Stop order** triggers once price hits or breaches $45 and immediately turns into a **Market order**—guaranteeing execution, NOT price.",
    "expZh": "普通 **Stop 单**一旦被触发（即使隔夜跳空直接开在 $38），立刻转化为**市价单**成交，**保证卖出但不保证价格**！",
    "corePoint": "Stop = 触发变 **Market**（保成交）；Stop-Limit = 触发变 **Limit**（保价）。",
    "tip": "对比题反复出现，两句话分得清清楚楚！"
  },
  {
    "id": "S3-129",
    "section": 3,
    "topic": "Penny Stocks",
    "topicZh": "老客户低价股豁免",
    "difficulty": "core",
    "qEn": "Which customer qualifies as an 'established customer' EXEMPT from signing the written penny stock suitability statement (Rule 15g-9)?",
    "qZh": "哪一类客户符合“成熟老客户（Established Customer）”标准，可豁免在每次推荐低价股前签署适当性声明书（Rule 15g-9）？",
    "options": [
      {
        "key": "A",
        "en": "Account open 2 years ago that received its very first deposit yesterday",
        "zh": "开户满 2 年但昨天才首次入金的账户"
      },
      {
        "key": "B",
        "en": "Client who bought the same penny stock issuer on three consecutive days",
        "zh": "连续 3 天买入同一家低价股发行人的客户"
      },
      {
        "key": "C",
        "en": "Client who deposited $50,000 into a new margin account earlier today",
        "zh": "今天刚向新保证金账户存入 $50,000 的客户"
      },
      {
        "key": "D",
        "en": "Transaction/deposit >1 year ago, or 3 different issuers on 3 different days",
        "zh": "超 1 年前有交易或入金，或 3 个不同日买 3 家不同发行人"
      }
    ],
    "answer": "D",
    "expEn": "Under **SEC Rule 15g-9(c)**, established customer status requires EITHER: (1) a **securities transaction OR deposit of funds/securities** into the account **more than 1 year ago** (note: merely holding an **empty 2-year-old account** funded yesterday does **NOT** qualify!), OR (2) **3 purchases** of penny stocks of **3 different issuers** on **3 different days**. (Monthly statements remain mandatory.)",
    "expZh": "按 **SEC Rule 15g-9(c)**，老客户豁免二选一：① 账户在**超过 1 年前**已发生**证券交易**或**存入款项/证券**（注意：空户开满 2 年但昨天才首次入金**不符合**！）；② 在 **3 个不同日期**购买过 **3 家不同发行人**的低价股。每月对账单仍强制寄送，不可豁免。",
    "corePoint": "Rule 15g-9(c) 老客户 = >1 年前有交易/入金（非空户年龄）OR 3 个不同日买 3 家不同发行人。",
    "tip": "陷阱：**空户放 2 年昨天才存钱 ≠ 老客户**！看的是首次交易或入金日期。"
  },
  {
    "id": "S3-130",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "POA 种类区分",
    "difficulty": "core",
    "qEn": "A client signs a Power of Attorney that REMAINS effective even if the client later becomes mentally incapacitated—but still terminates upon death. This is a:",
    "qZh": "客户签署了一份授权委托书，约定即使客户日后失能/精神丧失行为能力，该授权依然有效——但客户一旦去世仍立即终止。这叫作：",
    "options": [
      {
        "key": "A",
        "en": "Limited trading authorization",
        "zh": "有限交易授权书"
      },
      {
        "key": "B",
        "en": "Transfer on Death designation",
        "zh": "身故转移 (TOD) 指定"
      },
      {
        "key": "C",
        "en": "Durable Power of Attorney",
        "zh": "持久授权委托书 (Durable POA)"
      },
      {
        "key": "D",
        "en": "Non-durable Power of Attorney",
        "zh": "非持久授权委托书"
      }
    ],
    "answer": "C",
    "expEn": "A **non-durable** POA terminates upon incapacity OR death. A **Durable** POA **survives incapacity**, but STILL **terminates immediately at death**.",
    "expZh": "普通 POA 在**失能或去世**时均终止；**Durable POA** 在**失能期间继续有效**，但**去世仍立即失效**！",
    "corePoint": "Durable = 抗失能（Incapacity），**不抗死亡（Death）**！",
    "tip": "SIE 考点：无论哪种 POA，死了就作废！"
  },
  {
    "id": "S3-131",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "联名账户纠纷冻结",
    "difficulty": "core",
    "qEn": "A husband and wife in a contentious divorce hold a joint account and give conflicting verbal instructions (one says buy, one says sell). What should the broker-dealer do?",
    "qZh": "一对正在激烈离婚的夫妻持有联名账户，分别给出了相互矛盾的交易指令（一方要买，一方要卖）。券商应怎么做？",
    "options": [
      {
        "key": "A",
        "en": "Freeze account pending joint written instructions",
        "zh": "冻结账户并要求双方共同书面指令"
      },
      {
        "key": "B",
        "en": "Execute whichever spouse's instruction came first",
        "zh": "执行最先联系券商一方的指令"
      },
      {
        "key": "C",
        "en": "Follow the instruction of the primary tax ID",
        "zh": "遵循主税号持有人一方的指令"
      },
      {
        "key": "D",
        "en": "Liquidate positions and hold cash until final",
        "zh": "强平持仓并在离婚终结前保留现金"
      }
    ],
    "answer": "A",
    "expEn": "When joint owners send conflicting instructions or notify the firm of a dispute/divorce, best practice and compliance require freezing activity pending joint written instructions or a court order.",
    "expZh": "遇到联名人发出冲突指令或离婚纠纷通知，券商应**暂停/冻结交易**，直至收到**双方共同书面指令或法院命令**。",
    "corePoint": "联名冲突指令 = 冻结 + 双方书面同意（或法院命令）。",
    "tip": "不要自作聪明选“谁先打听谁的”！"
  },
  {
    "id": "S3-132",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "IRA 受益人高于遗嘱",
    "difficulty": "high-yield",
    "qEn": "A client's will leaves all assets to their children, but their Traditional IRA beneficiary form still names their ex-spouse. Upon the client's death, who receives the IRA?",
    "qZh": "某客户遗嘱写明全部资产留给子女，但其传统 IRA 的受益人登记表仍填着前配偶。客户去世后，这笔 IRA 归谁？",
    "options": [
      {
        "key": "A",
        "en": "The ex-spouse named on the IRA beneficiary form",
        "zh": "IRA 受益人表格上登记的前配偶"
      },
      {
        "key": "B",
        "en": "The estate's creditors in probate court",
        "zh": "经遗嘱认证程序的遗产债权人"
      },
      {
        "key": "C",
        "en": "The children designated in the client's will",
        "zh": "客户遗嘱中指定的子女"
      },
      {
        "key": "D",
        "en": "Split equally among ex-spouse and children",
        "zh": "由前配偶与子女平均分配"
      }
    ],
    "answer": "A",
    "expEn": "IRA/401(k)/insurance **beneficiary designations legally override a will** and pass outside probate. Representatives should periodically remind clients to review beneficiaries after major life events (marriage, divorce, birth).",
    "expZh": "退休账户（IRA/401k）与寿险的**受益人指定具有最高法律效力，直接优先于遗嘱**且绕过遗嘱认证（Probate）！",
    "corePoint": "Beneficiary Designation **Overrides a Will**！",
    "tip": "非常经典的实务题，记住离完婚一定提醒客户更新 IRA 受益人！"
  },
  {
    "id": "S3-133",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "50 岁以上追加供款",
    "difficulty": "core",
    "qEn": "At what age do individuals first become eligible to make extra annual 'catch-up' contributions to their Traditional IRA, Roth IRA, or 401(k)?",
    "qZh": "从多少岁开始，投资者有资格向传统 IRA、Roth IRA 或 401(k) 缴纳额外的“追赶/追加供款（Catch-Up Contributions）”？",
    "options": [
      {
        "key": "A",
        "en": "Age 50",
        "zh": "50 岁"
      },
      {
        "key": "B",
        "en": "Age 65",
        "zh": "65 岁"
      },
      {
        "key": "C",
        "en": "Age 40",
        "zh": "40 岁"
      },
      {
        "key": "D",
        "en": "Age 59½",
        "zh": "59½ 岁"
      }
    ],
    "answer": "A",
    "expEn": "Catch-up contributions begin in the calendar year a participant turns **age 50**. (Remember: penalty-free withdrawals start at **59½**, RMDs start at **73**.)",
    "expZh": "年龄关键轴记住三个里程碑：**50 岁**（可追加 Catch-Up 供款）→ **59½ 岁**（免 10% 罚金取款）→ **73 岁**（传统 IRA 强制 RMD）。",
    "corePoint": "退休账户三年龄：**50**（追加）· **59½**（免罚取出）· **73**（强制 RMD）。",
    "tip": "考前默念一遍 **50 / 59½ / 73**！"
  },
  {
    "id": "S3-134",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "Roth IRA 5 年规则",
    "difficulty": "core",
    "qEn": "For a withdrawal of EARNINGS from a Roth IRA to be completely tax-free and penalty-free (qualified distribution), the Roth IRA must have satisfied a holding period of at least how many tax years (along with a qualifying event)?",
    "qZh": "从罗斯 IRA（Roth IRA）提取**投资收益部分**要做到完全免税且免罚金（合格分配），须在满足符合条件的情形之外，至少经过多少个**纳税年度（Tax Years）**？",
    "options": [
      {
        "key": "A",
        "en": "10 tax years",
        "zh": "10 个纳税年度"
      },
      {
        "key": "B",
        "en": "1 tax year",
        "zh": "1 个纳税年度"
      },
      {
        "key": "C",
        "en": "5 tax years",
        "zh": "5 个纳税年度"
      },
      {
        "key": "D",
        "en": "3 tax years",
        "zh": "3 个纳税年度"
      }
    ],
    "answer": "C",
    "expEn": "A **qualified Roth IRA distribution** of earnings requires **both**: (1) **5 tax years** since the first contribution to any Roth IRA, AND (2) a qualifying event—age **59½**, qualifying **disability**, **death**, or up to **$10,000 lifetime** first-time home purchase. Regular **original contributions** may be withdrawn tax- and penalty-free anytime; **Roth conversions** carry separate 5-year rules (for the 10% early-distribution penalty clock).",
    "expZh": "Roth IRA **收益**合格免税分配须同时满足：① **五个纳税年度（5 Tax Years）**；② 满足**年龄 59½ 岁**、符合要求的**残障**、**身故**后分配或**终身最高 $10,000** 首次购房之一。普通**原始供款**随时取出免税免罚；注意**转换金额（Conversions）**有另行独立的 5 年规则！",
    "corePoint": "Roth 合格分配 = **5 个纳税年度** +（59½ / 残障 / 身故 / 首套房 ≤$10K）；转换另有 5 年规则。",
    "tip": "记牢“供款与收益分开看”：普通供款随时可取，收益要看 **5 个纳税年度 + 合格事件**！"
  },
  {
    "id": "S3-135",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "HSA 三重免税",
    "difficulty": "core",
    "qEn": "Which account—paired with a qualifying High-Deductible Health Plan (HDHP)—offers a 'triple tax advantage' (deductible contributions, tax-free growth, and tax-free qualified medical withdrawals)?",
    "qZh": "搭配高免赔额医疗保险（HDHP）使用、享有“三重税务优惠（抵扣供款 + 免税增长 + 合格医疗支出免税取出）”的账户是：",
    "options": [
      {
        "key": "A",
        "en": "Uniform Gifts to Minors Act (UGMA)",
        "zh": "未成年人赠与统一法托管账户 (UGMA)"
      },
      {
        "key": "B",
        "en": "Section 529 Education Savings Plan",
        "zh": "529 教育储蓄计划"
      },
      {
        "key": "C",
        "en": "Health Savings Account (HSA)",
        "zh": "健康储蓄账户 (HSA)"
      },
      {
        "key": "D",
        "en": "Traditional Individual Retirement Account",
        "zh": "传统个人退休账户 (Traditional IRA)"
      }
    ],
    "answer": "C",
    "expEn": "An **HSA** offers the unique **triple tax advantage** for qualified medical expenses and rolls over year to year (unlike FSAs, which are 'use it or lose it').",
    "expZh": "**HSA** 独享联邦三重免税优势，且余额可跨年永久滚动投资！",
    "corePoint": "HSA = **三重免税** + 搭 HDHP + 永不清零。",
    "tip": "看到 “triple tax advantage” 排除市政债利息题，答案就是 **HSA**！"
  },
  {
    "id": "S3-136",
    "section": 3,
    "topic": "Retirement Plans",
    "topicZh": "401k 归属 Vesting",
    "difficulty": "core",
    "qEn": "In an employer-sponsored 401(k) plan, which portion of the account balance is ALWAYS 100% immediately vested?",
    "qZh": "在雇主提供的 401(k) 计划中，哪一部分资金**永远 100% 立即归员工所有（Immediately Vested）**？",
    "options": [
      {
        "key": "A",
        "en": "Neither portion until normal retirement age",
        "zh": "达到正常退休年龄前均不归属"
      },
      {
        "key": "B",
        "en": "The employee's own salary-deferral contributions",
        "zh": "员工自己从工资中缴纳的供款"
      },
      {
        "key": "C",
        "en": "Only the unrealized investment gains in the plan",
        "zh": "仅计划内的未实现投资收益"
      },
      {
        "key": "D",
        "en": "The employer's matching contributions in all cases",
        "zh": "雇主配比供款在任何情况下"
      }
    ],
    "answer": "B",
    "expEn": "An employee's **own contributions** are always **100% immediately vested**. **Employer matching/profit-sharing** contributions may follow a **vesting schedule** (cliff or graded).",
    "expZh": "**员工自己交的钱**永远 100% 立即归自己；**雇主配比（Match）**可能带有归属年限表（Cliff 或 Graded Vesting）。",
    "corePoint": "401(k) 员工自缴 = 100% 立即归属；雇主配比 = 可设 Vesting 期。",
    "tip": "常识：你自己工资扣下来的钱，辞职当然带得走！"
  },
  {
    "id": "S3-137",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "未经授权交易 Unauthorized",
    "difficulty": "high-yield",
    "qEn": "A registered representative buys 500 shares of Apple in a client's non-discretionary account without calling the client first. The stock jumps 20% and makes the client $15,000. Was a violation committed?",
    "qZh": "一名代表在未经客户事先同意的情况下，在**非全权委托账户**中帮客户买了 500 股苹果。结果股价暴涨 20%，客户赚了 $15,000。这是否构成违规？",
    "options": [
      {
        "key": "A",
        "en": "Yes, but only if the client is a senior investor",
        "zh": "违规，但仅限客户为老年投资者时"
      },
      {
        "key": "B",
        "en": "No, because the client realized a net $15,000 gain",
        "zh": "不违规，因为客户净赚了 $15,000"
      },
      {
        "key": "C",
        "en": "Yes, but only if the firm charged over $500 fees",
        "zh": "违规，但仅限佣金费用超过 $500 时"
      },
      {
        "key": "D",
        "en": "Yes, regardless of whether the trade gained",
        "zh": "违规，无论该笔交易最终是否盈利"
      }
    ],
    "answer": "D",
    "expEn": "Executing any trade without **prior authorization** (or written discretionary POA) is **unauthorized trading**—a serious violation even when the trade makes a big profit!",
    "expZh": "在非全权账户未经客户事先同意私自下单 = **Unauthorized Trading（未经授权交易）**，**哪怕帮客户赚了大钱依然严重违规**！",
    "corePoint": "Unauthorized Trading = **盈利照样违规**！",
    "tip": "同样原则适用于 Churning 和 Selling Away——“结果赚钱了”**从来不是**免责理由！"
  },
  {
    "id": "S3-138",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "内幕信息“重大性”",
    "difficulty": "core",
    "qEn": "Which of the following pieces of nonpublic information would MOST likely be considered 'MATERIAL' under insider trading law?",
    "qZh": "根据内幕交易法，以下哪一条未公开信息最可能被认定为“**重大信息（Material Information）**”？",
    "options": [
      {
        "key": "A",
        "en": "A press release broadcast on financial news",
        "zh": "昨天已在财经新闻播报的新闻稿"
      },
      {
        "key": "B",
        "en": "An analyst upgrade using public SEC filings",
        "zh": "基于公开财报发布的分析师上调评级"
      },
      {
        "key": "C",
        "en": "An unannounced earnings miss or merger deal",
        "zh": "尚未公告的业绩暴雷或并购协议"
      },
      {
        "key": "D",
        "en": "Routine notice of a minor office relocation",
        "zh": "关于小型办公室搬迁的例行通知"
      }
    ],
    "answer": "C",
    "expEn": "Information is **material** if a reasonable investor would consider it important in deciding whether to buy, sell, or hold a security (e.g., M&A, earnings surprises, FDA approval/rejection, dividend changes, CEO departure).",
    "expZh": "凡是理性投资者在买卖决策时认为重要的信息（如并购、财报超预期/暴雷、FDA 审批、分红变动、CEO 变动），即构成**重大信息（Material）**。",
    "corePoint": "Material = 会影响理性投资者决策；Nonpublic = 尚未向全市场公开披露。",
    "tip": "记住：如果是**公开（Public）**的重大信息（比如新闻已发），买卖就完全合法！"
  },
  {
    "id": "S3-139",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "AML 现金等价物拆分",
    "difficulty": "core",
    "qEn": "Under BSA rules, which of the following triggers suspicion of money laundering ('structuring') when used to avoid the $10,000 CTR threshold?",
    "qZh": "根据《银行保密法》（BSA），以下哪一种行为用于规避 $10,000 CTR 申报门槛时，属于典型的洗钱“拆分（Structuring）”嫌疑？",
    "options": [
      {
        "key": "A",
        "en": "Selling $15,000 of NYSE-listed common stock",
        "zh": "卖出 $15,000 的纽交所上市普通股"
      },
      {
        "key": "B",
        "en": "Buying multiple $3,000 cash money orders",
        "zh": "用现金分批购买多张 $3,000 的汇票"
      },
      {
        "key": "C",
        "en": "A $50,000 wire from a verified payroll bank",
        "zh": "从核实的工资银行单笔电汇 $50,000"
      },
      {
        "key": "D",
        "en": "A $200 monthly ACH automatic fund purchase",
        "zh": "每月 $200 的 ACH 自动定投基金"
      }
    ],
    "answer": "B",
    "expEn": "Structuring/smurfing often involves breaking cash into smaller deposits, **money orders, traveler's checks, or cashier's checks** (e.g., $3,000+ cash equivalents at different branches over two days) to dodge the $10,000 CTR—immediately triggering **SAR** review.",
    "expZh": "用现金分批购买 **$3,000+** 的汇票/本票/旅行支票以逃避 $10,000 CTR 报告，是典型 **Structuring / Smurfing**，须立即评估报送 **SAR**！",
    "corePoint": "Structuring = 刻意拆分规避 **$10,000 CTR** → 触发 **SAR（≥ $5,000）**。",
    "tip": "记住：**Wire Transfer（电汇）**本身不触发 CTR（只针对现钞），但可疑电汇仍可触发 SAR！"
  },
  {
    "id": "S3-140",
    "section": 3,
    "topic": "AML / BSA",
    "topicZh": "受益所有人 CDD 25%",
    "difficulty": "core",
    "qEn": "Under FinCEN's Customer Due Diligence (CDD) rule for legal entity accounts (such as LLCs/corporations), firms must identify each beneficial owner holding at least what equity percentage?",
    "qZh": "根据 FinCEN 客户尽职调查（CDD）规则，为公司/LLC 等法人开户时，券商必须识别持股至少百分之多少的实际受益所有人？",
    "options": [
      {
        "key": "A",
        "en": "25%",
        "zh": "25%"
      },
      {
        "key": "B",
        "en": "5%",
        "zh": "5%"
      },
      {
        "key": "C",
        "en": "10%",
        "zh": "10%"
      },
      {
        "key": "D",
        "en": "51%",
        "zh": "51%"
      }
    ],
    "answer": "A",
    "expEn": "CDD beneficial ownership requires identifying every individual owning **≥ 25%** equity of the legal entity PLUS at least **1 control person** (e.g., CEO, CFO, managing member).",
    "expZh": "法人 CDD 规则要求穿透识别所有持股 **≥ 25%** 的自然人受益所有人，外加至少 **1 名控制人**（如 CEO/CFO）。",
    "corePoint": "CDD 受益所有人 = **≥ 25% 股权** + **1 名控制人**。",
    "tip": "区分数字：**5%** 举牌（13D）、**10%** 内部人（Sec 16）、**25%** AML 受益所有人！"
  },
  {
    "id": "S3-141",
    "section": 3,
    "topic": "Communications",
    "topicZh": "社交媒体 Adoption vs Entanglement",
    "difficulty": "core",
    "qEn": "If a broker-dealer shares or 'likes' a third-party post praising its investment returns, making the firm responsible for that post's content under FINRA Rule 2210, this is called:",
    "qZh": "如果券商主动转发、推荐或“背书”某第三方称赞其投资业绩的帖子，从而根据 FINRA Rule 2210 须对该第三方内容负责，这称作：",
    "options": [
      {
        "key": "A",
        "en": "Adoption",
        "zh": "采纳/背书 (Adoption)"
      },
      {
        "key": "B",
        "en": "Entanglement",
        "zh": "纠葛 (Entanglement)"
      },
      {
        "key": "C",
        "en": "Correspondence",
        "zh": "一般函件 (Correspondence)"
      },
      {
        "key": "D",
        "en": "Solicitation",
        "zh": "招揽 (Solicitation)"
      }
    ],
    "answer": "A",
    "expEn": "**Entanglement** = firm was involved in **creating** the third-party content beforehand. **Adoption** = firm **explicitly or implicitly endorses/approves** it afterward (e.g., retweeting a positive review).",
    "expZh": "**Entanglement（纠葛）**：事前参与了第三方内容制作；**Adoption（采纳）**：事后转发/背书第三方内容。两者都会让券商对内容承担合规责任！",
    "corePoint": "事前参与 = **Entanglement**；事后背书转发 = **Adoption**。",
    "tip": "记住时间点：Before = Entanglement；After = Adoption！"
  },
  {
    "id": "S3-142",
    "section": 3,
    "topic": "Communications",
    "topicZh": "客户沟通留存 3 年",
    "difficulty": "core",
    "qEn": "How long must a FINRA member firm retain records of ALL business-related retail communications, correspondence, and emails?",
    "qZh": "FINRA 会员券商必须将所有与业务相关的零售沟通材料、函件与电子邮件存档保存多久？",
    "options": [
      {
        "key": "A",
        "en": "3 years",
        "zh": "3 年"
      },
      {
        "key": "B",
        "en": "1 year",
        "zh": "1 年"
      },
      {
        "key": "C",
        "en": "4 years",
        "zh": "4 年"
      },
      {
        "key": "D",
        "en": "6 years",
        "zh": "6 年"
      }
    ],
    "answer": "A",
    "expEn": "Retail communications, correspondence, emails, instant messages, order tickets, and trade confirmations must be retained for **3 years** (first 2 years easily accessible).",
    "expZh": "所有业务相关邮件、聊天、广告、委托单、确认单均须存档 **3 年**（前 2 年随时可调取）。",
    "corePoint": "Emails / Comm / Ads / Orders / Confirms = **3 年**（前 2 年易取）。",
    "tip": "记住：几乎所有“日常沟通和交易小单”都是 **3 年**！"
  },
  {
    "id": "S3-143",
    "section": 3,
    "topic": "Privacy & Reg S-P",
    "topicZh": "隐私退出合理期限",
    "difficulty": "core",
    "qEn": "When a broker-dealer sends a customer a Regulation S-P privacy notice offering an 'opt-out' right, what is generally considered a reasonable waiting period before sharing NPI with non-affiliated third parties?",
    "qZh": "当券商依据 Reg S-P 向客户发出附带“选择退出（Opt-Out）”权的隐私通知后，在向非关联第三方共享信息前，一般视为合理的等待期是：",
    "options": [
      {
        "key": "A",
        "en": "10 business days",
        "zh": "10 个营业日"
      },
      {
        "key": "B",
        "en": "90 calendar days",
        "zh": "90 个自然日"
      },
      {
        "key": "C",
        "en": "30 calendar days",
        "zh": "30 个自然日"
      },
      {
        "key": "D",
        "en": "15 business days",
        "zh": "15 个营业日"
      }
    ],
    "answer": "C",
    "expEn": "Under Regulation S-P safe harbor guidance, **30 calendar days** from mailing/delivery is generally considered a reasonable time for a customer to opt out before sharing NPI with non-affiliated third parties.",
    "expZh": "Reg S-P 安全港一般以 **30 个自然日**作为客户行使选择退出（Opt-Out）权的合理期限。",
    "corePoint": "Reg S-P Opt-Out 安全港 = **30 天**。",
    "tip": "注意：如果客户以后随时决定 Opt-Out，券商也必须尊重并停止继续共享！"
  },
  {
    "id": "S3-144",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "客户支票收款与第三方",
    "difficulty": "core",
    "qEn": "A retail customer asks to write a check to their registered representative's personal bank account so the rep can 'deposit it into their brokerage account later'. How must the rep respond?",
    "qZh": "客户提出把买股支票直接开给注册代表的个人账户，由代表“回头再转存进证券账户”。代表必须如何回应？",
    "options": [
      {
        "key": "A",
        "en": "Deposit it into a joint account with the client",
        "zh": "存入与客户共有的联名银行账户"
      },
      {
        "key": "B",
        "en": "Accept and endorse it over to the firm later",
        "zh": "代收后再背书转让给券商公司"
      },
      {
        "key": "C",
        "en": "Refuse the check and ask for cash payment",
        "zh": "拒绝支票并要求改付现钞"
      },
      {
        "key": "D",
        "en": "Refuse; require a check payable to the firm",
        "zh": "拒绝，要求支票抬头开给券商公司"
      }
    ],
    "answer": "D",
    "expEn": "Checks must ALWAYS be made payable to the **firm or clearing firm**—never to an individual representative (to prevent theft/conversion of customer funds).",
    "expZh": "客户资金严禁经手代表个人账户！支票抬头必须写**券商或清算公司名称**。",
    "corePoint": "严禁个人代收客户现金或支票（防 **Conversion / 挪用**）。",
    "tip": "同样禁止：直接把对账单寄到代表家里！"
  },
  {
    "id": "S3-145",
    "section": 3,
    "topic": "Trading & Market Rules",
    "topicZh": "熔断时间规则 3:25 PM",
    "difficulty": "tricky",
    "qEn": "If the S&P 500 drops 7% (Level 1) or 13% (Level 2) at **3:40 PM ET** (AFTER 3:25 PM ET), what happens to trading?",
    "qZh": "如果标普 500 指数在美东时间 **3:40 PM ET**（即 **3:25 PM 之后**）才触发 7%（一级）或 13%（二级）跌幅，交易会怎样？",
    "options": [
      {
        "key": "A",
        "en": "Trading halts market-wide for 15 minutes",
        "zh": "全市场停盘 15 分钟"
      },
      {
        "key": "B",
        "en": "Trading continues with no halt triggered",
        "zh": "不停盘，不触发熔断"
      },
      {
        "key": "C",
        "en": "Trading closes immediately for the day",
        "zh": "当日交易立即提前收市"
      },
      {
        "key": "D",
        "en": "Only equity ETFs and options pause trading",
        "zh": "仅股票 ETF 与期权暂停交易"
      }
    ],
    "answer": "B",
    "expEn": "Level 1 (7%) and Level 2 (13%) trigger a 15-minute halt ONLY if hit **at or before 3:25 PM ET**. After 3:25 PM ET, only **Level 3 (20%)** halts trading (for the rest of the day).",
    "expZh": "一级（7%）和二级（13%）仅在 **3:25 PM ET 及以前**触发停盘 15 分钟；**3:25 PM 之后**只有三级（**20%**）会立即全天休市！",
    "corePoint": "熔断时间点：**3:25 PM ET**（此前 7/13 停 15 分钟；此后仅 20% 停盘）。",
    "tip": "高阶细节题，记住 **3:25 PM** 这个神奇时间点！"
  },
  {
    "id": "S3-146",
    "section": 3,
    "topic": "Trading & Market Rules",
    "topicZh": "个股 LULD 涨跌停",
    "difficulty": "core",
    "qEn": "What is the purpose of the Limit Up–Limit Down (LULD) mechanism on U.S. stock exchanges?",
    "qZh": "美国股票交易所实施的“涨跌停价格带（LULD / Limit Up-Limit Down）”机制的目的是什么？",
    "options": [
      {
        "key": "A",
        "en": "To halt the entire market during index declines",
        "zh": "在大盘指数下跌时触发全市场停盘"
      },
      {
        "key": "B",
        "en": "To pause individual stocks breaching price bands",
        "zh": "在单只股票突破价格带时短暂暂停交易"
      },
      {
        "key": "C",
        "en": "To fix closing auction prices on listed shares",
        "zh": "固定上市股票的每日收盘竞价价格"
      },
      {
        "key": "D",
        "en": "To cap short-sale rebates on hard borrows",
        "zh": "限制难借券卖空的融券返利"
      }
    ],
    "answer": "B",
    "expEn": "**LULD** protects **individual stocks** against extraordinary volatility using rolling percentage price bands (triggers a **5-minute** trading pause if stuck outside the band). **MWCB** (7/13/20%) protects the **entire market**.",
    "expZh": "**LULD** 针对**单只股票**防闪崩（触及动态价格带停牌约 **5 分钟**）；**MWCB（7%/13%/20%）**针对**全市场**。",
    "corePoint": "个股动态熔断 = **LULD**；大盘三级熔断 = **MWCB（S&P 500 7/13/20%）**。",
    "tip": "两个机制经常对比着考！"
  },
  {
    "id": "S3-147",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "保证金空头卖空标记",
    "difficulty": "core",
    "qEn": "Under Regulation SHO, how must every sell order placed by a broker-dealer be marked?",
    "qZh": "根据 Regulation SHO，券商录入的每一笔**卖出**委托单必须标记为什么？",
    "options": [
      {
        "key": "A",
        "en": "Long, short, or short exempt",
        "zh": "多头、空头或豁免卖空"
      },
      {
        "key": "B",
        "en": "Solicited, unsolicited, or GTC",
        "zh": "招揽、非招揽或 GTC"
      },
      {
        "key": "C",
        "en": "Principal, agency, or riskless",
        "zh": "自营、代理或无风险自营"
      },
      {
        "key": "D",
        "en": "Cash, margin, or discretionary",
        "zh": "现金、融资或全权委托"
      }
    ],
    "answer": "A",
    "expEn": "Regulation SHO mandates accurate order marking (**Long**, **Short**, or **Short Exempt**) and a **locate** check prior to executing short sales.",
    "expZh": "Reg SHO 强制要求每笔卖单准确标注 **Long / Short / Short Exempt**，且卖空前必须完成券源定位（Locate）。",
    "corePoint": "Reg SHO 两大义务：**Order Marking** + **Locate Requirement**。",
    "tip": "故意把卖空单错标成 Long 是严重的监管违规！"
  },
  {
    "id": "S3-148",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "529 计划受益人变更",
    "difficulty": "core",
    "qEn": "The beneficiary of a 529 college savings plan receives a full scholarship and does not need all the funds. What can the account owner legally do without paying penalties?",
    "qZh": "某 529 教育储蓄计划的受益人获得了全额奖学金，不需要那么多教育金。账户持有人（父母）如何合规处理且不缴罚金？",
    "options": [
      {
        "key": "A",
        "en": "Change beneficiary or withdraw scholarship sum",
        "zh": "变更受益人，或在奖学金金额内免罚取出"
      },
      {
        "key": "B",
        "en": "Forfeit unspent earnings to the state plan",
        "zh": "将未用完的收益充公归州计划所有"
      },
      {
        "key": "C",
        "en": "Pay a 50% IRS excise tax on the full balance",
        "zh": "就账户全部余额缴纳 50% 消费税"
      },
      {
        "key": "D",
        "en": "Roll the full balance to a personal 401(k)",
        "zh": "将全部余额直接转入个人 401(k)"
      }
    ],
    "answer": "A",
    "expEn": "529 plan owners retain full control and can switch beneficiaries to qualifying relatives **tax- and penalty-free**, or withdraw up to the scholarship amount without the 10% penalty (earnings remain subject to ordinary income tax). Under SECURE 2.0, eligible unused 529 funds can even roll over up to $35,000 lifetime to the beneficiary's Roth IRA subject to conditions.",
    "expZh": "529 持有人控制权极强：可免税免罚变更受益人给合格亲属，遇奖学金还可免 10% 罚金取出（或符合条件时按 SECURE 2.0 终身转入受益人 Roth IRA 最高 $35,000）。",
    "corePoint": "529 = 控制权在父母 + 可换受益人 + 无联邦收入上限。",
    "tip": "对比 UGMA/UTMA：UGMA **绝对不能**换受益人，也拿不回来！"
  },
  {
    "id": "S3-149",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "禁止“销售压力”",
    "difficulty": "core",
    "qEn": "Repeatedly calling an elderly investor late at night, refusing to accept 'no', and pressuring them to buy an illiquid product within 5 minutes is prohibited as:",
    "qZh": "深夜反复致电老年投资者、拒绝接受对方说“不”，并施压要求对方 5 分钟内买下高风险非流动产品，这属于：",
    "options": [
      {
        "key": "A",
        "en": "Permissible sales meeting fiduciary standards",
        "zh": "符合信义标准的合规销售行为"
      },
      {
        "key": "B",
        "en": "Protected contact under Reg BI safe harbor",
        "zh": "受 Reg BI 安全港保护的联络"
      },
      {
        "key": "C",
        "en": "High-pressure tactics violating Rule 2010",
        "zh": "违反 Rule 2010 的高压逼单手段"
      },
      {
        "key": "D",
        "en": "Routine calls exempt from TCPA hour limits",
        "zh": "豁免 TCPA 时段限制的例行致电"
      }
    ],
    "answer": "C",
    "expEn": "High-pressure sales tactics, intimidation, and cold-calling outside TCPA hours (8 AM–9 PM local time of called party) violate FINRA rules.",
    "expZh": "高压逼单、骚扰电话及违规时段（8 AM–9 PM 外）陌拜均严重违反 FINRA 职业道德规则。",
    "corePoint": "Rule 2010 = 最高兜底原则（High standards of commercial honor and just and equitable principles of trade）。",
    "tip": "考试看到任何明显没道德、损害客户利益的行为，哪怕没特定条款，**Rule 2010** 都能管！"
  },
  {
    "id": "S3-150",
    "section": 3,
    "topic": "Taxation",
    "topicZh": "股息税务：合格 vs 普通",
    "difficulty": "core",
    "qEn": "Which of the following distributions is generally taxed at ordinary income tax rates rather than lower qualified dividend rates?",
    "qZh": "以下哪一项投资收益通常按**普通所得税率**计税，而不享受较低的合格股息（Qualified Dividend）税率？",
    "options": [
      {
        "key": "A",
        "en": "In-state municipal bond interest",
        "zh": "本州市政债利息"
      },
      {
        "key": "B",
        "en": "Bond interest payments and REIT dividends",
        "zh": "债券利息以及 REIT 股息"
      },
      {
        "key": "C",
        "en": "Qualified common stock dividends held over 60 days",
        "zh": "持有满 60 天以上的合格美股普通股股息"
      },
      {
        "key": "D",
        "en": "Long-term capital gains held over 1 year",
        "zh": "持有超 1 年的长期资本利得"
      }
    ],
    "answer": "B",
    "expEn": "Interest income (corporate bonds, Treasuries, CDs, money markets) and **REIT** dividends are taxed at **ordinary income** rates. Qualified stock dividends get lower preferential capital-gains-like rates.",
    "expZh": "**债券利息**、存款利息、**REIT 股息**以及**变额年金收益**均按**普通所得税率**计税！",
    "corePoint": "Ordinary Income = 利息 / REIT 股息 / 短期利得 / 年金盈利 / 传统 IRA 取出。",
    "tip": "排除法：记住只有“合格股票股息”和“>1 年长期利得”才享优惠低税率！"
  },
  {
    "id": "S3-151",
    "section": 3,
    "topic": "Taxation",
    "topicZh": "成本基础：赠与股票",
    "difficulty": "tricky",
    "qEn": "A parent bought ABC stock for $20 per share and gifted it to their adult child when it was worth $60. The child later sells it for $80. What is the child's taxable gain per share?",
    "qZh": "父母当年以每股 $20 买入 ABC，在市价 $60 时**生前赠与**给成年子女。后来子女以 $80 卖出。子女每股应申报多少应税利得？",
    "options": [
      {
        "key": "A",
        "en": "$20 per share ($80 minus $60)",
        "zh": "每股 $20（$80 减 $60）"
      },
      {
        "key": "B",
        "en": "$60 per share ($80 minus $20)",
        "zh": "每股 $60（$80 减 $20）"
      },
      {
        "key": "C",
        "en": "$80 per share (zero basis)",
        "zh": "每股 $80（零成本基础）"
      },
      {
        "key": "D",
        "en": "$0 per share (tax-exempt gift)",
        "zh": "每股 $0（免税赠与）"
      }
    ],
    "answer": "B",
    "expEn": "The child uses the parent’s **$20 adjusted basis** and includes the parent’s holding period. The taxable gain is **$80 − $20 = $60 per share**. The $60 market price on the gift date is not the basis. Inherited stock generally takes its date-of-death value, up or down, and gains or losses are long-term.",
    "expZh": "子女沿用父母的 **$20 计税成本**，也承接父母的持有期。每股应税盈利为 **$80 − $20 = $60**。题中两个 $60 含义不同：一个是赠与日市价，另一个是卖出时的盈利。",
    "corePoint": "赠与（Carryover Basis）沿用赠与人成本时，持有期也延续。继承股票通常按身故日市价重置成本（Step-Up 或 Step-Down），即使次日卖出，盈亏也算长期。",
    "tip": "赠与时市价低于原成本才要区分双重成本。原成本 $100，赠与日市价 $70：卖 $120 赚 $20，卖 $90 无盈亏，卖 $60 亏 $10。按 $70 算亏损时，持有期从受赠次日起算。"
  },
  {
    "id": "S3-152",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "公司账户文件",
    "difficulty": "core",
    "qEn": "A small corporation wants to open a **MARGIN** brokerage account. Which two documents must the broker-dealer obtain (beyond standard CIP info)?",
    "qZh": "一家小型公司想开立**保证金（Margin）**证券账户。除基础 CIP 资料外，券商还必须获取哪两份关键文件？",
    "options": [
      {
        "key": "A",
        "en": "Corporate resolution and Form 10-K report",
        "zh": "公司决议与 10-K 年报"
      },
      {
        "key": "B",
        "en": "Corporate resolution and corporate charter",
        "zh": "公司决议与公司章程"
      },
      {
        "key": "C",
        "en": "Partnership agreement and credit agreement",
        "zh": "合伙协议与签署的信贷协议"
      },
      {
        "key": "D",
        "en": "Letters testamentary and death certificate",
        "zh": "遗嘱执行授权书与死亡证明"
      }
    ],
    "answer": "B",
    "expEn": "Cash corporate account = **Corporate Resolution**. **Margin** corporate account = **Corporate Resolution + Corporate Charter** (to verify the company is legally allowed to borrow/trade on margin).",
    "expZh": "公司现金账户需 **Corporate Resolution**；公司**保证金账户**须再加 **Corporate Charter（章程）** 确认未禁止融资。",
    "corePoint": "公司 Cash = Resolution；公司 Margin = Resolution + **Charter**。",
    "tip": "同理，**Partnership Margin** = Partnership Agreement 须明确授权融资！"
  },
  {
    "id": "S3-153",
    "section": 3,
    "topic": "Customer Accounts",
    "topicZh": "监护人/保守人账户",
    "difficulty": "core",
    "qEn": "A court appoints a legal guardian to manage the investments of an incapacitated adult. What must the broker-dealer obtain to open the account?",
    "qZh": "法院指定了一名法定监护人（Guardian）来管理一名失能成年人的投资资产。券商开户时必须获取什么文件？",
    "options": [
      {
        "key": "A",
        "en": "Verbal attestation from a close relative",
        "zh": "近亲属出具的口头确认声明"
      },
      {
        "key": "B",
        "en": "Death certificate and letters testamentary",
        "zh": "死亡证明与遗嘱执行授权书"
      },
      {
        "key": "C",
        "en": "IRS Form 1099-DIV and completed Form W-9",
        "zh": "IRS Form 1099-DIV 与填妥的 W-9 表"
      },
      {
        "key": "D",
        "en": "Court-issued letters of guardianship",
        "zh": "法院签发的监护任命授权书"
      }
    ],
    "answer": "D",
    "expEn": "A guardianship/conservatorship account requires certified **court appointment documents** establishing the fiduciary's authority—and speculative/margin trading is generally restricted.",
    "expZh": "监护账户须查验**法院任命证明**，确认受托权限，且严禁高风险投机或融资交易。",
    "corePoint": "Estate = 死亡证明 + Letters Testamentary；Guardianship = **法院监护任命书**。",
    "tip": "记住：失能人（活着）不能拿死亡证明！"
  },
  {
    "id": "S3-154",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "禁止“无故推荐买高费份额”",
    "difficulty": "core",
    "qEn": "A broker-dealer representative (not acting as an investment adviser) has a retail client investing $100,000 for 15 years in a mutual fund family. Recommending Class C shares instead of Class A shares (which offer breakpoints and much lower ongoing fees) would likely violate:",
    "qZh": "一名券商注册代表（非以投资顾问身份行事）面对计划将 $100,000 长期投资 15 年于同一基金家族的零售客户，却故意推荐高持续费率的 C 类份额而非享断点折扣的 A 类份额。这最可能违反：",
    "options": [
      {
        "key": "A",
        "en": "FINRA Rule 2111 suitability standard",
        "zh": "FINRA Rule 2111 适当性标准"
      },
      {
        "key": "B",
        "en": "FINRA Rule 2341 non-cash compensation",
        "zh": "FINRA Rule 2341 非现金报酬限制"
      },
      {
        "key": "C",
        "en": "Investment Advisers Act fiduciary duty",
        "zh": "《投资顾问法》信义义务"
      },
      {
        "key": "D",
        "en": "SEC Regulation Best Interest",
        "zh": "SEC 最佳利益规则"
      }
    ],
    "answer": "D",
    "expEn": "For a **retail customer** recommendation by a broker-dealer (not acting as an IA), **SEC Regulation Best Interest (Reg BI)** governs—and recommending high-fee Class C shares over discounted Class A shares for a $100,000 / 15-year horizon violates Reg BI's Care Obligation. Under **FINRA Rule 2111.08**, recommendations subject to Reg BI are **excluded** from dual Rule 2111 application (Rule 2111 remains for institutional/non-Reg BI contexts); Rule 2341 covers non-cash compensation (gifts/trips/contests).",
    "expZh": "券商代表向**零售客户**（非投资顾问身份）作建议时，由 **SEC 最佳利益规则（Reg BI）** 管辖；$100K/15 年应选低持续费率的 A 类份额断点折扣。依据 **FINRA Rule 2111.08**，适用 Reg BI 的同一零售客户建议**排除**双重适用 Rule 2111（2111 仅留用于机构/非 Reg BI 场景）；Rule 2341 规制的是非现金报酬（礼品/旅游/竞赛）。",
    "corePoint": "券商向零售客户推荐 → **Reg BI**（Rule 2111.08 排除双重适用）；投顾才适用投顾法信义义务。",
    "tip": "看清身份和对象：**券商 + 零售客户推荐 = Reg BI**；别误选 Rule 2111 或投顾法！"
  },
  {
    "id": "S3-155",
    "section": 3,
    "topic": "Prohibited Activities",
    "topicZh": "对倒 Wash Sale vs 税务 Wash Sale",
    "difficulty": "tricky",
    "qEn": "Do NOT confuse these two terms: In securities regulation, what is a 'wash sale' market manipulation vs. an IRS 'wash sale' tax rule?",
    "qZh": "注意区分两个同名概念：在证券监管中的“Wash Sale 操纵”与 IRS 税法中的“Wash Sale 洗售”分别指什么？",
    "options": [
      {
        "key": "A",
        "en": "Both describe legal tax-loss harvesting steps",
        "zh": "两者均指合法的亏损收割策略"
      },
      {
        "key": "B",
        "en": "Both denote criminal volume manipulation",
        "zh": "两者均指违法的虚假成交操纵"
      },
      {
        "key": "C",
        "en": "Reg: fake volume; IRS: ±30-day loss deferral",
        "zh": "监管：虚假成交；IRS：±30 天亏损递延"
      },
      {
        "key": "D",
        "en": "Both apply strictly to fixed-income bonds",
        "zh": "两者均仅适用于固定收益债券"
      }
    ],
    "answer": "C",
    "expEn": "Two totally different meanings! **Regulatory wash sale** = illegal market manipulation (fake volume). **IRS wash sale** = NOT illegal, simply defers claiming a capital loss if repurchased within 30 days before/after.",
    "expZh": "两个概念**完全不同**：监管里的 Wash Sale 是**违法虚增成交量**；IRS 税法里的 Wash Sale **不违法**，只是±30 天内买回导致**当期亏损暂不能抵税**！",
    "corePoint": "监管 Wash Sale = 违法对倒；税务 Wash Sale = ±30 天亏卖重买（不违法，延抵税）。",
    "tip": "读题一定看上下文在考“市场操纵”还是“个人报税”！"
  },
  {
    "id": "S4-037",
    "section": 4,
    "topic": "Registration & U4",
    "topicZh": "破产与留置权披露",
    "difficulty": "core",
    "qEn": "A candidate applying for FINRA registration via Form U4 had a personal bankruptcy 4 years ago and currently has an unpaid IRS tax lien. What must the candidate do?",
    "qZh": "一名申请 FINRA 注册的考生在 4 年前曾申请个人破产，且目前仍有一项未结清的 IRS 税务留置权（Tax Lien）。该考生在 Form U4 上须如何处理？",
    "options": [
      {
        "key": "A",
        "en": "Disclose both items truthfully on Form U4",
        "zh": "在 Form U4 上如实披露两项信息"
      },
      {
        "key": "B",
        "en": "Omit both as private personal matters",
        "zh": "作为个人隐私两项均无需披露"
      },
      {
        "key": "C",
        "en": "Disclose only the four-year-old bankruptcy",
        "zh": "仅披露四年前的个人破产记录"
      },
      {
        "key": "D",
        "en": "Withdraw, as either bars registration",
        "zh": "撤回申请，任一项均导致永久失格"
      }
    ],
    "answer": "A",
    "expEn": "Form U4 requires disclosing bankruptcies (past **10 years**), unsatisfied **tax liens/judgments**, and compromises with creditors—though they do **NOT** trigger automatic statutory disqualification.",
    "expZh": "Form U4 须如实披露过去 **10 年内的破产**以及所有未结清的**税务留置权/法院判决**（隐瞒不报会因“故意虚假陈述”而被拒/处罚！）。",
    "corePoint": "破产（10年）/ 税务留置权 = **必须披露**，但**不自动失格**。",
    "tip": "记住 U4 的铁律：**不确定要不要填，就填！故意隐瞒后果严重得多！**"
  },
  {
    "id": "S4-038",
    "section": 4,
    "topic": "Registration & U5",
    "topicZh": "Form U5 副本提供",
    "difficulty": "core",
    "qEn": "When a broker-dealer files a Form U5 terminating a registered representative, must the firm give a copy of the completed Form U5 to the departing employee?",
    "qZh": "当券商为离职注册代表提交 Form U5 时，是否必须将填妥的 Form U5 副本交给该离职员工？",
    "options": [
      {
        "key": "A",
        "en": "No, Form U5 filings remain confidential",
        "zh": "不需要，Form U5 文件对员工保密"
      },
      {
        "key": "B",
        "en": "Yes, within 30 days after FINRA filing",
        "zh": "需要，在提交 FINRA 后 30 天内提供"
      },
      {
        "key": "C",
        "en": "Yes, concurrently when filed with FINRA",
        "zh": "需要，在向 FINRA 提交时同步提供"
      },
      {
        "key": "D",
        "en": "Yes, only upon former employee request",
        "zh": "需要，仅在离职员工主动索取时提供"
      }
    ],
    "answer": "C",
    "expEn": "The firm must file Form U5 within 30 calendar days of termination and deliver a copy to the terminated representative CONCURRENTLY at the time of filing with FINRA (and concurrently for any subsequent amendments).",
    "expZh": "券商通常须在终止注册后 30 个日历日内向 FINRA 提交 Form U5，并在提交时同步向离职本人提供副本（初次及修订件均无额外 30 天宽限期）。",
    "corePoint": "Form U5：离职 30 个日历日内申报 FINRA，并在提交时同步交付本人副本。",
    "tip": "同时记住：离职员工自己可在新雇主入职时用 U4 查看/说明相关披露！"
  },
  {
    "id": "S4-039",
    "section": 4,
    "topic": "FINRA Rule 2010",
    "topicZh": "诚实信用与商业道德",
    "difficulty": "core",
    "qEn": "Which broad FINRA rule requires every member firm and associated person to 'observe high standards of commercial honor and just and equitable principles of trade'?",
    "qZh": "哪一条兜底性的 FINRA 核心规则要求所有会员券商及从业人员遵循“高标准的商业荣誉与公正公平交易原则”？",
    "options": [
      {
        "key": "A",
        "en": "SEC Regulation S",
        "zh": "SEC Regulation S"
      },
      {
        "key": "B",
        "en": "SEC Rule 415",
        "zh": "SEC Rule 415"
      },
      {
        "key": "C",
        "en": "SEC Rule 144",
        "zh": "SEC Rule 144"
      },
      {
        "key": "D",
        "en": "FINRA Rule 2010",
        "zh": "FINRA Rule 2010"
      }
    ],
    "answer": "D",
    "expEn": "**FINRA Rule 2010** is the overarching ethical catch-all rule governing conduct across the securities industry.",
    "expZh": "**FINRA Rule 2010** 是行业最高伦理兜底条款，凡损害客户或市场公平的不当行为均适用。",
    "corePoint": "Rule 2010 = 商业荣誉与公正公平交易原则（Just and Equitable Principles）。",
    "tip": "记住 Rule 2010 这个号——几乎每个合规案例处罚公告里都有它！"
  },
  {
    "id": "S4-040",
    "section": 4,
    "topic": "Non-Cash Compensation",
    "topicZh": "销售竞赛禁令",
    "difficulty": "core",
    "qEn": "A mutual fund distributor offers a 'free trip to Hawaii' to the top 5 broker-dealer representatives who sell the MOST of its Class B shares this quarter. Under FINRA rules, is this allowed?",
    "qZh": "某共同基金公司宣布：本季度卖出最多其 B 类份额的前 5 名券商代表将获赠“夏威夷免费旅游”。根据 FINRA 规则，这是否合法？",
    "options": [
      {
        "key": "A",
        "en": "Yes, if disclosed solely to the representative",
        "zh": "合法，只要仅向注册代表披露"
      },
      {
        "key": "B",
        "en": "Yes, but only for municipal bond offerings",
        "zh": "合法，但仅限市政债券发行"
      },
      {
        "key": "C",
        "en": "Yes, if the prize value is under $5,000",
        "zh": "合法，只要奖品价值低于 $5,000"
      },
      {
        "key": "D",
        "en": "No, product-specific contests are barred",
        "zh": "禁止，严禁针对单一产品的销售竞赛"
      }
    ],
    "answer": "D",
    "expEn": "FINRA prohibits non-cash compensation sales contests tied to **specific** mutual funds, variable annuities, or DPPs (conflict of interest). Contests must be based on **total production** across ALL products equally (not favoring one product) and approved by the firm.",
    "expZh": "FINRA 严禁针对**单一基金/年金/DPP** 举办旅游奖励等非现金销售竞赛（会产生严重利益冲突！）。只有涵盖**全部产品同等计权**的内部总业绩竞赛才可能合规。",
    "corePoint": "非现金销售竞赛 = **严禁绑定单一产品**（Rule 2341/2320/2310）。",
    "tip": "考试还常问“基金公司资助券商员工去夏威夷纯度假培训”→ **违规**（仅正当的业务培训会议且在合理地点报销实费才合规）！"
  },
  {
    "id": "S4-041",
    "section": 4,
    "topic": "Regulatory Framework",
    "topicZh": "Form BD 券商注册",
    "difficulty": "core",
    "qEn": "Which SEC/FINRA filing is used by a broker-dealer FIRM (not an individual) to apply for registration?",
    "qZh": "券商**公司**（而非个人）申请向 SEC/FINRA 注册时，使用哪一份表格？",
    "options": [
      {
        "key": "A",
        "en": "Form U4",
        "zh": "Form U4"
      },
      {
        "key": "B",
        "en": "Form BD",
        "zh": "Form BD"
      },
      {
        "key": "C",
        "en": "Schedule K-1",
        "zh": "Schedule K-1"
      },
      {
        "key": "D",
        "en": "Form U5",
        "zh": "Form U5"
      }
    ],
    "answer": "B",
    "expEn": "**Form BD** registers the **broker-dealer firm** (must be updated promptly if firm ownership/structure changes). **Form ADV** registers an **investment adviser**.",
    "expZh": "**Form BD** 用于注册券商**公司**；**Form ADV** 用于注册投资顾问；**Form U4** 用于注册**个人**。",
    "corePoint": "BD = 券商公司；ADV = 投顾公司；U4 = 个人入职；U5 = 个人离职。",
    "tip": "四张表格配对，必背送分题！"
  },
  {
    "id": "S4-042",
    "section": 4,
    "topic": "Arbitration",
    "topicZh": "简易仲裁门槛",
    "difficulty": "core",
    "qEn": "In FINRA arbitration, a customer dispute involving a claim of $35,000 generally qualifies for 'simplified arbitration'. How many arbitrators decide the case?",
    "qZh": "在 FINRA 仲裁中，涉及金额 $35,000 的客户纠纷通常适用“简易仲裁（Simplified Arbitration）”。一般由几名仲裁员裁决？",
    "options": [
      {
        "key": "A",
        "en": "A single FINRA Enforcement hearing officer",
        "zh": "一名 FINRA 执法听证官"
      },
      {
        "key": "B",
        "en": "A six-person public civil arbitration panel",
        "zh": "六人公众民事仲裁小组"
      },
      {
        "key": "C",
        "en": "One arbitrator, typically on written papers",
        "zh": "一名仲裁员，通常仅凭书面材料裁决"
      },
      {
        "key": "D",
        "en": "A three-arbitrator panel in all cases",
        "zh": "所有案件均由三名仲裁员组成仲裁庭"
      }
    ],
    "answer": "C",
    "expEn": "Claims of **≤ $50,000** qualify for simplified arbitration before **1 arbitrator** (typically paper-based). Claims over **$100,000** require a **3-arbitrator panel**.",
    "expZh": "**≤ $50,000** 的小额争议适用简易仲裁（**1 名**仲裁员，默认书面审理）；**> $100,000** 通常组成 **3 人**仲裁庭。",
    "corePoint": "简易仲裁 = **≤ $50,000 / 1 人**；大额 = **> $100,000 / 3 人**。",
    "tip": "记住：仲裁没有陪审团（No Jury），裁决终局且 **30 天内** 须赔付！"
  },
  {
    "id": "S4-043",
    "section": 4,
    "topic": "Tax Compliance",
    "topicZh": "W-9 与备用预扣税",
    "difficulty": "core",
    "qEn": "When a U.S. citizen opens a brokerage account and refuses to provide a valid Social Security Number (TIN) on Form W-9, what must the broker-dealer do regarding dividend/interest payments?",
    "qZh": "当一名美国公民开户却拒绝在 Form W-9 上提供有效税号（SSN/TIN）时，券商对其收到的股息/利息必须采取什么措施？",
    "options": [
      {
        "key": "A",
        "en": "Freeze all assets and forfeit dividends",
        "zh": "冻结全部资产并没收股息"
      },
      {
        "key": "B",
        "en": "Pay distributions with no IRS reporting",
        "zh": "照常派息且不向 IRS 申报"
      },
      {
        "key": "C",
        "en": "Remit the full payout directly to FINRA",
        "zh": "将全部派息直接汇给 FINRA"
      },
      {
        "key": "D",
        "en": "Apply 24% backup withholding for the IRS",
        "zh": "执行 24% 备用预扣税并上缴 IRS"
      }
    ],
    "answer": "D",
    "expEn": "Failing to certify a valid TIN on **Form W-9** triggers mandatory **24% backup withholding** on reportable dividends, interest, and proceeds (note: CIP actually prevents opening an account without valid ID anyway!).",
    "expZh": "未提供有效 W-9 税号会触发 IRS **24% 强制备用预扣税**（Backup Withholding）。",
    "corePoint": "W-9 = 美国人税号确认；缺失触发 **24% Backup Withholding**。",
    "tip": "对比：**W-8BEN** = 非美国居民外国税务身份声明！"
  },
  {
    "id": "S4-044",
    "section": 4,
    "topic": "Customer Accounts & Ethics",
    "topicZh": "员工借贷与亲友关系",
    "difficulty": "core",
    "qEn": "Which exception under FINRA Rule 3240 permits a representative to borrow money from a customer without generally creating a prohibited conflict (subject to firm procedures)?",
    "qZh": "根据 FINRA Rule 3240（与客户借贷限制），以下哪一种情形属于常见合规例外（仍须符合公司制度）？",
    "options": [
      {
        "key": "A",
        "en": "Borrowing from any client with a written waiver",
        "zh": "向任何签署书面豁免书的客户借钱"
      },
      {
        "key": "B",
        "en": "Borrowing from a retiree at above-market rates",
        "zh": "向退休客户按高于市场利率借钱"
      },
      {
        "key": "C",
        "en": "A market-rate mortgage from a bank customer",
        "zh": "向作为客户的银行申请市场利率房贷"
      },
      {
        "key": "D",
        "en": "Borrowing from a neighbor without firm notice",
        "zh": "未通知公司即向作为客户的邻居借钱"
      }
    ],
    "answer": "C",
    "expEn": "Rule 3240 allows borrowing from a customer who is a **financial institution in the business of lending** (on normal commercial terms) or an **immediate family member**, subject to firm WSPs.",
    "expZh": "向以放贷为主业的金融机构客户（如银行）按正常商业条款贷款，属于 Rule 3240 的明确例外之一！",
    "corePoint": "Rule 3240 合规借贷：**直系亲属**、**银行等放贷机构**、同司同事、私交、他业关系。",
    "tip": "记住：向普通退休散户借钱，不管多熟、不管写没写借条，一律违规！"
  },
  {
    "id": "S4-045",
    "section": 4,
    "topic": "Continuing Education",
    "topicZh": "CE 失效与重新挂靠",
    "difficulty": "core",
    "qEn": "If a registered representative's registration has been 'CE Inactive' for more than 2 years without completing the Regulatory Element, what happens?",
    "qZh": "如果一名注册代表因未完成继续教育而处于“CE 不活跃（CE Inactive）”状态超过 **2 年**，其注册会怎样？",
    "options": [
      {
        "key": "A",
        "en": "Only Firm Element is required to reactivate",
        "zh": "仅需完成公司内部培训即可恢复"
      },
      {
        "key": "B",
        "en": "A 90-day grace period opens with no exam",
        "zh": "自动进入 90 天免考宽限期"
      },
      {
        "key": "C",
        "en": "A $100 late fee keeps the license active",
        "zh": "缴纳 $100 滞纳金即可保持有效"
      },
      {
        "key": "D",
        "en": "Registration terminates and exams are required",
        "zh": "注册被行政终止，通常须重新考试"
      }
    ],
    "answer": "D",
    "expEn": "Remaining **CE Inactive for 2 consecutive years** results in administrative termination of the registration, requiring requalification by exam to reactivate.",
    "expZh": "持续处于 CE Inactive 满 **2 年**，注册会被行政终止（Administratively Terminated），想重返行业须重新参加资格考试。",
    "corePoint": "CE 逾期 = 立即 **CE Inactive**；连续满 **2 年** = 注册行政终止。",
    "tip": "记住数字 **2 年**：离职未挂靠 **2 年** 和 CE 逾期 **2 年** 都导致注册失效！"
  }
);
