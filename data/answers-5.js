/* The short answer for the cards of act V: for each point of the skeleton, the note to write on the
   exam paper and the line to say out loud, then one example. `points` follows the card's `say` list.
   Each pair is [note, line]. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.answers = Object.assign({}, DATA.answers, {
    /* Room 9: strategy */
    "I-19": {
      points: [
        ["Outside: PEST(EL), Porter's five forces, competitors, scenarios.",
          "For the external environment, we scan the macro-environment with PEST or PESTEL. These are political, economic, social, technological, environmental and legal factors. We analyse the industry with Porter's five forces and competitor analysis."],
        ["Inside: resources, value chain, functional audit, ratios, benchmarking.",
          "For internal diagnostics, we use resource and capability analysis, value-chain analysis and a functional audit. We also use financial ratios, portfolio analysis and benchmarking."],
        ["Draw SWOT. Outside → opportunities, threats. Inside → strengths, weaknesses.",
          "External analysis gives opportunities and threats, which the firm cannot control. Internal analysis gives strengths and weaknesses, which it can control. SWOT puts the four lists in one matrix."],
        ["Good SWOT: specific, against rivals, facts, ranked.",
          "A good SWOT is specific and uses facts. We judge strengths against competitors, and we rank the items instead of listing everything."],
        ["Pair: S + O attack. W + O fix. S + T blunt the threat. W + T defend.",
          "Then we pair the quadrants. Strength with opportunity means attack and grow, and weakness with opportunity means fix the weakness. Strength with threat means use the strength to blunt the threat, and weakness with threat means defend or withdraw."],
        ["Use: objectives, strategy, action plans, business plan, risk. Update it.",
          "In operations, the result feeds objectives, the choice of strategy, action plans, the business plan, the marketing plan and risk management. It must be updated regularly."],
        ["Limits: a snapshot, subjective, not a strategy by itself.",
          "SWOT has limits. It is a snapshot, it is subjective, and it does not produce a strategy by itself."]
      ],
      example: ["Bakery: loyal locals (S) + gluten-free demand (O) → gluten-free line.",
        "For example, a small bakery has loyal locals but no online presence. There is demand for gluten-free bread, and a discount chain opens nearby. So it launches a gluten-free line for its loyal customers and does not compete on price."]
    },
    "II-07": {
      points: [
        ["Strategy: long-term direction and scope. Porter: being different.",
          "Strategy is the long-term direction and scope of an organisation. It matches the firm's resources to a changing environment, to gain advantage. Porter adds that strategy means being different, which includes choosing what not to do."],
        ["Strategic planning: the formal, periodic thinking part.",
          "Strategic planning is the formal, periodic process of analysing the environment, setting long-term goals and writing the plan. It is the thinking part."],
        ["Strategic management: analysis → formulation → implementation → control.",
          "Strategic management is the continuous process of analysis, formulation, implementation and control. It includes planning, but also putting the plan into practice and adapting it."],
        ["Draw 3 levels. Corporate: which businesses should we be in?",
          "There are three levels of strategy. The corporate level asks which businesses and industries we should be in. It covers the portfolio, diversification, acquisitions and the allocation of resources."],
        ["Business: how do we compete? Functional: how do the functions support it?",
          "The business level asks how we compete in this market: by cost, by differentiation or by focus. The functional level asks how marketing, production, HR and finance support that. Direction flows down, and information flows up."],
        ["Strategic: long-term, whole firm, right things. Operational: short-term, things right.",
          "Strategic management is long-term, concerns the whole organisation and asks about effectiveness: doing the right things. Operational management is short-term, concerns units and asks about efficiency: doing things right. Top management does the first, and middle and lower management do the second."],
        ["Strategy without operations: a dream. Operations without strategy: drift.",
          "They need each other. Strategy without operations stays a dream, and operations without strategy drifts."]
      ],
      example: ["IKEA: countries (corporate), low-cost flat packs (business), sourcing (functional).",
        "For example, at IKEA the corporate level chooses the countries and the store formats. The business level is stylish furniture at low cost, through flat packs and self-service. The functional level is design to a target price and global sourcing."]
    },
    "II-08": {
      points: [
        ["Mission → analysis → SWOT → objectives → options → choice → implement → control.",
          "Strategy development starts with mission, vision and values. Then come external and internal analysis, a SWOT summary, objectives and options. We choose an option by suitability, feasibility and acceptability, then implement it and control the results."],
        ["PEST: political, economic, social, technological (+ environmental, legal).",
          "PEST asks which large trends will change our market. It covers political, economic, social and technological factors, often with environmental and legal ones. All firms share the factors, but their impact differs by industry and firm."],
        ["Draw 5 forces: entrants, suppliers, buyers, substitutes, rivalry.",
          "Porter's five forces ask how hard it is to earn profit in an industry. The first three are the threat of new entrants, the bargaining power of suppliers and the bargaining power of buyers. The other two are the threat of substitutes and the rivalry among existing firms."],
        ["Resources: valuable, rare, hard to imitate, well organised.",
          "Resource analysis asks what we have that others cannot easily copy. It looks at tangible, intangible and human resources and the capabilities built on them. A resource gives lasting advantage if it is valuable, rare, hard to imitate and well organised."],
        ["Value chain: 5 primary + 4 support activities. Where is value created?",
          "Value-chain analysis asks in which activities we are better or cheaper. Porter splits the firm into five primary activities and four support activities. This shows where value is created, where cost arises and what could be outsourced."],
        ["Portfolio: BCG (growth, share) and GE-McKinsey (9 cells).",
          "Portfolio models ask where the money should go across our businesses. The BCG matrix uses market growth and relative market share, and the GE-McKinsey matrix uses industry attractiveness and business strength. Both end in invest, hold, harvest or divest."]
      ],
      example: ["Airlines: fierce rivalry, strong suppliers, price-sensitive buyers. Low profit.",
        "For example, airlines have fierce rivalry, powerful suppliers of aircraft and airports, and price-sensitive buyers. There are substitutes such as rail and video calls, and low-cost entrants. The result is low profitability."]
    },
    "II-09": {
      points: [
        ["Direction: growth, stability, retrenchment.",
          "By direction, the basic types are growth, stability and retrenchment. Retrenchment means turnaround, divestment or liquidation."],
        ["Draw Ansoff: penetration, market development, product development, diversification.",
          "Ansoff's matrix shows four growth paths: market penetration, market development, product development and diversification. Growth can also come by horizontal or vertical integration, and by acquisitions or alliances."],
        ["Porter: cost leadership, differentiation, focus. Or stuck in the middle.",
          "Porter's three generic strategies are cost leadership, differentiation and focus on a narrow segment. A firm that chooses none is stuck in the middle."],
        ["Actions: concrete programmes with an owner, a deadline, a budget.",
          "Strategic actions are the concrete programmes that carry the strategy, like an investment, a new product or a market entry. Each has an owner, a deadline and a budget. Together, they bridge goals and daily operations."],
        ["Conditions: clear strategy, leaders, structure, resources, culture, people. 7S.",
          "Successful implementation needs a clear and communicated strategy, committed leaders and a structure that fits. It also needs enough resources, a supporting culture, motivated people and control systems. McKinsey's 7S model lists strategy, structure, systems, shared values, style, staff and skills."],
        ["BSC (Kaplan, Norton): financial, customer, internal processes, learning and growth.",
          "The Balanced Scorecard of Kaplan and Norton translates strategy into objectives, measures, targets and initiatives. It has four perspectives: financial, customer, internal processes, and learning and growth. It balances financial with non-financial measures."],
        ["Draw the map: people → processes → customers → financial results.",
          "The strategy map is a one-page picture of the cause-and-effect chain between the four perspectives. Skilled people improve processes, better processes satisfy customers, and satisfied customers bring financial results."]
      ],
      example: ["Low-cost airline: trained crews → 25-minute turnaround → low fares → more flights.",
        "For example, a low-cost airline trains its ground crews. That gives a 25-minute turnaround, so customers get the lowest fares and punctual flights. The financial result is more flights per aircraft and a higher return on assets."]
    },

    /* Room 10: plan, risk, growth, decline */
    "II-05": {
      points: [
        ["Business plan: written, 3 to 5 years. Inside: planning. Outside: raise money.",
          "A business plan is a written document that describes the business, its goals, its market and the expected financial results. It usually covers three to five years. Inside the firm it is a tool for planning and control, and outside it raises money and wins partners."],
        ["Strategy: what and why. Plan: how, who, when, how much.",
          "Strategy sets the long-term direction: what and why. The business plan makes it operational: how, who, when and how much. It is shorter-term, more detailed and quantified."],
        ["Executive summary: all readers. Company description: banks, investors.",
          "The executive summary gives the whole plan in a page or two, for every reader. The company description gives history, legal form, owners and mission, for banks, investors and partners."],
        ["Product: investors, customers. Market analysis: investors, management.",
          "The product chapter shows benefits, uniqueness and protection, for investors and customers. The industry and market analysis shows size, trends, segments, competitors and a SWOT, for investors and management."],
        ["Marketing plan: investors, sales partners. Operations: management, suppliers.",
          "The marketing plan gives the target market, positioning, the four Ps and the sales forecast, for investors and sales partners. The operational plan gives location, technology, capacity and suppliers, for management, suppliers and authorities."],
        ["Management: team, structure, staffing. Investors bet on the people.",
          "The management chapter shows the team, the structure and the staffing plan. Investors read this closely, because they bet on the people as much as on the idea."],
        ["Finance: banks (repayment), investors (return), owners (profit). Risks.",
          "The financial plan shows the capital need, projected profit and loss, balance sheet, cash flow and break-even. Banks look for repayment capacity, investors for return and owners for profit. The risk chapter shows the main risks and how they are handled."]
      ],
      example: ["Bank: cash flow and collateral first. Investor: team and market size.",
        "For example, a bank reads the cash-flow plan and the collateral first, to see if the loan can be repaid. A venture investor reads the team and the market size first, to see if this can grow tenfold."]
    },
    "II-06": {
      points: [
        ["Role: shows the plan is realistic. Credibility. Go or no go.",
          "Risk analysis shows that the plan is realistic and that management knows its threats. It builds credibility with banks and investors, and it prepares mitigation and contingency plans. It also supports the decision to go ahead or not."],
        ["Draw the risk matrix. Identify, assess, rank, respond, monitor.",
          "The components are these: we identify the risks, assess probability and impact, and rank them in a risk matrix. Then we choose a response: avoid, reduce, transfer or accept. Finally, we monitor the risks."],
        ["Types: market, operational, financial, people, legal and political.",
          "The types are market risk, operational risk, financial risk and people risk. There are also legal, political and natural risks."],
        ["Qualitative: checklists, brainstorming, experts, SWOT, matrix.",
          "Qualitative methods are checklists, brainstorming, expert judgement, SWOT and the probability and impact matrix."],
        ["Quantitative: sensitivity, scenarios, break-even, decision tree, Monte Carlo.",
          "Quantitative methods start with sensitivity analysis, which changes one variable to see which hurts most. Scenario analysis builds optimistic, realistic and pessimistic cases, and break-even analysis gives the margin of safety. Decision trees, expected values and Monte Carlo simulation work with probabilities."],
        ["Marketing: demand, price. Operations: supply. People: key staff. Finance: liquidity.",
          "Each chapter's assumptions are a source of risk. Marketing carries demand and price risk, and operations carries supply, capacity and quality risk. Organisation carries key people risk, and finance carries liquidity, interest and exchange rate risk."],
        ["Finance: numbers on assumptions. Risk tests them → reserves, buffer, higher rate.",
          "The financial plan puts numbers on the assumptions. Risk analysis tests those numbers, through the sensitivity of profit, cash flow and NPV and through scenarios. The results flow back as reserves, a liquidity buffer, insurance cost or a higher discount rate."]
      ],
      example: ["Price -10%: NPV negative. Wages +10%: still fine. Price is critical.",
        "For example, a 10 percent fall in price turns NPV negative, but a 10 percent rise in wages does not. So price is the critical variable, and we secure it with long-term contracts."]
    },
    "II-14": {
      points: [
        ["Entrepreneurship: exploit an opportunity, bear the risk. Schumpeter: innovation.",
          "Entrepreneurship means recognising and exploiting an opportunity by creating something new of value. The entrepreneur bears the risk and receives the reward. Schumpeter stressed innovation and creative destruction."],
        ["1. Opportunity: real need, market size, risk. Skill: creativity.",
          "The process has four stages. In the first, we identify and evaluate the opportunity: a real need, the market size and risk against return. Uncertainty is highest here, and the key skills are creativity and alertness."],
        ["2. Business plan: concept, business model. Skill: analysis.",
          "In the second stage, we develop the concept, the business model and the plan. The key skill is analysis."],
        ["3. Resources: money, people, assets. Skill: negotiation.",
          "In the third stage, we work out the money, people and assets we need. We acquire them without giving away too much control. The key skill is negotiation."],
        ["4. Manage: launch, structure, growth, exit. Skill: leadership.",
          "In the fourth stage, we launch and manage the enterprise. We build structure and control systems, manage growth, and in the end harvest or exit. The key skills are management and leadership."],
        ["Competitive: sell at a profit, lastingly. Inside and outside factors.",
          "Competitiveness is the ability to sell at a profit, lastingly, against rivals. Inside factors are cost and productivity, quality, innovation, people and brand. Outside factors are demand, industry structure, infrastructure, regulation and access to finance."],
        ["Draw the diamond: factors, demand, related industries, strategy and rivalry.",
          "Porter's diamond explains why certain industries in certain countries are world-class. Four determinants reinforce each other: factor conditions, demanding home customers, related and supporting industries, and firm strategy, structure and rivalry. Government and chance act from outside."],
        ["Use: explain advantage, choose a location, cluster policy, judge home base.",
          "We use the diamond to explain national or regional advantage and to choose a location for investment. It also helps to design cluster policy, and a firm can judge its home base with it."]
      ],
      example: ["German cars, Italian fashion: demanding buyers, suppliers, rivals, schools.",
        "For example, German cars and Italian fashion have demanding home buyers and world-class suppliers nearby. They also have fierce local rivals and specialised schools."]
    },
    "II-15": {
      points: [
        ["Life cycle: start-up, growth, maturity, decline or renewal.",
          "Like living things, firms pass through start-up, growth, maturity and decline or renewal. Each stage has its typical problems, structure and leadership style."],
        ["Draw Greiner. 1 creativity → leadership crisis. 2 direction → autonomy crisis.",
          "In Greiner's model, growth through creativity ends in a crisis of leadership: the founder is overloaded. Then growth through direction ends in a crisis of autonomy: the centralised structure stifles lower managers."],
        ["3 delegation → control crisis. 4 coordination → red tape. 5 collaboration.",
          "Growth through delegation ends in a crisis of control, because the units go their own way. Growth through coordination ends in a crisis of red tape. The fifth phase is growth through collaboration, with teams and a matrix."],
        ["Evolution: long, calm growth. Revolution: turmoil, style must change.",
          "Evolution is a long, calm period of growth with one dominant management style. Revolution is a period of turmoil, when the old practices stop working and structure and style must change. Each phase is the result of the one before and the cause of the next."],
        ["Adizes: growing (courtship to prime), ageing (stability to death).",
          "Adizes names growing stages: courtship, infancy, go-go, adolescence and prime. Then come the ageing stages: stability, aristocracy, early bureaucracy, bureaucracy and death. Typical diseases are the founder's trap and premature ageing."],
        ["Decline: strategic crisis → profit crisis → liquidity crisis → insolvency.",
          "Decline has internal causes, like weak management and lost innovation, or external causes, like the market, technology and recession. A strategic crisis becomes a profit crisis, then a liquidity crisis, then insolvency."],
        ["Responses: turnaround (cut back, restructure) or exit (sale, liquidation).",
          "The responses are turnaround, by cutting back, restructuring and new management, or exit, by sale or liquidation."]
      ],
      example: ["Start-up grows from 10 to 60: decisions queue at the founder. Hire managers.",
        "For example, a start-up of ten with a brilliant founder grows to sixty. Decisions queue at the founder's desk, and orders run late: a crisis of leadership. The answer is to hire managers and build functions."]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
