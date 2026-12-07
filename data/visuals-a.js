/* Pictures for rooms 1 to 5. Every card has one to three. js/visual-spec.js checks the shapes.
   Chart coordinates run 0 to 100 on both axes, with the origin at the bottom left. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.visuals = Object.assign({}, DATA.visuals, {
    "I-01": [
      {
        type: "chart", draw: true,
        cap: "The Marshall cross. When demand shifts right, the crossing moves up and right: higher price, more sold.",
        x: "Quantity", y: "Price",
        lines: [
          { pts: [[10, 90], [90, 10]], tone: "a", label: "D", labelAt: [93, 8] },
          { pts: [[10, 10], [90, 90]], tone: "b", label: "S", labelAt: [93, 90] },
          { pts: [[30, 90], [100, 20]], tone: "c", label: "D2", labelAt: [90, 38] }
        ],
        dots: [
          { at: [50, 50], guide: ["P*", "Q*"], label: "E", labelAt: [48, 62] },
          { at: [60, 60], label: "E2", labelAt: [57, 72] }
        ]
      },
      {
        type: "compare",
        cap: "Market forms differ in one thing: how much power one seller has over the price.",
        cols: ["Form", "Sellers", "Product", "Entry", "Power over price"],
        rows: [
          ["Perfect competition", "Many, small", "Identical", "Free", "None: price taker"],
          ["Monopolistic competition", "Many", "Each a little different", "Easy", "Some"],
          ["Oligopoly", "A few, watching each other", "Same or different", "Hard", "A lot, limited by rivals"],
          ["Monopoly", "One", "No close substitute", "Blocked", "Price maker"]
        ]
      }
    ],
    "I-02": [
      {
        type: "formula",
        cap: "The percentage change in quantity for a one per cent change in price. It is negative, so we speak of its size.",
        parts: [["Elasticity", "how strongly buyers react"], "=", ["% change in quantity"], "÷", ["% change in price"]]
      },
      {
        type: "scale",
        cap: "Below 1 a price rise lifts revenue. Above 1 it lowers revenue. At exactly 1 revenue is at its highest.",
        ends: ["Buyers do not react", "Buyers react without limit"],
        marks: [
          [0, "Perfectly inelastic", "elasticity 0: insulin"],
          [25, "Inelastic", "below 1: bread, fuel"],
          [50, "Unit elastic", "exactly 1: revenue peaks"],
          [75, "Elastic", "above 1: restaurant meals, one cola brand"],
          [100, "Perfectly elastic", "infinite: one wheat farmer"]
        ]
      }
    ],
    "I-03": [
      {
        type: "chart", draw: true,
        cap: "Marginal cost cuts both average curves at their lowest points. The band between them is the loss-minimising zone.",
        x: "Quantity", y: "Cost and price",
        lines: [
          { pts: [[15, 40], [25, 28], [35, 26], [45, 30], [60, 45], [70, 62], [80, 85]], smooth: true, tone: "b", label: "MC", labelAt: [83, 86] },
          { pts: [[10, 90], [25, 62], [45, 48], [60, 45], [75, 49], [90, 60]], smooth: true, tone: "a", label: "ATC", labelAt: [92, 60] },
          { pts: [[10, 48], [25, 36], [45, 30], [65, 36], [85, 52]], smooth: true, tone: "c", label: "AVC", labelAt: [88, 51] }
        ],
        bands: [{ y0: 30, y1: 45, label: "Loss-minimising zone: keep producing, the loss is smaller than the fixed cost" }],
        dots: [{ at: [60, 45], n: 1 }, { at: [45, 30], n: 2 }],
        key: [
          "Break-even point: the price equals the lowest average total cost",
          "Shutdown point: the price equals the lowest average variable cost"
        ]
      },
      {
        type: "tree",
        cap: "Four ways to group costs. The last pair is the difference between the books and the economist.",
        root: "Business costs",
        branches: [
          ["By behaviour", ["Fixed", "Variable", "Total = fixed + variable"]],
          ["By time", ["Short run: one input is fixed", "Long run: all inputs change"]],
          ["By product", ["Direct", "Indirect (overheads)"]],
          ["By payment", ["Explicit: paid, in the books", "Implicit: your own time and capital"]]
        ]
      }
    ],
    "I-20": [
      {
        type: "compare",
        cap: "Three things happen in a firm, rarely at the same moment: something is used up, something is made, money moves.",
        cols: ["What happens", "Input side", "Output side"],
        rows: [
          ["In physical units", "Input: kilograms, hours", "Yield: tonnes, pieces"],
          ["Valued in money", "Cost", "Production value"],
          ["Sold", "", "Turnover"],
          ["Money moves", "Expenditure", "Cash income"]
        ]
      },
      {
        type: "chart", draw: true,
        cap: "Break-even quantity = fixed cost ÷ (price − variable cost per unit).",
        x: "Quantity", y: "Money",
        lines: [
          { pts: [[0, 0], [100, 90]], tone: "a", label: "Revenue", labelAt: [66, 90] },
          { pts: [[0, 30], [100, 75]], tone: "b", label: "Total cost", labelAt: [76, 54] },
          { pts: [[0, 30], [100, 30]], tone: "mute", dash: true, label: "Fixed cost", labelAt: [72, 33] }
        ],
        dots: [{ at: [66.7, 60], n: 1 }],
        key: ["Break-even point: revenue equals total cost. Left of it is loss, right of it is profit."]
      }
    ],
    "I-05": [
      {
        type: "flow",
        cap: "How a higher base rate travels through the economy. The full effect takes one to two years.",
        steps: [
          ["Base rate up", "the central bank's price of money"],
          ["Loans dearer, saving pays more"],
          ["Less spending and investment"],
          ["Inflation falls, growth slows"],
          ["Capital flows in", "the currency firms up and imports get cheaper"]
        ]
      },
      {
        type: "tree",
        cap: "Two tiers: the central bank serves the banks and the state, commercial banks serve everyone else.",
        root: "Two-tier banking",
        branches: [
          ["Central bank (MNB)", ["Issues money", "Sets the base rate", "Bank of the banks and the state", "Holds the currency reserves", "Supervises banks and insurers"]],
          ["Commercial banks", ["Collect deposits", "Lend", "Run payments", "Serve firms and households"]]
        ]
      }
    ],
    "I-07": [
      {
        type: "chart", draw: true,
        cap: "The shorter side principle: employment is the smaller of what firms want and what people offer.",
        x: "Employment", y: "Real wage",
        lines: [
          { pts: [[10, 90], [90, 10]], tone: "a", label: "Demand", labelAt: [14, 93] },
          { pts: [[10, 10], [90, 90]], tone: "b", label: "Supply", labelAt: [72, 93] },
          { pts: [[0, 70], [100, 70]], tone: "mute", dash: true, label: "Wage too high", labelAt: [34, 73] }
        ],
        dots: [{ at: [30, 70], n: 1 }, { at: [70, 70], n: 2 }],
        key: [
          "Jobs that firms offer at this wage. It is the shorter side, so it is the employment.",
          "People who want to work at this wage. The gap between 1 and 2 is unemployment."
        ]
      },
      {
        type: "tree",
        cap: "Frictional plus structural is the natural rate. Cyclical needs more demand, structural needs retraining.",
        root: "Unemployment",
        branches: [
          ["Frictional", ["between two jobs"]],
          ["Structural", ["skills or region do not match"]],
          ["Cyclical", ["too little demand in a recession"]],
          ["Seasonal", ["tourism, farming, building"]]
        ]
      }
    ],
    "II-03": [
      {
        type: "tree",
        cap: "Double entry: what a country buys abroad beyond what it sells must be financed by capital coming in.",
        root: "Balance of payments",
        branches: [
          ["Current account", ["Goods and services", "Income: wages, interest, dividends", "Current transfers"]],
          ["Capital account", ["Capital transfers such as EU funds"]],
          ["Financial account", ["Direct investment", "Portfolio investment", "Loans", "Reserve assets"]]
        ]
      },
      {
        type: "scale",
        cap: "Fixed gives stability and costs monetary independence. Floating adjusts by itself and is volatile.",
        ends: ["Fixed", "Floating"],
        marks: [
          [0, "Peg", "the central bank defends a declared rate"],
          [35, "Band or crawling peg"],
          [68, "Managed float"],
          [100, "Free float", "the forint since February 2008"]
        ]
      }
    ],
    "II-20": [
      {
        type: "compare",
        cap: "The dividing line is a lasting say in management: by convention 10% of the voting rights.",
        cols: ["", "Direct investment (FDI)", "Portfolio investment"],
        rows: [
          ["Stake", "10% of the votes or more", "Below the 10% threshold"],
          ["Control", "Yes, a lasting interest", "None"],
          ["Buys", "A new plant, a takeover, a joint venture", "Shares, bonds, money-market paper"],
          ["Stays", "Long, hard to pull out", "Short, leaves fast"],
          ["Motive", "Market, resources, efficiency, strategic assets", "Return and spreading risk"]
        ]
      },
      {
        type: "compare",
        cap: "What the money does to the country that receives it.",
        cols: ["Gains for the host", "Risks for the host"],
        rows: [
          ["Capital and jobs", "Profits are sent home"],
          ["Technology and know-how", "Local firms are crowded out"],
          ["Exports and tax revenue", "Dependence on a few investors"],
          ["More competition", "Sudden outflows hit the currency"]
        ]
      }
    ],
    "I-04": [
      {
        type: "flow",
        cap: "Between signing and registration the firm is a pre-company. It may do business once the request is filed.",
        steps: [
          ["Choose the form and the business"],
          ["Sign the instrument of constitution", "countersigned by a lawyer or drawn up by a notary"],
          ["Provide the contributions"],
          ["File with the court of registry", "within 30 days, through a legal representative"],
          ["Registered", "the company is now a legal person"],
          ["Bank account, chamber, licences"]
        ]
      },
      {
        type: "tree",
        cap: "Freedom of association: anyone may found or join a company, but only in one of the legal forms.",
        root: "Business associations",
        branches: [
          ["General partnership (kkt.)", ["all members liable without limit"]],
          ["Limited partnership (bt.)", ["one general and one limited partner at least"]],
          ["Limited liability company (kft.)", ["liability limited to the contribution"]],
          ["Company limited by shares (rt.)", ["capital divided into shares"]]
        ]
      }
    ],
    "I-12": [
      {
        type: "compare",
        cap: "Read each row as: who carries the loss, and how much money the law demands at the start.",
        cols: ["Form", "Owners' liability", "Minimum capital"],
        rows: [
          ["Sole proprietor", "Unlimited, with all personal assets", "None"],
          ["General partnership (kkt.)", "Unlimited, joint and several", "None"],
          ["Limited partnership (bt.)", "General partner unlimited, limited partner only the contribution", "None"],
          ["Limited liability company (kft.)", "Only the contribution", "HUF 3 million"],
          ["Company limited by shares (rt.)", "Only the shares", "HUF 5 million private (zrt.), 20 million public (nyrt.)"]
        ]
      },
      {
        type: "formula",
        cap: "Every contract is an agreement. Not every agreement is a contract.",
        parts: [["Agreement", "an offer that is accepted"], "+", ["Legal force", "the law will enforce it"], "=", ["Contract"]]
      }
    ],
    "II-04": [
      {
        type: "tree",
        cap: "Every legal relationship has the same three parts.",
        root: "Legal relationship",
        branches: [
          ["Subjects", ["Natural persons", "Legal persons", "The state"]],
          ["Content", ["Rights of one side", "Matching duties of the other"]],
          ["Object", ["Direct: conduct (give, do, refrain)", "Indirect: the thing or service"]]
        ]
      },
      {
        type: "scale",
        cap: "The company always answers with all of its assets. The scale shows how far the owners answer.",
        ends: ["Owners liable without limit", "Owners risk their stake"],
        marks: [
          [0, "Sole proprietor, kkt. members"],
          [50, "Bt.", "general partner without limit, limited partner only the contribution"],
          [100, "Kft. member, shareholder"]
        ]
      }
    ],
    "II-16": [
      {
        type: "compare",
        cap: "Three ways a company meets its creditors. Bankruptcy is built to save it.",
        cols: ["", "Bankruptcy", "Liquidation", "Winding-up"],
        rows: [
          ["The firm is", "In trouble but can be saved", "Insolvent", "Solvent"],
          ["Who starts it", "Only the debtor", "A creditor, the debtor or the court", "The owners"],
          ["What happens", "A payment moratorium, then an agreement with the creditors", "A liquidator sells the assets and pays creditors in the legal order", "A receiver pays every creditor in full, the rest goes to the members"],
          ["Key numbers", "180 days, at most 365", "Claims within 40 days", "Claims within 40 days, three years at most"],
          ["The firm", "Survives if they agree", "Ends, unless a composition saves it", "Ends"]
        ]
      },
      {
        type: "scale",
        cap: "A void contract was never valid. A voidable one lives until the injured party contests it in time.",
        ends: ["Valid", "Invalid"],
        marks: [
          [0, "Valid", "enforceable in court"],
          [50, "Voidable", "valid until contested, within one year: mistake, deceit, threat"],
          [100, "Void", "invalid from the start, and the court notes it on its own"]
        ]
      }
    ],
    "I-17": [
      {
        type: "tree",
        cap: "A stakeholder is anyone who affects the firm or is affected by it.",
        root: "Stakeholders",
        branches: [
          ["Internal", ["Owners", "Managers", "Employees"]],
          ["External", ["Customers and suppliers", "Competitors and banks", "State and local government", "Communities and the environment"]]
        ]
      },
      {
        type: "matrix",
        cap: "Rank stakeholders by power and interest, then treat each group differently.",
        x: ["Interest", "Low", "High"], y: ["Power", "High", "Low"],
        cells: [["Keep satisfied"], ["Manage closely"], ["Monitor"], ["Keep informed"]]
      },
      {
        type: "layers", shape: "pyramid",
        cap: "The hierarchy of objectives. Each lower goal is a means to the one above it.",
        rows: [
          ["Fundamental goal", "serve customers at a profit"],
          ["Mission", "what this firm is here for"],
          ["Strategic goals", "long term"],
          ["Operational goals", "short term"],
          ["Targets", "for units and individuals"]
        ]
      }
    ],
    "I-18": [
      {
        type: "compare",
        cap: "Each structure solves the weakness of the one before and brings a new one.",
        cols: ["Structure", "Built on", "Strength", "Weakness"],
        rows: [
          ["Linear", "One boss, unity of command", "Clear and fast", "Leader overloaded, no specialists"],
          ["Functional", "Departments by function", "Specialisation, efficiency", "Weak cooperation, overloaded top"],
          ["Divisional", "Units by product, region or customer", "Close to the market, accountable", "Duplicated resources, rival divisions"],
          ["Matrix", "Function and project together", "Flexible, shares experts", "Two bosses, costly coordination"]
        ]
      },
      {
        type: "scale",
        cap: "No point on this line is best everywhere. It depends on the environment and the people.",
        ends: ["Centralised", "Decentralised"],
        marks: [
          [0, "Decisions at the top", "unified and controlled, but slow and far from the customer"],
          [100, "Decisions near the customer", "fast and motivating, but risks inconsistency and duplication"]
        ]
      }
    ],
    "I-11": [
      {
        type: "flow",
        cap: "The HR functions follow one person through the firm, from the plan to the goodbye.",
        steps: [
          ["Plan the workforce"], ["Design the job"], ["Recruit and select"], ["Onboard"],
          ["Train and develop"], ["Appraise"], ["Pay and benefits"], ["Career or separation"]
        ]
      },
      {
        type: "compare",
        cap: "Where the next person comes from.",
        cols: ["", "Internal sources", "External sources"],
        rows: [
          ["How", "Promotion, transfer, rotation, talent pool", "Adverts, agencies, headhunters, universities, referrals"],
          ["Strength", "Cheap, fast, motivating, the person is known", "New skills and a wider choice"],
          ["Weakness", "Small pool, no new ideas, each move opens a gap", "Costly, slow, riskier, discouraging for insiders"]
        ]
      },
      {
        type: "scale",
        cap: "Enrichment adds depth, not just more tasks of the same kind.",
        ends: ["Narrow job", "Enriched job"],
        marks: [
          [0, "Fragments", "someone else plans and checks"],
          [50, "Enlargement", "more tasks at the same level"],
          [100, "Enrichment", "autonomy, whole tasks, own planning and checking"]
        ]
      }
    ],
    "II-01": [
      {
        type: "flow", loop: true,
        cap: "Four functions in one continuous cycle. What control finds feeds the next plan.",
        steps: [
          ["Planning", "set goals and the way to them"],
          ["Organising", "arrange tasks, authority and resources"],
          ["Leading", "motivate and communicate"],
          ["Controlling", "measure against the plan and correct"]
        ]
      },
      {
        type: "tree",
        cap: "Four questions that sort any change.",
        root: "Types of change",
        branches: [
          ["How deep?", ["Incremental", "Radical"]],
          ["When?", ["Anticipatory", "Reactive"]],
          ["Meant?", ["Planned", "Emergent"]],
          ["Of what?", ["Strategy", "Structure", "Technology", "People"]]
        ]
      },
      {
        type: "flow",
        cap: "Lewin's three steps. Kotter stretches the same idea to eight, from urgency to anchoring.",
        steps: [
          ["Unfreeze", "show why the old way must go"],
          ["Change", "move to the new way"],
          ["Refreeze", "anchor it in the culture"]
        ]
      }
    ],
    "II-02": [
      {
        type: "layers", shape: "pyramid", draw: true,
        cap: "Maslow: a need motivates only until it is met. Then the next level up takes over.",
        rows: [["Self-actualisation"], ["Esteem"], ["Belonging"], ["Safety"], ["Physiological needs"]]
      },
      {
        type: "compare", head: true,
        cap: "Content theories say what motivates. Process theories say how motivation works.",
        cols: ["Theory", "Core idea"],
        rows: [
          ["Herzberg", "Hygiene factors only prevent dissatisfaction. Motivators create satisfaction."],
          ["McClelland", "Achievement, power, affiliation"],
          ["McGregor", "Theory X: people avoid work and need control. Theory Y: people seek responsibility."],
          ["Vroom", "Effort brings performance, performance brings a reward that matters"],
          ["Adams", "People compare their effort and reward with others"],
          ["Locke", "Specific, hard goals motivate"]
        ]
      },
      {
        type: "scale",
        cap: "No style is best everywhere. It depends on the task and on how able and willing the followers are.",
        ends: ["The leader decides", "The group decides"],
        marks: [
          [0, "Autocratic", "fast and clear, low morale, fits a crisis"],
          [50, "Democratic", "commitment and better ideas, but slow"],
          [100, "Laissez-faire", "freedom for experts, risk of drift"]
        ]
      }
    ],
    "II-19": [
      {
        type: "flow",
        cap: "Simon's short form of the same road: intelligence, design, choice.",
        steps: [
          ["Define the problem"], ["Set goals and criteria"], ["Gather information"], ["Develop alternatives"],
          ["Evaluate them"], ["Choose"], ["Implement"], ["Review"]
        ]
      },
      {
        type: "scale",
        cap: "The less you know about the outcomes, the simpler the rule you are left with.",
        ends: ["You know the outcome", "You know only what can happen"],
        marks: [
          [0, "Certainty", "one known outcome: optimise with break-even, linear programming, NPV"],
          [50, "Risk", "probabilities known: expected value, decision tree, sensitivity analysis"],
          [100, "Uncertainty", "no probabilities: maximin, maximax, Hurwicz, Laplace, minimax regret"]
        ]
      }
    ],
    "II-18": [
      {
        type: "layers", shape: "pyramid",
        cap: "Each level adds meaning to the one below it.",
        rows: [
          ["Knowledge", "information plus experience, ready to guide action"],
          ["Information", "processed data with meaning for a user"],
          ["Data", "raw facts"]
        ]
      },
      {
        type: "flow",
        cap: "Data management covers the whole life of the data. Garbage in, garbage out.",
        steps: [["Collect"], ["Store"], ["Organise"], ["Process"], ["Protect"], ["Retrieve and use"], ["Delete"]]
      }
    ]
  });
})(typeof window !== "undefined" ? window : globalThis);
