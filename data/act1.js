/* Act I: the world a business is born into. Rooms 1 and 2. */
(function (root) {
  "use strict";
  var DATA = root.ZV_DATA;

  DATA.items = DATA.items.concat([
    {
      id: "I-01", code: "I/01.", part: "A", room: 1,
      title: "Supply, demand, price and market forms",
      q: "Describe the main market factors (demand, supply, price) and show their relationships and influencing elements using practical examples using the Marshall Cross. Compare the basic market forms (competitive market, monopoly market, oligopoly market, monopolistic competitive market).",
      root: "Price is a signal that balances two opposite reactions. When the price rises, buyers want less and sellers offer more. Where the two curves cross, plans match. Market forms differ in one thing: how much power a single seller has over that price.",
      say: [
        ["Demand", "The quantity buyers are willing and able to buy at each price. It slopes down: a higher price means less is bought. It shifts with income, the prices of substitutes and complements, tastes, expectations and the number of buyers."],
        ["Supply", "The quantity sellers are willing to sell at each price. It slopes up because producing more raises the cost of the extra unit. It shifts with input prices, technology, taxes and subsidies, weather and the number of sellers."],
        ["Marshall cross", "Both curves in one diagram, price on the vertical axis and quantity on the horizontal. The crossing gives the equilibrium price and quantity. Above it there is a surplus and the price falls. Below it there is a shortage and the price rises."],
        ["Move or shift", "A change in the price moves you along a curve. A change in anything else shifts the whole curve and creates a new equilibrium."],
        ["Four market forms", "Compare them by number of sellers, product, entry and price power. Perfect competition: many sellers, identical product, free entry, price takers. Monopolistic competition: many sellers, differentiated products, some price power. Oligopoly: a few interdependent sellers behind high barriers. Monopoly: one seller, no close substitute, blocked entry, a price maker."],
        ["Result", "Under competition the price equals marginal cost and long-run economic profit is zero. A monopolist sells less at a higher price, which is why the state regulates monopolies and bans cartels."]
      ],
      eg: "Frost in Brazil shifts coffee supply to the left: the price rises and the quantity falls. Rising incomes shift the demand for restaurant meals to the right: price and quantity both rise. Wheat is close to perfect competition, hairdressers are monopolistic competition, mobile networks are an oligopoly and the water utility is a monopoly.",
      ask: [
        ["What happens if the state caps a price below equilibrium?", "A shortage. More is demanded than supplied, so queues, rationing or a black market appear. Hungary's fuel price cap of 2021 to 2022 ended in shortages."],
        ["Why does a monopolist not charge an unlimited price?", "It still faces the demand curve. A higher price sells fewer units, so it picks the quantity where marginal revenue equals marginal cost."]
      ],
      links: ["I-02", "I-03", "II-11", "I-07", "I-05"]
    },
    {
      id: "I-02", code: "I/02.", part: "A", room: 1,
      title: "Elasticity of demand",
      q: "What is the elasticity of demand? Give practical examples to illustrate the forms of demand elasticity. What methods of calculating price elasticity do you know? Identify the relationship between the evolution of income, price changes and price elasticity of demand.",
      root: "Elasticity measures how strongly buyers react: the percentage change in quantity for a one per cent change in something else. It tells a seller in advance what a price change will do to revenue.",
      say: [
        ["Definition", "Price elasticity of demand is the percentage change in quantity demanded divided by the percentage change in price. It is negative by the law of demand, so we speak of its absolute value."],
        ["Sizes", "Below 1 demand is inelastic, above 1 elastic, exactly 1 unit elastic. The extremes are perfectly inelastic (0) and perfectly elastic (infinite)."],
        ["Three kinds", "Own-price elasticity reacts to the good's own price. Income elasticity reacts to the buyers' income: positive for normal goods, above 1 for luxuries, negative for inferior goods. Cross-price elasticity reacts to another good's price: positive for substitutes, negative for complements."],
        ["What decides it", "Close substitutes, luxury or necessity, the share of the budget, the time available to adjust, and how narrowly the market is defined."],
        ["Calculation", "Point elasticity measures at one point: the slope dQ/dP times P/Q. Arc elasticity measures between two points using the averages of the two prices and the two quantities, the midpoint formula."],
        ["Income, price and elasticity", "The seller's income from sales is price times quantity. If demand is elastic, a price rise lowers it. If demand is inelastic, a price rise raises it. At unit elasticity it is at its maximum. On the buyer's side, rising income lifts demand for normal goods and lowers it for inferior goods, which is income elasticity."]
      ],
      eg: "Bread, fuel and insulin are inelastic. One brand of cola, restaurant meals and holiday flights are elastic. Holiday travel is a luxury and bus rides are an inferior good. Butter and margarine are substitutes, cars and petrol are complements. If the price rises 10% and the quantity falls 5%, elasticity is 0.5, so revenue rises.",
      ask: [
        ["Why is demand more elastic in the long run?", "People need time to find substitutes and change habits, for example to switch heating or buy a smaller car."],
        ["Is elasticity constant along a straight demand line?", "No. The slope is constant but P/Q changes. Demand is elastic at high prices, unit elastic at the midpoint and inelastic at low prices."]
      ],
      links: ["I-01", "II-11", "I-20", "I-14"]
    },
    {
      id: "I-03", code: "I/03.", part: "A", room: 1,
      title: "Costs, profit maximum and the loss-minimising zone",
      q: "Group and define business costs according to different aspects. Under which conditions can a company achieve maximum profit in a competitive market? Define what is meant by a loss minimisation zone. Describe the economic and accounting understanding of business costs.",
      root: "Cost is what you give up. Some costs stay the same whatever you produce and some grow with output. Profit is largest when you make every unit whose extra revenue covers its extra cost. In the short run fixed costs are already lost, so the only question is whether the price covers the variable cost.",
      say: [
        ["By behaviour", "Fixed cost does not change with output, variable cost does, and total cost is their sum. Per unit there are average fixed, average variable and average total cost. Marginal cost is the cost of one more unit."],
        ["Other groupings", "Short run (at least one input is fixed) and long run (all inputs can change). Direct costs that belong to one product and indirect overheads. Explicit costs that are paid and implicit costs that are not."],
        ["Curve logic", "Diminishing returns make marginal cost rise. The marginal cost curve cuts average variable cost and average total cost at their lowest points."],
        ["Profit maximum", "A competitive firm is a price taker, so its marginal revenue equals the price. It produces the quantity where price equals marginal cost, on the rising part of the curve. Profit is price minus average total cost, times quantity."],
        ["Loss-minimising zone", "If the price is below the minimum of average total cost but above the minimum of average variable cost, the firm loses money, yet less than its fixed cost, so it keeps producing in the short run. The break-even point is price equal to minimum average total cost. The shutdown point is price equal to minimum average variable cost."],
        ["Economic and accounting cost", "Accounting cost is the explicit cost in the books. Economic cost adds implicit costs, the opportunity cost of the owner's own time and capital. So economic profit is accounting profit minus implicit costs, and normal profit means zero economic profit."]
      ],
      eg: "A bakery pays 1,000 rent and 600 for flour and wages, and sells for 1,200. Baking loses 400. Closing still loses the 1,000 rent. So it bakes.",
      ask: [
        ["Why keep producing at a loss?", "Fixed costs must be paid anyway. While revenue exceeds variable cost, every unit helps to pay part of them."],
        ["An owner books a profit of 5 million but could earn 6 million as an employee. Is the business profitable?", "In accounting terms yes. In economic terms no: economic profit is minus 1 million."]
      ],
      links: ["I-20", "I-01", "I-10", "II-11"]
    },
    {
      id: "I-20", code: "I/20.", part: "A", room: 1,
      title: "Cost, yield and income concepts; marginal analysis",
      q: "Interpret the concepts of cost, expenditure, input, yield, production value, turnover, (cash) income, illustrate the differences and overlaps through examples. How does marginal analysis appear in relation to utility, production volume, costs, revenue and profit? Interpret and describe the concepts of break-even point, loss minimisation, profit maximisation.",
      root: "Three different things happen in a business, and rarely at the same moment: a resource is used up, a product is created, and money moves. Keep use, value and cash apart and all seven words fall into place. Then decide at the margin.",
      say: [
        ["Input side", "Input is the physical use of resources, such as kilograms of fertiliser or hours of work. Cost is that input expressed in money for a given output or period. Expenditure is the money actually paid out, which can come before, with or after the cost."],
        ["Output side", "Yield is the physical output: tonnes, litres, pieces. Production value is the yield in money, whether it was sold, stocked or used by the firm itself. Turnover is the value of what was actually sold. Cash income is the money actually received."],
        ["Differences", "Buying a machine is expenditure now and cost later, as depreciation. Depreciation is a cost with no expenditure. Repaying a loan is expenditure but not a cost. A sale on credit is turnover now and cash income later. Goods produced into stock are production value without turnover."],
        ["Marginal analysis", "Marginal means the change caused by one more unit. Marginal utility falls as you consume more. Marginal product falls as you add more of one input. So a buyer gets the most utility when the last forint spent on each good brings the same marginal utility, and a firm adds an input until the value of its extra output equals the input's price. Marginal cost rises. Marginal profit is marginal revenue minus marginal cost, so you expand until the two are equal."],
        ["Break-even point", "Revenue equals total cost, so profit is zero. The quantity is fixed cost divided by the price minus variable cost per unit."],
        ["Loss minimisation and profit maximum", "Both use the same rule: marginal revenue equals marginal cost. If the price is above average total cost the result is the largest profit. If it lies between average variable and average total cost the result is the smallest loss. If the price is below average variable cost, the smallest loss is to stop producing and lose only the fixed cost: the shutdown point."]
      ],
      eg: "A farmer harvests 100 tonnes of wheat (yield) worth 20 million (production value). She sells 80 tonnes for 16 million (turnover) and is paid 10 million this year (cash income). Twenty tonnes stay in stock.",
      ask: [
        ["Give a cost that is not an expenditure, and an expenditure that is not a cost.", "Depreciation is a cost without a payment. Repaying loan principal or buying land is a payment that is not a cost of the period."],
        ["Why does the break-even quantity fall when the price rises?", "Each unit now contributes more towards the same fixed cost, so fewer units are needed."]
      ],
      links: ["I-03", "I-08", "I-10", "II-13"]
    },
    {
      id: "I-05", code: "I/05.", part: "A", room: 2,
      title: "Money market, inflation, banks and the base rate",
      q: "Describe the factors affecting the supply and demand side of the financial market. Describe the different forms of inflation, its causes, its impact on a nation's economy and possible solutions to reduce it. Describe the characteristics of the two-tier banking system, how it works, and the main functions of each of the players. How does a rise in the base rate of the central bank affect inflation and GDP?",
      root: "Money is a claim on goods, and the interest rate is its price. If spending power grows faster than the supply of goods, prices rise: that is inflation. The central bank steers the economy by making money dearer or cheaper.",
      say: [
        ["Money demand and supply", "People and firms hold money for transactions, for precaution and for speculation. Demand rises with income and prices and falls when interest rates rise. Supply is set by the central bank's rules and by commercial banks, which create deposit money when they lend. The central bank creates base money and the banks multiply it by lending: the multiplier is smaller when the reserve requirement or the public's cash holding is higher. Where the two meet is the interest rate."],
        ["Forms of inflation", "Inflation is a lasting rise in the general price level, measured by the consumer price index. By speed it is creeping, galloping or hyperinflation. By expectations it is anticipated, built into wages and interest rates, or unanticipated, which shifts wealth between lenders and borrowers. It is open, or suppressed when price caps turn it into shortages. Related terms are disinflation, deflation and stagflation."],
        ["Causes", "Demand-pull: too much spending for the goods available. Cost-push: energy, wages or a weaker currency raise costs. Expectations: a wage-price spiral. Monetary: too much money creation."],
        ["Effects", "Purchasing power falls. Savers and people on fixed incomes lose, debtors gain. Uncertainty hurts investment, and exports lose competitiveness."],
        ["Cures", "Tight monetary policy: a higher base rate, higher reserve requirements, selling securities. Tight fiscal policy: less spending or more tax. Supply-side measures, and anchoring expectations with an inflation target and an independent central bank."],
        ["Two-tier banking", "Tier one is the central bank. It issues money, runs monetary policy for price stability, is the bank of the banks and of the state, holds the currency reserves and guards financial stability. Since October 2013 it has also supervised banks, insurers and other financial firms. It does not serve the public. Tier two is the commercial banks, which collect deposits, lend and run payments for firms and households. Hungary has had this system since 1987."],
        ["Base rate up", "Bank loans become dearer and saving more attractive. Consumption and investment fall, so demand and inflation fall, and GDP growth slows in the short run. Higher rates also attract foreign capital, the currency strengthens and imports get cheaper. The full effect takes one to two years."]
      ],
      eg: "Hungary: inflation peaked at 25.7% in January 2023 while the central bank held the base rate at 13%. Growth stalled, inflation came down, and the bank cut the rate step by step to 5.5% by August 2026. In October 2026 inflation was 2.0%, against a target of 3% plus or minus one point.",
      ask: [
        ["Who gains from unexpected inflation?", "Debtors with fixed-rate loans, including the state, because they repay with money that is worth less. Savers and fixed-income earners lose."],
        ["Why can the central bank not cure cost-push inflation without pain?", "A rate rise cuts demand, not the cost shock. It lowers inflation only by slowing the economy."]
      ],
      links: ["I-07", "II-03", "II-20", "II-13", "I-01"]
    },
    {
      id: "I-07", code: "I/07.", part: "A", room: 2,
      title: "Labour market and unemployment",
      q: "Describe the factors determining the supply and demand side of the macroeconomic labour market. Determine the level of employment taking into account the shorter side principle. How can unemployment be measured, what is its current level in our country, what types of unemployment can be distinguished and how can they be managed?",
      root: "Labour is bought and sold like anything else, and its price is the real wage. Firms hire while a worker's extra output is worth more than the wage. Nobody can be forced to hire or to work, so actual employment is always the smaller of what firms want and what people offer.",
      say: [
        ["Labour demand", "It comes from firms and falls as the real wage rises. It depends on the productivity of labour, on demand for the firms' products, and on technology and capital."],
        ["Labour supply", "It comes from households and usually rises with the real wage. It depends on population and age structure, participation, education, taxes and benefits, and migration."],
        ["Shorter side principle", "At any real wage, employment equals the smaller of labour demand and labour supply. Above the equilibrium wage supply exceeds demand, firms decide, and there is involuntary unemployment. Below it demand exceeds supply, workers decide, and there is a labour shortage."],
        ["Measuring", "The labour force is the employed plus the unemployed. The unemployment rate is the unemployed as a percentage of the labour force. By the ILO definition an unemployed person has no job, is actively looking and can start within two weeks. The statistical office measures it with the Labour Force Survey."],
        ["Hungary now", "In October 2026 the unemployment rate was 4.4%, about 214,000 people, by the Labour Force Survey of the statistical office (KSH). The EU average was about 6.2%. Check the newest monthly figure in the week before the exam and say it with its month."],
        ["Types", "Frictional: between two jobs. Structural: skills or regions do not match the vacancies. Cyclical: too little demand in a recession. Seasonal: tourism, farming, construction. Frictional plus structural is the natural rate."],
        ["Management", "Active tools: training and retraining, wage subsidies, job-search help, mobility support, public works. Passive tools: the jobseeker's benefit. Cyclical unemployment needs more demand through fiscal or monetary policy. Structural unemployment needs education and retraining."]
      ],
      eg: "A minimum wage set above the equilibrium wage in a poor region: more people want to work than firms want to hire. Employment is decided by the firms, the shorter side.",
      ask: [
        ["Can unemployment be zero?", "No. People are always between jobs and skills never match perfectly, so frictional and structural unemployment remain. That is the natural rate."],
        ["Why treat cyclical and structural unemployment differently?", "Cyclical unemployment needs more demand. For structural unemployment extra demand only causes inflation. It needs retraining and mobility."]
      ],
      links: ["I-05", "I-11", "I-01"]
    },
    {
      id: "II-03", code: "II/03.", part: "B", room: 2,
      title: "Balance of payments and exchange rates",
      q: "What is the international balance of payments and what factors influence it? Describe the theories and relationships between the exchange rate and purchasing power parity. Describe fixed and floating exchange rate regimes.",
      root: "A country's dealings with the rest of the world must balance like any account: what it buys abroad beyond what it sells has to be financed by capital coming in. The exchange rate is the price that balances demand and supply for the currency. In the long run it drifts towards the rate at which money buys the same basket everywhere.",
      say: [
        ["Balance of payments", "A record of all transactions between residents and the rest of the world in a period. It uses double entry, so in total it balances."],
        ["Its parts", "The current account holds trade in goods and services, primary income such as wages, interest and dividends, and current transfers. The capital account holds capital transfers such as EU funds. The financial account holds direct investment, portfolio investment, loans and reserve assets."],
        ["What moves it", "Competitiveness and relative inflation, the exchange rate, income growth at home and abroad, interest-rate differences, energy and commodity prices, trade policy, and the gap between saving and investment."],
        ["Exchange rate", "The price of one currency in another, set by supply and demand from trade, capital flows, speculation and the central bank. A floating currency appreciates or depreciates. A pegged one is revalued or devalued."],
        ["Purchasing power parity", "It rests on the law of one price. Absolute parity: the exchange rate equals the ratio of the two price levels. Relative parity: the currency of the country with higher inflation weakens by about the inflation difference. It holds in the long run, not day to day, because of non-traded goods, transport costs and capital flows."],
        ["Other theories", "Interest rate parity: the interest difference equals the expected change in the exchange rate. The Balassa-Samuelson effect explains why richer countries have higher price levels."],
        ["Regimes", "Fixed: the central bank defends a declared rate with reserves and interest rates. It gives stability and an anchor against inflation, but costs monetary independence and invites speculative attacks. Floating: the market sets the rate. It adjusts automatically and leaves monetary policy free, but it is volatile. In between are crawling pegs, bands and managed floats. Hungary has let the forint float freely against the euro since February 2008."]
      ],
      eg: "If inflation is 5% in Hungary and 2% in the euro area, relative parity predicts that the forint weakens by about 3% a year against the euro. The Big Mac index is a popular test of absolute parity.",
      ask: [
        ["How does a weaker forint affect the current account?", "Exports get cheaper and imports dearer, so the balance tends to improve after a delay. Imported inflation rises at the same time."],
        ["How can a current-account deficit last for years?", "As long as foreigners finance it through the financial account, with direct investment or loans."]
      ],
      links: ["I-05", "II-20", "II-14", "I-01"]
    },
    {
      id: "II-20", code: "II/20.", part: "B", room: 2,
      title: "International capital flows and FDI",
      q: "What are the motives for international capital flows and direct capital investment? Describe portfolio capital flows and economic consequences of capital flows!",
      root: "Capital moves to where the expected return is highest for the risk taken. If the investor wants a lasting say in a business it is direct investment, long-term and stable. If the investor only wants the return it is portfolio investment, liquid and quick to leave.",
      say: [
        ["What flows", "Direct investment, portfolio investment, bank loans and other credit, and official flows such as aid."],
        ["General motives", "Higher returns or interest rates, spreading risk across countries, growth prospects, exchange-rate expectations, tax differences and safety."],
        ["Direct investment", "A lasting interest with a real say in management, by convention at least 10% of the voting rights. Above 50% it is control. Its forms are greenfield plants, mergers and acquisitions, joint ventures and reinvested earnings."],
        ["Motives for FDI", "Market seeking, resource seeking, efficiency seeking through lower costs, and strategic-asset seeking. Dunning's OLI model: the firm needs an Ownership advantage, a Location advantage abroad and a reason to Internalise instead of licensing. Host countries add tax breaks and subsidies."],
        ["Portfolio flows", "Buying stakes below 10% of the votes, bonds and money-market paper. There is no say in management. They follow yield, risk and liquidity, react fast to interest rates and sentiment, and are called hot money."],
        ["Consequences for the host", "Gains: capital, jobs, technology and know-how, exports, tax revenue and more competition. Risks: profits are sent home, local firms are crowded out, the economy depends on a few investors, and sudden outflows hit the currency."],
        ["Consequences for the home country", "Investment income and market access, against the risk that jobs move abroad. In the balance of payments the inflow appears in the financial account and the later profits in the current account."]
      ],
      eg: "German carmakers building plants in Hungary, such as Audi in Győr and Mercedes in Kecskemét, are mainly efficiency-seeking direct investment: they build for export at lower cost. A foreign supermarket chain opening shops in Hungary is market-seeking. A foreign fund buying Hungarian government bonds is portfolio investment.",
      ask: [
        ["Why is FDI more stable than portfolio capital?", "A factory cannot be sold overnight. Bonds and shares can be sold in seconds."],
        ["What does a higher central-bank base rate do to capital flows?", "Higher yields attract portfolio capital, and the inflow strengthens the currency."]
      ],
      links: ["II-03", "I-05", "II-14"]
    }
  ]);
})(typeof window !== "undefined" ? window : globalThis);
