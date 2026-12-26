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
        "en": "The customer's spouse",
        "zh": "客户配偶"
      },
      {
        "key": "B",
        "en": "SIPC",
        "zh": "SIPC"
      },
      {
        "key": "C",
        "en": "The registered representative verbally",
        "zh": "注册代表口头批准"
      },
      {
        "key": "D",
        "en": "The firm's SRO (e.g., FINRA / exchange) upon broker-dealer request",
        "zh": "由券商向其自律组织（SRO，如 FINRA 或交易所）申请批准"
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
        "en": "It is canceled immediately",
        "zh": "立即撤销"
      },
      {
        "key": "B",
        "en": "It drops to $39",
        "zh": "自动下调至 $39"
      },
      {
        "key": "C",
        "en": "It remains at $40 (DNR prevents automatic reduction for cash dividends)",
        "zh": "保持 $40 不变（DNR 阻止了现金分红引起的自动下调）"
      },
      {
        "key": "D",
        "en": "It rises to $41",
        "zh": "自动上调至 $41"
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
        "en": "Buy stop at $50",
        "zh": "买入止损单 $50"
      },
      {
        "key": "B",
        "en": "Market-on-Open (MOO) order",
        "zh": "开盘市价单 (MOO)"
      },
      {
        "key": "C",
        "en": "Market-on-Close (MOC) order",
        "zh": "收盘市价单 (MOC)"
      },
      {
        "key": "D",
        "en": "Limit-on-Close (LOC) buy order at $50",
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
        "en": "At the best available market price near $38 (because a triggered Stop becomes a Market Order)",
        "zh": "在 $38 附近的最优可得市价成交（因止损单触发后变成市价单）"
      },
      {
        "key": "B",
        "en": "Guaranteed $45",
        "zh": "保证按 $45 成交"
      },
      {
        "key": "C",
        "en": "At $50",
        "zh": "按 $50 成交"
      },
      {
        "key": "D",
        "en": "It will not execute at all",
        "zh": "完全不会成交"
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
        "en": "Anyone with a driver's license",
        "zh": "任何有驾照者"
      },
      {
        "key": "B",
        "en": "Someone who opened their account yesterday with $1,000",
        "zh": "昨天刚开户存入 $1,000 的新客户"
      },
      {
        "key": "C",
        "en": "Any college student",
        "zh": "任何大学生"
      },
      {
        "key": "D",
        "en": "A client whose account has had securities transactions or deposits of funds/securities for more than 1 year, OR who purchased penny stocks of 3 different issuers on 3 different days",
        "zh": "在该券商账户有入金/交易超过 1 年，或此前在 3 个不同日期买过 3 家不同发行人的低价股"
      }
    ],
    "answer": "D",
    "expEn": "Under SEC Rule 15g-9(c), established customer exemption requires: (1) holding the account for MORE than 1 year with securities transactions or deposits of funds/securities, OR (2) making 3 purchases of penny stocks of 3 DIFFERENT issuers on 3 different days. (Monthly statements remain mandatory.)",
    "expZh": "按 Rule 15g-9(c)，老客户豁免二选一：① 账户有入金/证券交易超过 1 年；② 在 3 个不同日期购买过 3 家不同发行人的低价股。每月对账单仍强制不可豁免。",
    "corePoint": "Penny Stock 老客户豁免 = 超过 1 年（有入金/交易）OR 3 个不同日买 3 家不同发行人。",
    "tip": "口诀：“**1 年 3 笔，月账单照寄**”！"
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
        "en": "Letter of Intent",
        "zh": "投资意向书"
      },
      {
        "key": "B",
        "en": "Transfer on Death",
        "zh": "身故转移"
      },
      {
        "key": "C",
        "en": "Durable Power of Attorney (Durable POA)",
        "zh": "持久授权委托书 (Durable POA)"
      },
      {
        "key": "D",
        "en": "Regular non-durable POA",
        "zh": "普通非持久授权书"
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
        "en": "Place a temporary freeze on the account and require BOTH spouses' written instructions (or a court order)",
        "zh": "暂停执行并冻结账户，要求双方共同书面指令或法院裁定"
      },
      {
        "key": "B",
        "en": "Follow whichever spouse called first",
        "zh": "听谁先打电话就照做"
      },
      {
        "key": "C",
        "en": "Follow the spouse with the higher salary",
        "zh": "听收入高的一方"
      },
      {
        "key": "D",
        "en": "Close the account and wire cash to the representative",
        "zh": "转给代表保管"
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
        "en": "The ex-spouse named on the IRA beneficiary designation form (beneficiary forms override wills!)",
        "zh": "IRA 受益人表格上登记的前配偶（受益人指定优先于遗嘱！）"
      },
      {
        "key": "B",
        "en": "Seized by the IRS",
        "zh": "由 IRS 没收"
      },
      {
        "key": "C",
        "en": "The children named in the will",
        "zh": "遗嘱中指定的子女"
      },
      {
        "key": "D",
        "en": "Split 50/50",
        "zh": "对半分"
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
    "qEn": "For a withdrawal of EARNINGS from a Roth IRA to be completely tax-free and penalty-free (qualified distribution), the account must have been open for at least:",
    "qZh": "从罗斯 IRA（Roth IRA）提取**投资盈利部分**要同时做到完全免税且免罚金（合格提取），账户须至少开立满多少年？",
    "options": [
      {
        "key": "A",
        "en": "10 years",
        "zh": "10 年"
      },
      {
        "key": "B",
        "en": "1 year",
        "zh": "1 年"
      },
      {
        "key": "C",
        "en": "5 years (plus a qualifying trigger such as age 59½)",
        "zh": "5 年（并须同时满足 59½ 岁等合格条件）"
      },
      {
        "key": "D",
        "en": "3 years",
        "zh": "3 年"
      }
    ],
    "answer": "C",
    "expEn": "Qualified Roth IRA earnings withdrawals require **both** (1) **5-year holding period** AND (2) a qualifying event (age **59½**, death, disability, or up to $10,000 first home). Note: original **contributions** may be withdrawn tax/penalty-free anytime!",
    "expZh": "Roth IRA **盈利**全免税须同时满足：**满 5 年** + **59½ 岁**（或身故/残障/首套房 $10K）。注意：**本金（Contributions）**随时取出都免税免罚！",
    "corePoint": "Roth 盈利全免 = **5 年 + 59½ 岁**；Roth 本金 = **随时免税免罚**。",
    "tip": "记牢 Roth IRA 是“本金随便取，盈利看 5 年+59½”！"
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
        "en": "UGMA",
        "zh": "UGMA 托管账户"
      },
      {
        "key": "B",
        "en": "529 Plan",
        "zh": "529 教育计划"
      },
      {
        "key": "C",
        "en": "Health Savings Account (HSA)",
        "zh": "健康储蓄账户 (HSA)"
      },
      {
        "key": "D",
        "en": "Traditional IRA",
        "zh": "传统 IRA"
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
        "en": "Neither until age 65",
        "zh": "65 岁前都不归属"
      },
      {
        "key": "B",
        "en": "The employee's own salary-deferral contributions",
        "zh": "员工自己从工资中缴纳的供款部分"
      },
      {
        "key": "C",
        "en": "Only the investment gains",
        "zh": "仅投资收益部分"
      },
      {
        "key": "D",
        "en": "The employer's matching contributions always",
        "zh": "雇主配比部分永远立即归属"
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
        "en": "Only if the client is over age 65",
        "zh": "仅在客户超 65 岁时违规"
      },
      {
        "key": "B",
        "en": "No—no harm, no foul since the client made money",
        "zh": "不违规，因为帮客户赚钱了"
      },
      {
        "key": "C",
        "en": "Only if the commission exceeds $500",
        "zh": "仅在佣金超 $500 时违规"
      },
      {
        "key": "D",
        "en": "Yes—unauthorized trading is strictly prohibited regardless of whether the trade is profitable",
        "zh": "构成违规——无论是否盈利，未经授权交易都是严禁的"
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
        "en": "A public press release issued on CNBC yesterday",
        "zh": "昨天已在 CNBC 公开播报的新闻"
      },
      {
        "key": "B",
        "en": "The office cafeteria is switching coffee brands next week",
        "zh": "公司食堂下周换咖啡品牌"
      },
      {
        "key": "C",
        "en": "An upcoming unannounced earnings miss, dividend cut, or merger/acquisition agreement",
        "zh": "即将公布但尚未公告的业绩暴雷、削减股息或并购协议"
      },
      {
        "key": "D",
        "en": "The CEO's favorite football team",
        "zh": "CEO 最喜欢的橄榄球队"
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
        "en": "Selling $15,000 of Apple stock",
        "zh": "卖出 $15,000 苹果股票"
      },
      {
        "key": "B",
        "en": "A customer purchasing multiple $3,000 money orders or cashier's checks with cash at different branches over two days",
        "zh": "客户两天内在不同网点用现金分批购买多张 $3,000 的汇票或银行本票"
      },
      {
        "key": "C",
        "en": "A single $50,000 personal wire from a verified payroll bank account",
        "zh": "从核实过的工资银行账户单笔电汇 $50,000"
      },
      {
        "key": "D",
        "en": "A $200 monthly auto-investment",
        "zh": "每月 $200 自动定投"
      }
    ],
    "answer": "B",
    "expEn": "Structuring/smurfing often involves breaking cash into smaller deposits, **money orders, traveler's checks, or cashier's checks** (e.g., $3,000+ cash equivalents) to dodge the $10,000 CTR—immediately triggering **SAR** review.",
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
        "en": "25% (plus one significant control person)",
        "zh": "25%（外加一名具有重大控制权的高管）"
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
        "en": "Adoption (endorsing third-party content after publication)",
        "zh": "采纳/背书 (Adoption)"
      },
      {
        "key": "B",
        "en": "Arbitrage",
        "zh": "套利"
      },
      {
        "key": "C",
        "en": "Freeriding",
        "zh": "空手套白狼"
      },
      {
        "key": "D",
        "en": "Churning",
        "zh": "过度交易"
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
        "en": "3 years (first 2 years in an easily accessible place)",
        "zh": "3 年（前 2 年须置于随时可调取处）"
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
        "en": "Lifetime",
        "zh": "终身"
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
        "en": "0 days",
        "zh": "0 天"
      },
      {
        "key": "B",
        "en": "5 years",
        "zh": "5 年"
      },
      {
        "key": "C",
        "en": "30 calendar days from delivery of the notice",
        "zh": "自通知发出起 30 个自然日"
      },
      {
        "key": "D",
        "en": "1 hour",
        "zh": "1 小时"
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
        "en": "Deposit it in a joint account with the rep",
        "zh": "存进与代表共有的联名户"
      },
      {
        "key": "B",
        "en": "Politely accept it if the client is busy",
        "zh": "礼貌代收"
      },
      {
        "key": "C",
        "en": "Accept only cash instead",
        "zh": "改收现金"
      },
      {
        "key": "D",
        "en": "Refuse immediately—customer checks must ALWAYS be made payable to the broker-dealer (or clearing firm), NEVER to an individual representative",
        "zh": "立即拒绝——客户支票必须开给券商/清算公司抬头，严禁开给代表个人！"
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
        "en": "Trading halts for 15 minutes",
        "zh": "停盘 15 分钟"
      },
      {
        "key": "B",
        "en": "Trading does NOT halt—only a 20% drop (Level 3) halts trading after 3:25 PM ET",
        "zh": "不停盘——3:25 PM 之后仅 20%（三级熔断） 才会全天休市"
      },
      {
        "key": "C",
        "en": "Market closes until next Monday",
        "zh": "休市至下周一"
      },
      {
        "key": "D",
        "en": "Only ETFs halt",
        "zh": "仅 ETF 停盘"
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
        "en": "To eliminate dividends",
        "zh": "取消分红"
      },
      {
        "key": "B",
        "en": "To prevent extreme flash-crash price moves in INDIVIDUAL stocks by pausing trading briefly if price breaches dynamic bands",
        "zh": "防止单只个股出现极端闪崩/暴涨，在突破动态价格带时短暂暂停交易（通常 5 分钟）"
      },
      {
        "key": "C",
        "en": "To fix stock prices permanently for a year",
        "zh": "全年固定股价"
      },
      {
        "key": "D",
        "en": "To regulate bond yields",
        "zh": "调控债券收益率"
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
        "en": "Either 'Long' or 'Short' (or 'Short Exempt')",
        "zh": "必须标记为 Long（多头卖出）、Short（融券卖空）（或 Short Exempt）"
      },
      {
        "key": "B",
        "en": "Marked 'GTC' always",
        "zh": "一律标 GTC"
      },
      {
        "key": "C",
        "en": "No marking is needed",
        "zh": "无需标记"
      },
      {
        "key": "D",
        "en": "Always marked 'Cash'",
        "zh": "一律标 Cash"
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
        "en": "Change the beneficiary to another eligible family member (e.g., sibling) OR withdraw up to the scholarship amount penalty-free (earnings taxed)",
        "zh": "将受益人变更为其他合格家庭成员（如兄弟姐妹），或在奖学金等额范围内免 10% 罚金取出（盈利缴所得税）"
      },
      {
        "key": "B",
        "en": "Pay a 50% penalty",
        "zh": "缴纳 50% 罚金"
      },
      {
        "key": "C",
        "en": "Funds are forfeited to the state immediately",
        "zh": "资金立即充公"
      },
      {
        "key": "D",
        "en": "Buy a yacht tax-free",
        "zh": "免税买游艇"
      }
    ],
    "answer": "A",
    "expEn": "529 plan owners retain full control and can switch beneficiaries to qualifying relatives **tax- and penalty-free** (and under SECURE 2.0, eligible unused 529 funds can even roll over up to $35,000 lifetime to the beneficiary's Roth IRA subject to conditions!).",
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
        "en": "Required fiduciary duty",
        "zh": "必需的信义义务"
      },
      {
        "key": "B",
        "en": "Safe harbor under Reg BI",
        "zh": "Reg BI 安全港"
      },
      {
        "key": "C",
        "en": "High-pressure / abusive sales tactics (violates FINRA Rule 2010)",
        "zh": "高压/滥用式销售手段（违反 FINRA Rule 2010 公正公平交易原则）"
      },
      {
        "key": "D",
        "en": "Acceptable enthusiasm",
        "zh": "可接受的销售热情"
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
        "en": "$20 gain ($80 − $60)",
        "zh": "$20"
      },
      {
        "key": "B",
        "en": "$60 gain (carries over the donor's $20 original cost basis)",
        "zh": "$60（沿用赠与人父母 $20 的原始成本基础）"
      },
      {
        "key": "C",
        "en": "$80 gain",
        "zh": "$80"
      },
      {
        "key": "D",
        "en": "$0 (tax-free)",
        "zh": "$0 免税"
      }
    ],
    "answer": "B",
    "expEn": "For **gifted** securities sold at a **gain**, the recipient **carries over** the donor's original cost basis ($20) → $80 − $20 = **$60 gain**! (Remember: **inherited** securities step UP to date-of-death value!)",
    "expZh": "**生前赠与**在盈利卖出时**沿用赠与人原始成本（Carryover Basis = $20）**：$80 − $20 = **$60 应税盈利**！",
    "corePoint": "Gifted（赠与）= **Carryover 原成本**；Inherited（继承）= **Step-Up 身故日市价**。",
    "tip": "别把生前送礼（Gift）和身后继承（Inherit）搞混！"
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
        "en": "A Form U5",
        "zh": "Form U5"
      },
      {
        "key": "B",
        "en": "Corporate resolution AND corporate charter/articles of incorporation confirming margin trading is authorized",
        "zh": "公司决议（Corporate Resolution） 与 公司章程（Corporate Charter）（确认章程允许融资交易）"
      },
      {
        "key": "C",
        "en": "A marriage certificate",
        "zh": "结婚证"
      },
      {
        "key": "D",
        "en": "Only the CEO's driver's license",
        "zh": "仅 CEO 驾照"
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
        "en": "Only a verbal request",
        "zh": "仅口头申请"
      },
      {
        "key": "B",
        "en": "A death certificate",
        "zh": "死亡证明"
      },
      {
        "key": "C",
        "en": "A Form 1099",
        "zh": "Form 1099"
      },
      {
        "key": "D",
        "en": "Court-issued letters of guardianship / appointment confirming the guardian's authority",
        "zh": "法院签发的监护任命书/授权文件"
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
    "qEn": "A representative has a retail client investing $100,000 for 15 years in a mutual fund family. Recommending Class C shares instead of Class A shares (which offer breakpoints and much lower ongoing fees) would likely violate:",
    "qZh": "客户计划将 $100,000 长期投资 15 年于同一基金家族。代表却故意推荐高持续费率的 **C 类份额** 而非享受大额断点折扣的 **A 类份额**，这违反了：",
    "options": [
      {
        "key": "A",
        "en": "TCPA cold calling rules",
        "zh": "TCPA 规则"
      },
      {
        "key": "B",
        "en": "Rule 144A",
        "zh": "Rule 144A"
      },
      {
        "key": "C",
        "en": "Regulation S-P",
        "zh": "Reg S-P"
      },
      {
        "key": "D",
        "en": "Reg BI (Regulation Best Interest — failing to act in the retail client's best interest / improper share-class recommendation)",
        "zh": "Reg BI（零售客户最佳利益规则——份额类别选择不当）"
      }
    ],
    "answer": "D",
    "expEn": "For a retail client investing $100,000 over 15 years, Class A shares with breakpoint discounts and lower ongoing 12b-1 fees are dramatically cheaper than Class C shares. Note: Under FINRA Rule 2111.08, recommendations to retail customers that are subject to Reg BI are EXCLUDED from Rule 2111 (Reg BI governs instead).",
    "expZh": "大额 + 长期零售客户（$100K / 15 年）应重点考虑 Class A 断点折扣。注意 FINRA Rule 2111.08：对适用 Reg BI 的同一零售客户建议，Rule 2111 明确排除适用（由 Reg BI 管辖；机构/非 Reg BI 场景仍看 2111）。",
    "corePoint": "零售客户大额长期买 Class C → 违反 Reg BI（Rule 2111.08 排除双重适用）。",
    "tip": "看到“$100,000 / 15 years” → 份额类别必选 **Class A**！"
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
        "en": "Both are tax-saving strategies recommended by FINRA",
        "zh": "两者都是合法节税策略"
      },
      {
        "key": "B",
        "en": "Both mean the exact same criminal felony",
        "zh": "两者完全是同一个重罪"
      },
      {
        "key": "C",
        "en": "Regulation: fake trades with no change in ownership to inflate volume (illegal). IRS: selling at a loss and rebuying within ±30 days (disallows immediate tax loss deduction).",
        "zh": "监管：无所有权变更的虚假对倒虚增成交量（违法操纵）；IRS：亏本卖出前后 ±30 天内买回（当期亏损不得抵税）"
      },
      {
        "key": "D",
        "en": "Neither applies to stocks",
        "zh": "两者都不适用于股票"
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
        "en": "Disclose BOTH on Form U4 (they must be disclosed, though neither automatically causes statutory disqualification)",
        "zh": "两项都必须如实披露（Disclose）（但不构成自动法定失格）"
      },
      {
        "key": "B",
        "en": "Omit both since they are private",
        "zh": "均不用披露，属于隐私"
      },
      {
        "key": "C",
        "en": "Disclose only the bankruptcy",
        "zh": "只披露破产"
      },
      {
        "key": "D",
        "en": "Neither—they are permanently barred",
        "zh": "两者均导致永久禁入"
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
        "en": "No, it is strictly confidential from the employee",
        "zh": "不提供，对员工保密"
      },
      {
        "key": "B",
        "en": "Only after 2 years",
        "zh": "2 年后才给"
      },
      {
        "key": "C",
        "en": "Yes, concurrently at the time of filing with FINRA (and concurrently for any subsequent U5 amendments)",
        "zh": "必须——向 FINRA 提交时同步向本人提供副本（后续修订亦须同步交付）"
      },
      {
        "key": "D",
        "en": "Only if the employee pays $500",
        "zh": "员工付 $500 才给"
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
        "en": "Regulation S",
        "zh": "Regulation S"
      },
      {
        "key": "B",
        "en": "Rule 415",
        "zh": "Rule 415"
      },
      {
        "key": "C",
        "en": "Rule 144",
        "zh": "Rule 144"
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
        "en": "Yes, if disclosed only to the rep",
        "zh": "合法，只要只告诉代表"
      },
      {
        "key": "B",
        "en": "Allowed only for municipal bonds",
        "zh": "仅限市政债"
      },
      {
        "key": "C",
        "en": "Yes, as long as the hotel is under $5,000",
        "zh": "合法，只要酒店低于 $5,000"
      },
      {
        "key": "D",
        "en": "No—product-specific sales contests offering non-cash compensation (trips/prizes) that bias recommendations are strictly prohibited",
        "zh": "禁止——严禁针对单一产品的非现金销售竞赛（如旅游/大奖），以免扭曲客户利益"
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
        "en": "The SEC Chairman",
        "zh": "SEC 主席"
      },
      {
        "key": "B",
        "en": "12-person criminal jury",
        "zh": "12 人刑事陪审团"
      },
      {
        "key": "C",
        "en": "1 arbitrator (usually decided on written pleadings alone unless the customer requests a hearing)",
        "zh": "1 名仲裁员（通常仅凭书面材料裁决，除非客户要求开庭）"
      },
      {
        "key": "D",
        "en": "3 arbitrators always",
        "zh": "始终 3 名"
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
        "en": "Seize 100% of the account",
        "zh": "没收 100% 账户"
      },
      {
        "key": "B",
        "en": "Pay them tax-free",
        "zh": "免税照发"
      },
      {
        "key": "C",
        "en": "Send money to SIPC",
        "zh": "汇给 SIPC"
      },
      {
        "key": "D",
        "en": "Apply mandatory 'backup withholding' (currently 24%) and remit it to the IRS",
        "zh": "执行强制性“备用预扣税（Backup Withholding，现行 24%）”并上缴 IRS"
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
        "en": "Borrowing from any client who promises confidentiality",
        "zh": "向任何答应保密的客户借钱"
      },
      {
        "key": "B",
        "en": "Borrowing $20,000 from an elderly retiree client to pay personal gambling debts",
        "zh": "向老年退休客户借 $20,000 还赌债"
      },
      {
        "key": "C",
        "en": "Obtaining a standard market-rate mortgage from a bank that happens to be a customer of the representative",
        "zh": "向刚好是自己客户的银行（专门从事放贷的金融机构）按市场利率申请常规房贷"
      },
      {
        "key": "D",
        "en": "Borrowing from a client who is a high school friend's uncle with no firm notice",
        "zh": "不通知公司向远房熟人客户借钱"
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
        "en": "Nothing happens",
        "zh": "无任何影响"
      },
      {
        "key": "B",
        "en": "They automatically get promoted to Principal",
        "zh": "自动升任主管"
      },
      {
        "key": "C",
        "en": "They receive a FINRA bonus",
        "zh": "领取奖励"
      },
      {
        "key": "D",
        "en": "Their registration is administratively terminated, and they generally must re-qualify (retake exams) before re-entering",
        "zh": "其注册将被行政终止，重新执业通常须重新考试拿证"
      }
    ],
    "answer": "D",
    "expEn": "Remaining **CE Inactive for 2 consecutive years** results in administrative termination of the registration, requiring requalification by exam to reactivate.",
    "expZh": "持续处于 CE Inactive 满 **2 年**，注册会被行政终止（Administratively Terminated），想重返行业须重新参加资格考试。",
    "corePoint": "CE 逾期 = 立即 **CE Inactive**；连续满 **2 年** = 注册行政终止。",
    "tip": "记住数字 **2 年**：离职未挂靠 **2 年** 和 CE 逾期 **2 年** 都导致注册失效！"
  }
);
