/* The short answer for the cards of act I: for each point of the skeleton, the note to write on the
   exam paper and the line to say out loud, then one example. `points` follows the card's `say` list.
   Each pair is [note, line]. The lines are short on purpose: they are meant to be spoken. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.answers = Object.assign({}, DATA.answers, {
    /* Room 1: markets and the margin */
    "I-01": {
      points: [
        ["Demand: what buyers are willing and able to buy at each price. Slopes down.",
          "Demand is the quantity buyers are willing and able to buy at each price. When the price rises, they buy less. Demand shifts with income, the prices of other goods and tastes."],
        ["Supply: what sellers offer at each price. Slopes up.",
          "Supply is the quantity sellers want to sell at each price. When the price rises, they offer more. Supply shifts with input prices, technology and taxes."],
        ["Draw the cross: P on the vertical axis, Q on the horizontal. Crossing = equilibrium.",
          "The Marshall cross shows both curves in one diagram. Where they cross, we get the equilibrium price and quantity. Above it there is a surplus, below it a shortage."],
        ["Price change: move along. Any other change: shift.",
          "A change in the price moves us along a curve. A change in anything else shifts the whole curve and gives a new equilibrium."],
        ["Perfect competition, monopolistic competition, oligopoly, monopoly.",
          "There are four market forms, and they differ in the seller's power over the price. In perfect competition many sellers sell the same product, and in monopolistic competition the products differ. An oligopoly has a few big sellers, and a monopoly has one."],
        ["Competition: P = MC, long-run economic profit zero. Monopoly: less, at a higher price.",
          "Under competition the price equals marginal cost, and long-run economic profit is zero. A monopolist sells less at a higher price, so the state regulates monopolies."]
      ],
      example: ["Frost in Brazil: coffee supply left, P up, Q down.",
        "For example, frost in Brazil cuts the coffee supply, so the price rises and the quantity falls. Mobile networks are an oligopoly, and the water company is a monopoly."]
    },
    "I-02": {
      points: [
        ["E = % change in Q ÷ % change in P. Use the absolute value.",
          "Price elasticity of demand shows how strongly buyers react to a price change. It is the percentage change in quantity divided by the percentage change in price. It is negative, so we use its absolute value."],
        ["Below 1: inelastic. Above 1: elastic. Exactly 1: unit elastic.",
          "Below one, demand is inelastic. Above one, it is elastic. At exactly one, it is unit elastic."],
        ["Three kinds: own price, income, cross price.",
          "There are three kinds. Own-price elasticity reacts to the good's own price, and income elasticity reacts to income. Cross-price elasticity reacts to the price of another good."],
        ["More elastic: substitutes, luxury, big budget share, more time.",
          "Demand is more elastic when there are close substitutes and when the good is a luxury. It is also more elastic when people have more time to adjust."],
        ["Point: dQ/dP × P/Q. Arc: midpoint formula with averages.",
          "There are two ways to calculate it. Point elasticity measures at one point of the curve. Arc elasticity measures between two points and uses the average price and quantity."],
        ["Elastic: P up, revenue down. Inelastic: P up, revenue up.",
          "If demand is elastic, a price rise lowers the seller's revenue. If demand is inelastic, a price rise raises it. When income rises, demand grows for normal goods and falls for inferior goods."]
      ],
      example: ["Bread, fuel: inelastic. Flights: elastic. P +10%, Q -5%: E = 0.5.",
        "For example, bread and fuel are inelastic, and holiday flights are elastic. If the price rises ten percent and the quantity falls five percent, elasticity is 0.5, so revenue rises."]
    },
    "I-03": {
      points: [
        ["Fixed + variable = total. Average costs. Marginal cost (MC).",
          "Fixed cost does not change with output, and variable cost does. Together they give total cost. Marginal cost is the cost of one more unit."],
        ["Short or long run. Direct or indirect. Explicit or implicit.",
          "We can also group costs in other ways. There are short-run and long-run costs, direct and indirect costs, and explicit and implicit costs. Explicit costs are paid, and implicit costs are not."],
        ["Draw: MC cuts AVC and ATC at their lowest points.",
          "Because of diminishing returns, marginal cost rises. The marginal cost curve cuts both average cost curves at their lowest points."],
        ["Profit max: P = MC. The firm is a price taker, so MR = P.",
          "A competitive firm is a price taker, so its marginal revenue equals the price. Profit is highest at the quantity where the price equals marginal cost."],
        ["Zone: min AVC < P < min ATC. Below min AVC: shut down.",
          "If the price is between the lowest average variable cost and the lowest average total cost, the firm loses money. But it loses less than its fixed cost, so it keeps producing in the short run. Below the lowest average variable cost, it shuts down."],
        ["Accounting: explicit. Economic: + implicit (opportunity cost of own time, capital).",
          "Accounting cost is only the explicit cost in the books. Economic cost also adds implicit costs, the opportunity cost of the owner's own time and capital. So economic profit is accounting profit minus implicit costs."]
      ],
      example: ["Bakery: rent 1,000, variable 600, sales 1,200. It bakes.",
        "For example, a bakery pays 1,000 rent and 600 for flour and wages, and it sells for 1,200. Baking loses 400, but closing loses 1,000, so it bakes."]
    },
    "I-20": {
      points: [
        ["Input: physical use. Cost: in money. Expenditure: paid out, before, with or after cost.",
          "Input is the physical use of resources, like hours of work. Cost is that input in money. Expenditure is the money we really pay out."],
        ["Yield → production value → turnover → cash income.",
          "Yield is the physical output. Production value is the yield in money, and turnover is the value of what we sold. Cash income is the money we really received."],
        ["Depreciation: cost, no payment. Loan repayment: payment, no cost.",
          "These are not the same. Depreciation is a cost without a payment. Repaying a loan is a payment but not a cost, and a credit sale is turnover before cash."],
        ["Marginal = one more unit. Expand until MR = MC.",
          "Marginal means the change from one more unit. Marginal utility and marginal product fall, and marginal cost rises. So a firm expands until marginal revenue equals marginal cost."],
        ["Draw break-even: Q = fixed cost ÷ (price - variable cost per unit).",
          "At the break-even point, revenue equals total cost, so profit is zero. The quantity is fixed cost divided by the difference between price and variable cost per unit."],
        ["MR = MC. P > ATC: most profit. AVC < P < ATC: least loss.",
          "Profit maximisation and loss minimisation use the same rule: marginal revenue equals marginal cost. If the price is above average total cost, this gives the highest profit. If it is between average variable and average total cost, it gives the smallest loss."]
      ],
      example: ["Farmer: 100 t yield, worth 20 m. Sells 80 t for 16 m, is paid 10 m. 20 t in stock.",
        "For example, a farmer harvests 100 tonnes of wheat worth 20 million. She sells 80 tonnes for 16 million, and she is paid 10 million this year. That is yield, production value, turnover and cash income."]
    },

    /* Room 2: money, jobs, currencies, capital */
    "I-05": {
      points: [
        ["Demand: transactions, precaution, speculation. Supply: central bank + banks.",
          "People hold money for transactions, for precaution and for speculation. The central bank and the commercial banks supply money. Where demand and supply meet, we get the interest rate."],
        ["Inflation: lasting rise in prices (CPI). Creeping, galloping, hyper.",
          "Inflation is a lasting rise in the general price level. By speed, it is creeping, galloping or hyperinflation. It can be anticipated or unanticipated."],
        ["Causes: demand-pull, cost-push, expectations, too much money.",
          "There are four causes. Demand-pull means too much spending, and cost-push means higher costs, like energy. The others are expectations and too much money creation."],
        ["Buying power falls. Savers lose, debtors gain. Less investment.",
          "Purchasing power falls. Savers and people on fixed incomes lose, and debtors gain. Uncertainty also hurts investment."],
        ["Cures: higher base rate, less state spending or more tax.",
          "The cure is tight monetary policy, with a higher base rate. Tight fiscal policy also helps: less spending or more tax."],
        ["Tier 1: central bank, the banks' bank. Tier 2: commercial banks.",
          "The banking system has two tiers. The central bank issues money, runs monetary policy and is the bank of the banks. Commercial banks take deposits and give loans to firms and households."],
        ["Rate up → loans dearer → less spending → inflation down, GDP slower.",
          "When the base rate rises, loans become more expensive and saving becomes more attractive. People and firms spend less, so inflation falls and GDP growth slows. The full effect takes one to two years."]
      ],
      example: ["Hungary, Jan 2023: inflation 25.7%, base rate 13%. Inflation fell.",
        "For example, Hungarian inflation peaked at 25.7 percent in January 2023, with the base rate at 13 percent. Growth stalled, and inflation came down."]
    },
    "I-07": {
      points: [
        ["Labour demand: firms. Falls when the real wage rises.",
          "Labour demand comes from firms. It falls when the real wage rises, and it depends on productivity and on demand for products."],
        ["Labour supply: households. Rises with the real wage.",
          "Labour supply comes from households. It usually rises with the real wage, and it depends on population, education, taxes and benefits."],
        ["Draw: employment = the smaller of demand and supply.",
          "Employment is always the smaller of labour demand and labour supply. Above the equilibrium wage, firms decide, and there is unemployment. Below it, workers decide, and there is a labour shortage."],
        ["Rate = unemployed ÷ labour force. ILO: no job, looking, can start.",
          "The unemployment rate is the unemployed as a percentage of the labour force. An unemployed person has no job, is actively looking and can start within two weeks."],
        ["Hungary, Oct 2026: 4.4%, about 214,000. EU about 6.2%.",
          "In Hungary, the unemployment rate was 4.4 percent in October 2026. That is about 214,000 people, and the EU average was about 6.2 percent."],
        ["Frictional, structural, cyclical, seasonal. Natural rate = first two.",
          "There are four types. Frictional means between two jobs, and structural means the skills do not match the jobs. Cyclical comes from a recession, and seasonal comes from the off season in tourism and farming."],
        ["Active: training, wage subsidies, public works. Passive: benefit.",
          "The state uses active tools, like training, wage subsidies and public works. The passive tool is the jobseeker's benefit. Cyclical unemployment needs more demand, and structural unemployment needs retraining."]
      ],
      example: ["Minimum wage above equilibrium: firms are the shorter side.",
        "For example, take a minimum wage above the equilibrium wage in a poor region. More people want to work than firms want to hire, so the firms decide."]
    },
    "II-03": {
      points: [
        ["BoP: all deals between residents and the rest of the world.",
          "The balance of payments records all transactions between a country's residents and the rest of the world. It uses double entry, so in total it balances."],
        ["Three parts: current, capital and financial account.",
          "It has three parts. The current account holds trade in goods and services, income and transfers. The capital account holds capital transfers, and the financial account holds investment, loans and reserves."],
        ["Moved by: competitiveness, inflation, exchange rate, income, interest.",
          "It is moved by competitiveness, inflation, the exchange rate, income growth and interest rates. Energy prices and trade policy also matter."],
        ["Exchange rate: the price of one currency in another.",
          "The exchange rate is the price of one currency in another. Supply and demand from trade and capital flows set it."],
        ["PPP: law of one price. Absolute and relative. Long run only.",
          "Purchasing power parity rests on the law of one price. In absolute form, the exchange rate equals the ratio of the two price levels. In relative form, the currency with higher inflation weakens by about the inflation difference."],
        ["Also: interest rate parity, Balassa-Samuelson effect.",
          "There are other theories too. Interest rate parity says the interest difference equals the expected change in the exchange rate. The Balassa-Samuelson effect explains why richer countries have higher prices."],
        ["Fixed: stable, no own monetary policy. Floating: free, volatile. HUF floats since 2008.",
          "In a fixed regime, the central bank defends a declared rate, which gives stability but costs monetary independence. In a floating regime, the market sets the rate, so it adjusts by itself but is volatile. Hungary has let the forint float freely against the euro since February 2008."]
      ],
      example: ["If inflation is 5% in Hungary, 2% in the euro area: forint weakens about 3% a year.",
        "For example, suppose inflation is 5 percent in Hungary and 2 percent in the euro area. Then relative parity predicts that the forint weakens by about 3 percent a year against the euro. The Big Mac index is a popular test of absolute parity."]
    },
    "II-20": {
      points: [
        ["Flows: FDI, portfolio investment, loans, official flows (aid).",
          "International capital flows have four forms: direct investment, portfolio investment, bank loans and official flows such as aid."],
        ["Motives: higher return, spread risk, growth, tax, safety.",
          "Capital moves to where the expected return is highest for the risk. Other motives are spreading risk, growth prospects, tax differences and safety."],
        ["FDI: lasting say, 10% of the votes or more. Above 50%: control.",
          "Direct investment means a lasting interest with a real say in management. By convention, that is at least 10 percent of the voting rights. Its forms are new plants, acquisitions and joint ventures."],
        ["FDI seeks: market, resources, efficiency, strategic assets. Dunning: OLI.",
          "Firms invest directly to find markets, resources, lower costs or strategic assets. Dunning's OLI model names three advantages: ownership, location and internalisation."],
        ["Portfolio: shares under 10%, bonds. No say. Fast: hot money.",
          "Portfolio investment buys small stakes and bonds, with no say in management. It follows yield and risk, and it moves fast, so we call it hot money."],
        ["Host gains: capital, jobs, know-how. Risks: profits leave, outflows.",
          "The host country gains capital, jobs, technology and exports. The risks are that profits go home, local firms are crowded out and sudden outflows hit the currency."],
        ["Home country: income and markets, but jobs may move abroad.",
          "The home country gains investment income and market access. The risk is that jobs move abroad."]
      ],
      example: ["Audi in Győr: FDI for efficiency. A fund buys state bonds: portfolio.",
        "For example, Audi's plant in Győr is direct investment, mainly to build for export at lower cost. A foreign fund that buys Hungarian government bonds is portfolio investment."]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
