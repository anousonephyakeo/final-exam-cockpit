/* The map: one sentence, five acts, ten rooms. Item ids follow story order. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});
  DATA.items = DATA.items || [];

  DATA.thesis = "A business turns scarce resources into something a customer values more than it costs. " +
    "It does this with other people, under rules, over time and under uncertainty.";

  DATA.acts = [
    { n: 1, name: "The world a business is born into", phrase: "scarce resources" },
    { n: 2, name: "The business is born and organised", phrase: "with other people, under rules" },
    { n: 3, name: "The business finds customers", phrase: "something a customer values" },
    { n: 4, name: "The business keeps score", phrase: "more than it costs" },
    { n: 5, name: "The business chooses its future", phrase: "over time, under uncertainty" }
  ];

  DATA.rooms = [
    {
      n: 1, act: 1, name: "Markets and the margin",
      items: ["I-01", "I-02", "I-03", "I-20"],
      root: "Resources are scarce, so every choice costs the best alternative you gave up. People decide at the margin: do a little more only while the extra benefit beats the extra cost. A market price is the point where the buyers' margin meets the sellers' margin."
    },
    {
      n: 2, act: 1, name: "Money, jobs, currencies, capital",
      items: ["I-05", "I-07", "II-03", "II-20"],
      root: "Every macro market is the same cross with a different price. The interest rate is the price of money, the real wage is the price of labour, the exchange rate is the price of a currency, and the expected return is the price of capital. Move one price and the others follow."
    },
    {
      n: 3, act: 2, name: "Promises and liability",
      items: ["I-04", "I-12", "II-04", "II-16"],
      root: "Law makes promises enforceable and decides who carries the loss when things go wrong. A company is a legal person that separates the risk of the business from its owners. A contract is a promise the state will enforce. Insolvency law is the queue in front of an empty till."
    },
    {
      n: 4, act: 2, name: "People and structure",
      items: ["I-17", "I-18", "I-11"],
      root: "Splitting work multiplies output, but it creates two problems: coordination (who does what, who decides) and motivation (why would they bother). Structure answers the first. Goals, HR and culture answer the second."
    },
    {
      n: 5, act: 2, name: "Managing and deciding",
      items: ["II-01", "II-02", "II-19", "II-18"],
      root: "Managing is getting results through other people with incomplete information. A manager's product is decisions, the raw material of decisions is information, and plans, structure, leadership and control turn decisions into action."
    },
    {
      n: 6, act: 3, name: "Who is the customer",
      items: ["I-13", "I-14", "I-15", "I-16"],
      root: "Nobody buys a product. People buy a solution to their problem, and they pick the offer with the highest value as they see it: benefits minus all costs. Customers differ, so choose whom to serve before you design anything."
    },
    {
      n: 7, act: 3, name: "The offer: four Ps",
      items: ["II-10", "II-11", "II-12", "II-17"],
      root: "The marketing mix is one promise told four ways to the chosen customer. Product creates the value, price captures part of it, promotion makes it known, place delivers it. The four must tell the same story."
    },
    {
      n: 8, act: 4, name: "Keeping score",
      items: ["I-08", "I-09", "I-10", "II-13", "I-06"],
      root: "You cannot manage what you cannot measure. Accounting measures a firm with one identity (assets equal equity plus liabilities) and one warning (profit is not cash). Finance adds time: money today is worth more than money tomorrow. Statistics separates signal from noise."
    },
    {
      n: 9, act: 5, name: "Strategy",
      items: ["I-19", "II-07", "II-08", "II-09"],
      root: "Strategy is choosing where to compete and how to win, so that what the firm can do fits what the world wants and allows. It always includes deciding what not to do."
    },
    {
      n: 10, act: 5, name: "Plan, risk, growth, decline",
      items: ["II-05", "II-06", "II-14", "II-15"],
      root: "A venture is a bet on an uncertain future. The business plan states the bet, risk analysis asks what happens if it is wrong, and the life cycle says the bet must change as the firm grows, because the solution of each stage causes the next crisis."
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
