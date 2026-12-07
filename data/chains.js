/* Every card built from zero: one fact nobody disputes, then three steps that each follow
   from the one before. The last step lands on the card's root idea.
   `start` is the fact. Each entry of `steps` is read as "so, ...". */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});
  DATA.chains = {
    /* Room 1: markets and the margin */
    "I-01": {
      start: "Goods are scarce, and nobody can be forced into a deal.",
      steps: [
        "Every buyer has a highest price they will pay, and every seller a lowest price they will accept.",
        "A higher price drives buyers away and draws sellers in: demand slopes down, supply slopes up.",
        "Only one price makes both plans match: the equilibrium price. Market forms differ in how much power one seller has over it: none in perfect competition, the most in monopoly."
      ]
    },
    "I-02": {
      start: "When a price rises, people buy less. How much less is different for every product.",
      steps: [
        "With many substitutes buyers switch easily. With none they keep buying.",
        "To compare products, measure the reaction in per cent: the percentage change in quantity divided by the percentage change in price. That is elasticity.",
        "If elasticity is above 1 (elastic demand), a price rise lowers revenue. Below 1 (inelastic) it raises revenue. The seller knows this before touching the price."
      ]
    },
    "I-03": {
      start: "Some bills arrive whether you produce or not. Others grow with every unit you make.",
      steps: [
        "In the short run the fixed bills are already lost, so only the extra cost of one more unit matters for today's decision.",
        "Make another unit as long as its extra revenue covers its extra cost, and stop where the two are equal.",
        "Even at a loss, keep producing while the price is above average variable cost: each unit then pays back part of the fixed cost. That is the loss-minimising zone."
      ]
    },
    "I-20": {
      start: "In a business a resource is used up, a product is created and money moves. These rarely happen on the same day.",
      steps: [
        "Each event needs its own word. Used: input, and in money, cost. Created: yield, and in money, production value.",
        "Sold is turnover. Money actually paid out is expenditure, and money actually received is cash income.",
        "Keep use, value and cash apart and all seven words fall into place. Then decide at the margin: one more unit only if it adds more than it costs."
      ]
    },

    /* Room 2: money, jobs, currencies, capital */
    "I-05": {
      start: "Money has no use by itself. It is a claim on goods that everyone accepts.",
      steps: [
        "Holding money costs the interest it could have earned, so the interest rate is the price of money.",
        "When money is cheap, people borrow and spend more. If the claims then grow faster than the goods, each claim buys less. That is inflation.",
        "The central bank raises the base rate to make money dearer: less borrowing, less spending, lower inflation, and slower growth for a while."
      ]
    },
    "I-07": {
      start: "Nobody can be forced to hire, and nobody can be forced to work.",
      steps: [
        "Firms hire only while one more worker adds more value than the real wage. People offer work only if the real wage beats their free time.",
        "At any real wage, the jobs that really exist are the smaller of the two wishes: the shorter side principle.",
        "If the real wage sits above equilibrium, firms are the shorter side: more people want work than firms hire. That gap is involuntary unemployment."
      ]
    },
    "II-03": {
      start: "To buy something from abroad you usually need foreign currency first.",
      steps: [
        "That currency comes from exports or from capital flowing in. The balance of payments records both, so a country that buys more than it sells must finance the gap with capital inflow.",
        "Exporters and foreign investors supply foreign currency, importers demand it. The exchange rate is the price where the two meet.",
        "If the same basket is cheaper in one country, buyers go there and push its currency up. In the long run the rate drifts towards purchasing power parity."
      ]
    },
    "II-20": {
      start: "Savings can be invested anywhere, and their owners want the best return for the risk they take.",
      steps: [
        "Capital flows from places where it is plentiful and poorly paid to places where it is scarce and well paid.",
        "An investor who wants a lasting say in the business buys at least 10% of the votes: direct investment, slow to arrive and slow to leave.",
        "An investor who wants only the return buys shares or bonds: portfolio capital. It is easy to sell, so it can leave overnight and shake a currency."
      ]
    },

    /* Room 3: promises and liability */
    "I-04": {
      start: "Big projects need more money and work than one person has, and whoever joins can lose what they put in.",
      steps: [
        "People join only if they know in advance how much they can lose. The law answers with ready-made forms that fix each member's liability.",
        "Anyone may found or join a business association and shape its internal rules where the law allows: that is the freedom of association.",
        "The freedom has limits that protect outsiders: only the forms the law lists, and entry in a public register, so that they can see who is liable before they deal with it."
      ]
    },
    "I-12": {
      start: "A business can end up owing more than it owns, and somebody has to carry that loss.",
      steps: [
        "The law decides this in advance through legal forms. They differ on three questions: is the firm a separate legal person, how much can an owner lose, and how is capital raised?",
        "A sole proprietor and a general partner risk all they own. A member of a limited liability company and a shareholder risk only their contribution. The company answers for its own debts.",
        "Whatever the form, business runs on promises. A contract is an agreement the law will enforce, and that separates it from a mere agreement."
      ]
    },
    "II-04": {
      start: "People make claims on each other all the time. Only some of those claims can be taken to court.",
      steps: [
        "A legal relationship is one the law regulates. It always has three parts: subjects (who), content (rights and duties) and an object (about what).",
        "Subjects are natural or legal persons, or the state. By purpose, business entities seek profit, while associations, foundations and non-profit companies can gain public-benefit status.",
        "When an organisation cannot pay, the last question is who answers with what: the entity with all its assets, its members only as far as the legal form says."
      ]
    },
    "II-16": {
      start: "Business runs on promises, and some promises are broken.",
      steps: [
        "A court enforces a promise only if it is a valid contract: capable parties, free agreement on the essential terms, a lawful object and the required form.",
        "A contract that breaks the law's core rules is void from the start. If only one party's will was faulty, it is voidable: that party may contest it in time.",
        "If a company cannot pay its debts, bankruptcy tries a rescue by agreement with creditors and liquidation ends the insolvent firm. Winding-up is different: owners close a solvent firm."
      ]
    },

    /* Room 4: people and structure */
    "I-17": {
      start: "A business cannot force anyone. Customers, staff, owners, suppliers and the state can all walk away or say no.",
      steps: [
        "Each of these stakeholders stays only while it gets enough for what it gives: value, pay, return, orders, taxes paid and no harm done.",
        "Their interests pull in different directions, so the firm must map who has how much power and interest and manage them on purpose: stakeholder management.",
        "The agreed balance is written down as a hierarchy of objectives: the fundamental goal and mission on top, then strategic goals, then short-term targets for units and people."
      ]
    },
    "I-18": {
      start: "In a tiny firm one person can do everything. Past a few people that stops working.",
      steps: [
        "Splitting the work lets each person specialise and get better at it, so output per head rises.",
        "Split work must be put back together: someone has to settle who does what, who decides and who reports to whom.",
        "The answers are the structure: built by function, by product or region, or by both at once, with decisions kept at the top or pushed down."
      ]
    },
    "I-11": {
      start: "A machine gives what you paid for. A person decides every day how much to give.",
      steps: [
        "Performance is ability times willingness, and both belong to the person, who can take them home or to a rival.",
        "HR builds ability by planning staff needs, hiring from inside or outside, and training.",
        "HR builds willingness with pay, job enrichment, a culture people want to belong to, and a code of ethics that shows where the lines are."
      ]
    },

    /* Room 5: managing and deciding */
    "II-01": {
      start: "A manager's results are produced by other people's hands.",
      steps: [
        "To get results through others you must set the goal, divide the work, move the people and check the outcome: planning, organising, leading, controlling.",
        "The four feed each other in a loop: what control finds becomes the next plan.",
        "Every loop runs in a different situation, so no single way fits all (contingency theory): size, technology, environment and people decide what works. When they change, the loop runs again."
      ]
    },
    "II-02": {
      start: "You cannot do other people's work for them, and you cannot reach into their heads.",
      steps: [
        "A leader has only three levers: what people know (communication), what they may decide (delegation) and what they want (motivation).",
        "People act to satisfy their own needs. Content theories say what those needs are. Process theories say how people choose where to put effort.",
        "Leading means tying the firm's goal to those needs, in a style that fits the task and the people: autocratic, democratic or laissez-faire."
      ]
    },
    "II-19": {
      start: "With only one option there is nothing to decide. A decision needs a goal and at least two alternatives.",
      steps: [
        "Nobody sees the future, so every choice is made with incomplete information, limited time and limited attention.",
        "A fixed process protects you from your own shortcuts: define the problem, set criteria, find alternatives, weigh them, choose, carry out, check.",
        "How you choose depends on what you know about the outcomes: certainty (calculate the best), risk (expected value), uncertainty (a rule such as maximin)."
      ]
    },
    "II-18": {
      start: "Every decision is a bet made without seeing everything.",
      steps: [
        "Data are recorded facts. They become information only when they reduce the uncertainty of somebody's decision.",
        "Unlike oil, information is not used up when it is used, and a copy costs almost nothing. More is not better: the right data at the right time is.",
        "Its value hangs on quality, timing and protection, and securing those across the whole firm is the job of data management."
      ]
    },

    /* Room 6: who is the customer */
    "I-13": {
      start: "A firm earns money only when a customer picks its offer over every other one.",
      steps: [
        "It must first learn what customers want. A marketing information system does this all the time. Marketing research is the part of it that answers one specific question.",
        "It then shapes one offer that the customer meets in four ways: product, price, place and promotion. All four must tell the same story.",
        "A service cannot be touched or stored, varies each time and is made with the customer present (HIPI), so people, process and physical evidence join the mix: 7Ps."
      ]
    },
    "I-14": {
      start: "The same product at the same price is bought by one person and ignored by the next.",
      steps: [
        "The difference lies in the buyer, not in the product: their culture, the people around them, their own situation and their own mind.",
        "Buying is a process: a need is felt, information is gathered, options are compared, one is bought, and afterwards it is judged.",
        "In the comparison the buyer picks the highest perceived value: benefits minus all costs, as they see it and not as it really is."
      ]
    },
    "I-15": {
      start: "Customers want different things, and no firm has the money to please everyone.",
      steps: [
        "Split the market into groups that are alike inside and different from each other: segmentation.",
        "Pick the groups you can serve better than your rivals and that are worth the effort: targeting.",
        "Take one clear place in their minds against the competitors: positioning. The 4Ps then only carry out this choice."
      ]
    },
    "I-16": {
      start: "A carmaker does not buy steel because it likes steel. It buys steel because people want cars.",
      steps: [
        "Demand on organisational markets is derived from somebody else's demand. These markets also have fewer and larger buyers, bigger orders and closer relationships.",
        "The money at stake is large, so several people decide together by a formal process: the buying centre.",
        "Each purchase links two firms. Inside, each firm adds value in its own value chain, and these link one after another into a supply chain that ends at the final consumer."
      ]
    },

    /* Room 7: the offer */
    "II-10": {
      start: "Nobody wants a drill. People want a hole in the wall.",
      steps: [
        "A product is a bundle of benefits built in layers: the core benefit, the actual product around it, and the augmented product on the outside.",
        "Needs, technology and rivals keep changing, so every product is introduced, grows, matures and declines.",
        "A firm survives only if the cash from mature products raises new ones. The BCG matrix shows exactly that: cash cows feed question marks."
      ]
    },
    "II-11": {
      start: "Product, place and promotion cost money. Price is the only P that brings money in.",
      steps: [
        "Below cost you lose on every sale, so cost is the floor.",
        "Above what the customer thinks it is worth nobody buys, so perceived value is the ceiling.",
        "Between the two, rivals' prices show where you can stand. Three limits give three families of methods: cost-based, demand-oriented and competitor-oriented."
      ]
    },
    "II-12": {
      start: "Nobody buys a product they have never heard of or do not trust.",
      steps: [
        "A customer moves in steps: attention, interest, desire, action. Each step needs a different push.",
        "Advertising and PR build attention and trust. Personal selling and direct marketing close the sale.",
        "Sales promotion adds a short-term reason to buy now, such as a coupon or a sample. The effect is short-lived and overuse weakens the brand, which is why the tools are mixed."
      ]
    },
    "II-17": {
      start: "A product in the wrong place, or a day late, is worth nothing to the customer.",
      steps: [
        "Logistics adds place and time value: the right product in the right quantity and condition, at the right place and time, for the right customer, at the right cost.",
        "Its costs push against each other: fewer warehouses lower the storage cost and raise the transport cost.",
        "First choose the service level the customer will pay for, then minimise the total cost of reaching it, never one cost alone."
      ]
    },

    /* Room 8: keeping score */
    "I-08": {
      start: "Owners, banks and the tax office cannot see inside a firm, yet they must decide about it.",
      steps: [
        "The firm has to report in one common language with fixed rules. That language is accounting.",
        "Every event is recorded twice, where the value came from and where it went, so assets always equal equity plus liabilities.",
        "Two pictures result: the balance sheet is a photo of wealth on one day, and the profit and loss account is the film of how it changed in the year."
      ]
    },
    "I-09": {
      start: "A firm must pay for its resources before they earn anything back.",
      steps: [
        "Some resources serve for years, others are used up or turned into cash within one year: fixed assets and current assets.",
        "A machine loses its value over its whole life, so its cost is spread over those years as depreciation and is not charged at once.",
        "Current assets circle from cash to stock to receivables and back to cash. Liquidity means the circle returns cash before the bills fall due."
      ]
    },
    "I-10": {
      start: "A buyer pays for what a company will earn, not for what it has earned.",
      steps: [
        "Future money is late and uncertain, so it is discounted: value is the present value of future cash flows. Book value and multiples are shortcuts to it.",
        "To judge the earnings, start from revenue and subtract the costs layer by layer.",
        "Each stop on the way down answers one question: contribution margin (does the product pay?), EBITDA and EBIT (does the operation pay?), net income (what is left for the owners?)."
      ]
    },
    "II-13": {
      start: "100 today is worth more than 100 next year, because today's 100 can earn interest in between.",
      steps: [
        "An investment gives up certain money now for uncertain money later, so the two amounts cannot be compared as they stand.",
        "Bring every future cash flow back to today by discounting it at the return of the best alternative with similar risk.",
        "If what comes in is worth more today than what goes out, the net present value is positive and the project creates value. Static ratios skip the discounting, so they are only a first filter."
      ]
    },
    "I-06": {
      start: "A manager faces thousands of numbers, and they vary.",
      steps: [
        "No mind can hold them all, so they are compressed into a few: what is typical (mean, median, mode) and how far values spread (range, standard deviation).",
        "The shape says how far to trust the typical value: in a skewed distribution the mean is pulled towards the long tail.",
        "Over time the same idea splits a series into trend, seasonal effect and random noise. The trend carried forward, plus the seasonal effect, is the forecast."
      ]
    },

    /* Room 9: strategy */
    "I-19": {
      start: "A firm controls itself. It does not control the world around it.",
      steps: [
        "Two separate questions come before any plan: what is happening outside, and what are we really good at inside?",
        "Outside analysis (PEST, five forces) gives opportunities and threats. Inside diagnostics (resources, value chain, ratios) gives strengths and weaknesses.",
        "SWOT is the summary sheet of both. Its value comes from pairing the boxes into actions, such as using a strength to seize an opportunity."
      ]
    },
    "II-07": {
      start: "No firm has the money, people or time to do everything.",
      steps: [
        "It has to choose where to compete and how to win there. That lasting pattern of choices is the strategy.",
        "The choice is made on three levels: which businesses (corporate), how to win in each (business), and what each function must deliver (functional).",
        "Strategy picks the right things for tomorrow, operations does them right today. Either one alone fails."
      ]
    },
    "II-08": {
      start: "You cannot choose a route before you know where you are and where you want to go.",
      steps: [
        "A strategy is built in a fixed order: mission, analysis, objectives, options, choice, implementation, control.",
        "The analysis step asks several different questions, and each question has its own tool.",
        "PEST reads the wide environment, the five forces the industry, resource and value-chain analysis the firm itself, and portfolio models the mix of businesses."
      ]
    },
    "II-09": {
      start: "A customer picks you for one of two reasons: you are cheaper, or you are better for them.",
      steps: [
        "That leaves few ways to win: cost leadership, differentiation, or one of the two for a narrow group (focus).",
        "Growth has equally few directions: more of the same product in the same market, new products, new markets, or both.",
        "A choice changes nothing until it becomes actions and measures. The Balanced Scorecard does that in four linked perspectives: financial, customer, internal processes, learning and growth."
      ]
    },

    /* Room 10: plan, risk, growth, decline */
    "II-05": {
      start: "Nobody gives money or work to a business without asking: will this work, and what do I get?",
      steps: [
        "A strategy says where the firm wants to go. The business plan turns it into concrete actions, dates and numbers.",
        "Different readers look for different answers: the bank for repayment, the investor for return, the managers for a guide.",
        "Each chapter answers the questions of particular readers, and the financial plan sums all chapters up in money. That makes the plan a promise that can be tested."
      ]
    },
    "II-06": {
      start: "Every number in a plan is an assumption about a future nobody has seen.",
      steps: [
        "Reality can differ. Risk is the chance of a deviation times the damage it would do.",
        "Ask of every chapter: what if this assumption is wrong? List the risks, rate them, and decide to avoid, reduce, transfer or accept each one.",
        "Turn the answers into money with sensitivity analysis and scenarios. That is why risk analysis ends in the financial plan."
      ]
    },
    "II-14": {
      start: "Somewhere people need something that nobody offers yet.",
      steps: [
        "An entrepreneur spots that gap and takes the risk of combining resources to close it: opportunity, plan, resources, then running the firm.",
        "Whether the firm then wins depends partly on itself: cost and productivity, quality and innovation compared with its rivals.",
        "The rest is the soil it grows in. Porter's diamond names four parts: factor conditions, demand conditions, related and supporting industries, and firm strategy, structure and rivalry."
      ]
    },
    "II-15": {
      start: "What works for five people breaks at fifty.",
      steps: [
        "Each stage of growth is carried by one way of managing, and growth itself makes that way too small.",
        "A calm stretch of growth (evolution) ends in a crisis (revolution) that only a new way of managing can solve.",
        "Greiner names five such stages, from creativity to collaboration. A firm that ignores its crisis begins to decline."
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
