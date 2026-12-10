/* The study method, what the exam is, and the research behind the method. */
(function (root) {
  "use strict";
  var DATA = (root.ZV_DATA = root.ZV_DATA || {});

  DATA.method = {
    formula: ["Close it", "Say it", "Check it", "Sleep", "Say it again"],
    loop: {
      title: "The loop for one new item",
      intro: [
        "About 20 to 25 minutes an item. The order matters: your own attempt comes before the explanation, and speaking comes before checking."
      ],
      steps: [
        ["Guess", "2 minutes", "Read the question and say out loud what you already know. Trying first, even badly, makes the explanation stick better than reading it cold."],
        ["Build", "10 to 12 minutes", "Build the idea from zero: one fact, three steps, the root idea. Learn each point with its short answer: the note to write on your exam paper and the sentences to say. Then draw the skeleton by hand on one page: five to seven keywords, one diagram, one example. Check the terms against your lecture notes."],
        ["Say", "5 minutes", "Close everything and speak the answer, 10 to 15 sentences, as if the committee sat in front of you. Record yourself if you can."],
        ["Check", "5 minutes", "Open the skeleton and mark what you missed. Write the biggest miss on your miss list and say the missing part. Then close the page and say the whole answer once more. Tap how it went."]
      ]
    },
    fingers: {
      title: "The five-finger answer",
      intro: [
        "One pattern for every item and every sub-question. If your mind goes blank at the exam, look at your hand."
      ],
      rows: [
        ["Thumb: what", "Define it in one or two sentences."],
        ["Index: kinds", "Name the types, parts or steps."],
        ["Middle: how and why", "Explain the mechanism. This is the root idea, and it is what shows understanding."],
        ["Ring: example", "One real, concrete case. Your own work experience counts."],
        ["Little: so what", "What a manager does with it, or how it links to another item."]
      ],
      outro: ["Five fingers with two or three sentences each gives the 10 to 15 sentences the committee expects."]
    },
    spacing: {
      title: "Why items come back",
      text: [
        "Forgetting is the default. Pulling an answer out of memory strengthens it far more than reading it again, and doing that with gaps in between beats doing it all at once.",
        "This page brings an item back after 1, 3, 7, 12 and 18 days each time you rate it solid, after 2 days when it was shaky and the next day when you blanked. For a test about five weeks away, research on spacing points to gaps of roughly four to seven days once an item is learned.",
        "An item counts as exam-ready after three solid, spaced answers. In the last three days every item gets one more 90-second run."
      ]
    },
    ranking: {
      title: "What works, ranked by evidence",
      intro: [
        "Checked against the published papers or their abstracts on 2 December 2026. The first two together are the core of this page: pull the answer out of your memory, and do it again on later days."
      ],
      rows: [
        ["1. Recall from memory", "One week after studying, students who had recalled a text three times remembered 61% of it. Students who had read it four times remembered 40%. Five minutes after studying the rereaders were ahead, 83% to 71%, which is why rereading feels better than it works. Your version is the Say step."],
        ["2. Spacing over days", "The largest average effect of ten study techniques in a 2021 analysis of 242 studies, with recall in second place. The lab rule for definitions is three correct recalls in the first session, then three more sessions on later days. Your version is the re-says this page schedules."],
        ["3. Sleep", "Losing a full night of sleep before learning harms memory about as much as a good technique helps it. Keep a fixed bedtime and never study through the night."],
        ["4. Asking why", "Explaining to yourself why each statement is true has a medium effect. Your version is the chain from zero at the start of every card: say what must follow before you open the next step."],
        ["5. Explaining aloud and mock orals", "Teaching someone else has a medium effect that partly fades. For mock oral exams there are only observational studies, from surgery board exams. They are still the closest practice to your exam."],
        ["6. Drawing", "Things you draw are remembered better than things you write, tested mostly on word lists. Draw every diagram from memory."],
        ["7. Mixing topics", "Helps with pictures and maths and did harm with word material. The random draw on this page is exam practice, not a memory trick."],
        ["8. Memory palace", "Works for ordered lists. Nothing shows that it helps with theory. The five fingers already hold the order of an answer."],
        ["9. Rereading, highlighting, summarising", "The weakest group. They feel productive because the text starts to look familiar. Do not count them as study."]
      ],
      bars: [100, 96, 80, 62, 56, 46, 30, 22, 12],
      yours: [
        "The Say step", "Cards come back by themselves", "A fixed bedtime", "From zero, in the Build step",
        "Explain a room, weekly mock", "Draw every picture from memory", "Only as exam practice",
        "Skip it", "Does not count as study"
      ],
      outro: [
        "Most of these studies measured how well people remember facts, and the effects on deep understanding were smaller. That is why every item starts from its root idea before you practise recalling it."
      ]
    },
    best: {
      title: "Ten tools from the best, and where each lives here",
      intro: [
        "Schools and firms known for hard thinking keep returning to the same few tools. Each one is already a step or a button in this deck, so there is nothing extra to plan. Tap a row to see where it comes from."
      ],
      rows: [
        ["First principles", "Aristotle described a first principle, in one sense, as the point from which a thing is first known. Physicists and engineers work the same way: go down to facts nobody disputes, then reason up. Toyota's five whys is the same trip downwards: keep asking why until you reach the root cause.", "every card opens with one fact and three steps."],
        ["Feynman technique", "Named after the physicist Richard Feynman, who was famous for explaining hard physics in plain words. He never published it as a method. Explain the idea to a beginner: the place where you get stuck is the gap.", "the plain-words twist when a card comes back."],
        ["Retrieval practice", "One of the two study techniques that research rates highest: pull the answer out of your memory before you look at it.", "the Say step and Quick fire."],
        ["Spaced repetition", "Hermann Ebbinghaus published his memory experiments in 1885. His results on how fast we forget are now called the forgetting curve. The same reviews spread over days hold far longer than reviews done in one sitting.", "cards come back after 1, 3, 7, 12 and 18 days."],
        ["Case method", "Harvard Business School teaches its MBA mainly through the case method and says students read 500 cases in two years: a real situation first, the theory drawn out of it afterwards.", "a tech or security case on every card, and the case twist."],
        ["Tutorial and oral defence", "At Oxford (tutorials) and Cambridge (supervisions) students discuss and defend their work with a tutor in very small groups, often two or three students, usually every week in term, and get questions straight back.", "the AI examiner on every card and the Mock exam."],
        ["Deliberate practice", "Anders Ericsson and colleagues studied expert performers and described deliberate practice: highly structured practice with the explicit goal of getting better, immediate feedback and repetition.", "tap what you missed. Those points are asked first next time."],
        ["Pyramid principle", "Barbara Minto's rule from her years at McKinsey: give the answer first, then the grouped reasons that support it.", "the five-finger answer and the 90-second twist."],
        ["After-action review", "The US Army's after-action review asks what was supposed to happen, what did happen, what was right or wrong with it, and how to do the task to standard next time.", "the Check step and your miss list."],
        ["If-then plan", "Peter Gollwitzer's research on implementation intentions: people who decide in advance when and where they will act follow through more often. A review of 94 tests found a medium to large effect.", "your start cue on the Today tab."]
      ]
    },
    elite: {
      title: "What top students actually do",
      intro: [
        "Only what is documented. All of it comes from surveys, self-reports and descriptions, so it shows what top students do. It does not prove what causes their results."
      ],
      rows: [
        ["MIT", "Learning is built around problem sets. MIT's advice to its own teachers is to mix problem types, to open a new topic by making students recall the last one, and to spread cumulative tests over the term. Students on MIT's own site say: try the problem set alone first, then fill the gaps with others."],
        ["A real course", "In a biology course with 502 students, those who used all six active strategies, such as self-quizzing, explaining concepts and doing problem sets, scored about 11 to 17 percentage points higher on the exams than those who used none. For every extra tenth of study time spent distracted, the score was about one point lower."],
        ["Medical students", "More spaced flashcards and more practice questions go with higher licensing-exam scores in most studies. One study found no difference."],
        ["Oxford", "Students prepare for about 13 hours, then explain and defend their work to a tutor, usually in pairs. For an oral defence, Oxford's training tells doctoral students to write a few points per chapter and practise summarising them aloud."],
        ["Tsinghua", "The timetable that went viral in 2019, up at 6:00 and in bed at 1:00, came from a Tsinghua exhibition. The university's own account answered that students should make a plan that fits their own situation. Error notebooks are common in China. No controlled study of them was found, but their idea is the Check step: go back to what you got wrong."]
      ],
      outro: [
        "The pattern is that there is no secret technique. Their schools force recall, spacing and explaining on them every week. This page does that job for you."
      ]
    },
    copy: {
      title: "How you copy them",
      intro: [
        "Small additions to the plan. Each takes a few minutes."
      ],
      rows: [
        ["Miss list", "Keep one sheet of paper per room. After every Check, write down the one thing you missed. Read only that line before you say the item again."],
        ["Weekly mock", "Once a week, draw a pair on the Mock exam tab and answer it to a friend, to your phone camera or to the AI examiner, with the timer running."],
        ["AI examiner", "Every card has a button that copies an examiner prompt. Paste it into an AI chat, answer by voice and let it ask why. It marks you against the skeleton, so check anything surprising in your notes."],
        ["Explain a room", "When a room is finished, explain the whole room in simple words to someone who never studied business. The place where you get stuck is your gap."],
        ["Thesis defence", "Write three points per chapter and rehearse the ten minutes aloud. Ask your supervisor for a mock defence."]
      ]
    },
    rules: {
      title: "Rules that fit an ADHD brain",
      intro: [
        "The bottleneck is starting and staying, not ability. So the plan removes decisions, keeps sessions short and makes progress visible. Each rule says how strong its evidence is."
      ],
      rows: [
        ["Start tiny", "Promise two minutes with one item. Stopping after two minutes is allowed. This comes from skills programmes for adult ADHD, which have trial evidence for symptoms, not for exam marks."],
        ["Fixed breaks", "Work 24 minutes, rest 6, or 12 and 3 on a hard day, with a timer you can see. In a study of university students, planned breaks gave better mood and less fatigue than breaks taken by feel. That sample was not an ADHD sample."],
        ["Phone out of the room", "In a course of 502 students, every extra tenth of study time spent distracted went with an exam score about one point lower. Put the phone in another room for the 24 minutes. That study was not an ADHD sample."],
        ["Move first", "Ten to twenty minutes of brisk walking or cycling before a session. A 2025 meta-analysis found better impulse control in adults with ADHD right after exercise. It did not measure learning."],
        ["Walk and talk", "Do the re-says on foot, phone in your pocket. Speaking is the exam format, and saying things aloud is remembered better than reading silently."],
        ["One fixed cue", "Decide it once: after my morning coffee I open this page and do the first item. If-then plans work in general studies. No trial in adults with ADHD was found, so treat it as a sensible habit."],
        ["Body double", "Study next to someone, in a library or on a call. There are no controlled studies yet, only reports from people who find it helps. Keep it only if it works for you."],
        ["Use your own company", "Answer every item for the business you want to build. Material tied to yourself is remembered better, though the effect varies between studies."],
        ["Sleep", "Memory settles during sleep. A late-night cram costs more the next day than it gives."],
        ["The minimum day", "On a bad day do one re-say of two minutes. It keeps the habit alive."]
      ]
    },
    exam: {
      title: "What the exam is",
      text: [
        "The final exam has two parts: the comprehensive oral exam on these items, with an A list and a specialization list, and the defence of your thesis.",
        "The committee marks each part on the five-point scale and the result is their simple average. If any part is failed or missed, the whole final exam is failed. A failed exam cannot be repeated in the same exam period and may be retaken up to three times. A passed exam cannot be retaken. Your diploma grade is the average of the final exam result and your credit-weighted grade average.",
        "The oral exam is public. The committee has a chair and at least two more members, one of them from outside the programme. The regulations promise sufficient time to prepare but give no minutes, and they do not say how many items you draw. One from each list is the likely pattern, so the mock exam here draws that. Ask your programme coordinator to confirm both.",
        "Thesis defence: a free presentation with visuals of at most ten minutes, then questions from the committee and the reviewers on the thesis and on what you learned in the programme. The two reviews reach you at least five working days before the exam. Rehearse the ten minutes out loud at least three times.",
        "The forum's own standard: there should be no item you cannot say 10 to 15 sentences about.",
        "The forum also asks students not to learn only from AI sources. Use this page for understanding and order, then check terms and definitions against the literature from your courses.",
        "Check the list. This page uses the English item list valid from 24 October 2023, which was still the one posted for this exam period on 1 December 2026. A rewritten Hungarian list is valid from 5 October 2026 and asks for more applied answers. Confirm with your coordinator that the English programme still examines the 2023 list."
      ]
    },
    sources: {
      title: "Research behind the method",
      intro: [
        "Checked on 1, 2 and 7 December 2026. The evidence on students with ADHD is supportive but small and mixed, and most of it used facts and definitions, not spoken essay answers."
      ],
      rows: [
        ["Dunlosky et al. 2013, Psychological Science in the Public Interest. Practice testing and distributed practice rated high utility. Rereading, highlighting and summarising rated low.", "https://doi.org/10.1177/1529100612453266"],
        ["Roediger and Karpicke 2006, Psychological Science. One week later: 61% remembered after recalling, 40% after rereading.", "https://doi.org/10.1111/j.1467-9280.2006.01693.x"],
        ["Karpicke and Blunt 2011, Science. Recall beat concept mapping a week later, 67% to 45%.", "https://doi.org/10.1126/science.1199327"],
        ["Donoghue and Hattie 2021, Frontiers in Education. Analysis of 242 studies of ten techniques: spacing 0.85, practice testing 0.74, rereading 0.47, highlighting and summarising 0.44.", "https://www.frontiersin.org/articles/10.3389/feduc.2021.581216/full"],
        ["Rawson and Dunlosky 2011, Journal of Experimental Psychology: General. Three correct recalls, then three relearning sessions.", "https://pubmed.ncbi.nlm.nih.gov/21707204/"],
        ["Newbury et al. 2021, Psychological Bulletin. A lost night of sleep before or after learning harms memory.", "https://pubmed.ncbi.nlm.nih.gov/35238586/"],
        ["Brunmair and Richter 2019, Psychological Bulletin. Mixing topics helps with pictures and maths and hurts with word material.", "https://pubmed.ncbi.nlm.nih.gov/31556629/"],
        ["Twomey and Kroneisen 2021, Quarterly Journal of Experimental Psychology. The memory palace works for lists.", "https://pubmed.ncbi.nlm.nih.gov/33535926/"],
        ["Fischer et al. 2016, Journal of Surgical Research. First-time pass rate at oral board exams before and after a mock oral programme.", "https://pubmed.ncbi.nlm.nih.gov/27664877/"],
        ["Walck-Shannon, Rowell and Frey 2021, CBE Life Sciences Education. Active study strategies, distraction and exam scores in a course of 502 students.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8108503"],
        ["Lu, Farhat and Beck Dallaghan 2021, Medical Science Educator. Spaced flashcards and licensing-exam scores.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8651966"],
        ["MIT Open Learning. Spaced and interleaved practice, guidance for teachers.", "https://openlearning.mit.edu/campus/resources-and-references/spaced-and-interleaved-practice"],
        ["Ashwin 2005, Higher Education. Students' experiences of the Oxford tutorial.", ""],
        ["China Daily, 19 October 2019. The Tsinghua student plan and the university's reply.", "https://language.chinadaily.com.cn/a/201910/19/WS5daa6010a310cf3e35571644.html"],
        ["Knouse, Rawson, Vaughn and Dunlosky 2016, Clinical Psychological Science. Practice testing also helped college students with ADHD.", "https://doi.org/10.1177/2167702614565175"],
        ["Knouse, Rawson and Dunlosky 2020, Learning and Instruction 68. Students with and without ADHD used retrieval practice to a similar degree.", ""],
        ["2023 review in Frontiers in Psychology. Calls the ADHD retrieval-practice literature small and mixed.", "https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1186566/full"],
        ["Cepeda et al. 2008, Psychological Science. The best gap between sessions grows with the time until the test.", "https://pubmed.ncbi.nlm.nih.gov/19076480/"],
        ["Richland, Kornell and Kao 2009, Journal of Experimental Psychology: Applied. Failed first attempts improve later learning.", "https://pubmed.ncbi.nlm.nih.gov/19751074/"],
        ["MacLeod et al. 2010, Journal of Experimental Psychology: Learning, Memory, and Cognition. The production effect: words said aloud are remembered better.", ""],
        ["Symons and Johnson 1997, Psychological Bulletin. Meta-analysis of the self-reference effect.", "https://doi.org/10.1037/0033-2909.121.3.371"],
        ["Biwer et al. 2023, British Journal of Educational Psychology. Planned breaks compared with self-regulated breaks.", "https://pubmed.ncbi.nlm.nih.gov/36859717/"],
        ["2025 meta-analysis, Journal of Global Health. Exercise and inhibitory control in adults with ADHD.", "https://jogh.org/2025/jogh-15-04025"],
        ["Safren et al. 2010, JAMA. Cognitive behavioural therapy for adults with ADHD.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3641654"],
        ["Solanto et al. 2010, American Journal of Psychiatry. Meta-cognitive therapy for adults with ADHD.", "https://pubmed.ncbi.nlm.nih.gov/20231319/"],
        ["Aristotle, Metaphysics, Book 5, part 1, translated by W. D. Ross. Lists the senses of a beginning or first principle. One of them: the point from which a thing can first be known.", "https://classics.mit.edu/Aristotle/metaphysics.5.v.html"],
        ["Toyota 2006, Toyota Traditions (archived official page). Taiichi Ohno's advice to ask why five times until the root cause shows.", "https://web.archive.org/web/20190326100957/https://www.toyota-global.com/company/toyota_traditions/quality/mar_apr_2006.html"],
        ["Scott Young 2024. Young, who wrote up the study method under Feynman's name, calls it loosely based on Feynman.", "https://www.scotthyoung.com/blog/2024/03/26/5-keys-feynman-technique/"],
        ["Ebbinghaus 1885, Memory: A Contribution to Experimental Psychology (English translation). How much is kept after hours and days.", "https://psychclassics.yorku.ca/Ebbinghaus/index.htm"],
        ["Harvard Business School, The HBS Case Method. 500 cases read during the two-year MBA.", "https://www.hbs.edu/mba/academic-experience/Pages/the-hbs-case-method.aspx"],
        ["University of Oxford, Personalised learning. Tutorials normally have two or three students and a tutor, once or twice a week.", "https://www.ox.ac.uk/admissions/undergraduate/student-life/exceptional-education/personalised-learning"],
        ["University of Cambridge, Teaching and supervisions. Supervisions are small-group sessions with a subject specialist.", "https://www.undergraduate.study.cam.ac.uk/courses/teaching-supervisions"],
        ["Ericsson, Krampe and Tesch-R\u00f6mer 1993, Psychological Review 100(3). The role of deliberate practice in expert performance.", "https://doi.org/10.1037/0033-295X.100.3.363"],
        ["McKinsey alumni news on Barbara Minto (archived official page). With the firm from 1963 to 1973, where the pyramid idea became a course.", "https://web.archive.org/web/20230526195314/https://www.mckinsey.com/alumni/news-and-events/global-news/alumni-news/barbara-minto-mece-i-invented-it-so-i-get-to-say-how-to-pronounce-it"],
        ["US Army 2021, Field Manual 7-0, Training. The four parts of an after-action review.", "https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN35076-FM_7-0-000-WEB-1.pdf"],
        ["Gollwitzer and Sheeran 2006, Advances in Experimental Social Psychology 38. If-then plans in 94 tests: a medium to large effect on reaching goals.", "https://doi.org/10.1016/S0065-2601(06)38002-1"],
        ["Chi et al. 1994, Cognitive Science 18(3). Students prompted to explain each line of a text to themselves learned more than students who read it twice. A small study: 14 students against 10.", "https://doi.org/10.1207/s15516709cog1803_3"],
        ["VanLehn 2011, Educational Psychologist 46(4). One-to-one human tutoring helps a lot, though less than the older two-sigma claim.", "https://doi.org/10.1080/00461520.2011.611369"],
        ["Kestin et al. 2025, Scientific Reports 15. In one Harvard physics course (194 students, two lessons) a purpose-built AI tutor beat an active-learning class on a quiz right after the lesson. No exam or long-term result.", "https://doi.org/10.1038/s41598-025-97652-6"]
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
