/* The short answer for the cards of act III: for each point of the skeleton, the note to write on the
   exam paper and the line to say out loud, then one example. `points` follows the card's `say` list.
   Each pair is [note, line]. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.answers = Object.assign({}, DATA.answers, {
    /* Room 6: who is the customer */
    "I-13": {
      points: [
        ["Marketing: find and satisfy customer needs at a profit. Primary activity.",
          "Marketing means identifying and satisfying customer needs at a profit. In Porter's value chain, marketing and sales is a primary activity. It brings information in from the market and carries value out to it."],
        ["4Ps: product, price, place, promotion.",
          "The four Ps are product, price, place and promotion. Product covers quality, design and brand, and price covers list price and discounts. Place means channels and logistics, and promotion covers advertising, sales promotion, public relations and personal selling."],
        ["7Ps for services: + people, process, physical evidence.",
          "Services add three more Ps: people, process and physical evidence. People are the staff, process is how the service is delivered, and physical evidence is the surroundings."],
        ["The Ps must fit each other and one positioning. Change one, the others must follow.",
          "The elements must fit each other and one positioning. A premium product needs a premium price, selective distribution and matching communication."],
        ["Integrated: all departments and tools, one consistent message.",
          "Integrated marketing means that all departments and all marketing tools work together and send one consistent message. In practice, it brings consistency, synergy, lower cost and a stronger brand."],
        ["MIS: internal records, intelligence, research, analysis tools.",
          "The marketing information system gathers, analyses and distributes timely information to decision-makers. It has four parts: internal records, marketing intelligence, marketing research and analytical tools."],
        ["Research: define, plan, collect, analyse, report. Secondary or primary.",
          "Marketing research collects and analyses data for one specific marketing problem. Secondary research uses existing data. Primary research is qualitative, like interviews, or quantitative, like surveys."],
        ["HIPI: heterogeneity, intangibility, perishability, inseparability.",
          "HIPI names the four special traits of services: heterogeneity, intangibility, perishability and inseparability. So quality varies, a service cannot be touched or stored, and it is produced and consumed together."]
      ],
      example: ["Haircut: cannot test it first, differs by day, empty chair is lost.",
        "For example, a haircut cannot be inspected before you buy it, and it differs by hairdresser. An empty chair at ten o'clock cannot be sold later."]
    },
    "I-14": {
      points: [
        ["Stimuli → black box (the buyer) → response: product, brand, shop, time.",
          "In the model of buyer behaviour, stimuli from marketing and from the environment enter the buyer's black box. The buyer's characteristics and decision process turn them into a response: product, brand, shop, timing and amount."],
        ["1. Cultural: culture, subculture, social class.",
          "The first group is cultural factors: culture, subculture and social class."],
        ["2. Social: reference groups, family (buying roles), roles and status.",
          "The second group is social factors. These are reference groups and opinion leaders, the family with its buying roles, and roles and status."],
        ["3. Personal: age, occupation, money, lifestyle, personality.",
          "The third group is personal factors: age and life-cycle stage, occupation, economic situation, lifestyle, personality and self-image."],
        ["4. Psychological: motivation, perception, learning, beliefs, attitudes.",
          "The fourth group is psychological factors: motivation, perception, learning, and beliefs and attitudes."],
        ["Need → search → evaluate → buy → after the purchase.",
          "The decision process has five stages. They are need recognition, information search, evaluation of alternatives, the purchase decision and behaviour after the purchase. Routine purchases skip stages, but expensive and risky purchases go through all of them."],
        ["Perceived value = total benefit - total cost. Highest value wins.",
          "Perceived value is the total benefit minus the total cost in money, time and effort. The customer picks the offer with the highest perceived value. Satisfaction compares what they got with what they expected."]
      ],
      example: ["Student buys a laptop: battery, weight, price, brand. Friend's advice.",
        "For example, a student buying a laptop compares battery life, weight, price and brand. A friend's advice and a tight budget tip the decision. Afterwards, the student reads reviews to calm lingering doubt."]
    },
    "I-15": {
      points: [
        ["Segmentation: split a mixed market into groups with similar needs.",
          "Segmentation divides a mixed market into groups of buyers who respond in a similar way to a marketing mix. It gives a better fit to needs and a more efficient use of resources."],
        ["Consumers: geographic, demographic, psychographic, behavioural.",
          "In consumer markets, there are four groups of factors. Geographic means region, and demographic means age, gender and income. Psychographic means lifestyle and values, and behavioural means benefits sought, usage rate and loyalty."],
        ["Organisations: industry, size, location, technology, purchasing approach.",
          "In organisational markets, we segment by industry, company size and location, technology and purchasing approach. The situation also matters, like urgency and order size."],
        ["Good segment: measurable, large enough, reachable, different, actionable.",
          "A good segment is measurable, large enough and reachable. It is also clearly different from the others, and the firm can act on it."],
        ["Draw STP: segmentation → targeting → positioning → the mix.",
          "The process goes in a fixed order. First we define the market and form the segments. Then we judge them and select targets, and finally we position the offer and design the mix."],
        ["Selection: undifferentiated, differentiated, concentrated, micromarketing.",
          "For market selection, we first judge each segment's size, growth, attractiveness and fit with the firm. Then we choose how many to serve. The options are undifferentiated, differentiated, concentrated and micromarketing."],
        ["Positioning: a distinct, valued place in the customer's mind.",
          "Positioning means designing the offer and its image to hold a distinct, valued place in the target customer's mind. The tools are points of difference, a unique selling proposition and the perceptual map."]
      ],
      example: ["Volvo: safety. Lidl: quality at low prices. Ryanair: lowest fare.",
        "For example, Volvo stands for safety, and Lidl stands for good quality at low prices. Ryanair stands for the lowest fare, and Red Bull for energy in extreme moments."]
    },
    "I-16": {
      points: [
        ["Markets: producer, reseller, government, institutional.",
          "There are four types of organisational markets. The producer market buys to make other products, and the reseller market buys to sell on. The government market buys through public procurement, and the institutional market covers hospitals and schools."],
        ["Fewer, larger buyers. Derived, inelastic demand. Professional buying.",
          "Organisational markets have fewer and larger buyers and close, long-term relationships. Demand is derived and rather inelastic, and purchasing is professional."],
        ["Buying centre: initiator, user, influencer, decider, approver, buyer, gatekeeper.",
          "Several people take part in each decision, and they form the buying centre. Its roles are initiator, user, influencer, decider, approver, buyer and gatekeeper."],
        ["Situations: straight rebuy, modified rebuy, new task (all 8 stages).",
          "There are three buying situations: straight rebuy, modified rebuy and new task. A new task goes through all stages, from problem recognition to supplier selection and performance review."],
        ["Criteria: price, quality, reliable delivery, service, relationship.",
          "Purchasing is influenced by environmental, organisational, interpersonal and individual factors. The criteria are price, quality, reliable delivery, service and the relationship."],
        ["Value chain (Porter): 5 primary + 4 support activities → margin.",
          "Porter's value chain maps the activities inside one firm. The primary activities are inbound logistics, operations, outbound logistics, marketing and sales, and service. Support activities are infrastructure, human resources, technology and procurement."],
        ["Supply chain: firms + flows of material, information, money.",
          "The supply chain is the network of firms and of material, information and money flows. It runs from raw material to the final customer."],
        ["Value chain: inside one firm. Supply chain: between firms.",
          "The supply chain links the value chains of successive firms. The value chain looks inside one firm at value, and the supply chain looks between firms at flows."]
      ],
      example: ["Bakery buys an oven: new task. Farmer, mill, bakery, shop: supply chain.",
        "For example, a bakery buys a new oven, which is a new task. The baker will use it, the owner decides, and the accountant approves the budget. Farmer, mill, bakery, supermarket and consumer form the supply chain."]
    },

    /* Room 7: the offer, four Ps */
    "II-10": {
      points: [
        ["Levels: core (benefit), actual (features, brand), augmented (service).",
          "A product has three levels: the core product is the benefit, and the actual product is features, quality, design and brand. The augmented product adds delivery, warranty and service. Kotler's longer list has five levels: core benefit, basic, expected, augmented and potential product."],
        ["Criteria: real need, fit with strategy, feasible, profit, different, timing.",
          "The main criteria are a real customer need and a large enough market. The product must fit the firm's strategy and resources and be technically feasible. It also needs expected profit, a real difference from rivals and good timing."],
        ["Idea → screening → concept → strategy → analysis → development → test → launch.",
          "There are eight steps: idea generation, idea screening, concept development and testing, marketing strategy and business analysis. Then come product development, test marketing and launch."],
        ["Ideas: inside (staff, sales) and outside (customers, rivals). Brainstorming, Delphi.",
          "Ideas come from inside the firm, like the sales force, and from outside, like customers and competitors. The techniques include brainstorming, brainwriting, the Delphi method and morphological analysis. In brainstorming nobody criticises, and in Delphi experts answer anonymously in rounds until their views meet."],
        ["Draw the life cycle: introduction, growth, maturity, decline.",
          "In the product life cycle, introduction means low sales and losses, and growth means fast rising sales and profit. In maturity, sales peak, profit starts to fall and firms compete on price. In decline, sales and profit fall."],
        ["Draw BCG: market growth, relative share. Question mark, star, cow, dog.",
          "The BCG matrix has two axes: market growth and relative market share. In a growing market, stars lead, and question marks have a low share and need cash. In a slow market, cash cows lead and produce cash, and dogs have a low share."],
        ["Question mark = introduction, star = growth, cow = maturity, dog = decline.",
          "The two models match. The question mark is introduction, the star is growth, the cash cow is maturity and the dog is decline. Cash cows finance the question marks, which keeps the portfolio balanced."]
      ],
      example: ["Smartphone: cash cow. Foldable phones: growth. DVD players: dogs.",
        "For example, for a market leader the smartphone is a cash cow in maturity. Foldable phones are in growth, and DVD players are dogs in decline."]
    },
    "II-11": {
      points: [
        ["Price: the only P that brings revenue. Fast to change. Signals quality.",
          "Price is the only element of the mix that produces revenue, and it is the fastest to change. It signals quality and position, and it acts directly on demand and profit. It must fit the product, the place and the promotion."],
        ["Objectives: survival, profit, share, skimming, quality. 3 Cs decide.",
          "Pricing objectives are survival, maximum current profit, market share, market skimming or quality leadership. The objective and the three Cs decide the method: costs, customers and competitors."],
        ["Cost-based: cost-plus, target return, break-even. Ignores demand.",
          "Cost-based methods are cost-plus pricing, target-return pricing and break-even pricing. They are simple, and they cover costs. But they ignore demand and rivals, and they are circular, because unit cost depends on the volume the price creates."],
        ["Competitor: going rate, above or below rivals, sealed bid (tenders).",
          "Competitor-oriented methods are going-rate pricing, pricing above or below rivals, and sealed-bid pricing in tenders. They avoid price wars, and they fit uniform products and oligopoly. But they ignore the firm's own costs and the customer's value."],
        ["Demand: perceived value, price differentiation, psychological, dynamic.",
          "Demand-oriented methods are perceived-value pricing, price differentiation, psychological prices and dynamic pricing. They rest on willingness to pay and elasticity. They capture the most value, but they need research."],
        ["New product: skimming (start high) or penetration (start low).",
          "For new products, there are two strategies. Skimming starts high, where the product is unique and demand is inelastic. Penetration starts low, where demand is elastic and volume cuts cost."]
      ],
      example: ["Airline seat: demand. Petrol stations: competitor. Builder + 20%: cost.",
        "For example, an airline sells the same seat at different prices by booking time, which is demand-oriented. Petrol stations price within a forint of each other, which is competitor-oriented. A builder who adds 20 percent to costs uses cost-based pricing."]
    },
    "II-12": {
      points: [
        ["Sales promotion: short-term incentives to buy now. Part of the 4th P.",
          "Sales promotion means short-term incentives that encourage the purchase or sale of a product now. It is one tool inside promotion, the fourth P, and it works alongside advertising."],
        ["Consumers: samples, coupons, gifts, loyalty programmes, contests.",
          "The consumer tools are samples, coupons, refunds, price packs, gifts, loyalty programmes, point-of-sale displays, contests and tastings."],
        ["Trade: discounts, free goods, shared advertising, trade shows.",
          "The trade and business tools are discounts, allowances and free goods for retailers, shared advertising, trade shows and sales contests."],
        ["Fast, visible, measurable. But short-lived. Too often: brand weakens.",
          "Sales promotion is fast, visible and easy to measure, and it drives trial and brand switching. But the effect is short-lived, and frequent deals weaken the brand. Typical uses are launches, mature markets, seasonal dips and answering a competitor."],
        ["Advertising: paid, mass, one-way. PR: earned, credible, less control.",
          "Advertising is paid, impersonal and mass. It builds awareness and image at a low cost per contact, but it runs one way. Public relations is earned attention through press work, events and sponsorship, so it is more credible but harder to control."],
        ["Personal selling: two-way, costly. Direct and digital: targeted, measurable.",
          "Personal selling is two-way and builds relationships. It suits complex, expensive and business products, at the highest cost per contact. Direct and digital marketing is targeted, interactive and measurable, like e-mail, search and social media."],
        ["Push: through the trade. Pull: consumer demand. One integrated message.",
          "A push strategy sells through the trade, with personal selling and trade promotion. A pull strategy builds consumer demand, with advertising and consumer promotion. The mix depends on the product, the life-cycle stage and the budget, and it must send one message."]
      ],
      example: ["New yoghurt: adverts, tasting + coupon, press story, retailer discount.",
        "For example, we launch a new yoghurt. Adverts build awareness, and a tasting and a coupon bring trial. A press story about the local dairy builds trust, and a listing discount wins the retailer."]
    },
    "II-17": {
      points: [
        ["Logistics: flow and storage of goods and information. The 7 rights.",
          "Logistics means planning, carrying out and controlling the flow and storage of goods and information, from origin to use. The seven rights are the right product, quantity, condition, place, time, customer and cost."],
        ["Value chain: inbound and outbound logistics, 2 of 5 primary activities.",
          "Inbound and outbound logistics are two of Porter's five primary activities. Logistics ties procurement, production and sales together. It holds a large share of cost, and speed and reliability can be a source of advantage."],
        ["Logistics = Place. Marketing creates demand, logistics fulfils it.",
          "Logistics is the Place of the marketing mix. Marketing creates demand, and logistics fulfils it, and they meet in customer service. But marketing wants a wide range and fast delivery, and logistics wants low cost."],
        ["Total cost = transport + warehousing + stock + orders + lost sales.",
          "In the total cost concept, the costs depend on each other. Cheaper, slow transport means more stock, and fewer warehouses cut storage cost but raise transport cost. So we manage the system as a whole for the lowest total cost."],
        ["Customer service: before, during and after the transaction.",
          "Logistics customer service is the output of the logistics system: place and time value for the customer. Its elements come before the transaction, during it and after it. During it, they are stock availability, order cycle time and reliability."],
        ["Levels: activity, performance measures, philosophy. Fill rate, lead time.",
          "Service can be seen at three levels. It is an activity, a set of performance measures and a philosophy of the whole firm. The measured levels are fill rate, on-time delivery and lead time."],
        ["Each extra % of service costs more and earns less. Pick the best profit.",
          "Each extra percent of service costs more than the one before, and the extra revenue shrinks. So the firm picks the level where the contribution to profit is highest."]
      ],
      example: ["Next-day delivery: more stock, express couriers. Costs more, wins sales.",
        "For example, an online shop that promises next-day delivery needs more stock and express couriers. That costs more, but it wins sales. Shipping everything from one central warehouse would be cheaper and slower."]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
