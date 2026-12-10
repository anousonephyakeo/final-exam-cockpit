/* The short answer for the cards of act II: for each point of the skeleton, the note to write on the
   exam paper and the line to say out loud, then one example. `points` follows the card's `say` list.
   Each pair is [note, line]. Company forms are said in full, so the short names stay on the paper. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.answers = Object.assign({}, DATA.answers, {
    /* Room 3: promises and liability */
    "I-04": {
      points: [
        ["Business association: members, contributions, shared profit and loss.",
          "A business association is founded by its members for joint business activity. Each member gives a contribution, and they share the profit and the loss. It has its own name, seat, assets and legal personality."],
        ["Terms: members, capital, liability, instrument, officers, register.",
          "The key terms are members, contributions, registered capital and limited or unlimited liability. The instrument of constitution founds the company, executive officers manage it, and the company register is public."],
        ["Forms: kkt, bt, kft, rt. A closed list.",
          "There are four forms: general partnership, limited partnership, limited liability company and company limited by shares. The list is closed, so founders can choose only a form defined by law."],
        ["Freedom: anyone may found or join, and shape the rules freely.",
          "Freedom of association means that natural and legal persons may freely found a business association or join one. They may also shape its internal rules, where the law does not forbid it."],
        ["Limits: legal forms only, licences, minimum capital.",
          "But there are limits. Only the legal forms may be used, some activities need a licence, and some forms need a minimum capital."],
        ["Steps: choose form → sign instrument → file in 30 days. Contributions by set dates.",
          "To found a company, choose the form and sign the instrument of constitution with a lawyer or a notary. Provide the contributions by the dates it sets. File with the court of registry within 30 days, and the company becomes a legal person on registration."],
        ["Pre-company: between signing and registration.",
          "Between signing and registration, the firm is a pre-company. It may start business only after the registration request is filed."]
      ],
      example: ["Two friends: a kft with HUF 3 million and the template articles.",
        "For example, two friends found a limited liability company with 3 million forints of capital. With the template articles, the court can register it in a day or two."]
    },
    "I-12": {
      points: [
        ["Sole proprietor: one person, liable with all personal assets.",
          "A sole proprietor is one natural person who does business in their own name. They are liable with all their personal assets."],
        ["Kkt: all members unlimited. Bt: at least 1 unlimited, 1 limited. No minimum capital.",
          "In a general partnership, all members have unlimited liability. In a limited partnership, at least one member has unlimited liability, and at least one risks only the contribution. Neither needs a minimum capital."],
        ["Kft: capital from HUF 3 million. Members not liable. Most common.",
          "The limited liability company needs at least 3 million forints of capital. Members are not liable for the company's debts. It is the most common form."],
        ["Rt: shares. Zrt from HUF 5 million. Nyrt (listed) from HUF 20 million.",
          "The company limited by shares has share capital divided into shares. The private form needs at least 5 million forints, and the public form needs 20 million. It has a general meeting, a board of directors and an auditor."],
        ["Agreement: offer + acceptance. Contract: an agreement the law enforces.",
          "An agreement is an offer that is accepted. A contract is an agreement that the law enforces. So every contract is an agreement, but not every agreement is a contract."],
        ["Elements: offer, acceptance, intention, capacity, consent, lawful object, form.",
          "The elements are offer and acceptance, the intention to create legal relations and the capacity of the parties. We also need free consent, a lawful object and the required form."],
        ["Types: written, oral, implied. Sale, lease, contract for work, loan, employment.",
          "Contracts can be written, oral or implied by conduct. They can also be valid, void or voidable. By subject, there are contracts of sale, lease, agency, loan and employment, and contracts for work."]
      ],
      example: ["Low-risk consultant: bt. Big contracts and bank loans: kft.",
        "For example, a freelance consultant with low risk may choose a limited partnership. A firm that signs large contracts prefers a limited liability company, to protect private assets."]
    },
    "II-04": {
      points: [
        ["Subjects: natural persons, legal persons, the state.",
          "A legal relationship has three parts: subjects, content and object. The subjects are those who can hold rights and duties: natural persons, legal persons and the state."],
        ["Content: rights of one side, duties of the other.",
          "The content is the rights of one side and the matching duties of the other side."],
        ["Object: direct = conduct (give, do, refrain). Indirect = the thing.",
          "The object is what the rights and duties aim at. The direct object is conduct: to give, to do or to refrain. The indirect object is the thing or service itself."],
        ["Public benefit: associations, foundations, non-profit companies.",
          "Public benefit organisations are non-profit and serve a public purpose, like health or education. The typical forms are associations, foundations and non-profit companies. They do not distribute profit."],
        ["Business entities: sole proprietor, kkt, bt, kft, rt, cooperative.",
          "The major business entities are sole proprietors, general and limited partnerships, limited liability companies, companies limited by shares and cooperatives."],
        ["Company: all its assets. Members: unlimited (kkt) or limited (kft, rt).",
          "The company always answers for its debts with all of its assets. Members answer differently. In a general partnership liability is unlimited, and in a limited liability company it is limited to the contribution."],
        ["Exceptions: abuse lifts the limit. Executives liable near insolvency.",
          "There are exceptions. Limited liability can be lifted if it is abused. Executives can be liable if they ignore the creditors' interests when insolvency threatens."]
      ],
      example: ["A kft fails: debts 50 m, assets 10 m. Creditors lose 40 m.",
        "For example, a limited liability company fails with debts of 50 million and assets of 10 million. The creditors lose 40 million, and the members lose only their contributions."]
    },
    "II-16": {
      points: [
        ["Enforceable: validly formed, right form, not time-barred (5 years).",
          "A contract is enforceable when it is validly formed, has the required form and the claim is not time-barred. In Hungary, the general limitation period is five years."],
        ["Valid: agreement, capacity, free consent, lawful object, form.",
          "A valid contract needs agreement on the essential terms and parties with legal capacity. It also needs free consent, a lawful and possible object, and the required form."],
        ["Void: invalid from the start. Illegal, sham, usury, no capacity.",
          "A void contract is invalid from the start, and no action is needed. Typical cases are illegal or sham contracts, usury and lack of capacity."],
        ["Voidable: valid until contested (1 year). Mistake, deceit, threat.",
          "A voidable contract is valid until the injured party contests it, in Hungary within one year. Typical cases are mistake, deceit and unlawful threat."],
        ["Bankruptcy: rescue, debtor starts it. Moratorium 180 days. Composition.",
          "Bankruptcy is a rescue procedure that only the debtor can start. The court gives a payment moratorium of 180 days. The aim is a composition agreement with the creditors."],
        ["Liquidation: insolvent debtor. Liquidator sells assets, pays in order.",
          "Liquidation is for an insolvent debtor. A liquidator replaces management, sells the assets and pays the creditors in the order of the law. The company ends without a legal successor."],
        ["Winding-up: solvent, owners decide. All creditors paid in full.",
          "In winding-up, the owners of a solvent company decide to close it. A receiver pays every creditor in full and gives the rest to the members."]
      ],
      example: ["Owners retire: winding-up. Unpaid suppliers: liquidation. Shock: bankruptcy.",
        "For example, a solvent family firm whose owners retire chooses winding-up. A builder who does not pay suppliers faces liquidation. A sound retailer after a temporary shock asks for bankruptcy protection."]
    },

    /* Room 4: people and structure */
    "I-17": {
      points: [
        ["Venture: aim is to satisfy consumer needs at a profit. Own capital, risk.",
          "A business venture is a human activity whose fundamental aim is to satisfy consumer needs while making a profit. Its marks are the profit motive, risking one's own capital, autonomy and a real market."],
        ["Stakeholders: internal (owners, managers, staff) and external.",
          "A stakeholder is any person or group that affects the firm or is affected by it. Internal stakeholders are owners, managers and employees. External ones are customers, suppliers, banks, the state and local communities."],
        ["Why: keep cooperation, balance interests, cut risk, protect reputation.",
          "We manage stakeholders to keep the cooperation of the key groups. We also balance their interests, reduce risk and protect the firm's reputation."],
        ["Process: identify, analyse, rank, engage, monitor. Power-interest matrix.",
          "First identify the stakeholders and analyse their interests and power. Then rank them, choose how to engage each group, act and monitor. The power-interest matrix shows how to treat each group."],
        ["Goals: fundamental goal → mission → strategic → operational.",
          "The hierarchy of objectives starts with the fundamental goal and the mission. Then come long-term strategic goals and short-term operational goals. Each lower goal is a means to the one above."],
        ["SMART goals. Shareholder view or stakeholder view.",
          "Good goals are specific, measurable, achievable, relevant and time-bound. The shareholder view puts the owners first, and the stakeholder view balances all groups."]
      ],
      example: ["Factory expands: owners want profit, neighbours fear noise.",
        "For example, a factory wants to expand. The owners want profit, the neighbours fear noise, and the town wants jobs. Management must rank these claims and answer each one."]
    },
    "I-18": {
      points: [
        ["4 traits: division of labour, authority, coordination, configuration.",
          "An organisational structure has four characteristics: the division of labour, the division of authority, the coordination tools and the configuration."],
        ["Linear: one boss, clear, overloaded. Line-staff: + expert advisers.",
          "In a linear structure everyone has one boss. It is clear and fast, but the leader is overloaded. Line-staff adds expert advisers."],
        ["Functional: by function. Efficient, but weak cooperation.",
          "A functional structure has departments like production, marketing and finance. It is efficient, but cooperation across functions is weak."],
        ["Divisional: by product or region. Near the market, but duplication.",
          "A divisional structure has units by product, region or customer. It is close to the market, but resources are duplicated."],
        ["Matrix: two bosses (function + project). Flexible, but conflict.",
          "A matrix has two lines of authority: function and project. It is flexible, but two bosses mean conflict."],
        ["Centralised: control, but slow. Decentralised: fast, but less control.",
          "A centralised organisation gives unified direction and control, but it is slow. A decentralised one is fast and motivating, but it risks weaker control."],
        ["Job sharing = division of labour. Theory: skill, time. Practice: training, clear duty.",
          "Job sharing here means the division of labour. In theory it raises skill and saves time, and in practice it eases training and makes responsibility clear. Its limit is monotony, and in labour law the term also means two employees sharing one job."],
        ["Jobs: managerial or subordinate, line or staff. Description: tasks, authority.",
          "Jobs are managerial or subordinate, line or staff, manual or intellectual. A job description states the title, the purpose, the tasks, the authority and the responsibility."]
      ],
      example: ["5 people: linear. 50: functional. 3 product lines: divisional.",
        "For example, a start-up of five people is linear. At fifty people it builds functions. With three product lines in three countries, it moves to divisions."]
    },
    "I-11": {
      points: [
        ["Human capital: knowledge, skills, motivation. Hired, not owned.",
          "Human capital is the knowledge, skills, experience and motivation of people. It is special because it cannot be owned, only hired. It has its own will, it grows with use, and it can walk away."],
        ["HR: planning, recruitment, training, appraisal, pay, careers.",
          "The main HR functions are workforce planning, recruitment and selection, training and development, performance appraisal, pay and career management."],
        ["Enrichment: more depth (autonomy, responsibility). Aim: motivation.",
          "Job enrichment gives a job more depth: more autonomy and responsibility. The aims are higher motivation, satisfaction and quality, with lower turnover."],
        ["How: decision rights, whole tasks, customer contact, feedback.",
          "We enrich a job when we hand over decision rights, give whole tasks, allow customer contact and give feedback. Job enlargement only adds more tasks of the same level."],
        ["Culture: shared values. Code of ethics: its written part.",
          "Organisational culture is the shared values and norms: the way we do things here. The code of ethics is its written part. In HR, both guide selection, appraisal, reward and discipline."],
        ["Internal: promotion, transfer. Cheap, fast. But no new ideas.",
          "Internal sources are promotion, transfer and rotation. They are cheap, fast and motivating, but no new ideas arrive."],
        ["External: adverts, agencies, universities. New skills. Costly, slow.",
          "External sources are job adverts, agencies, universities and referrals. They bring new skills and a wider choice, but they are costly and slow."]
      ],
      example: ["Call-centre agent may approve refunds alone: enrichment.",
        "For example, a call-centre agent who may approve refunds without asking has an enriched job. Giving her e-mails on top of calls is only enlargement."]
    },

    /* Room 5: managing and deciding */
    "II-01": {
      points: [
        ["Management: reach goals through other people's work.",
          "Management means coordinating human, financial, physical and information resources. The aim is to reach the organisation's goals effectively and efficiently."],
        ["Fayol: 5 functions. Today 4: planning, organising, leading, controlling.",
          "Fayol named five functions, and today four are usual. Planning sets goals, and organising arranges tasks and resources. Leading motivates people, and controlling measures results against the plan."],
        ["Integrated: one continuous cycle. The firm is an open system.",
          "In the integrated approach, the functions are one continuous cycle. Each needs the others, and decision-making and communication run through all of them."],
        ["Contingency: no one best way. It depends on the situation.",
          "Contingency theory says no structure or style is best everywhere. It depends on the environment, technology, size, strategy and people. Stable environments suit mechanistic organisations, and dynamic ones suit organic organisations."],
        ["Change: incremental or radical, reactive or anticipatory, planned or emergent.",
          "Change can be incremental or radical. It can be reactive or anticipatory, and planned or emergent."],
        ["In change: plan the vision, reorganise, lead people, control milestones.",
          "In a change, planning sets the vision and the steps. Organising redesigns structure and roles. Leading handles resistance, and controlling tracks milestones."],
        ["Lewin: unfreeze, change, refreeze. Kotter: 8 steps.",
          "Lewin's model has three steps: unfreeze, change and refreeze. Kotter's eight steps start with urgency and end by anchoring the change in the culture."]
      ],
      example: ["Bank goes online: digital vision, new teams, anxious staff, tracking.",
        "For example, a bank moves its branches online. Planning sets the digital vision, and organising builds new teams. Leading wins over anxious staff, and controlling tracks how many customers switch."]
    },
    "II-02": {
      points: [
        ["Tools: goals, planning, delegation, decisions, communication, control.",
          "The most important management tools are goal setting, planning, delegation, decision-making, communication, incentives and control."],
        ["Decisions: alone or group. Programmed or new. Analysis, intuition.",
          "Decisions are made alone or in a group. Routine cases are programmed, and new cases are not. Methods are rational analysis, intuition and group techniques like brainstorming."],
        ["Communication: sender → channel → receiver → feedback. Noise.",
          "Communication passes on information and meaning, from the sender through a channel to the receiver, with feedback. It informs, coordinates, motivates and controls."],
        ["Motivation: inner drive to satisfy a need. Performance = ability × motivation.",
          "Motivation is the inner drive that starts and directs behaviour to satisfy a need. Performance is ability times motivation. So the leader ties personal needs to the organisation's goals."],
        ["Draw Maslow. Herzberg: hygiene, motivators. McClelland. McGregor: X and Y.",
          "Content theories say what motivates. Maslow has a hierarchy of needs, from physiological needs to self-actualisation. Herzberg separates hygiene factors from motivators, and McGregor describes Theory X and Theory Y."],
        ["Process: Vroom (expectancy), Adams (equity), Locke (goals).",
          "Process theories say how motivation works. Vroom says people try hard if they expect effort to bring performance and performance to bring a reward they value. Adams says people compare their effort and reward with those of others, and Locke says hard, specific goals motivate."],
        ["Styles: autocratic (fast), democratic (commitment, slow), laissez-faire.",
          "The autocratic style is fast but lowers morale, and the democratic style brings commitment but is slow. Laissez-faire gives experts freedom but risks drift. The best style depends on the task and on how able and willing the followers are."]
      ],
      example: ["Pay rise: no dissatisfaction. Recognition: real motivation (Herzberg).",
        "For example, a pay rise removes dissatisfaction, but people rarely try harder for long. Recognition and more responsibility do motivate, which is Herzberg's point."]
    },
    "II-19": {
      points: [
        ["Steps: problem, criteria, information, alternatives, evaluate, choose, implement, review.",
          "The decision process starts when we define the problem and set the criteria. Then we gather information, develop alternatives, evaluate them and choose. Finally we implement and review."],
        ["Kinds: programmed or not. Strategic, tactical, operational.",
          "Decisions are programmed for routine cases and non-programmed for new ones. They are strategic, tactical or operational, and individual or group."],
        ["Simon: bounded rationality. Managers satisfice: good enough.",
          "The rational model optimises. But time and information are limited, which Simon calls bounded rationality. So managers satisfice: they take the first option that is good enough."],
        ["Certainty: optimise (break-even, NPV). Risk: expected value, decision tree.",
          "Under certainty, each alternative has one known outcome, so we optimise with break-even analysis or net present value. Under risk, the probabilities are known, so we use expected value and decision trees."],
        ["Uncertainty: maximin, maximax, Hurwicz, Laplace, Savage.",
          "Under uncertainty, the probabilities are unknown, so we choose by a rule. Maximin is for the pessimist, and maximax is for the optimist. Other rules are Hurwicz, Laplace and Savage's minimax regret."],
        ["Also: scoring matrix, cost-benefit, brainstorming, Delphi.",
          "Other methods are the weighted scoring matrix and cost-benefit analysis. In groups, we use brainstorming, the Delphi method and the nominal group technique."],
        ["Use: rules for routine, models for numbers, groups for new problems.",
          "We use rules for routine cases and quantitative models for measurable problems. For new problems, we use group or expert methods."]
      ],
      example: ["Supplier: price 40%, quality 30%, delivery 30%. Highest score wins.",
        "For example, to choose a supplier, I weight price at 40 percent, quality at 30 and delivery at 30. I score each supplier, and the highest total wins."]
    },
    "II-18": {
      points: [
        ["Data (raw facts) → information (meaning) → knowledge (action).",
          "Data are raw facts. Information is processed data with meaning for a user. Knowledge is information combined with experience, so it can guide action."],
        ["Resource: it has a cost and a value (better decisions).",
          "Information is a resource like labour and capital. It has a cost to collect, store and protect. It has a value in better decisions and competitive advantage."],
        ["Special: not used up, cheap to copy, loses value with time, overload.",
          "But it is special. It is not used up when we use it, and it can be copied. It loses value with time, and too much of it causes overload."],
        ["Quality: accurate, relevant, timely, complete, reliable. And secure.",
          "Good information is accurate, relevant, timely, complete and reliable. It must also be secure: confidential, intact and available."],
        ["Data management: collect, store, process, protect, delete. ERP, CRM, BI.",
          "Data management means collecting, storing, processing, protecting and deleting data over its whole life cycle. The tools are databases, ERP systems, CRM and business intelligence."],
        ["Role: right data for each level, links the supply chain, compliance.",
          "In the economy, operational staff need detailed data, and top managers need condensed information. Shared data ties the supply chain together, cuts transaction costs and supports compliance."],
        ["Risks: garbage in, garbage out. Breaches. Unequal information.",
          "The risks are poor data quality, breaches of security and privacy, and unequal information between parties."]
      ],
      example: ["Card records: data. Yoghurt sales drop on Mondays: information. Monday rule: knowledge.",
        "For example, a supermarket's loyalty-card records are data. The finding that yoghurt sales drop on Mondays is information. A rule for Monday stock and prices is knowledge."]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
