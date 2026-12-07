/* Pictures for rooms 6 to 10. Every card has one to three. js/visual-spec.js checks the shapes.
   Chart coordinates run 0 to 100 on both axes, with the origin at the bottom left. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.visuals = Object.assign({}, DATA.visuals, {
    "I-13": [
      {
        type: "tree",
        cap: "Four Ps for goods. Services add three more, because people and process are part of what is sold.",
        root: "Marketing mix",
        branches: [
          ["Product", ["range, quality, design, brand"]],
          ["Price", ["list price, discounts, terms"]],
          ["Place", ["channels, coverage, logistics"]],
          ["Promotion", ["advertising, PR, selling, digital"]],
          ["People", ["staff and other customers"]],
          ["Process", ["how the service is delivered"]],
          ["Physical evidence", ["the surroundings, anything tangible"]]
        ]
      },
      {
        type: "tree",
        cap: "HIPI: the four traits that make a service different from a product.",
        root: "Services",
        branches: [
          ["Heterogeneity", ["quality varies each time"]],
          ["Intangibility", ["cannot be seen or touched before buying"]],
          ["Perishability", ["cannot be stored"]],
          ["Inseparability", ["made and used at the same moment"]]
        ]
      }
    ],
    "I-14": [
      {
        type: "tree",
        cap: "Four groups of buyer characteristics sit inside the black box, from the widest to the most personal.",
        root: "What shapes a buyer",
        branches: [
          ["Cultural", ["culture", "subculture", "social class"]],
          ["Social", ["reference groups", "family", "roles and status"]],
          ["Personal", ["age and life cycle", "occupation and income", "lifestyle, personality"]],
          ["Psychological", ["motivation", "perception", "learning", "beliefs and attitudes"]]
        ]
      },
      {
        type: "flow",
        cap: "The decision does not end at the till. What happens after the purchase decides the next one.",
        steps: [
          ["Need recognition"], ["Information search"], ["Evaluation of alternatives"],
          ["Purchase decision"], ["Behaviour after the purchase"]
        ]
      },
      {
        type: "formula",
        cap: "The buyer picks the offer with the highest perceived value, not the lowest price.",
        parts: [
          ["Perceived value"], "=", ["Total benefit", "product, service, staff, image"],
          "−", ["Total cost", "money, time, energy, mental effort"]
        ]
      }
    ],
    "I-15": [
      {
        type: "flow", draw: true,
        cap: "STP: three decisions in a fixed order. You cannot position before you know for whom.",
        steps: [
          ["Segmentation", "split a mixed market into groups that react alike"],
          ["Targeting", "choose which groups to serve"],
          ["Positioning", "own a distinct place in their mind"]
        ]
      },
      {
        type: "scale",
        cap: "Four ways to choose a target market, from one offer for everybody to one offer per person.",
        ends: ["One offer for all", "One offer for each"],
        marks: [
          [0, "Undifferentiated", "the mass market"],
          [35, "Differentiated", "several segments, each with its own mix"],
          [68, "Concentrated", "one niche"],
          [100, "Micromarketing", "local or individual offers"]
        ]
      }
    ],
    "I-16": [
      {
        type: "compare",
        cap: "Porter's value chain: the activities inside one firm. Margin is the value created minus its cost.",
        cols: ["Primary activities", "Support activities"],
        rows: [
          ["Inbound logistics", "Firm infrastructure"],
          ["Operations", "Human resource management"],
          ["Outbound logistics", "Technology development"],
          ["Marketing and sales", "Procurement"],
          ["Service", ""]
        ]
      },
      {
        type: "flow",
        cap: "The supply chain links the value chains of the firms in a row, from raw material to the final customer.",
        steps: [["Raw material supplier"], ["Manufacturer"], ["Wholesaler"], ["Retailer"], ["Final customer"]]
      },
      {
        type: "tree",
        cap: "Organisational buyers are fewer and larger, and their demand is derived from consumer demand.",
        root: "Organisational markets",
        branches: [
          ["Producer market", ["buys to make other products"]],
          ["Reseller market", ["buys to sell on"]],
          ["Government market", ["buys through public procurement"]],
          ["Institutional market", ["hospitals, schools, non-profit bodies"]]
        ]
      }
    ],
    "II-10": [
      {
        type: "chart", draw: true,
        cap: "The product life cycle. Each stage asks for a different goal: awareness, share, defence, harvest.",
        x: "Time", y: "Sales",
        lines: [
          { pts: [[2, 4], [14, 7], [26, 14], [38, 38], [50, 62], [62, 74], [76, 76], [88, 64], [98, 46]], smooth: true, tone: "a", label: "Sales", labelAt: [38, 78] }
        ],
        spans: [
          { x0: 0, x1: 26, label: "Introduction" }, { x0: 26, x1: 50, label: "Growth" },
          { x0: 50, x1: 80, label: "Maturity" }, { x0: 80, x1: 100, label: "Decline" }
        ]
      },
      {
        type: "matrix", draw: true,
        cap: "The BCG matrix. Cash cows finance the question marks, which keeps the portfolio balanced.",
        x: ["Relative market share", "High", "Low"], y: ["Market growth", "High", "Low"],
        cells: [
          ["Star", "growth stage: invest to keep the lead"],
          ["Question mark", "introduction: invest or drop"],
          ["Cash cow", "maturity: produces cash"],
          ["Dog", "decline: sell or close"]
        ]
      },
      {
        type: "layers", shape: "stack",
        cap: "Three levels of one product. Rivals compete mostly at the outer level.",
        rows: [
          ["Core product", "the benefit the buyer really wants"],
          ["Actual product", "features, quality, design, brand, packaging"],
          ["Augmented product", "delivery, warranty, service, credit"]
        ]
      }
    ],
    "II-11": [
      {
        type: "scale",
        cap: "Every price sits in this window. Cost sets the floor and the value the customer sees sets the ceiling.",
        ends: ["Too low: no profit", "Too high: no buyers"],
        marks: [
          [0, "Cost", "the floor, where cost-based pricing starts"],
          [50, "Competitors' prices", "the reference for competitor-oriented pricing"],
          [100, "Perceived value", "the ceiling, where demand-oriented pricing starts"]
        ]
      },
      {
        type: "tree",
        cap: "Three families of methods, one for each anchor of the price window.",
        root: "Pricing methods",
        branches: [
          ["Cost-based", ["cost-plus or mark-up", "target return", "break-even"]],
          ["Competitor-oriented", ["going rate", "above or below rivals", "sealed bid"]],
          ["Demand-oriented", ["perceived value", "price differentiation", "psychological prices"]]
        ]
      },
      {
        type: "compare",
        cap: "Two opposite ways to price a new product.",
        cols: ["", "Skimming", "Penetration"],
        rows: [
          ["Start", "High, then step down", "Low, to win share fast"],
          ["Fits when", "The product is unique and demand is inelastic", "Demand is elastic and volume lowers cost"]
        ]
      }
    ],
    "II-12": [
      {
        type: "tree",
        cap: "Five tools, one message. Sales promotion is the only one that says: buy now.",
        root: "Promotion mix",
        branches: [
          ["Advertising", ["paid, mass, builds image"]],
          ["Sales promotion", ["a short-term incentive to buy now"]],
          ["Public relations", ["earned attention, more credible"]],
          ["Personal selling", ["two-way, for complex products"]],
          ["Direct and digital", ["targeted and measurable"]]
        ]
      },
      {
        type: "compare",
        cap: "Push sells to the trade. Pull makes consumers ask for the product.",
        cols: ["", "Push", "Pull"],
        rows: [
          ["Aims at", "The trade", "The final consumer"],
          ["Tools", "Personal selling, trade promotion", "Advertising, consumer promotion"],
          ["Effect", "The channel stocks and offers it", "Shoppers ask for it"]
        ]
      }
    ],
    "II-17": [
      {
        type: "chart",
        cap: "Each extra point of service costs more and earns less. Pick the level where the gap is widest.",
        x: "Service level", y: "Money",
        lines: [
          { pts: [[5, 8], [30, 14], [55, 26], [75, 48], [90, 78], [96, 96]], smooth: true, tone: "b", label: "Cost", labelAt: [62, 14] },
          { pts: [[5, 18], [30, 50], [55, 68], [75, 76], [96, 80]], smooth: true, tone: "a", label: "Revenue", labelAt: [10, 60] }
        ],
        vlines: [{ x: 55, label: "Best level" }]
      },
      {
        type: "formula",
        cap: "The total cost concept: judge the sum, never one part alone. Cheap slow transport means more stock.",
        parts: [
          ["Total logistics cost"], "=", ["Transport"], "+", ["Warehousing"], "+", ["Inventory"],
          "+", ["Order processing"], "+", ["Lost sales"]
        ]
      }
    ],
    "I-08": [
      {
        type: "formula", draw: true,
        cap: "The one identity of accounting. Every entry keeps it true, which is why the books use double entry.",
        parts: [["Assets", "what the firm has"], "=", ["Equity", "the owners' money"], "+", ["Liabilities", "other people's money"]]
      },
      {
        type: "tree",
        cap: "The annual report. The cash-flow statement sits inside the notes, and a business report stands beside it.",
        root: "Annual report",
        branches: [
          ["Balance sheet", ["assets against equity and liabilities", "on one day"]],
          ["Profit and loss account", ["income and expenses", "of the whole year"]],
          ["Notes", ["explanations", "the cash-flow statement"]]
        ]
      },
      {
        type: "flow",
        cap: "The profit and loss account from top to bottom. Income counts when it is earned, not when cash arrives.",
        steps: [
          ["Sales revenue"],
          ["Operating result", "after material, staff, depreciation and other costs"],
          ["Profit before tax", "after the result of financial transactions"],
          ["Profit after tax"]
        ]
      }
    ],
    "I-09": [
      {
        type: "tree",
        cap: "The purpose decides the group, not the object: a car is stock for a dealer and a fixed asset for a taxi firm.",
        root: "Assets",
        branches: [
          ["Fixed assets", ["Intangible: rights, software, goodwill", "Tangible: land, buildings, machines", "Financial investments"]],
          ["Current assets", ["Inventories", "Receivables", "Securities", "Cash"]]
        ]
      },
      {
        type: "formula",
        cap: "Enough to pay on time, but no idle money. A profitable firm can still fail for lack of liquidity.",
        parts: [["Net working capital"], "=", ["Current assets"], "−", ["Current liabilities"]]
      },
      {
        type: "chart",
        cap: "Two ways to spread a machine's cost over its life. Land gets no planned depreciation.",
        x: "Years of use", y: "Book value",
        lines: [
          { pts: [[0, 90], [100, 10]], tone: "a", label: "Straight-line", labelAt: [56, 52] },
          { pts: [[0, 90], [20, 55], [40, 35], [60, 23], [80, 15], [100, 10]], smooth: true, tone: "c", label: "Degressive", labelAt: [6, 26] }
        ]
      }
    ],
    "I-10": [
      {
        type: "flow",
        cap: "One ladder from revenue down to what is left for the owners. Each step removes one kind of cost.",
        steps: [
          ["Revenue"],
          ["Contribution margin", "after variable costs"],
          ["EBITDA", "after fixed costs other than depreciation"],
          ["EBIT", "after depreciation"],
          ["Net income", "after interest and tax"]
        ]
      },
      {
        type: "tree",
        cap: "Three answers to: what is this company worth? The purpose of the valuation picks the method.",
        root: "Company value",
        branches: [
          ["Asset-based", ["book value", "replacement value", "liquidation value"]],
          ["Income-based", ["discounted cash flow", "capitalised earnings"]],
          ["Market-based", ["price to earnings", "value to EBITDA"]]
        ]
      },
      {
        type: "formula",
        cap: "Return on assets: how much profit each unit of assets earns.",
        parts: [["ROA"], "=", ["Net income"], "÷", ["Total assets"]]
      }
    ],
    "II-13": [
      {
        type: "formula", draw: true,
        cap: "Discounting. Turn it around for compounding: future value = present value × (1 + r) to the power n.",
        parts: [
          ["Present value"], "=", ["Future value"], "÷",
          ["(1 + r) to the power n", "r is the discount rate, n the number of years"]
        ]
      },
      {
        type: "chart",
        cap: "The higher the discount rate, the lower the NPV. Where the curve crosses zero is the IRR.",
        x: "Discount rate", y: "NPV",
        lines: [
          { pts: [[5, 90], [25, 65], [45, 48], [60, 40], [80, 30], [95, 25]], smooth: true, tone: "a", label: "NPV", labelAt: [30, 70] },
          { pts: [[0, 40], [100, 40]], tone: "mute", dash: true, label: "NPV = 0", labelAt: [4, 32] }
        ],
        dots: [{ at: [60, 40], n: 1 }],
        key: ["Internal rate of return. Accept the project when your required rate lies to the left of it."]
      },
      {
        type: "compare",
        cap: "Static methods are quick and blind to timing. Dynamic methods discount.",
        cols: ["Static: no time value", "Dynamic: discounted"],
        rows: [
          ["Payback period", "Net present value: accept above zero"],
          ["Average rate of return", "Internal rate of return: accept above the required rate"],
          ["", "Profitability index: accept above one"]
        ]
      }
    ],
    "I-06": [
      {
        type: "chart",
        cap: "A long right tail pulls the mean above the median and the median above the mode, as with incomes.",
        x: "Value", y: "Frequency",
        lines: [
          { pts: [[2, 3], [14, 30], [24, 70], [32, 86], [42, 70], [55, 42], [70, 22], [85, 10], [98, 4]], smooth: true, tone: "a" }
        ],
        vlines: [{ x: 32, n: 1 }, { x: 41, n: 2 }, { x: 50, n: 3 }],
        key: ["Mode: the most frequent value", "Median: the middle value", "Mean: pulled toward the long tail"]
      },
      {
        type: "chart",
        cap: "A time series is trend plus seasonal, cyclical and random parts. A forecast extends the trend.",
        x: "Time", y: "Value",
        lines: [
          { pts: [[8, 30], [18, 42], [28, 35], [38, 50], [48, 46], [58, 60], [68, 55], [78, 70], [88, 66]], tone: "b", label: "Data", labelAt: [20, 22] },
          { pts: [[8, 32], [88, 68]], tone: "a", label: "Trend", labelAt: [40, 62] },
          { pts: [[88, 68], [100, 73.4]], tone: "a", dash: true, label: "Forecast", labelAt: [72, 84] }
        ]
      },
      {
        type: "tree",
        cap: "Four questions to ask of any set of numbers.",
        root: "Describing the data",
        branches: [
          ["Centre", ["mean", "median", "mode"]],
          ["Spread", ["range", "variance", "standard deviation"]],
          ["Shape", ["skewness"]],
          ["Over time", ["ratios", "moving average", "trend"]]
        ]
      }
    ],
    "I-19": [
      {
        type: "matrix", draw: true,
        cap: "SWOT sorts facts by two questions: is it inside or outside the firm, and does it help or hurt?",
        x: ["Effect", "Helps", "Hurts"], y: ["Source", "Inside the firm", "Outside"],
        cells: [
          ["Strengths", "what we do better than rivals"],
          ["Weaknesses", "where rivals beat us"],
          ["Opportunities", "trends we can use"],
          ["Threats", "trends that can hurt us"]
        ]
      },
      {
        type: "matrix",
        cap: "A list is not a strategy. Pair the quadrants to get one.",
        x: ["Outside", "Opportunities", "Threats"], y: ["Inside", "Strengths", "Weaknesses"],
        cells: [["Attack and grow"], ["Use strengths to blunt threats"], ["Fix the weakness to seize the chance"], ["Defend, cut back or withdraw"]]
      },
      {
        type: "compare",
        cap: "Where the four boxes get their content.",
        cols: ["Analysis", "Looks at", "Feeds"],
        rows: [
          ["PESTEL", "The macro-environment", "Opportunities and threats"],
          ["Five forces", "The industry", "Opportunities and threats"],
          ["Resources and value chain", "Inside the firm", "Strengths and weaknesses"],
          ["Functional audit", "Marketing, production, finance, people", "Strengths and weaknesses"]
        ]
      }
    ],
    "II-07": [
      {
        type: "layers", shape: "pyramid", draw: true,
        cap: "Three levels of strategy. Direction flows down and information flows up.",
        rows: [
          ["Corporate", "which businesses should we be in?"],
          ["Business", "how do we compete in this market?"],
          ["Functional", "how do marketing, production, HR and finance support it?"]
        ]
      },
      {
        type: "compare",
        cap: "Strategy without operations stays a dream. Operations without strategy drifts.",
        cols: ["", "Strategic", "Operational"],
        rows: [
          ["Horizon", "Long term", "Short term"],
          ["Scope", "The whole organisation", "Units"],
          ["Looks", "Outward", "Inward"],
          ["Asks", "Are we doing the right things?", "Are we doing things right?"],
          ["Done by", "Top management", "Middle and lower management"]
        ]
      }
    ],
    "II-08": [
      {
        type: "flow",
        cap: "Strategy development in order. Options are judged by suitability, feasibility and acceptability.",
        steps: [
          ["Mission, vision, values"], ["External analysis"], ["Internal analysis"], ["SWOT summary"],
          ["Objectives"], ["Options"], ["Choice"], ["Implementation"], ["Control and feedback"]
        ]
      },
      {
        type: "forces", draw: true,
        cap: "Porter's five forces: how hard is it to earn profit in this industry, and why?",
        center: "Rivalry among existing firms",
        around: {
          top: ["Threat of new entrants"],
          right: ["Bargaining power of buyers"],
          bottom: ["Threat of substitutes"],
          left: ["Bargaining power of suppliers"]
        }
      },
      {
        type: "compare", head: true,
        cap: "Each tool answers one question.",
        cols: ["Tool", "The question it answers"],
        rows: [
          ["PEST", "Which large trends will change our market?"],
          ["Five forces", "How hard is profit in this industry?"],
          ["Resource analysis", "What do we have that others cannot copy?"],
          ["Value chain", "In which activities are we better or cheaper?"],
          ["Portfolio (BCG, GE)", "Where should the money go across our businesses?"]
        ]
      }
    ],
    "II-09": [
      {
        type: "matrix", draw: true,
        cap: "Ansoff's four growth paths. Risk rises as you move away from what you know.",
        x: ["Products", "Existing", "New"], y: ["Markets", "Existing", "New"],
        cells: [["Market penetration"], ["Product development"], ["Market development"], ["Diversification"]]
      },
      {
        type: "matrix",
        cap: "Porter's generic strategies. A firm that chooses none is stuck in the middle.",
        x: ["Advantage", "Low cost", "Uniqueness"], y: ["Scope", "Whole market", "Narrow segment"],
        cells: [["Cost leadership"], ["Differentiation"], ["Focus", "on cost"], ["Focus", "on uniqueness"]]
      },
      {
        type: "flow", draw: true,
        cap: "The strategy map of the Balanced Scorecard: one cause-and-effect chain from skilled people to financial results.",
        steps: [
          ["Learning and growth", "skilled people"],
          ["Internal processes", "better processes"],
          ["Customer", "satisfied customers"],
          ["Financial", "financial results"]
        ]
      }
    ],
    "II-05": [
      {
        type: "compare",
        cap: "Each chapter answers one reader's question. Banks look for repayment, investors for return and the team.",
        cols: ["Chapter", "What it shows", "Read most by"],
        rows: [
          ["Executive summary", "The whole plan in a page or two", "Everyone"],
          ["Company", "History, legal form, owners, mission", "Banks, investors, partners"],
          ["Product and market", "Benefits, uniqueness, market size, competitors", "Investors, management"],
          ["Marketing and operations", "Target market, four Ps, forecast, capacity", "Investors, sales partners, suppliers"],
          ["Management", "The team and the structure", "Investors"],
          ["Financial plan", "Capital need, profit, cash flow, break-even", "Banks, investors, owners"],
          ["Risk", "The main risks and how they are handled", "Banks, investors"]
        ]
      },
      {
        type: "flow",
        cap: "Strategy says what and why. The business plan says how, who, when and how much.",
        steps: [
          ["Strategy", "the long-term direction"],
          ["Business plan", "detailed and in numbers"],
          ["Action", "budgets and tasks"]
        ]
      }
    ],
    "II-06": [
      {
        type: "matrix", draw: true,
        cap: "The risk matrix. The answer to a risk depends on how likely it is and how hard it would hit.",
        x: ["Impact", "Small", "Large"], y: ["Probability", "High", "Low"],
        cells: [
          ["Reduce", "tighten the process"],
          ["Avoid", "change the plan"],
          ["Accept", "and monitor"],
          ["Transfer", "insure it or contract it away"]
        ]
      },
      {
        type: "flow", loop: true,
        cap: "Risk analysis is a loop. It tests the assumptions of every chapter through the financial plan.",
        steps: [
          ["Identify the risks"], ["Assess probability and impact"], ["Rank them in the matrix"],
          ["Choose a response"], ["Monitor"]
        ]
      },
      {
        type: "compare", head: true,
        cap: "Three quantitative tests of the financial plan.",
        cols: ["Method", "What it does"],
        rows: [
          ["Sensitivity analysis", "Changes one variable to see which hurts most"],
          ["Scenario analysis", "Builds optimistic, realistic and pessimistic cases"],
          ["Break-even analysis", "Gives the margin of safety"]
        ]
      }
    ],
    "II-14": [
      {
        type: "flow",
        cap: "The entrepreneurial process. Uncertainty is highest at the start, and each stage needs a different skill.",
        steps: [
          ["Opportunity", "find and evaluate it: creativity"],
          ["Business plan", "concept and model: analysis"],
          ["Resources", "money, people, partners"],
          ["Managing the enterprise", "launch, grow, harvest: leadership"]
        ]
      },
      {
        type: "forces", draw: true,
        cap: "Porter's diamond: four conditions at home that reinforce each other. Government and chance act from outside.",
        center: "National advantage",
        around: {
          top: ["Firm strategy, structure and rivalry"],
          right: ["Demand conditions", "demanding home customers"],
          bottom: ["Related and supporting industries"],
          left: ["Factor conditions", "skilled labour, infrastructure"]
        }
      }
    ],
    "II-15": [
      {
        type: "chart", draw: true,
        cap: "Greiner's growth model. Each calm climb ends in a crisis, and the answer to it starts the next climb.",
        x: "Age of the firm", y: "Size",
        lines: [
          { pts: [[4, 6], [20, 22], [23, 18], [39, 38], [42, 34], [58, 54], [61, 50], [77, 70], [80, 66], [96, 88]], tone: "a" }
        ],
        spans: [
          { x0: 0, x1: 22, label: "1" }, { x0: 22, x1: 41, label: "2" }, { x0: 41, x1: 60, label: "3" },
          { x0: 60, x1: 79, label: "4" }, { x0: 79, x1: 100, label: "5" }
        ],
        notes: [{ at: [52, 16], text: "climb = evolution" }, { at: [52, 7], text: "drop = revolution" }],
        key: [
          "Creativity, then a crisis of leadership",
          "Direction, then a crisis of autonomy",
          "Delegation, then a crisis of control",
          "Coordination, then a crisis of red tape",
          "Collaboration, then a crisis Greiner left open"
        ]
      },
      {
        type: "flow",
        cap: "Adizes sees the same life as a rise to prime and a slide into bureaucracy.",
        steps: [
          ["Courtship"], ["Infancy"], ["Go-go"], ["Adolescence"], ["Prime"],
          ["Stability"], ["Aristocracy"], ["Early bureaucracy"], ["Bureaucracy"], ["Death"]
        ]
      }
    ]
  });
})(typeof window !== "undefined" ? window : globalThis);
