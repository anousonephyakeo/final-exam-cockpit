/* Act II: the business is born and organised. Rooms 3, 4 and 5. */
(function (root) {
  "use strict";
  var DATA = root.ZV_DATA;

  DATA.items = DATA.items.concat([
    {
      id: "I-04", code: "I/04.", part: "A", room: 3,
      title: "Business organizations: concepts and founding",
      q: "What are the basic concepts of business organizations? How would you interpret the freedom of association principle? What are the main steps of setting up a business organization?",
      root: "A business organization is a legal tool that lets people pool money and work as a separate legal person, and in some forms limits what each of them can lose. Anyone may found one freely, but only in the forms the law offers, because outsiders must be able to see who is liable.",
      say: [
        ["Basic concepts", "A business association is founded by its members for joint business activity, with a contribution from each, sharing the profit and bearing the loss together. It has its own name, registered seat, assets and legal personality, so it holds rights and duties in its own name."],
        ["Key terms", "Founders and members, cash and in-kind contributions, registered capital, limited or unlimited liability, the instrument of constitution, the supreme body of the members, executive officers who manage and represent, and the public company register."],
        ["The forms", "General partnership, limited partnership, limited liability company and company limited by shares. The list is closed: founders can choose only a form defined by law."],
        ["Freedom of association", "Natural and legal persons, Hungarian or foreign, may freely found a business association or join one, and may shape its internal rules as they wish wherever the law does not forbid it."],
        ["Its limits", "Only the legal forms may be used. Some activities need a licence or a set form, as banks and insurers do. A person can carry unlimited liability in only one company at a time. Some forms need a minimum capital."],
        ["Founding steps", "Choose the form and the business. Sign the instrument of constitution, countersigned by a lawyer or drawn up by a notary. Provide the contributions by the dates the instrument sets. File electronically through a legal representative with the court of registry within 30 days. The court obtains the tax number during the procedure. The company becomes a legal person on registration. It then opens a bank account, registers with the chamber of commerce and obtains any licences."],
        ["Pre-company", "Between signing and registration the firm may operate as a pre-company, marked as under registration. It may start business only after the registration request is filed."]
      ],
      eg: "Two friends found a limited liability company with the template articles of association and HUF 3 million of capital. In the simplified procedure the court can register it within a working day or two.",
      ask: [
        ["Why does the law restrict the forms you can choose?", "To protect creditors and other third parties. With a known form everybody can tell who is liable and who may sign."],
        ["When does a company become a legal person?", "When the court of registry enters it in the company register. Registration creates the legal person."]
      ],
      links: ["I-12", "II-04", "II-16", "I-17"]
    },
    {
      id: "I-12", code: "I/12.", part: "A", room: 3,
      title: "Types of business organizations; contracts",
      q: "Describe the main types of business organizations in detail. How can you define contract and separate from agreement? Which are the main elements and types of contracts?",
      root: "Forms of business differ on three questions: is it a separate legal person, how much can an owner lose, and how is capital raised. A contract is an agreement that the law will enforce.",
      say: [
        ["Sole proprietor", "One natural person doing business in their own name and liable with all personal assets. Simple and cheap, but all the risk is personal."],
        ["General and limited partnership", "In a general partnership (kkt.) all members bear unlimited, joint and several liability for the debts the company's own assets do not cover. In a limited partnership (bt.) at least one general partner has unlimited liability and at least one limited partner risks only the contribution. Neither needs a minimum capital."],
        ["Limited liability company", "The kft. has registered capital made of fixed contributions, at least HUF 3 million. Members are not liable for the company's debts. They hold business shares, decide in the members' meeting and appoint managing directors. It is the most common form."],
        ["Company limited by shares", "The rt. has share capital divided into shares, which are securities. The private form (zrt.) needs at least HUF 5 million. The public form (nyrt.), whose shares are listed, needs HUF 20 million. It has a general meeting, a board of directors and an auditor. In a zrt. one chief executive may replace the board. An nyrt. needs a supervisory board unless one combined board does both jobs."],
        ["Contract and agreement", "An agreement is a meeting of minds: an offer that is accepted. A contract is an agreement the law enforces. Every contract is an agreement, but a promise to meet for dinner is not a contract."],
        ["Elements of a contract", "Offer and acceptance, the intention to create legal relations, capacity of the parties, free consent, a lawful and possible object, the required form and, in common-law systems, consideration."],
        ["Types of contracts", "Written, oral or implied by conduct. Bilateral or unilateral. Valid, void, voidable or unenforceable. By subject: sale, lease, contract for work, agency, loan, employment, insurance and carriage."]
      ],
      eg: "A freelance consultant with low risk may choose a limited partnership. A firm that signs large contracts and borrows from banks prefers a limited liability company, to protect private assets.",
      ask: [
        ["Why would anyone accept unlimited liability?", "It is cheap and simple to set up, needs no minimum capital and can make lenders more willing to trust the firm."],
        ["Is a verbal agreement a contract?", "Yes, if it has the elements and the law does not demand writing. A sale of real estate, for example, must be in writing."]
      ],
      links: ["I-04", "II-04", "II-16"]
    },
    {
      id: "II-04", code: "II/04.", part: "B", room: 3,
      title: "Legal relationships, organisations and liability",
      q: "Describe the possible subjects, content and objects of legal relationships! Which are the main public benefit organizations and the major business entities? Show the different interpretations of financial responsibility in the case of business entities.",
      root: "A legal relationship is a relationship between people that the law regulates: someone has rights and duties concerning something. Organisations differ by purpose, profit or public benefit, and by how far their owners answer for debts.",
      say: [
        ["Subjects", "Those who can hold rights and duties: natural persons, legal persons such as companies, associations and foundations, and the state."],
        ["Content", "The rights of one side and the matching obligations of the other."],
        ["Object", "What the rights and duties are aimed at. The direct object is conduct: to give, to do or to refrain. The indirect object is the thing, service or intellectual creation concerned."],
        ["Public benefit organisations", "Non-profit organisations serving a public purpose such as health, education, culture or the environment. Typical forms are associations, foundations and non-profit companies. They can gain public-benefit status if they have adequate resources and social support. Profit is not distributed, and they must report publicly."],
        ["Business entities", "Sole proprietors, general and limited partnerships, limited liability companies, companies limited by shares, and cooperatives."],
        ["Financial responsibility", "The company itself always answers for its debts with all of its assets. Members answer differently: unlimited, joint and several liability in a general partnership and for a general partner, and liability limited to the contribution for a limited partner, a kft. member and a shareholder. Unlimited members answer only for debts the company's own assets do not cover, so a creditor must try the company first."],
        ["Exceptions", "Limited liability can be lifted if it is abused. Executives can be liable to creditors if they ignore the creditors' interests once insolvency threatens."]
      ],
      eg: "A kft. fails owing HUF 50 million with assets of HUF 10 million. The creditors lose 40 million. The members lose only their contributions, unless they abused limited liability.",
      ask: [
        ["What does joint and several liability mean?", "The creditor may claim the whole debt from any one member. That member can then recover the others' shares from them."],
        ["Why does limited liability exist?", "It caps the downside, so people dare to invest and take business risk. Part of the risk moves to creditors, who price it into their terms."]
      ],
      links: ["I-04", "I-12", "II-16", "I-17"]
    },
    {
      id: "II-16", code: "II/16.", part: "B", room: 3,
      title: "Valid contracts; bankruptcy, liquidation, winding-up",
      q: "When does a contract become enforceable? What are the criterions of valid contract and when a contract become void? What is bankruptcy, liquidation and winding-up? Summarise the main rules applicable to each procedure.",
      root: "A promise is enforceable when the law recognises it as a valid contract. When a company cannot pay its debts, the law offers a rescue (bankruptcy) or an orderly end (liquidation). The owners of a solvent company can also close it themselves (winding-up).",
      say: [
        ["Enforceable", "A contract can be enforced in court when it is validly formed by offer and acceptance, is in the required form, and the claim is not time-barred. In Hungary the general limitation period is five years. Gambling debts are an example of claims that courts will not enforce."],
        ["Valid contract", "Agreement on the essential terms, parties with legal capacity, consent free of mistake, deceit and threat, a lawful and possible object, and the form the law requires."],
        ["Void", "Invalid from the start with no action needed. The court notes it on its own, and anyone with a legal interest may rely on it. Typical cases: illegal or immoral contracts, usury, sham contracts, lack of capacity, missing form and impossible performance."],
        ["Voidable", "Valid until the injured party contests it in time, in Hungary within one year. Typical cases: mistake, deceit, unlawful threat and a gross disparity between the two performances. After invalidity the original state is restored where possible."],
        ["Bankruptcy", "A rescue procedure that only the debtor can start. The court grants a payment moratorium of 180 days, which the creditors can extend to at most 365. A trustee supervises, and the aim is a composition agreement accepted by a majority of the secured and of the unsecured creditors. If no agreement is reached, liquidation follows."],
        ["Liquidation", "For an insolvent debtor, at the request of a creditor, the debtor or the court. A debtor is insolvent, for example, when an undisputed debt is still unpaid 20 days after it fell due despite a written demand. A court-appointed liquidator replaces management, creditors file their claims within 40 days, the assets are sold and the creditors are paid in the order the law sets. The company ends without a legal successor, unless the debtor and the creditors agree a composition during the procedure."],
        ["Winding-up", "The owners of a solvent company decide to close it. A receiver calls for claims within 40 days, pays every creditor in full and distributes what remains to the members, within three years at most. If the assets do not cover the debts, liquidation must be requested."]
      ],
      eg: "A solvent family firm whose owners retire: winding-up. A builder who has not paid suppliers for months: a creditor asks for liquidation. A retailer with a sound core hit by a temporary shock: bankruptcy protection to renegotiate its debts.",
      ask: [
        ["What is the difference between void and voidable?", "A void contract was never valid and needs no challenge. A voidable contract stays valid unless the injured party contests it in time."],
        ["Why are some creditors paid before others in liquidation?", "The law ranks the claims: the costs of the procedure including wages, then secured creditors, then alimony-type claims, private persons and small firms, then tax and social security, then other creditors, and insiders last. A known ranking lets lenders price their risk in advance."]
      ],
      links: ["I-12", "II-04", "II-15", "II-06"]
    },
    {
      id: "I-17", code: "I/17.", part: "A", room: 4,
      title: "The enterprise, its stakeholders and its goals",
      q: "Define business ventures, describe and group the stakeholders of the enterprise, describe the purpose and processes of stakeholder management. Describe the hierarchy of objectives of for-profit companies.",
      root: "A business survives only while every group it depends on has enough reason to keep cooperating: customers get value, owners a return, employees pay and meaning, society no harm. Goals translate that balance from one purpose down to daily targets.",
      say: [
        ["Business venture", "A human activity whose fundamental aim is to satisfy consumer needs while making a profit. Its marks are the profit motive, risking one's own capital, autonomy and operating on a real market."],
        ["Stakeholders", "Any person or group that affects the firm or is affected by it. Internal: owners, managers and employees. External: customers, suppliers, competitors, banks, the state and local government, local communities, civil organisations and the natural environment."],
        ["Why manage them", "To keep the cooperation of the key groups, balance conflicting interests, reduce risk and protect the firm's reputation and legitimacy."],
        ["Process", "Identify the stakeholders, analyse their interests and power, rank them, choose how to engage each group, act and monitor. The power-interest matrix gives four treatments: manage closely, keep satisfied, keep informed, monitor."],
        ["Hierarchy of objectives", "The fundamental goal comes first. The mission states it for this particular firm. Long-term strategic goals follow, then short-term operational goals and targets for units and individuals. Each lower goal is a means to the one above."],
        ["Good goals", "Specific, measurable, achievable, relevant and time-bound. The shareholder view puts the owners' value first. The stakeholder view balances all groups."]
      ],
      eg: "A factory wants to expand. The owners want profit, the neighbours fear noise, the municipality wants jobs and tax. Management must rank these claims and answer each one.",
      ask: [
        ["Is profit the goal or the condition?", "Both. Profit rewards the owners and proves that the firm creates more value than it uses, but it can only be earned by satisfying customers."],
        ["Which stakeholder matters most?", "It depends on power, legitimacy and urgency in the situation, which is why the firm maps them first."]
      ],
      links: ["II-07", "II-05", "I-18", "I-11"]
    },
    {
      id: "I-18", code: "I/18.", part: "A", room: 4,
      title: "Organisational structures and jobs",
      q: "Describe the characteristics of the company's organizational structure. Describe the most important organizational structures (showing their advantages and disadvantages). Describe the advantages and disadvantages of centralised and decentralised organizations. The theoretical and practical advantages of job sharing, types of job, content of job descriptions.",
      root: "Splitting work lets people specialise and get better at it. But once work is split, someone must put it back together. An organisational structure answers four questions: how is work divided, who decides, how are the parts coordinated, and what shape results.",
      say: [
        ["Structural characteristics", "Division of labour (by function, product or region), division of authority (centralised or decentralised, one boss or several), coordination tools (hierarchy, rules, plans, teams, culture) and configuration (number of levels, span of control)."],
        ["Linear and line-staff", "Linear: one boss for everyone and unity of command. Clear and fast, but the leader is overloaded and there are no specialists. Line-staff adds expert advisers to the line managers, at the price of conflict between line and staff."],
        ["Functional", "Departments by function such as production, marketing and finance. Strong specialisation and efficiency. Weak cooperation across functions and an overloaded top. It fits a stable environment and a narrow product range."],
        ["Divisional", "Self-contained units by product, region or customer, each a profit centre. Close to the market and accountable, and the top is free for strategy. Resources are duplicated and divisions compete."],
        ["Matrix and newer forms", "Matrix: two lines of authority, function and project. Flexible, and it shares experts, but two bosses mean conflict and costly coordination. Newer forms are project, team and network organisations and holdings."],
        ["Centralised or decentralised", "Centralised: unified direction, control and consistency, but slow, far from the customer and demotivating. Decentralised: fast, uses local knowledge, motivates and develops managers, but risks inconsistency, duplication and weaker control."],
        ["Division of labour", "The item's 'job sharing' translates the Hungarian word for division of labour. Specialisation raises skill, saves switching time and allows better tools, as in Adam Smith's pin factory. In practice it eases training and makes responsibility clear. Its limit is monotony. In labour law job sharing also means two or more employees sharing one job under one contract, covering for each other: it keeps skilled part-timers but needs close coordination."],
        ["Jobs and job descriptions", "Jobs are managerial or subordinate, line or staff, manual or intellectual. A job description states the job title, the place in the hierarchy, the purpose, tasks, authority, responsibility, contacts, requirements and who substitutes."]
      ],
      eg: "A start-up of five is linear. At fifty people it builds functions. With three product lines in three countries it moves to divisions.",
      ask: [
        ["Why does structure follow strategy?", "A diversified strategy overloads a functional structure, so the firm moves to divisions. Chandler showed this in large American companies."],
        ["When would you centralise?", "In a crisis, in a small firm, when uniformity matters, or when subordinates lack experience."]
      ],
      links: ["II-01", "I-11", "II-09", "II-15"]
    },
    {
      id: "I-11", code: "I/11.", part: "A", room: 4,
      title: "Human capital and human resource management",
      q: "Define human capital as a specific resource, highlighting its differences compared to other resources. What are the main functions of human resource management? Explain the objectives of job enrichment, detailing the ways in which it can be achieved. Describe the relationship between organisational culture and code of ethics and their role in human resource management. Define the provision of staff from external and internal sources.",
      root: "People are the only resource that decides how hard it works. A machine gives what you paid for. A person gives what they are able and willing to give. So HR manages two things: ability, through selection and training, and willingness, through motivation, rewards and culture.",
      say: [
        ["Human capital", "The knowledge, skills, experience, health and motivation carried by people. It cannot be owned, only hired. It cannot be separated from the person. It has needs and a will of its own. It grows with use and training instead of wearing out, and it can walk away with its knowledge."],
        ["HR functions", "Workforce planning, job analysis and design, recruitment and selection, onboarding, training and development, performance appraisal, pay and benefits, career management, labour relations, health and safety, and separation."],
        ["Job enrichment", "Giving a job more depth: autonomy, responsibility, and planning and checking one's own work. The aims are higher inner motivation, satisfaction and quality, with lower turnover and absence."],
        ["How to enrich", "Hand over decision rights, give whole tasks instead of fragments, allow direct customer contact, give feedback, add new skills, use self-managing teams. Job enlargement only adds tasks of the same level, and job rotation moves people between jobs."],
        ["Culture and code of ethics", "Organisational culture is the shared values, beliefs and norms: the way we do things here. The code of ethics is its written part and states the expected behaviour. A code works only if leaders live it. In HR both guide selection, onboarding, appraisal, reward and discipline."],
        ["Internal sources of staff", "Promotion, transfer, rotation and talent pools. Cheap, fast and motivating, and the person is known. But the pool is small, no new ideas arrive and each move opens another gap."],
        ["External sources of staff", "Job adverts and portals, agencies and headhunters, universities, referrals and the labour office. They bring new skills and a wider choice, but are costly, slow, riskier and discouraging for insiders."]
      ],
      eg: "A call-centre agent who may now approve refunds up to a limit without asking a supervisor has an enriched job. Giving her e-mails on top of calls is only enlargement.",
      ask: [
        ["Why can you not manage people like machines?", "Their output depends on willingness. An employment contract buys time, not effort, so motivation decides the result."],
        ["Job enrichment or job enlargement?", "Enrichment is vertical: more control and responsibility. Enlargement is horizontal: more tasks of the same kind."]
      ],
      links: ["II-02", "I-18", "I-07"]
    },
    {
      id: "II-01", code: "II/01.", part: "B", room: 5,
      title: "Management functions, contingency and change",
      q: "Define the concept and functions of management, their integrated approach and contingency theory. The basic types of change and which management function plays which role in change.",
      root: "Management means reaching goals through other people's work. Its functions form a loop: decide where to go, build the vehicle, get people to drive, check the route. There is no single best way to do any of it. The right way depends on the situation.",
      say: [
        ["Concept", "Coordinating human, financial, physical and information resources to reach the organisation's goals effectively and efficiently."],
        ["Functions", "Fayol named five: planning, organising, commanding, coordinating and controlling. Today four are usual. Planning sets goals and the way to them. Organising arranges tasks, authority and resources. Leading motivates and communicates. Controlling measures results against the plan and corrects."],
        ["Integrated approach", "The functions are not separate steps but one continuous cycle in which each needs the others. Decision-making and communication run through all of them. The organisation is an open system with inputs, transformation, outputs and feedback."],
        ["Contingency theory", "No structure or style is best everywhere. Effectiveness depends on the fit with the environment, technology, size, strategy and people. Stable environments suit mechanistic organisations, dynamic ones suit organic organisations."],
        ["Types of change", "By depth: incremental change inside the existing frame, or radical change of strategy, structure and culture. By timing: reactive or anticipatory. By intent: planned or emergent. By object: strategy, structure, technology or people."],
        ["Functions during change", "Planning diagnoses the need and sets the vision and the steps. Organising redesigns structure, roles and resources. Leading explains the urgency, motivates and handles resistance. Controlling tracks milestones and anchors the new state."],
        ["Models", "Lewin: unfreeze, change, refreeze. Kotter's eight steps start with urgency and end by anchoring the change in the culture."]
      ],
      eg: "A bank moves its branches online. Planning sets the digital vision. Organising builds new teams and closes branches. Leading wins over anxious staff. Controlling tracks how many customers switch.",
      ask: [
        ["Manager or leader?", "Kotter: management copes with complexity through plans, budgets and control. Leadership copes with change through vision, alignment and motivation."],
        ["Why do people resist change?", "Fear of loss, uncertainty, habit and a lack of trust or information. Participation and honest communication reduce it."]
      ],
      links: ["II-02", "I-18", "II-07", "II-15"]
    },
    {
      id: "II-02", code: "II/02.", part: "B", room: 5,
      title: "Management tools, motivation and leadership styles",
      q: "Describe the most important management tools, decision making methods and the role of communication as a management tool. Define the concept of motivation and its role in leadership. Briefly describe the best known motivation theories. Characterise leadership styles, their advantages and disadvantages in the context.",
      root: "A leader cannot do the work for people. A leader can only change what people know, what they want and what they are allowed to decide. People act to satisfy needs, so leading means tying the firm's goals to those needs.",
      say: [
        ["Management tools", "Goal setting, planning and budgeting, delegation, decision-making, communication, incentives, control and feedback, meetings, and conflict and time management."],
        ["Decision methods", "Alone or in a group. Programmed for routine cases, non-programmed for new ones. Rational analysis such as cost-benefit comparison and decision trees, intuition, and group techniques such as brainstorming and Delphi."],
        ["Communication", "Passing on information and meaning: sender, encoding, channel, decoding, receiver and feedback, with noise at every step. It runs downward, upward and sideways, formally and informally. It informs, coordinates, motivates and controls."],
        ["Motivation", "The inner drive that starts, directs and sustains behaviour to satisfy a need. Performance is ability times motivation, so the leader's task is to line up personal needs with organisational goals."],
        ["Content theories", "Maslow: a hierarchy from physiological needs to self-actualisation. Herzberg: hygiene factors only prevent dissatisfaction, motivators create satisfaction. McClelland: achievement, power and affiliation. McGregor: Theory X managers assume people avoid work and must be controlled. Theory Y managers assume people seek responsibility and direct themselves."],
        ["Process theories", "Vroom: effort follows if people expect that effort brings performance, that performance brings reward, and that the reward matters to them. Adams: people compare their effort and reward with others. Locke: specific, hard goals motivate."],
        ["Leadership styles", "Autocratic: fast and clear, but low morale; it fits a crisis. Democratic: commitment and better ideas, but slow. Laissez-faire: freedom for experts, but drift. Situational models say the best style depends on the task and on how able and willing the followers are."]
      ],
      eg: "A pay rise removes dissatisfaction but rarely makes people try harder for long. Recognition and more responsibility do, which is Herzberg's point.",
      ask: [
        ["Which leadership style is best?", "None everywhere. It depends on the task, the time available and how able and willing the followers are."],
        ["Why can a bonus fail?", "By Vroom, if people doubt that effort leads to performance, or performance to the bonus, or if they do not value the bonus."]
      ],
      links: ["II-01", "I-11", "II-19", "II-18"]
    },
    {
      id: "II-19", code: "II/19.", part: "B", room: 5,
      title: "The decision-making process and methods",
      q: "Describe the decision-making process and describe decision-making methods and their possible uses.",
      root: "A decision is a choice between alternatives with limited information. Good decisions come from a good process: know the goal, see real alternatives, estimate the consequences, choose, then check. How you choose depends on how much you know about the outcomes: certainty, risk or uncertainty.",
      say: [
        ["Process", "Recognise and define the problem, set objectives and criteria, gather information, develop alternatives, evaluate them, choose, implement and review. Simon's short form: intelligence, design, choice."],
        ["Kinds of decisions", "Programmed (routine, rule-based) and non-programmed (new). Strategic, tactical and operational. Individual and group."],
        ["How people really decide", "The rational model optimises. In practice time and information are limited: Simon calls this bounded rationality. So managers satisfice: they take the first option that is good enough. Intuition and biases such as anchoring and sunk cost also play a part."],
        ["Certainty and risk", "Under certainty each alternative has one known outcome, so you optimise with break-even analysis, linear programming or net present value. Under risk the probabilities are known, so you use expected value, decision trees and sensitivity analysis."],
        ["Uncertainty", "When the probabilities are unknown you choose by a rule: maximin for the pessimist, maximax for the optimist, Hurwicz in between, Laplace with equal chances, or Savage's minimax regret."],
        ["Other methods", "A weighted scoring matrix for several criteria, cost-benefit analysis, and Pareto and fishbone analysis. In groups: brainstorming, the Delphi method with anonymous expert rounds, and the nominal group technique."],
        ["Which to use", "Rules for routine cases, quantitative models for measurable problems, and group or expert methods for new, ill-structured ones. Groups bring more information and acceptance, but take time and risk groupthink."]
      ],
      eg: "Choosing a supplier: weight price at 40%, quality at 30% and delivery at 30%, score each supplier, multiply and add. The highest total wins.",
      ask: [
        ["Why do managers not optimise?", "Limits of time, information and attention. They satisfice: they stop at the first option that meets their criteria."],
        ["Risk or uncertainty?", "Under risk the probabilities are known or can be estimated. Under uncertainty they are not."]
      ],
      links: ["II-02", "II-06", "II-13", "II-18"]
    },
    {
      id: "II-18", code: "II/18.", part: "B", room: 5,
      title: "Information as a resource; data management",
      q: "Describe information as a resource! Describe the role and importance of data management in economic systems.",
      root: "Data are recorded facts. Information is data that reduces uncertainty for a decision. Unlike other resources, information is not used up when it is used and can be copied at almost no cost, so its value depends on quality, timing and protection, not on quantity.",
      say: [
        ["Data, information, knowledge", "Data are raw facts. Information is processed data with meaning for a user. Knowledge is information combined with experience so that it can guide action."],
        ["Why a resource", "Like labour, capital and materials it has a cost to collect, store and protect, and a value in better decisions and competitive advantage."],
        ["What makes it special", "It is not consumed by use, can be shared and copied, loses value with time, is worth different amounts to different users, and too much of it causes overload."],
        ["Quality", "Accurate, relevant, timely, complete, reliable, understandable and worth its cost. It must also be secure: confidential, intact and available."],
        ["Data management", "Collecting, storing, organising, processing, protecting, retrieving and deleting data over its whole life cycle. The tools are databases, data warehouses, ERP systems that link finance, logistics and HR, CRM, and business intelligence."],
        ["Role in the economy", "Operational staff need detailed internal data, top managers need condensed and external information. Shared data ties the value chain and the supply chain together, cuts transaction costs and supports compliance with accounting, tax and data-protection rules."],
        ["Risks", "Poor data quality (garbage in, garbage out), breaches of security and privacy, and unequal information between parties."]
      ],
      eg: "A supermarket's loyalty-card records are data. 'Sales of yoghurt drop on Mondays' is information. A rule for Monday stock and prices is knowledge.",
      ask: [
        ["If information is a resource, why is it rarely on the balance sheet?", "Its value is hard to measure, so most of it is expensed. Only bought or developed software, databases and rights appear as intangible assets."],
        ["What is information asymmetry?", "One party knows more than the other, like the seller of a used car. It leads to adverse selection and moral hazard."]
      ],
      links: ["II-19", "I-13", "I-06", "I-08"]
    }
  ]);
})(typeof window !== "undefined" ? window : globalThis);
