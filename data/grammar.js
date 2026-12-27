// Question IDs refer to the bundled bank. A custom replacement never inherits its lesson.
window.SIE_GRAMMAR_PATTERNS = [
  {
    id: "under-context",
    title: "1. 前置状语与假设条件",
    scope: "stem",
    rx: /^(?:under|if|when|while|during|assume|assuming|suppose|unless|provided(?: that)?|in (?:a|an|the))\b|\bprovided (?:that|its|the)\b/i,
    cues: ["Under / In", "If / When", "During / While", "Assume / Suppose", "provided (that)"],
    items: [
      "Under Rule 144 表示“根据第 144 条规则”。In a best-efforts offering 表示“在尽力代销的发行中”。",
      "during 后接名词短语，如 during the offering。while 可接从句，如 while the offer is open。",
      "if / provided (that) 引出条件，when 常引出时间或情境。Assume / Suppose 要你把后面的假设当作已知事实。"
    ],
    hack: "先找主问句，如 Where must customer funds be held? 再回读发行条件、参与方关系和 until 后的时间界限。",
    sampleId: "S1-013"
  },
  {
    id: "modal-passive",
    title: "2. 情态动词与被动语态",
    scope: "all",
    rx: /\b(?:must|may(?!\s+\d)|need not|(?:do|does) not have to|required to|prohibited|permitted|backed (?:only |solely |partly |fully )?by|subject to|exempt from|entitled to|liable for)\b/i,
    cues: ["must / may", "may not", "not required to", "be prohibited from", "be backed by", "be subject to"],
    items: [
      "must file / be required to file 表示必须申报。must not file 表示不得申报。“You are not required to file.” 表示无须申报。",
      "“You may not enter.” 在禁令中表示“不得进入”。“The order may not be filled.” 表示“订单可能不会成交”。",
      "be backed ONLY by 表示仅靠……支持。be subject to 表示受……约束或须缴纳，be exempt from 表示免于。"
    ],
    hack: "be prohibited from doing 表示被禁止做某事，be permitted to do 表示获准做某事。be entitled to 表示有权，be liable for 表示对……负责。",
    sampleId: "S2-013"
  },
  {
    id: "neg-extreme",
    title: "3. 否定词与最高级",
    scope: "stem",
    rx: /\b(?:except|not|least|false|incorrect|true|accurate|most (?:likely|appropriate|exposed|sensitive|suitable|defensive|typical|commonly|frequently|predictable|tax-efficient|cost-effective|obligated)|the most(?!\s+of\b)|best (?:describes|described|suited)|is best|benefits most|primary (?:goal|purpose|function|role|objective|risk|reason|difference|source|benefit|responsibility|advantage|concern|duty|focus|feature)|primarily)\b/i,
    cues: ["NOT", "TRUE / FALSE", "INCORRECT", "EXCEPT", "LEAST / MOST", "BEST", "primarily"],
    items: [
      "Which statement is FALSE? 找错误陈述。All of the following are TRUE EXCEPT … 找唯一不成立的那项。",
      "“The stock is NOT sold. Which statement is TRUE?” 未卖出是背景，问题仍要求选正确陈述。",
      "LEAST suitable 问哪项最不合适，the LEAST risk 问哪项风险最小。MOST likely 问哪项最有可能，BEST describes 问哪项描述最贴切。"
    ],
    hack: "would most likely result in 问最可能的后果，primarily 问主要原因或目的。看到 NOT 先找它否定的动作。",
    sampleId: "S1-001"
  },
  {
    id: "only-bounds",
    title: "4. 限定范围与数量边界",
    scope: "all",
    rx: /\b(?:only|always|never|guaranteed|at least|at most|no (?:more|less|fewer) than|not exceed(?:s|ing)?|up to|no later than|exceeds?|more than|less than|greater than|fewer than|within|or (?:more|less|higher|lower))\b/i,
    cues: ["only if", "at least ≥", "up to ≤", "does not exceed ≤", "more than >", "less than <", "within"],
    items: [
      "at least / no less than / no fewer than 表示 ≥。at most / up to / no more than / does not exceed 表示 ≤，都包含边界值。",
      "more than / exceeds 表示 >，less than 表示 <。试着把正好等于门槛的数代进去。",
      "A only if B 表示 B 是 A 的必要条件。仅有 B 未必能推出 A。看到 only / always / never / guaranteed，核对它限制了什么、是否有例外。"
    ],
    hack: "within 问期限，先找起算事件，再分清 business days（工作日）和 calendar days（日历日）。no later than 表示最迟。",
    sampleId: "S1-015"
  },
  {
    id: "freq-unit",
    title: "5. 分清频率、单价和总额",
    scope: "all",
    rx: /\b(?:semi[- ]?annual(?:ly)?|annual(?:ly)?|quarterly|monthly|every (?:six|6) months|(?:per|each) (?:preferred |common |business |calendar )?(?:contract|share|bond|year|month|quarter|day))\b/i,
    cues: ["semiannual / semiannually / semi-annually", "annually", "quarterly", "per contract", "per share", "per year"],
    items: [
      "annually 每年一次，semiannually 每半年一次，quarterly 每季度一次。a semiannual payment 指每半年一次的付款。",
      "等额半年付息的固定利率债券，每期利息为全年利息的一半。零息债券没有定期票息。",
      "per share 是每股，per contract 是每张合约。标准股票期权若每张对应 100 股，每股权利金 $2 就是每张 $200。"
    ],
    hack: "题目已给每张金额时，别再乘 100。优先股的 dividend 是股息，先算每股每年，再核对有几期到期未付。",
    sampleId: "S2-006"
  },
  {
    id: "post-modifier",
    title: "6. 后置定语与分词",
    scope: "stem",
    rx: /\b(?:customers?|investors?|clients?|representatives?|bondholders?|stockholders?|shareholders?|issuers?|traders?|buyers?|sellers?|individuals?|persons?|owners?)\s+who\b|\b(?:bonds?|stocks?|shares?|securities|accounts?|funds?|orders?|trades?|dividends?|interest|paper|notes?|investors?)\s+(?:paying|maturing|trading|holding|buying|selling|issued|sold|bought|held|paid|backed|secured|listed|exempt|registered|purchasing)\b/i,
    cues: ["who + 谓语", "现在分词 -ing", "过去分词 -ed / held / sold"],
    items: [
      "an investor who owns 500 shares 指持有 500 股的投资者。who 引出的从句限定 investor。",
      "a bond paying interest twice a year 相当于 a bond that pays interest twice a year。债券每年付息两次。",
      "bonds held in a taxable account 相当于 bonds that are held in a taxable account。held 是 hold 的过去分词。"
    ],
    hack: "先找主句谓语，再把修饰语带回去。例如，读到 wants to protect 后，别漏掉持股数和 without selling（不卖出）。",
    sampleId: "S2-061"
  },
  {
    id: "time-contrast",
    title: "7. 时间、例外、让步与对比",
    scope: "all",
    rx: /\b(?:prior to|before|unless|until|even if|regardless of|despite|instead of|rather than|excluding|as opposed to|versus)\b|\bvs\.(?=\s|$)/i,
    cues: ["prior to / before", "unless / until", "even if", "despite / regardless of", "excluding", "rather than / vs."],
    items: [
      "unless the customer specifies otherwise 表示“除非客户另有指示”，otherwise 在这里表示“另行”。until the order expires 表示“直到订单到期”。",
      "even if + 从句，表示“即使”。despite + 名词或动名词，表示“尽管”。regardless of whether … 表示“无论是否……”。",
      "prior to execution 指成交前。excluding 表示排除，A rather than B 表示选择 A 而非 B，A vs. B 表示比较两者。"
    ],
    hack: "看到 even if，先读主句问什么，再带回假设。连接词本身无法告诉你一项行为是否违规。",
    sampleId: "S3-185"
  },
  {
    id: "stem-template",
    title: "8. 问句骨架与定义句型",
    scope: "stem",
    rx: /\b(?:which (?:of the following|statement|type|option|entity|form|document)|what (?:is|are|does|do|document|form)|how (?:much|many|long|often|does|do)|calculate|refers? to|is defined as|is considered|best descri(?:bes|bed))\b/i,
    cues: ["Which of the following …?", "What is …?", "How much / many / often / long", "Calculate", "refers to / is defined as", "is considered"],
    items: [
      "Which of the following …? 只引出备选项。继续读谓语，判断题目要求选出符合条件的选项、例外项还是最合适的一项。",
      "How much 问金额或数量，how many 问个数，how often 问频率，how long 问时长。Calculate 要你计算。",
      "X refers to … 解释 X 指什么。变成问句是 What does X refer to? X is defined as … 给出定义。X is considered … 常问在特定规则下如何认定 X。"
    ],
    hack: "What is the purpose …? 问目的，What is the yield …? 问收益率。How does A differ from B? 问两者的区别。",
    sampleId: "S1-008"
  }
];

// Cues quote the stem verbatim. The answer index is for the reading task only.
window.SIE_GRAMMAR_LESSONS = {
  "under-context": [
    {
      id: "S1-013",
      cues: ["In a best-efforts offering", "is affiliated with", "Where", "until the condition is met"],
      ask: "主问句最终要你选什么？",
      options: ["客户资金存放的地点", "发行条件达成的时间"],
      answer: 0,
      main: "Where must customer funds be held?",
      modifier: "with an all-or-none condition 修饰 offering，交代发行方式。",
      limit: "be affiliated with 表示有关联关系。until 说明资金要保管到什么时候，where 才是所问。"
    },
    {
      id: "S4-002",
      cues: ["When", "leaves a broker-dealer", "within how many days", "the firm"],
      ask: "提交表格的主语是谁？",
      options: ["离职的注册代表", "原券商"],
      answer: 1,
      main: "Within how many days must the firm file Form U5?",
      modifier: "When 引导时间状语从句，其中 leaves 的主语是 a registered representative。",
      limit: "the firm 指前面出现的券商。离职是起算事件，within 问从该事件算起的期限。"
    },
    {
      id: "S4-059",
      cues: ["Assuming no", "exemption", "applies", "within 30 calendar days", "EXCEPT"],
      ask: "题目已给出哪项前提？",
      options: ["适用免重复申报条款", "不适用免重复申报条款"],
      answer: 1,
      main: "All of the following events trigger a filing EXCEPT …",
      modifier: "把 Assuming … applies 读成一个整体。no 限定 exemption，applies 是从句谓语。",
      limit: "30 calendar days 指 30 个日历日。保留“不适用豁免”的假设，再找不触发该项申报的事件。"
    },
    {
      id: "S1-011",
      cues: ["During", "after filing", "is PERMITTED to do"],
      ask: "这道题要求选择哪类行为？",
      options: ["指定期间内允许做的事", "指定期间结束后必须做的事"],
      answer: 0,
      main: "An underwriter is permitted to do which of the following?",
      modifier: "During 引出整段期间。after filing … 表示在提交注册声明之后，两个词一起限定时间。",
      limit: "be permitted to do 表示获准做某事。这里的 after 修饰时间背景，答题范围仍在冷静期内。"
    }
  ],
  "modal-passive": [
    {
      id: "S2-013",
      cues: ["Which type", "is backed ONLY by", "with no specific assets pledged"],
      ask: "ONLY 在这里限制什么？",
      options: ["债券的发行数量", "支持债券偿付的来源"],
      answer: 1,
      main: "Which type of corporate bond is backed only by the issuer’s creditworthiness?",
      modifier: "with + 名词 + 过去分词交代附带情况。assets 是被质押的对象，pledged 表被动。",
      limit: "ONLY 紧邻 by，限定信用支持来源。no specific assets 进一步排除了特定资产抵押。"
    },
    {
      id: "S4-026",
      cues: ["MUST be approved", "in writing", "by a registered principal"],
      ask: "谁负责审批？",
      options: ["注册主管", "需要审批的行为本身"],
      answer: 0,
      main: "Which actions must be approved?",
      modifier: "must be + 过去分词构成带情态动词的被动结构。actions 是接受审批的一方。",
      limit: "by 引出审批人，in writing 规定形式。仅凭口头许可不符合题干中的书面要求。"
    },
    {
      id: "S2-134",
      cues: ["who cannot attend", "may still vote", "by submitting"],
      ask: "may still vote 表示什么？",
      options: ["仍然必须投票", "仍然可以投票"],
      answer: 1,
      main: "A common stockholder may still vote by submitting …",
      modifier: "who cannot attend … 限定 stockholder。cannot 否定出席会议这个动作。",
      limit: "still 保留投票的可能，by + 动名词引出方法。选项补全需要提交的文件。",
      zh: "无法参加年度股东大会的普通股股东，仍可通过提交什么文件参与董事选举投票？"
    },
    {
      id: "S3-158",
      cues: ["holding a customer's limit order", "may NOT buy", "for its own proprietary account", "without"],
      ask: "may NOT … without … 要你找什么？",
      options: ["要进行该操作必须满足的条件", "该操作可能失败的原因"],
      answer: 0,
      main: "A market maker may not buy shares … without …",
      modifier: "holding … 说明做市商手上有哪一笔客户订单，主句谓语从 may NOT buy 开始。",
      limit: "这是监管限制。把 without 后的选项带回去读成“除非满足这一条件，否则不得……”，并核对自营账户和价格。",
      zh: "根据 FINRA 第 5320 条规则，做市商持有客户以 25 美元买入 500 股的限价单。如未满足哪一条件，做市商不得为自营账户以 25 美元或更低价格买入？"
    }
  ],
  "neg-extreme": [
    {
      id: "S1-001",
      cues: ["has the authority to write", "but does NOT have", "to enforce"],
      ask: "NOT 否定了哪一项权限？",
      options: ["制定规则的权限", "执行规则的权限"],
      answer: 1,
      main: "Which entity has … but does not have …?",
      modifier: "but 连接两个共用同一主语的谓语。两个 to 短语分别说清权限的具体内容。",
      limit: "write 与 enforce 指不同动作。先保留制定权，再排除拥有执行权的机构。"
    },
    {
      id: "S3-198",
      cues: ["At year-end", "is NOT sold", "Which statement is TRUE"],
      ask: "最后应选择哪一项？",
      options: ["符合未卖出情境的正确陈述", "关于股票出售的错误陈述"],
      answer: 0,
      main: "Which statement is true?",
      modifier: "At year-end 交代时点。trades 与 is not sold 共享主语 the stock。",
      limit: "NOT 只否定 sold。区分市价变化与实际卖出，再按最后一句的 TRUE 选择。"
    },
    {
      id: "S2-277",
      cues: ["about standardized equity option holders and writers", "TRUE EXCEPT"],
      ask: "以下选项中要找哪一个？",
      options: ["任意一个正确说法", "唯一不成立的说法"],
      answer: 1,
      main: "All of the following statements are true except …",
      modifier: "about 后面的名词短语只限定讨论范围，holders 和 writers 是两个不同的角色。",
      limit: "先假设各选项应为真。句尾 EXCEPT 要你找唯一例外，尤其要看清权利与义务归谁。"
    },
    {
      id: "S2-173",
      cues: ["over the next decade", "purchasing power protection", "LEAST suitable"],
      ask: "LEAST 比较的是什么？",
      options: ["与投资目标的适合程度", "资产的绝对风险大小"],
      answer: 0,
      main: "Which asset class is least suitable?",
      modifier: "expects 和 wants 共用主语 an investor，分别交代对未来的预期和投资目标。",
      limit: "结合未来十年、持续高通胀和购买力保护这三个条件，寻找最不符合目标的资产类别。"
    }
  ],
  "only-bounds": [
    {
      id: "S1-015",
      cues: ["generally allows", "once", "in stages", "up to three years"],
      ask: "up to three years 包含整整三年吗？",
      options: ["不包含，必须短于三年", "包含，三年是这里的上限"],
      answer: 1,
      main: "Which SEC rule allows an issuer to register … and sell …?",
      modifier: "allow someone to do 中的 register 和 sell 并列，共用一个 to。eligible 限定适用的发行人。",
      limit: "once 修饰注册，in stages 修饰出售。up to 限定出售期间的上限，没有要求一定用满三年。"
    },
    {
      id: "S3-127",
      cues: ["at the closing auction", "ONLY if", "$50 or lower"],
      ask: "收盘价恰好为 50 美元时，是否满足题中的价格条件？",
      options: ["满足价格条件", "不满足价格条件"],
      answer: 0,
      main: "Which order should they submit?",
      modifier: "they 指前面的 a trader。only if 从句表达买入的必要条件。",
      limit: "or lower 把 50 美元也算进去。另一个限制是 at the closing auction，满足价格条件本身不保证成交。"
    },
    {
      id: "S2-066",
      cues: ["To qualify for", "at least what percentage", "of its taxable income", "each year"],
      ask: "要求的是哪一种比例？",
      options: ["以总资产为基数的上限", "以应税收入为基数的下限"],
      answer: 1,
      main: "A REIT must distribute at least what percentage of its taxable income?",
      modifier: "句首 To qualify for … 表目的。to shareholders 说明分给谁，each year 说明频率。",
      limit: "at least 包含等号。of its taxable income 决定百分比的分母。",
      zh: "为符合税法规定的税收穿透待遇，房地产投资信托每年至少必须将其应税收入的百分之多少分给股东？"
    },
    {
      id: "S3-134",
      cues: ["EARNINGS", "at least how many tax years", "along with a qualifying event"],
      ask: "along with 在这里表示什么？",
      options: ["除了持有期，还要满足另一项条件", "两项条件任意满足其一"],
      answer: 0,
      main: "The Roth IRA must have satisfied a holding period of at least how many tax years?",
      modifier: "For … to be … 说明要达到的结果，EARNINGS 限定的是提取款项中的收益部分。",
      limit: "at least 问最低年数，tax years 指纳税年度。括号中的附加条件仍然有效。",
      zh: "要让罗斯 IRA 中提取的收益完全免税且免罚，除了符合规定的事由外，该账户还必须满足至少几个纳税年度的持有期？"
    }
  ],
  "freq-unit": [
    {
      id: "S2-006",
      cues: ["annual dividend", "per share", "last two annual payments", "now due", "per preferred share"],
      ask: "题目要求的最终单位是什么？",
      options: ["每股优先股应付的股息", "所有普通股的股息总额"],
      answer: 0,
      main: "How much must ABC pay per preferred share?",
      modifier: "before it can pay … 交代两种股息的先后顺序。it 指 ABC 公司。",
      limit: "annual 表示按年。核对过去漏付的期数和 now due 表示的本期，再按每股计算。"
    },
    {
      id: "S2-095",
      cues: ["10 corporate bonds", "annual coupon rate", "semiannually", "in total every six months"],
      ask: "最后要算哪笔金额？",
      options: ["单张债券的全年利息", "全部债券每半年的利息"],
      answer: 1,
      main: "How much interest does the investor receive?",
      modifier: "each with … 给出每张债券的面值和年票面利率。semiannually 修饰 pay。",
      limit: "in total 要合计持仓，every six months 指一次半年付息。分别核对张数和期数。"
    },
    {
      id: "S2-278",
      cues: ["original principal", "annual coupon rate", "If the index ratio", "what are", "semiannual interest payment"],
      ask: "问句要求提供几个数值？",
      options: ["一个，只算调整后的本金", "两个，分别算本金和当期利息"],
      answer: 1,
      main: "What are the adjusted principal and the semiannual interest payment?",
      modifier: "with … 列出初始本金和年票面利率。if 从句给出下一付息日的指数比率。",
      limit: "and 连接两个所求量，因此用 are。注意区分 annual 的利率和 semiannual 的付款。"
    },
    {
      id: "S2-090",
      cues: ["per share", "1-for-5", "who owned 500 shares", "now holds"],
      ask: "500 股指哪个时点的持仓？",
      options: ["合股前", "合股后"],
      answer: 0,
      main: "An investor now holds …",
      modifier: "trading at … 说明公司的股票交易价格。who owned … 限定这名投资者原先的持仓。",
      limit: "per share 是每股，shares 是股数。把 before 和 now 分开标记，别将旧持仓当成结果。",
      zh: "一家经营困难、股价为每股 1.50 美元的公司进行五股合一的反向拆股。一名拆股前拥有 500 股的投资者现在持有多少股份？"
    }
  ],
  "post-modifier": [
    {
      id: "S2-061",
      cues: ["who owns 500 shares of XYZ stock", "wants to protect", "without selling", "MOST suitable"],
      ask: "第一句主句的谓语动词是哪一个？",
      options: ["owns", "wants"],
      answer: 1,
      main: "An investor wants to protect a large unrealized gain.",
      modifier: "who owns … 是修饰 investor 的定语从句。owns 只说明已经持有什么。",
      limit: "against 引出要防范的风险，without selling 排除卖掉持仓的操作。最后按 MOST suitable 比较策略。",
      zh: "一名持有 XYZ 股票 500 股的投资者，想在不卖出股票的情况下保护一大笔未实现收益，防范价格急跌。哪种期权策略最合适？"
    },
    {
      id: "S2-019",
      cues: ["associated with", "bonds held in a taxable account"],
      ask: "held in a taxable account 修饰什么？",
      options: ["corporate zero-coupon bonds", "phantom income"],
      answer: 0,
      main: "What is ‘phantom income’?",
      modifier: "associated with 引出收入涉及的债券。held 可还原为 that are held，修饰前面的 bonds。",
      limit: "taxable 限定账户，zero-coupon 限定债券类型。题目问的是这一特定情境下的术语含义。"
    },
    {
      id: "S2-086",
      cues: ["who previously sold", "wants to close", "before expiration", "without waiting to be assigned"],
      ask: "previously sold 描述的是哪一步？",
      options: ["先前已完成的交易", "现在计划执行的交易"],
      answer: 0,
      main: "An investor wants to close the position.",
      modifier: "who previously sold … 指明原有仓位，不能把从句里的 sold 当作本次下单指令。",
      limit: "before expiration 和 without waiting to be assigned 都限定平仓方式。先分清开仓历史与当前目的。",
      zh: "此前卖出一张 XYZ 行权价为 50 美元的看涨期权的投资者，希望在到期前平仓，不等到被指派履约。应提交什么订单？"
    },
    {
      id: "S3-022",
      cues: ["How often", "who holds securities", "with NO trading activity", "during the quarter"],
      ask: "NO 的作用范围是什么？",
      options: ["账户内没有证券", "本季度没有交易活动"],
      answer: 1,
      main: "How often must a broker-dealer send account statements?",
      modifier: "who holds … 限定客户。with … 继续修饰 account，说明这个账户本季度的交易情况。",
      limit: "账户有证券但没有交易，两点可以同时成立。How often 问发送频率。"
    }
  ],
  "time-contrast": [
    {
      id: "S3-185",
      cues: ["invents a rumor", "as fact", "Even if the client never trades", "which statement is TRUE"],
      ask: "Even if 引出什么情形？",
      options: ["假定客户最终没有交易", "证明客户已经完成买入"],
      answer: 0,
      main: "Which statement is true?",
      modifier: "that 引出传闻的具体内容。a Nasdaq-listed company 是 ABC 的同位语。",
      limit: "even if 引出让步假设。先保留 invents 和 as fact 两个行为，再判断即使客户没交易，哪项陈述仍成立。",
      zh: "一名注册代表编造传闻，称纳斯达克上市公司 ABC 即将被收购。该代表把传闻当作事实告诉客户并催促客户买入 ABC 股票。即使客户始终没有交易，以下哪一项仍然正确？"
    },
    {
      id: "S3-065",
      cues: ["Unless", "specifies otherwise", "how long"],
      ask: "Unless a customer specifies otherwise 可以换成什么？",
      options: ["If a customer gives special instructions", "If a customer gives no contrary instructions"],
      answer: 1,
      main: "How long does a standard stock order remain active?",
      modifier: "unless 引出例外条件。otherwise 在这里表示另作指示，指与默认安排不同。",
      limit: "问题给的是客户没有另行指定的情境。how long 问订单保持有效的时间。"
    },
    {
      id: "S2-008",
      cues: ["representing shares", "still face", "despite the ADR trading in U.S. dollars"],
      ask: "despite 后面的内容有什么作用？",
      options: ["交代风险仍存在的让步背景", "说明投资者已经消除了所有风险"],
      answer: 0,
      main: "Which risk does the investor still face?",
      modifier: "representing shares … 说明 ADR 代表的资产。despite 后接 the ADR trading … 这一动名词结构。",
      limit: "区分日本公司的股票与在纽约以美元交易的凭证。still 和 despite 一起表示“尽管如此，仍然……”。",
      zh: "一名投资者买入了代表某日本汽车公司股票的美国存托凭证。尽管该凭证在纽交所以美元交易，投资者仍面临哪种风险？"
    },
    {
      id: "S2-063",
      cues: ["Before", "FIRST options transaction", "what document", "must"],
      ask: "题目到底问什么？",
      options: ["首次交易的日期", "首次交易前应交付的文件"],
      answer: 1,
      main: "What document must the broker-dealer deliver?",
      modifier: "Before 后的名词短语是时间状语。FIRST 与 options 一起限定 transaction。",
      limit: "时间界限已经给出。what document 是 deliver 的宾语，答题时找文件名称。"
    }
  ],
  "stem-template": [
    {
      id: "S1-008",
      cues: ["What does", "the term 'third market'", "refer to"],
      ask: "为什么这里用 refer 而不用 refers？",
      options: ["does 已经承担了时态和人称变化", "market 在这里是复数"],
      answer: 0,
      main: "What does the term ‘third market’ refer to?",
      modifier: "the term 是主语，后面的名称说明是哪一个术语。what 是介词 to 的宾语。",
      limit: "把问句还原成 The term ‘third market’ refers to …，就能看出题目要求补一个定义。",
      zh: "“三级市场”这个术语指什么？"
    },
    {
      id: "S4-004",
      cues: ["How often", "must registered representatives complete", "Regulatory Element"],
      ask: "选项应回答哪类问题？",
      options: ["单次培训持续多久", "间隔多久完成一次"],
      answer: 1,
      main: "How often must registered representatives complete the Regulatory Element?",
      modifier: "of Continuing Education 说明 Regulatory Element 属于哪项制度。",
      limit: "how often 问重复发生的频率。若问每次培训时长，通常会用 how long。"
    },
    {
      id: "S3-142",
      cues: ["How long", "retain records", "ALL business-related"],
      ask: "How long 与 retain 连用，表示什么？",
      options: ["多久检查一次", "保存多长时间"],
      answer: 1,
      main: "How long must a FINRA member firm retain records?",
      modifier: "of 后列出沟通材料、函件和电子邮件。business-related 限定相关业务范围。",
      limit: "retain 表示保留。把问题缩成“保存多久”，再核对记录类别。"
    },
    {
      id: "S4-001",
      cues: ["Which form", "must an individual submit", "to apply for", "as an associated person"],
      ask: "句中哪部分说明提交表格的目的？",
      options: ["to apply for FINRA registration", "Which form"],
      answer: 0,
      main: "Which form must an individual submit?",
      modifier: "which form 是 submit 的宾语。as an associated person 补充申请人要以什么身份注册。",
      limit: "to apply for … 是目的状语。区分申请登记这一目的和题目实际要求选出的表格。"
    }
  ]
};
