/* Act V: the business chooses its future. Rooms 9 and 10. */
(function (root) {
  "use strict";
  var DATA = root.ZV_DATA;

  DATA.items = DATA.items.concat([
    {
      id: "I-19", code: "I/19.", part: "A", room: 9,
      title: "Environmental analysis, diagnostics and SWOT",
      q: "Describe the main methods of environmental analysis and business diagnostics and their relationship with the SWOT matrix, and how to interpret and use the results of SWOT analysis in business operations.",
      root: "Before choosing a direction a firm must answer two questions: what is happening out there that I cannot control, and what am I actually good at? SWOT is only the summary sheet. Outside analysis fills in opportunities and threats, inside analysis fills in strengths and weaknesses, and the value comes from combining them into actions.",
      say: [
        ["External analysis", "The macro-environment is scanned with PEST or PESTEL: political, economic, social, technological, environmental and legal factors. The industry is analysed with Porter's five forces, competitor analysis and stakeholder analysis. Scenarios cover different futures."],
        ["Internal diagnostics", "Resource and capability analysis, value-chain analysis, a functional audit of marketing, production, finance and HR, financial ratios for liquidity, profitability and efficiency, portfolio analysis and benchmarking."],
        ["Link to SWOT", "External analysis yields opportunities and threats, which the firm cannot control. Internal analysis yields strengths and weaknesses, which it can. SWOT puts the four lists in one matrix."],
        ["Rules for a good SWOT", "Be specific, judge strengths against competitors, use facts, and rank the items instead of listing everything."],
        ["From list to strategy", "Pair the quadrants. Strength with opportunity: attack and grow. Weakness with opportunity: fix the weakness to seize the chance. Strength with threat: use the strength to blunt the threat, often by diversifying. Weakness with threat: defend, cut back or withdraw."],
        ["Use in operations", "The result feeds objectives, the choice of strategy, action plans, the business plan, the marketing plan and risk management. It must be updated regularly."],
        ["Limits", "It is a snapshot, it is subjective, and it does not produce a strategy by itself."]
      ],
      eg: "A small bakery. Strengths: loyal locals and artisan recipes. Weakness: no online presence. Opportunity: demand for gluten-free bread. Threat: a discount chain opening nearby. So launch a gluten-free line for the loyal customers, and do not compete on price.",
      ask: [
        ["Is a new competitor a weakness or a threat?", "A threat, because it is external. A weakness is internal, such as high costs."],
        ["What do you do after filling in the matrix?", "Pair the quadrants to generate strategic options, then choose among them."]
      ],
      links: ["II-08", "II-07", "II-09", "II-05", "I-17"]
    },
    {
      id: "II-07", code: "II/07.", part: "B", room: 9,
      title: "Strategy, strategic management and strategic levels",
      q: "Interpret the terms strategy, strategic management, strategic planning. Describe the relationship and characteristics of the strategic levels within a company. Compare strategic and operational management.",
      root: "Resources are limited and the future is uncertain, so a firm cannot do everything. Strategy is the long-term pattern of choices about where to compete and how to win. Operations means doing things right today. Strategy makes sure they are the right things for tomorrow.",
      say: [
        ["Strategy", "The long-term direction and scope of an organisation, which matches its resources to a changing environment in order to gain advantage and meet stakeholders' expectations. Porter adds that strategy means being different, which includes choosing what not to do."],
        ["Strategic planning", "The formal, periodic process of analysing the environment, setting long-term goals and writing the plan. It is the thinking part."],
        ["Strategic management", "The continuous process of analysis, formulation, implementation and control. It includes planning, but also putting the plan into practice through structure, culture and leadership, and adapting it."],
        ["Corporate level", "Which businesses and industries should we be in? It covers the portfolio, diversification, acquisitions and the allocation of resources between units."],
        ["Business and functional level", "Business level: how do we compete in this market, by cost, by differentiation or by focus? Functional level: how do marketing, production, HR and finance support that? The levels must be consistent. Direction flows down and information flows up."],
        ["Strategic or operational", "Strategic management is long-term, concerns the whole organisation, looks outward and asks about effectiveness: doing the right things. It is complex, uncertain and the work of top management. Operational management is short-term, concerns units, looks inward and asks about efficiency: doing things right. It is routine and done by middle and lower management."],
        ["They need each other", "Strategy without operations stays a dream. Operations without strategy drifts."]
      ],
      eg: "IKEA. Corporate level: which countries and store formats. Business level: stylish furniture at low cost through flat packs and self-service. Functional level: design to a target price, global sourcing, catalogue marketing.",
      ask: [
        ["Is strategy always planned?", "No. Mintzberg showed that the realised strategy is partly deliberate and partly emergent, formed by learning along the way."],
        ["Can a firm be operationally excellent and still fail?", "Yes, if it is efficient at the wrong thing, as Kodak was with film."]
      ],
      links: ["I-17", "II-08", "II-09", "I-19", "II-01"]
    },
    {
      id: "II-08", code: "II/08.", part: "B", room: 9,
      title: "Strategy development and analysis tools",
      q: "Describe the steps to develop the strategy. Describe the analysis methods that can be used in strategic planning (PEST, Porter's 5 forces model, resource analysis, value chain analysis, portfolio analysis models).",
      root: "A strategy is built like a diagnosis: where do we want to be, where are we now, what could we do, what will we do, and is it working. Each analysis tool answers exactly one question.",
      say: [
        ["Steps", "Mission, vision and values. External analysis. Internal analysis. A SWOT summary. Strategic objectives. Strategic options. Evaluation and choice by suitability, feasibility and acceptability. Implementation through action plans, budgets and structure. Control and feedback."],
        ["PEST", "Which large trends will change our market? Political, economic, social and technological factors, often extended with environmental and legal ones. The factors are shared by all firms, but their impact differs by industry and firm."],
        ["Porter's five forces", "How hard is it to earn profit in this industry, and why? The threat of new entrants, the bargaining power of suppliers, the bargaining power of buyers, the threat of substitutes and the rivalry among existing firms."],
        ["Resource analysis", "What do we have that others cannot easily copy? Tangible, intangible and human resources and the capabilities built on them. A resource gives lasting advantage if it is valuable, rare, hard to imitate and well organised."],
        ["Value-chain analysis", "In which activities are we better or cheaper? Porter splits the firm into five primary activities (inbound logistics, operations, outbound logistics, marketing and sales, service) and four support activities (firm infrastructure, human resource management, technology development, procurement). This shows where value is created, where cost arises and what could be outsourced."],
        ["Portfolio models", "Where should the money go across our businesses? The BCG matrix uses market growth and relative market share. Its four cells are stars, cash cows, question marks and dogs: cash cows fund the stars and the best question marks, dogs are harvested or sold. The GE-McKinsey matrix uses industry attractiveness and business strength in nine cells. Both end in invest, hold, harvest or divest."]
      ],
      eg: "Five forces for airlines: fierce rivalry, powerful suppliers of aircraft and airports, price-sensitive buyers, substitutes such as rail and video calls, and low-cost entrants. The result is low profitability.",
      ask: [
        ["PEST or five forces?", "PEST covers the macro-environment, shared by all industries. The five forces cover one specific industry."],
        ["What makes a resource a lasting advantage?", "It is valuable, rare and hard to imitate, and the firm is organised to use it."]
      ],
      links: ["I-19", "II-07", "II-09", "I-16", "II-10", "II-14"]
    },
    {
      id: "II-09", code: "II/09.", part: "B", room: 9,
      title: "Strategy types, implementation and the Balanced Scorecard",
      q: "Describe the basic types of strategy and the role of strategic actions. Describe the conditions for successful strategy implementation. Introduce the Balanced Scorecard system with its associated strategy map.",
      root: "There are only a few ways to win: be cheaper, be different, or be one of these for a narrow group. And only a few ways to grow: sell more of the same, or go to new products or new markets. A strategy that stays on paper is worthless, so it needs actions, a fitting organisation and measures that make it everyone's daily work.",
      say: [
        ["By direction", "Growth, stability, or retrenchment through turnaround, divestment or liquidation."],
        ["Growth paths", "Ansoff's matrix: market penetration, market development, product development and diversification. Growth can also come by integration, horizontal or vertical, and by acquisitions or alliances."],
        ["Competitive strategies", "Porter's three generic strategies: cost leadership, differentiation and focus on a narrow segment. A firm that chooses none is stuck in the middle."],
        ["Strategic actions", "The concrete programmes that carry the strategy: an investment, a new product, a market entry, an acquisition, a restructuring. Each has an owner, a deadline and a budget, and together they bridge goals and daily operations."],
        ["Conditions for implementation", "A clear and communicated strategy, committed leaders, a structure that fits, enough resources, a supporting culture, able and motivated people with matching incentives, and systems for information and control. McKinsey's 7S model lists strategy, structure, systems, shared values, style, staff and skills."],
        ["Balanced Scorecard", "Kaplan and Norton's system translates strategy into objectives, measures, targets and initiatives in four perspectives: financial, customer, internal processes, and learning and growth. It balances financial with non-financial measures and past results with future drivers."],
        ["Strategy map", "A one-page picture of the cause-and-effect chain between the four perspectives: skilled people improve processes, better processes satisfy customers, and satisfied customers bring financial results."]
      ],
      eg: "A low-cost airline. Learning: train the ground crews. Process: a 25-minute turnaround. Customer: the lowest fares and punctual flights. Financial: more flights per aircraft and a higher return on assets.",
      ask: [
        ["Why are financial measures alone not enough?", "They are lagging indicators. They show past results, not the drivers of future performance."],
        ["Why do strategies fail in implementation?", "Staff do not understand them, budgets and incentives are not linked to them, the structure or culture resists, and nobody follows up."]
      ],
      links: ["II-07", "II-08", "I-18", "II-01", "I-10", "I-15"]
    },
    {
      id: "II-05", code: "II/05.", part: "B", room: 10,
      title: "The business plan and its readers",
      q: "Define the concept of business plan and its relationship with strategy. What information does each chapter of the business plan provide to which stakeholders?",
      root: "Anyone who puts money or work into a business wants to know one thing first: will this work, and what do I get? A business plan is the strategy translated into concrete actions and numbers for a specific reader. It turns a vision into a promise that can be tested.",
      say: [
        ["Concept", "A written document that describes the business, its goals, its market, the way the goals will be reached and the financial results expected, usually for three to five years. Inside the firm it is a tool for planning and control. Outside it is used to raise money and win partners."],
        ["Relation to strategy", "Strategy sets the long-term direction: what and why. The business plan makes it operational: how, who, when and how much. It is shorter-term, more detailed and quantified, and writing it can show that the strategy is not feasible."],
        ["Summary and company", "The executive summary gives the whole plan in a page or two for every reader. Investors and banks use it to decide whether to read on. The company description gives history, legal form, owners, mission and goals for banks, investors and partners."],
        ["Product and market", "The product chapter shows benefits, uniqueness and protection for investors and customers. The industry and market analysis shows size, trends, segments, competitors and a SWOT for investors and management."],
        ["Marketing and operations", "The marketing plan gives the target market, positioning, the four Ps and the sales forecast for investors and sales partners. The operational plan gives location, technology, capacity and suppliers for management, suppliers and authorities."],
        ["Management and organisation", "The team, the structure and the staffing plan. Investors read this closely, because they bet on the people as much as on the idea."],
        ["Financial plan and risk", "Capital need and sources, projected profit and loss, balance sheet, cash flow and break-even. Banks look for repayment capacity, investors for return, owners for profit. The risk chapter shows the main risks and how they are handled."]
      ],
      eg: "A bank reads the cash-flow plan and the collateral first: can the loan be repaid? A venture investor reads the team and the market size first: can this grow tenfold?",
      ask: [
        ["Why write a plan if reality will differ?", "Writing it forces thinking, exposes the assumptions and risks, and gives a baseline to measure against and correct."],
        ["Strategy and business plan in one sentence?", "Strategy chooses the direction. The business plan shows the route, the vehicle and the fuel budget."]
      ],
      links: ["II-06", "II-07", "I-17", "II-13", "I-19", "II-14"]
    },
    {
      id: "II-06", code: "II/06.", part: "B", room: 10,
      title: "Risk analysis in the business plan",
      q: "Interpret the role, components and methods of risk analysis in the business plan, and the relationship of risk analysis to each chapter of the business plan. Describe the relationship between the financial plan and risk analysis.",
      root: "A plan is a set of assumptions about the future, and the future can differ. Risk is how likely a deviation is, times how much it would hurt. Risk analysis asks of every assumption 'what if this is wrong?' and turns the answer into money, which is why it ends up in the financial plan.",
      say: [
        ["Role", "It shows that the plan is realistic and that management knows its threats. It builds credibility with banks and investors, prepares mitigation and contingency plans, and supports the decision to go ahead or not."],
        ["Components", "Identify the risks, assess probability and impact, rank them in a risk matrix, choose a response (avoid, reduce, transfer by insurance or contract, or accept) and monitor."],
        ["Types of risk", "Market risk in demand, price and competitors. Operational risk in production, suppliers and quality. Financial risk in liquidity, interest and exchange rates. People risk in key staff. Legal, political and natural risks."],
        ["Qualitative methods", "Checklists, brainstorming, expert judgement, SWOT and the probability-impact matrix."],
        ["Quantitative methods", "Sensitivity analysis changes one variable to see which hurts most. Scenario analysis builds optimistic, realistic and pessimistic cases. Break-even analysis gives the margin of safety. Decision trees, expected values and Monte Carlo simulation work with probabilities."],
        ["Link to each chapter", "Each chapter's assumptions are a source of risk. Marketing: demand, price, competitor reaction. Operations: supply, capacity, technology, quality. Organisation: key people and skills. Product: development and obsolescence. Finance: liquidity, interest and exchange rates."],
        ["Link to the financial plan", "The financial plan puts numbers on the assumptions. Risk analysis tests those numbers through the sensitivity of profit, cash flow and NPV and through scenarios. The results flow back as reserves, a liquidity buffer, insurance cost, a different financing mix or a higher discount rate."]
      ],
      eg: "If a 10% fall in price turns NPV negative while a 10% rise in wages does not, price is the critical variable. Secure it with long-term contracts.",
      ask: [
        ["Sensitivity or scenario analysis?", "Sensitivity analysis changes one variable at a time. Scenario analysis changes several together in a consistent story."],
        ["Can risk be eliminated?", "No. It can be reduced, transferred or consciously accepted. Return is the reward for bearing it."]
      ],
      links: ["II-05", "II-13", "II-19", "I-06", "II-16"]
    },
    {
      id: "II-14", code: "II/14.", part: "B", room: 10,
      title: "Entrepreneurial process, competitiveness and Porter's diamond",
      q: "Describe the entrepreneurial process and the main features of each stage of the entrepreneurial process. What factors determine the competitiveness of an enterprise. Describe the Porter's diamond model and how it can be used.",
      root: "An entrepreneur sees a gap between what people need and what exists, and takes the risk of combining resources to close it. Whether the firm then wins depends partly on itself and partly on the soil it grows in, which is what Porter's diamond describes.",
      say: [
        ["Entrepreneurship", "Recognising and exploiting an opportunity by creating something new of value, bearing the risk and receiving the reward. Schumpeter stressed innovation and creative destruction."],
        ["Stage 1: opportunity", "Identify and evaluate the opportunity: a real need, the size of the market, the window of time, and risk against return. Uncertainty is highest here, and the key skills are creativity and alertness."],
        ["Stage 2: business plan", "Develop the concept, the business model and the plan. The key skill is analysis."],
        ["Stage 3: resources", "Work out what is needed and acquire it: own money, family, banks, investors, grants, people and assets, without giving away too much control. The key skill is negotiation."],
        ["Stage 4: managing the enterprise", "Launch, build structure and control systems, manage growth, and in the end harvest or exit. The key skills are management and leadership."],
        ["Competitiveness of a firm", "The ability to sell at a profit, lastingly, against rivals. Inside factors: cost and productivity, quality, innovation, technology, people, management, brand and finance. Outside factors: demand, industry structure, infrastructure, regulation and tax, access to finance, the labour market and the exchange rate."],
        ["Porter's diamond", "It explains why certain industries in certain countries are world-class. Four determinants reinforce each other: factor conditions such as skilled labour and infrastructure, demanding home customers, strong related and supporting industries, and firm strategy, structure and rivalry. Government and chance act from outside."],
        ["Use", "To explain national or regional advantage, to choose a location for investment, to design cluster policy, and for a firm to judge its home base."]
      ],
      eg: "German cars and Italian fashion: demanding home buyers, world-class suppliers nearby, fierce local rivals and specialised schools.",
      ask: [
        ["Why is domestic rivalry good?", "It forces firms to innovate and cut costs, which prepares them for global competition."],
        ["What is the criticism of the diamond?", "It looks only at the home country, which understates multinationals and small open economies."]
      ],
      links: ["II-05", "II-15", "II-20", "II-08"]
    },
    {
      id: "II-15", code: "II/15.", part: "B", room: 10,
      title: "Business life cycles, crises and decline",
      q: "Identify the typical life cycles of business development and decline and the associated crises and the main characteristics of each cycle. Interpret the concepts of evolutionary and revolutionary stages in the life cycle of a business.",
      root: "What makes a firm succeed at one size makes it fail at the next: the solution of each stage becomes the cause of the next crisis. So growth is not a smooth line but calm stretches (evolution) broken by crises that force a change of management (revolution).",
      say: [
        ["Life-cycle idea", "Like living things, firms pass through start-up, growth, maturity and decline or renewal. Each stage has its typical problems, structure and leadership style."],
        ["Greiner, phases 1 and 2", "Growth through creativity ends in a crisis of leadership: the founder is overloaded and professional management is needed. Growth through direction ends in a crisis of autonomy: the centralised structure stifles lower managers."],
        ["Greiner, phases 3 to 5", "Growth through delegation ends in a crisis of control: the units go their own way. Growth through coordination ends in a crisis of red tape: bureaucracy. Growth through collaboration uses teams and a matrix. Greiner left its crisis open: perhaps staff worn out by constant teamwork, or no room left to grow from inside. The second leads to a later sixth phase: growth through alliances."],
        ["Evolution and revolution", "Evolution is a long, calm period of growth with one dominant management style and small adjustments. Revolution is a period of turmoil in which the old practices stop working and structure and style must change. Each phase is the result of the one before and the cause of the next."],
        ["Adizes", "Growing stages: courtship, infancy, go-go, adolescence and prime. Ageing stages: stability, aristocracy, early bureaucracy, bureaucracy and death. Typical diseases are the founder's trap and premature ageing."],
        ["Decline", "The causes are internal, such as weak management, poor financial control, over-expansion and lost innovation, or external, such as the market, technology and recession. A strategic crisis becomes a profit crisis, then a liquidity crisis, then insolvency."],
        ["Responses", "Turnaround by cutting back, restructuring and new management, or exit by sale or liquidation."]
      ],
      eg: "A start-up of ten run by a brilliant founder grows to sixty. Decisions queue at the founder's desk and orders run late: a crisis of leadership. The answer is to hire managers and build functions.",
      ask: [
        ["Can a firm skip a crisis?", "It can see the crisis coming and soften it, but it cannot avoid changing its management practice as it grows."],
        ["Why do successful firms decline?", "Success breeds rigidity and complacency, and they stop sensing change."]
      ],
      links: ["I-18", "II-01", "II-10", "II-16", "II-14"]
    }
  ]);
})(typeof window !== "undefined" ? window : globalThis);
