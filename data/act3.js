/* Act III: the business finds customers. Rooms 6 and 7. */
(function (root) {
  "use strict";
  var DATA = root.ZV_DATA;

  DATA.items = DATA.items.concat([
    {
      id: "I-13", code: "I/13.", part: "A", room: 6,
      title: "Marketing, the 4Ps and 7Ps, research and HIPI",
      q: "Describe the role of marketing in the corporate value chain, the elements of the 4Ps and 7Ps and their interrelationships. Define the concept of integrative marketing and its importance in practice. Describe the structure of the marketing information system, the concept and methods of marketing research. What is the HIPI principle?",
      root: "Marketing connects what the firm can make with what customers want. It first learns (research), then chooses (segment and position), then shapes one consistent offer (the mix). Services need three extra Ps because a service cannot be touched or stored and is produced with the customer present.",
      say: [
        ["Role in the value chain", "Marketing means identifying and satisfying customer needs at a profit. In Porter's value chain 'marketing and sales' is a primary activity. As a way of thinking it points every activity at customer value and carries information in from the market and value out to it."],
        ["The 4Ps", "Product: range, quality, design, brand, packaging. Price: list price, discounts, payment terms. Place: channels, coverage, logistics. Promotion: advertising, sales promotion, public relations, personal selling, direct and digital marketing."],
        ["The 7Ps", "Services add People (staff and other customers), Process (how the service is delivered) and Physical evidence (the surroundings and anything tangible)."],
        ["How they relate", "The elements must fit each other and one positioning. A premium product needs a premium price, selective distribution and matching communication. Change one and the others must follow."],
        ["Integrated marketing", "All departments and all marketing tools work in a coordinated way to serve the customer and send one consistent message. In practice it brings consistency, synergy, lower cost and a stronger brand."],
        ["Marketing information system", "People, equipment and procedures that gather, sort, analyse and distribute timely and accurate information to decision-makers. Its parts: internal records, marketing intelligence about the environment, marketing research, and analytical tools for decision support."],
        ["Marketing research", "The systematic design, collection, analysis and reporting of data for one specific marketing problem. Steps: define the problem, plan, collect, analyse, report. Secondary research uses existing data. Primary research is qualitative (interviews, focus groups, observation) or quantitative (surveys, experiments, panels)."],
        ["HIPI", "The four special traits of services: Heterogeneity (quality varies), Intangibility, Perishability (cannot be stored) and Inseparability (produced and consumed at the same time)."]
      ],
      eg: "A haircut cannot be inspected before you buy it, differs by hairdresser and by day, and needs you in the chair. An empty chair at ten o'clock cannot be sold later. So the salon manages its people, its process and its physical evidence.",
      ask: [
        ["Why do services need 7Ps?", "Because of HIPI. The customer cannot judge the service in advance, so quality is read from the staff, the process and the physical evidence."],
        ["Marketing research or marketing intelligence?", "Research is a one-off project for a specific question. Intelligence is the continuous watching of the environment."]
      ],
      links: ["I-14", "I-15", "II-10", "II-11", "II-12", "II-17"]
    },
    {
      id: "I-14", code: "I/14.", part: "A", room: 6,
      title: "Consumer behaviour and customer value",
      q: "List and describe the groups of factors that influence consumer behaviour and their components. Describe the decision-making mechanism of consumer behaviour in the judgement and selection of customer value.",
      root: "A purchase is a decision made by a person, and a person is shaped by culture, by other people, by their own situation and by their own mind. They choose the offer that promises the most value, benefits minus costs, as they perceive it and not as it really is.",
      say: [
        ["The model", "Stimuli from marketing and from the environment enter the buyer's 'black box'. The buyer's characteristics and decision process turn them into a response: product, brand, shop, timing and amount."],
        ["Cultural factors", "Culture, subculture and social class."],
        ["Social factors", "Reference groups and opinion leaders, the family with its buying roles (initiator, influencer, decider, buyer, user), and roles and status."],
        ["Personal factors", "Age and life-cycle stage, occupation, economic situation, lifestyle, personality and self-image."],
        ["Psychological factors", "Motivation, perception (selective attention, distortion and retention), learning, and beliefs and attitudes."],
        ["Decision process", "Need recognition, information search, evaluation of alternatives, the purchase decision, and behaviour after the purchase such as satisfaction, doubt and word of mouth. Routine purchases skip stages. Expensive, risky purchases go through all of them."],
        ["Customer value", "Perceived value is the total benefit (product, service, staff, image) minus the total cost (money, time, energy, mental effort). The customer picks the highest perceived value. Satisfaction compares what they got with what they expected: below is disappointment, equal is satisfaction, above is delight and loyalty."]
      ],
      eg: "A student buying a laptop compares battery life, weight, price and brand. A friend's advice and a tight budget tip the decision. Afterwards the student reads reviews to calm lingering doubt.",
      ask: [
        ["How can a dearer product offer higher value?", "Value is benefits minus costs. Better quality, image or time saved can outweigh the higher price."],
        ["How can a firm raise perceived value without cutting the price?", "Add benefits, or lower the non-money costs: save the customer time, effort and risk, for example with delivery and guarantees."]
      ],
      links: ["I-02", "I-15", "I-16", "II-11", "II-12"]
    },
    {
      id: "I-15", code: "I/15.", part: "A", room: 6,
      title: "Segmentation, targeting and positioning",
      q: "Describe the essence, factors and process of market segmentation in consumer and organisational markets, methods of market selection, interpret the concept of market positioning using practical examples.",
      root: "Customers differ, and a firm's resources are limited. So split the market into groups with similar needs, choose the groups you can serve best, and take a clear place in their minds. This choice is the strategy. The 4Ps only carry it out.",
      say: [
        ["Essence", "Segmentation divides a mixed market into groups of buyers who respond in a similar way to a marketing mix. It gives a better fit to needs, a more efficient use of resources and less head-on competition."],
        ["Consumer factors", "Geographic (region, city size), demographic (age, gender, income, family life cycle), psychographic (lifestyle, values, personality) and behavioural (benefits sought, usage rate, loyalty, occasion)."],
        ["Organisational factors", "Industry, company size and location, technology used, purchasing approach and criteria, the situation (urgency, order size) and the buyers' personal traits."],
        ["Good segments", "Measurable, large enough, reachable, clearly different from each other and possible to act on."],
        ["Process", "Define the market, choose the bases, form and describe the segments, judge their attractiveness, select targets, position the offer and design the mix."],
        ["Market selection", "First judge each segment: its size and growth, its attractiveness (rivals, substitutes, buyer and supplier power) and its fit with the firm's goals and resources. Then choose how many to serve. Undifferentiated: one offer for everyone. Differentiated: several segments, each with its own mix. Concentrated: one niche. Micromarketing: local or individual offers."],
        ["Positioning", "Designing the offer and its image so that it holds a distinct, valued place in the target customer's mind compared with competitors. Tools: points of difference, a unique selling proposition and the perceptual map."]
      ],
      eg: "Volvo stands for safety, Lidl for good quality at low prices, Ryanair for the lowest fare, Red Bull for energy in extreme moments.",
      ask: [
        ["Why not serve everyone?", "Needs differ and resources are limited. A product designed for everyone is the best choice for no one."],
        ["Segmentation or positioning?", "Segmentation divides the customers. Positioning places the offer in their minds relative to competitors."]
      ],
      links: ["I-13", "I-14", "I-16", "II-09", "II-11"]
    },
    {
      id: "I-16", code: "I/16.", part: "A", room: 6,
      title: "Organisational markets; value chain and supply chain",
      q: "List and describe the types of organisational markets. Describe the components of purchasing behaviour. Explain the concepts of value chain and supply chain and their relationship.",
      root: "Organisations buy in order to produce, resell or serve, not to consume. Their demand is derived from somebody else's demand, the purchase is a group decision with a formal process, and every firm is a link: its value chain is one stretch of a supply chain that ends at the final consumer.",
      say: [
        ["Types of markets", "The producer or industrial market buys to make other products. The reseller market buys to sell on. The government market buys through public procurement. The institutional market covers hospitals, schools and other non-profit bodies."],
        ["How they differ", "Fewer and larger buyers, close long-term relationships, derived and rather inelastic demand, professional purchasing and several people involved in each decision."],
        ["Buying centre", "The roles are initiator, user, influencer, decider, approver, buyer and gatekeeper."],
        ["Buying situations and process", "Straight rebuy, modified rebuy and new task. A new task goes through all stages: problem recognition, need description, product specification, supplier search, proposals, supplier selection, order routine and performance review."],
        ["Influences and criteria", "Environmental, organisational, interpersonal and individual factors. The criteria are price, quality, reliable delivery, service and the relationship."],
        ["Value chain", "Porter's map of the activities inside one firm. Primary activities: inbound logistics, operations, outbound logistics, marketing and sales, service. Support activities: firm infrastructure, human resources, technology development, procurement. The margin is the value created minus its cost."],
        ["Supply chain", "The network of firms and of material, information and money flows from raw material to the final customer."],
        ["Relationship", "The supply chain links the value chains of successive firms. The value chain looks inside one firm at value. The supply chain looks between firms at flows. Today whole supply chains compete."]
      ],
      eg: "A bakery buys a new oven: the baker will use it, the owner decides and the accountant approves the budget, a new-task purchase. Farmer, mill, bakery, supermarket and consumer form the supply chain.",
      ask: [
        ["What does derived demand mean?", "Demand for steel depends on demand for cars. So an industrial seller has to watch its customers' markets too."],
        ["How does organisational buying differ from consumer buying?", "More people take part, it is more formal and rational, the amounts are larger and relationships last longer."]
      ],
      links: ["I-14", "I-15", "II-17", "II-08"]
    },
    {
      id: "II-10", code: "II/10.", part: "B", room: 7,
      title: "Product levels, new products, life cycle and BCG",
      q: "Describe the levels of the product concept. Summarize the most important criteria for product development, describe the steps of new product development, and explain in detail the methodology of idea generation. Describe the stages of the product life cycle, their key characteristics and the relationship between the product life cycle and the BCG matrix.",
      root: "A product is a bundle of benefits, not a physical thing: the customer buys the hole, not the drill. Needs and rivals change, so every product is born, grows, matures and dies, and the firm must keep feeding new products with the cash of old ones.",
      say: [
        ["Product levels", "Core product: the benefit the buyer really wants. Actual product: features, quality, design, brand and packaging. Augmented product: delivery, warranty, service and credit. Kotler's longer list has five levels: core benefit, basic, expected, augmented and potential product."],
        ["Criteria for development", "A real customer need and enough market, fit with the firm's strategy and resources, technical feasibility, expected profit, real difference from rivals, good timing, and legal and safety compliance."],
        ["Steps of development", "Idea generation, idea screening, concept development and testing, marketing strategy, business analysis, product development, test marketing and launch."],
        ["Idea generation", "Sources inside the firm are research staff, employees and the sales force. Sources outside are customers, competitors, distributors, suppliers and universities. Techniques are brainstorming without criticism, brainwriting, the Delphi method, morphological analysis, analogies, focus groups and the lead-user method. Brainwriting: each person writes ideas and passes the sheet on. Delphi: experts answer anonymously in rounds until their views meet. Morphological analysis: list the options for each product attribute and combine them."],
        ["Life cycle", "Introduction: low sales, losses, few rivals; build awareness. Growth: fast rising sales and profit, rivals enter; build share. Maturity: sales peak, profit starts to fall, price competition; defend share and cut cost. Decline: sales and profit fall; harvest or withdraw."],
        ["BCG matrix", "Market growth against relative market share. Question marks have low share in a growing market and need cash. Stars lead a growing market. Cash cows lead a slow market and produce cash. Dogs have low share in a slow market."],
        ["Link between the two", "Question mark matches introduction, star matches growth, cash cow matches maturity and dog matches decline. Cash cows finance the question marks, which keeps the portfolio balanced."]
      ],
      eg: "For a market leader the smartphone is a cash cow in maturity. Foldable phones are in growth. DVD players are dogs in decline.",
      ask: [
        ["Why do most new products fail?", "No real need, an overestimated market, weak positioning, high cost or bad timing. That is why ideas are screened and tested before launch."],
        ["What is the weakness of the BCG matrix?", "It uses only two factors, depends on how the market is defined and ignores links between products."]
      ],
      links: ["I-13", "II-08", "II-11", "II-15", "I-15"]
    },
    {
      id: "II-11", code: "II/11.", part: "B", room: 7,
      title: "Price and pricing methods",
      q: "Describe the role of price in the marketing mix. Describe the pricing principles and the pricing methods that fit them. Describe the main characteristics of cost-based, competitor-oriented and demand-oriented methods.",
      root: "Price is the only element of the mix that brings money in. The others cost money. A sensible price lies between two limits: cost is the floor, the customer's perceived value is the ceiling, and competitors' prices show where between them you can stand.",
      say: [
        ["Role of price", "It produces revenue, is the fastest element to change, signals quality and position, and acts directly on demand and profit. It must fit the product, the place and the promotion."],
        ["Pricing objectives", "Survival, maximum current profit, market share, skimming the market, or quality leadership. The objective and the three Cs, costs, customers and competitors, decide the method."],
        ["Cost-based", "Cost-plus or mark-up pricing, target-return pricing and break-even pricing. Simple, and it covers costs. But it ignores demand and rivals, and it is circular because unit cost depends on the volume the price itself creates."],
        ["Competitor-oriented", "Going-rate pricing that follows the market leader, pricing above or below rivals, and sealed-bid pricing in tenders. Simple, and it avoids price wars. It fits uniform products and oligopoly, but ignores the firm's own costs and the customer's value."],
        ["Demand-oriented", "Perceived-value pricing, price differentiation by segment, time or place, psychological prices and dynamic pricing. It rests on willingness to pay and elasticity. It captures the most value but needs research."],
        ["New products", "Skimming starts high where the product is unique and demand is inelastic. Penetration starts low where demand is elastic and volume cuts cost."]
      ],
      eg: "An airline sells the same seat at different prices depending on the booking time: demand-oriented. Petrol stations price within a forint of each other: competitor-oriented. A builder adds 20% to costs: cost-based.",
      ask: [
        ["When is a price cut a bad idea?", "When demand is inelastic and revenue falls, when it starts a price war, or when it damages the image of quality."],
        ["Why is value-based pricing right in principle?", "Customers pay for the value they get, not for your costs. Cost only tells you whether selling is worthwhile."]
      ],
      links: ["I-02", "I-03", "I-20", "I-01", "II-10"]
    },
    {
      id: "II-12", code: "II/12.", part: "B", room: 7,
      title: "Sales promotion and the promotion mix",
      q: "Describe sales promotion as an element of the marketing mix. Describe the tools and key features of sales promotion and their areas of use. Describe in detail the elements of the promotional mix, their role, characteristics and use.",
      root: "A product nobody knows or trusts is not bought. Promotion moves a customer from 'never heard of it' to 'I buy it again': attention, interest, desire, action. Each tool is good at one step. Advertising gives a reason to buy. Sales promotion gives a reason to buy now.",
      say: [
        ["Sales promotion", "Short-term incentives that encourage the purchase or sale of a product now. It is one tool inside promotion, the fourth P, and works alongside advertising."],
        ["Consumer tools", "Samples, coupons, refunds, price packs, gifts, loyalty programmes, point-of-sale displays, contests and tastings."],
        ["Trade and business tools", "Discounts, allowances and free goods for retailers, shared advertising, trade shows and sales contests."],
        ["Features and use", "Fast, visible and easy to measure. It drives trial, brand switching and stock clearance. The effect is short-lived, and frequent deals teach customers to wait and weaken the brand. Typical uses are launches, mature markets, seasonal dips and answering a competitor."],
        ["Advertising and PR", "Advertising is paid, impersonal and mass: it builds awareness and image at a low cost per contact, but runs one way. Public relations is earned attention through press work, events, sponsorship and crisis communication. It is more credible and harder to control."],
        ["Personal selling and direct marketing", "Personal selling is two-way, builds relationships and suits complex, expensive and business products, at the highest cost per contact. Direct and digital marketing is targeted, interactive and measurable: e-mail, search, social media."],
        ["Building the mix", "A push strategy sells through the trade with personal selling and trade promotion. A pull strategy builds consumer demand with advertising and consumer promotion. The mix depends on the product, the buyer's readiness, the life-cycle stage and the budget, and it must send one integrated message."]
      ],
      eg: "Launching a new yoghurt: television and social media adverts for awareness, an in-store tasting and a coupon for trial, a press story about the local dairy for trust, and a listing discount for the retailer.",
      ask: [
        ["Why not run sales promotions all the time?", "Customers learn to wait for the deal, the price they expect falls and the brand loses value."],
        ["Advertising or PR?", "Advertising is paid and controlled. PR is earned, more credible and less controllable."]
      ],
      links: ["I-13", "I-14", "II-10", "II-11"]
    },
    {
      id: "II-17", code: "II/17.", part: "B", room: 7,
      title: "Logistics, total cost and customer service",
      q: "Describe the role and importance of logistics in the corporate value chain. Describe the interaction between logistics and marketing functions and the integrated logistics (total) cost concept. Define the concept of logistics customer service and describe the levels of customer service.",
      root: "A product has value only if it is in the right place at the right time. Logistics creates that place and time value. Its costs behave like a waterbed, push one down and another rises, so you minimise the total cost for a chosen service level and never one cost alone.",
      say: [
        ["Logistics", "Planning, carrying out and controlling the flow and storage of materials, goods and related information from the point of origin to the point of use, to meet customer requirements. The seven rights: the right product, quantity, condition, place, time, customer and cost."],
        ["In the value chain", "Inbound and outbound logistics are two of Porter's five primary activities. Logistics ties procurement, production and sales together, holds a large share of cost and of capital locked in stock, and can be a source of advantage through speed and reliability."],
        ["Logistics and marketing", "Logistics is the Place of the mix. Marketing creates demand and logistics fulfils it. They meet in customer service. They also pull apart: marketing wants a wide range, high stock and fast delivery, logistics wants low cost."],
        ["Total cost concept", "Transport, warehousing, inventory holding, order processing, lot-size and packaging costs, plus the cost of lost sales, depend on each other. Cheaper slow transport means more stock. Fewer warehouses cut storage cost but raise transport cost and delivery time. So the system is managed as a whole for the lowest total cost."],
        ["Customer service", "The output of the logistics system: giving the customer place and time value in a cost-effective way. Its elements come before the transaction (written policy, accessibility), during it (stock availability, order cycle time, reliability, accuracy) and after it (installation, warranty, complaints, returns)."],
        ["Levels of service", "Service can be seen as an activity, as a set of performance measures, and as a philosophy of the whole firm. Measured levels are fill rate, on-time delivery and lead time."],
        ["Choosing the level", "Each extra per cent of service costs more than the one before, while the extra revenue shrinks. The firm picks the level where the contribution to profit is highest, and may set different levels for different customers."]
      ],
      eg: "An online shop promising next-day delivery needs more stock and express couriers, which costs more but wins sales. Shipping everything from one central warehouse would be cheaper and slower.",
      ask: [
        ["Why not aim for a 100% service level?", "The last few per cent need a disproportionate safety stock. Cost rises faster than revenue."],
        ["Give one logistics trade-off.", "Transport against inventory, the number of warehouses against transport cost, or lot size against storage cost."]
      ],
      links: ["I-16", "I-13", "I-09", "II-08"]
    }
  ]);
})(typeof window !== "undefined" ? window : globalThis);
