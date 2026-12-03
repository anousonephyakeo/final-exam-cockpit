/* One case from tech or cybersecurity for every card: what happened, and how it ties to the card.
   `name` is the headline, `text` the story, `link` the bridge back to the theory. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});
  DATA.cases = {
    "I-01": {
      name: "The price of a zero-day",
      text: "A working iPhone exploit is rare, and governments and brokers compete to buy one. In 2019 the broker Zerodium publicly offered up to 2 million dollars for it. In 2020 it said it had been offered too many and paused buying some: supply had shifted right.",
      link: "Scarce supply and strong demand give a high price, and the price moves when a curve shifts. Market forms: cloud is an oligopoly (Amazon, Microsoft, Google), antivirus is monopolistic competition."
    },
    "I-02": {
      name: "Ransomware and the price of your own data",
      text: "A hospital with locked patient records has no substitute for its own data, and every hour offline is dangerous and expensive. Its demand for the key is very inelastic, so criminals ask for millions. A home user with a backup just walks away.",
      link: "Few substitutes and urgent need make demand inelastic. A consumer VPN app is the opposite: dozens of similar apps, so demand is elastic."
    },
    "I-03": {
      name: "Why software scales",
      text: "Building a security product costs millions in engineers before the first sale: fixed cost. Serving one more customer from the cloud costs almost nothing: marginal cost near zero. CrowdStrike reported losses for years while its sales grew fast, and kept selling.",
      link: "Fixed and variable cost, falling average cost, and the loss-minimising zone: a price above average variable cost still pays back part of the fixed cost."
    },
    "I-20": {
      name: "A security testing firm's year",
      text: "A firm delivers 100 penetration tests in a year (yield) worth 200 million forints at list price (production value). It invoices 90 of them for 180 million (turnover) and is paid 150 million by December (cash income). Ten tests are still in progress.",
      link: "The farmer's four steps in a service firm: output, its value, what was sold, what was paid. Marginal analysis: take test 101 only if its fee beats its extra cost."
    },
    "I-05": {
      name: "Bangladesh Bank heist, 2016",
      text: "Hackers got inside the central bank of Bangladesh and sent false payment orders from its account at the Federal Reserve Bank of New York. They asked for almost 1 billion dollars. Most orders were stopped, but 81 million reached accounts in the Philippines.",
      link: "It shows the top tier of banking: central banks hold accounts with each other and settle for the commercial banks below. Trust in that tier is what money rests on."
    },
    "I-07": {
      name: "The cybersecurity skills gap",
      text: "The industry body ISC2 estimated in 2023 that the world lacked about 4 million security professionals. Firms want to hire far more people than exist, so the workers are the shorter side and salaries rise. Training takes years, so supply reacts slowly.",
      link: "Excess demand for labour, the shorter side principle, and a structural mismatch: the skills on offer are not the skills the jobs need."
    },
    "II-03": {
      name: "A cloud bill in dollars",
      text: "A Budapest start-up pays Amazon for cloud servers in dollars. When the forint weakens by 10%, the bill rises 10% in forints without one more server. A Hungarian security firm that sells tests to German clients for euros is the mirror image: it gains.",
      link: "The exchange rate changes costs and competitiveness. Both payments are trade in services, booked in the current account of the balance of payments."
    },
    "II-20": {
      name: "A chip factory moves abroad",
      text: "Taiwan's TSMC, the largest contract chip maker, is building plants in Arizona worth tens of billions of dollars. US subsidies pull it there, and so do customers such as Apple who want supply inside the country. A fund that only buys TSMC shares builds nothing.",
      link: "Building and controlling a plant is direct investment, here market-seeking and strategic. Buying shares for the return is portfolio investment. The host gains jobs and know-how."
    },
    "I-04": {
      name: "Founding a security testing company",
      text: "Two penetration testers leave their jobs and found a limited liability company with HUF 3 million of capital and the template articles. Once the court registers it, the company, not the two friends, signs with clients and answers if a test takes a server down.",
      link: "Legal personality and the founding steps. In the pre-company phase the firm can already sign contracts, marked as being under registration."
    },
    "I-12": {
      name: "The contract that makes hacking legal",
      text: "Breaking into a network is a crime without consent and a service with it. The contract says what may be tested, when, how, and who pays for damage. In 2019 two testers hired to test Iowa courthouses were arrested on the job, because it was disputed who could approve it.",
      link: "A contract needs capable parties, real agreement, a lawful object and a clear subject. It also shows why testers work through a limited company."
    },
    "II-04": {
      name: "Target, 2013: who pays after a breach?",
      text: "Attackers reached the US retailer Target through a small air-conditioning supplier and stole about 40 million card numbers. Three legal relationships appeared at once: Target and its customers, Target and the supplier, Target and the banks.",
      link: "Each relationship has subjects, content (rights and duties) and an object. Liability: the company pays with its own assets, the shareholders lose only what they put in."
    },
    "II-16": {
      name: "Travelex: from ransomware to insolvency",
      text: "On New Year's Eve 2019 ransomware shut down the currency firm Travelex for weeks. Then the pandemic stopped travel. In August 2020 its UK business entered an insolvency procedure: about 1,300 jobs were lost and a smaller company was rescued.",
      link: "A firm with a sound core hit by shocks is restructured, as in bankruptcy protection. If nothing were worth saving, creditors would ask for liquidation."
    },
    "I-17": {
      name: "Equifax breach, 2017",
      text: "Attackers used an unpatched web server to steal the data of about 147 million people from the credit bureau Equifax. Every stakeholder reacted: consumers sued, regulators fined, the share price fell, the chief executive left, and the settlement cost up to 700 million dollars.",
      link: "Stakeholders with power and interest punish a firm that ignores them. Protecting their data belongs among the firm's goals, not only in the IT budget."
    },
    "I-18": {
      name: "Where does the security chief sit?",
      text: "In many firms the security chief reports to the IT director. So the person who must say 'this system is not safe' works for the person who must deliver it on time. Firms that move security under the chief executive or the risk officer get more honest warnings.",
      link: "Structure decides who decides: reporting lines, line or staff role, and authority that matches responsibility. A security operations centre is a functional unit."
    },
    "I-11": {
      name: "MGM Resorts, 2023: one phone call",
      text: "According to press reports, attackers looked up an MGM employee online, phoned the IT help desk as that person and got the login reset. Hotels and casinos in Las Vegas were disrupted for days. MGM put the cost at about 100 million dollars.",
      link: "People are the asset and the risk. Selection, training and job design for help-desk staff protect the firm. Enrichment: an analyst who may isolate a laptop without asking first."
    },
    "II-01": {
      name: "Running an incident at 2 a.m.",
      text: "A firm finds ransomware in the night. Planning: the response plan written last year says what comes first. Organising: one commander, one person for communication. Leading: keeping tired people calm. Controlling: afterwards, measure time to detect and to recover.",
      link: "The four functions in one night. Contingency theory: a command style fits the crisis, a participative style fits the review the week after."
    },
    "II-02": {
      name: "Why hackers hunt bugs",
      text: "Thousands of researchers look for bugs in companies' systems through bug bounty programmes. Money matters, but in the platforms' surveys they also name learning, the challenge and their place on a public ranking. Analysts on night shifts burn out whatever the salary.",
      link: "Herzberg: pay and shifts are hygiene factors, challenge and recognition are the motivators. Maslow: esteem and self-fulfilment."
    },
    "II-19": {
      name: "Colonial Pipeline, 2021: pay or not?",
      text: "Ransomware hit the largest fuel pipeline on the US east coast. Within a day management paid 75 bitcoin, about 4.4 million dollars, not knowing whether the key would work. The pipeline still stayed shut for about five days. Later 2.3 million dollars were recovered.",
      link: "A one-off decision under uncertainty and time pressure: few facts, no probabilities, bounded rationality, a good-enough choice instead of the best one."
    },
    "II-18": {
      name: "From logs to a decision",
      text: "Firewalls and servers write millions of log lines a day: data. A monitoring system links them and reports 'one account logged in from two countries within ten minutes': information. The analyst's rule 'that is a stolen password, lock the account' is knowledge.",
      link: "Data, information, knowledge. Information can be copied without being used up, which is why a breach is a theft where nothing goes missing."
    },
    "I-13": {
      name: "Selling a password manager",
      text: "Product: an app that remembers your passwords. Price: a monthly subscription with a free trial. Place: app stores and the browser. Promotion: reviews and experts' recommendations. As a service it also needs people (support), process (recovering an account) and evidence (audit reports).",
      link: "The 4Ps plus the three service Ps. Security is intangible, the first letter of HIPI, so the buyer looks for evidence that the firm can be trusted."
    },
    "I-14": {
      name: "Why people skip the second login step",
      text: "Two-step login protects an account, and most people know it. Yet Twitter reported in 2021 that only about 2.6% of its active accounts had switched it on. The benefit is invisible until the day of an attack. The cost, ten extra seconds at every login, is felt daily.",
      link: "Customer value is perceived benefit minus perceived cost. Perception and motivation decide, not the objective risk. So firms make security the default."
    },
    "I-15": {
      name: "Three security firms, three targets",
      text: "One market, very different buyers. CrowdStrike targets large enterprises with the line 'We stop breaches'. Malwarebytes began with home users who wanted a simple clean-up tool. Microsoft targets firms that already pay for Windows and Office: security in the bundle.",
      link: "Segment by size and need, target one group, position with one clear promise in the buyer's mind."
    },
    "I-16": {
      name: "SolarWinds, 2020: attack through a supplier",
      text: "Attackers hid malicious code inside an update of SolarWinds' network software Orion. Up to 18,000 customers installed it, among them US government departments and large companies, because the update came from a supplier they trusted.",
      link: "A firm is only as secure as its supply chain. In organisational buying, the buying centre now checks a supplier's security next to price and quality."
    },
    "II-10": {
      name: "From antivirus to the next product",
      text: "Classic antivirus is mature: almost every PC has one, growth is slow and Windows includes one for free. Tools that watch behaviour instead of known viruses are in growth. Adobe Flash shows the end of the curve: after years of security holes it was retired on 31 December 2020.",
      link: "The life-cycle stages, and BCG: antivirus is the cash cow that pays for the star. Security updates belong to the augmented product."
    },
    "II-11": {
      name: "How security is priced",
      text: "One more copy of security software costs almost nothing, so cost-based prices make no sense. Vendors charge per user per year and set the level by the damage avoided: IBM put the average cost of a data breach at 4.88 million dollars in 2024. Microsoft bundles security into Office licences instead.",
      link: "Demand-oriented pricing by perceived value, against competitor-oriented bundling. For a new product: a free tier to win the market."
    },
    "II-12": {
      name: "A breach report as promotion",
      text: "Every year Verizon gives away its Data Breach Investigations Report. Journalists and security teams quote it everywhere, and each quote carries the Verizon name. At trade shows such as RSA Conference the same vendors use personal selling, free trials and gifts at the stand.",
      link: "Public relations builds trust, which matters most for a product the buyer cannot test. Trials and show offers are sales promotion for business buyers."
    },
    "II-17": {
      name: "Maersk and NotPetya, 2017",
      text: "Malware that began in Ukraine wiped the computers of Maersk, then the world's largest container line. Port terminals stopped and staff took bookings by phone and on paper. Maersk rebuilt 4,000 servers and 45,000 PCs in ten days. The loss: up to 300 million dollars.",
      link: "Logistics moves information as well as goods. When the information flow stops, the goods stop, and customer service falls to zero."
    },
    "I-08": {
      name: "A breach in the accounts",
      text: "After its 2017 breach Equifax had to show the damage in its reports. Legal fees, free credit monitoring for victims and new security spending were expenses in the profit and loss account. Expected settlements became a liability in the balance sheet before any cash was paid.",
      link: "Accrual and prudence: a cost belongs to the period that caused it, and a probable future payment is booked as a provision."
    },
    "I-09": {
      name: "Servers on the balance sheet",
      text: "A firm buys servers for 12 million forints and plans four years of use: 3 million of depreciation a year. From 2023 Google's parent Alphabet counted six years of life for its servers instead of four. That one estimate cut its depreciation by about 3.9 billion dollars that year.",
      link: "Fixed assets and straight-line depreciation. The estimate of useful life changes the profit without changing the cash. Renting cloud servers is a cost, not an asset."
    },
    "I-10": {
      name: "The breach discount: Verizon buys Yahoo",
      text: "In 2016 Verizon agreed to buy Yahoo's internet business for 4.83 billion dollars. Then Yahoo disclosed two huge data breaches. The buyer went back to the table, and in 2017 the price was cut by 350 million dollars.",
      link: "Company value is the present value of expected future cash flows. A breach lowers the expected cash and raises the risk, so the value falls."
    },
    "II-13": {
      name: "Is the security tool worth it?",
      text: "A monitoring tool costs 1,000 today and should prevent losses of 400 a year for three years. At a 10% discount rate those savings are worth 995 today, so NPV is minus 5: do not buy. If it prevents 450 a year, the savings are worth 1,119 and NPV is plus 119: buy.",
      link: "Avoided losses are cash flows too. Security people call it return on security investment. It is plain NPV with the time value of money."
    },
    "I-06": {
      name: "Finding the attacker in the numbers",
      text: "An employee downloads about 50 megabytes a day, with a standard deviation of 5. One night the account downloads 5,000. The system flags it as far outside the usual spread. The catch: with a million events a day, a test that is 99.9% right still raises about 1,000 false alarms.",
      link: "The mean and the dispersion define normal, and an outlier signals the unusual. A trend line shows whether attacks are rising."
    },
    "I-19": {
      name: "SWOT for a small security firm",
      text: "A ten-person testing firm in Budapest. Strength: certified experts. Weakness: three clients bring most of the income. Opportunity: the EU's NIS2 directive obliges thousands of firms to manage cyber risk. Threat: big audit firms sell the same service in a bundle.",
      link: "A legal change in the environment meets internal diagnostics. Strategy pairs the strength with the opportunity: a fixed-price NIS2 check for mid-sized firms."
    },
    "II-07": {
      name: "Microsoft puts security first, 2024",
      text: "Corporate level: after several breaches, Microsoft's chief executive told all staff in 2024 that security comes before everything else, and part of the top managers' pay was tied to it. Business level: security sold inside the Microsoft 365 bundle. Functional level: engineering rules such as faster patching.",
      link: "One decision runs down from corporate to business to functional level. Strategy becomes real only in operations."
    },
    "II-08": {
      name: "Five forces for security vendors",
      text: "Rivalry: thousands of vendors. Buyers: big clients want fewer suppliers and push for bundles. Suppliers: scarce experts and the three big clouds. Substitutes: security built into Windows for free. Entrants: easy to start, hard to win trust. Result: fast growth, yet many vendors earn no profit.",
      link: "Porter's five forces explain an industry's profitability. PEST adds the legal push from rules such as NIS2 and GDPR."
    },
    "II-09": {
      name: "A scorecard for security",
      text: "Learning: every employee passes phishing training. Process: critical patches installed within 7 days, attacks detected within an hour. Customer: no outage, and clients pass their audits. Financial: lower losses from incidents and a lower insurance premium.",
      link: "The four perspectives of the Balanced Scorecard, linked as a strategy map: trained people run better processes, which keep customers, which protects profit."
    },
    "II-05": {
      name: "A business plan for a security start-up",
      text: "You plan a firm that runs security tests for banks. The lender reads your cash-flow plan: clients pay 60 days after a test, salaries are due every month. An investor reads the team and the market: how many firms must be tested by law? A big client reads your references.",
      link: "One plan, several readers, each starting with a different chapter. Yearly retests give recurring income, which makes the financial plan convincing."
    },
    "II-06": {
      name: "Cyber risk in numbers, and the Merck case",
      text: "Security teams price a risk as loss per event times events per year: a 20 million loss once in ten years is 2 million a year. Then avoid, reduce, transfer or accept. Transfer has limits: after NotPetya cost Merck 1.4 billion dollars, its insurers called it an act of war and refused. Merck won in court.",
      link: "Probability times impact, and the four responses. The risk chapter must test whether a transfer, such as insurance, really holds."
    },
    "II-14": {
      name: "Israel's cybersecurity cluster",
      text: "A country of about ten million people founded security firms such as Check Point and Wiz. Factor conditions: army intelligence units train thousands of young specialists. Demand: a state under constant attack. Related industries: venture capital and universities nearby. Rivalry: hundreds of start-ups in a few cities.",
      link: "All four corners of Porter's diamond in one place, with government as the extra factor."
    },
    "II-15": {
      name: "CrowdStrike, 2024: growth meets control",
      text: "Founded in 2011, CrowdStrike grew fast by pushing updates to customers within minutes. On 19 July 2024 one faulty update crashed about 8.5 million Windows computers and grounded flights worldwide. The answer was more control: staged rollouts, more testing, and customers choosing when updates arrive.",
      link: "Greiner: each growth phase ends in a crisis, and speed through delegation ends in a crisis of control. BlackBerry shows decline: a leader that missed the touchscreen."
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
