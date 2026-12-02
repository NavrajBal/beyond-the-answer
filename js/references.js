// Reference list data — edit here when sources change
const PROJECT = {
  "hmw": "How might we help Ontario teachers and students in Grades 6–12 use AI for schoolwork while building lasting, independent understanding and helping teachers get better insights into students’ understanding?",
  "sources": [
    {
      "id": "rand",
      "author": "Kaufman, J. H., Woo, A., Eagan, J., Lee, S., & Kassan, E. B.",
      "date": "2025",
      "title": "Uneven adoption of artificial intelligence tools among U.S. teachers and principals in the 2023–2024 school year",
      "publisher": "RAND",
      "url": "https://www.rand.org/pubs/research_reports/RRA134-25.html",
      "note": "Nationally representative U.S. educator surveys about 2023–2024. School poverty and guidance are associated; this is not Ontario prevalence or a learning experiment."
    },
    {
      "id": "khan",
      "author": "Khan Academy",
      "date": "2026, November 30",
      "title": "What Khanmigo reports does Khan Academy offer for teachers about their students?",
      "publisher": "",
      "url": "https://support.khanacademy.org/hc/en-us/articles/29473549307277-What-Khanmigo-reports-does-Khan-Academy-offer-for-teachers-about-their-students",
      "note": "Vendor documentation establishes reporting features, not independent evidence of student benefit."
    },
    {
      "id": "fraser",
      "author": "MacPherson, P.",
      "date": "2026",
      "title": "Survey of Canadian Grades 6–12 teachers on AI use",
      "publisher": "Fraser Institute",
      "url": "https://www.fraserinstitute.org/studies/survey-canadian-grades-6-12-teachers-ai-use",
      "note": "756 teachers; non-probability panel/social recruitment, November 2025 to January 2026. Reports perceptions and training, not a measured causal decline in learning."
    },
    {
      "id": "census",
      "author": "Zimmermann, L., Mann, S., Radesky, J., & Robb, M. B.",
      "date": "2026",
      "title": "Teens in the AI era: Schoolwork and skills that matter",
      "publisher": "Common Sense Media",
      "url": "https://about.commonsensemedia.org/sites/default/files/research-reports/commonsensemedia_teensaischoolworkskills_2026.pdf",
      "note": "U.S. survey of 1,017 teens aged 13–17, April 30–May 14, 2026, combining probability and nonprobability samples. Reported practices and perceptions do not establish long-term effects or represent younger Ontario students."
    },
    {
      "id": "bastani",
      "author": "Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R.",
      "date": "2025",
      "title": "Generative AI without guardrails can harm learning: Evidence from high school mathematics",
      "journal": "Proceedings of the National Academy of Sciences",
      "volume": "122",
      "issue": "26",
      "article": "e2422633122",
      "publisher": "",
      "url": "https://doi.org/10.1073/pnas.2422633122",
      "note": "Randomized study in one high school outside North America. Unrestricted GPT-4 practice was followed by 17% lower unassisted exam scores relative to control; this is not 17 percentage points or a long-term retention estimate. Teacher-designed safeguards largely mitigated the harm without establishing a positive exam effect. The published correction concerns an author affiliation."
    },
    {
      "id": "ies",
      "author": "Pashler, H., Bain, P. M., Bottge, B. A., Graesser, A., Koedinger, K., McDaniel, M., & Metcalfe, J.",
      "date": "2007",
      "title": "Organizing instruction and study to improve student learning",
      "extra": "(NCER 2007-2004)",
      "publisher": "Institute of Education Sciences, U.S. Department of Education",
      "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf",
      "note": "Practice guide on learning, including quizzing and explanatory questions. Predates generative AI and does not validate this prototype."
    },
    {
      "id": "ontario",
      "author": "People for Education",
      "date": "2023",
      "title": "Inequities persist: Extracurriculars, clubs, activities, and fundraising in Ontario’s publicly funded schools",
      "publisher": "",
      "url": "https://peopleforeducation.ca/report/inequities-persist-extracurriculars-clubs-activities-and-fundraising-in-ontarios-publicly-funded-schools/",
      "note": "Survey of 1,044 Ontario principals for 2022–2023. School-level income groups and fundraising reveal a resource context, not individual AI use or current tutoring access."
    },
    {
      "id": "schoolai",
      "author": "SchoolAI",
      "date": "2026, September 1",
      "title": "What’s new in Mission Control: Next steps for Smart Groups",
      "publisher": "",
      "url": "https://help.schoolai.com/en/articles/16558402-what-s-new-in-mission-control-next-steps-for-smart-groups",
      "note": "Vendor documents insights, grouping and follow-up activity suggestions. Overlap is substantial; this proposal does not claim to invent that functionality."
    },
    {
      "id": "tutor",
      "author": "Wang, R. E., Ribeiro, A. T., Robinson, C. D., Loeb, S., & Demszky, D.",
      "date": "2025",
      "title": "Tutor CoPilot: A human-AI approach for scaling real-time expertise",
      "extra": "[Working paper, November 2025 version]",
      "publisher": "Annenberg Institute at Brown University",
      "url": "https://nssa.stanford.edu/sites/default/files/ai24_1054_v2.pdf",
      "note": "U.S. randomized study of adult tutor assistance in Grades 3–6 math. Exit-ticket results support investigation, not proof of durable cross-subject learning in Grades 6–12."
    },
    {
      "id": "wrdsb",
      "author": "Waterloo Region District School Board",
      "date": "n.d.",
      "title": "GenAI student guidelines",
      "publisher": "",
      "url": "https://www.wrdsb.ca/learning/learning-resources/digital-citizenship/genai-student-guidelines/",
      "note": "Local policy context for optional, teacher-guided use in Grades 7–12. It does not approve a Grade 6 deployment or this project."
    },
    {
      "id": "homework",
      "author": "Ramdass, D., & Zimmerman, B. J.",
      "date": "2011",
      "title": "Developing self-regulation skills: The important role of homework",
      "journal": "Journal of Advanced Academics",
      "volume": "22",
      "issue": "2",
      "pages": "194–218",
      "publisher": "",
      "url": "https://doi.org/10.1177/1932202X1102200202",
      "note": "Research review by U.S.-based scholars, covering elementary to college studies. Publisher abstract and metadata inspected; full text is restricted. Supports studying explicit self-regulation practice during homework, not a causal claim that homework quantity creates discipline or that AI causes a decline."
    },
    {
      "id": "development",
      "author": "Center on the Developing Child at Harvard University",
      "date": "2018",
      "title": "Building the core skills youth need for life: A guide for education and social service practitioners",
      "publisher": "",
      "url": "https://developingchild.harvard.edu/resources/handouts-tools/building-core-skills-youth/",
      "note": "Official practitioner guide, published February 15, 2018; linked four-page guide inspected. Describes adolescence as a period for practising planning and self-regulation with support. Not a homework experiment, AI study or claim that development ends at a fixed age."
    },
    {
      "id": "assessment",
      "author": "Ontario Ministry of Education",
      "date": "2010",
      "title": "Growing success: Assessment, evaluation, and reporting in Ontario schools",
      "extra": "(First edition, covering Grades 1 to 12)",
      "publisher": "",
      "url": "https://www.edu.gov.on.ca/eng/policyfunding/growsuccess.pdf",
      "note": "Ontario assessment guidance, especially pp. 10–11, 34 and 39. Supports varied evidence and learning-skills distinctions; predates generative AI and does not validate this proposal."
    }
  ],
  "course": [
    {
      "id": "course1a",
      "author": "University of Waterloo",
      "date": "n.d.-a",
      "title": "1a. Context of design",
      "extra": "[BET 360 course module]",
      "publisher": "HIVE",
      "url": "https://hive.uwaterloo.ca/course/bet-360/76/page/1a-context-design/698",
      "course": true
    },
    {
      "id": "course1b",
      "author": "University of Waterloo",
      "date": "n.d.-b",
      "title": "1b. Where does social impact fit in",
      "extra": "[BET 360 course module]",
      "publisher": "HIVE",
      "url": "https://hive.uwaterloo.ca/course/bet-360/76/page/1b-where-does-social-impact-fit/700",
      "course": true
    },
    {
      "id": "course2b",
      "author": "University of Waterloo",
      "date": "n.d.-c",
      "title": "2b. From human-centred to humanity-centred design",
      "extra": "[BET 360 course module]",
      "publisher": "HIVE",
      "url": "https://hive.uwaterloo.ca/course/bet-360/76/page/2b-human-centred-humanity-centred-design/703",
      "course": true
    },
    {
      "id": "course3a",
      "author": "University of Waterloo",
      "date": "n.d.-d",
      "title": "3a. Systems thinking",
      "extra": "[BET 360 course module]",
      "publisher": "HIVE",
      "url": "https://hive.uwaterloo.ca/course/bet-360/76/page/3a-systems-thinking/706",
      "course": true
    },
    {
      "id": "course3b",
      "author": "University of Waterloo",
      "date": "n.d.-e",
      "title": "3b. Applications of systems thinking",
      "extra": "[BET 360 course module]",
      "publisher": "HIVE",
      "url": "https://hive.uwaterloo.ca/course/bet-360/76/page/3b-applications-systems-thinking/707",
      "course": true
    },
    {
      "id": "course4a",
      "author": "University of Waterloo",
      "date": "n.d.-f",
      "title": "4a. Design for transitions",
      "extra": "[BET 360 course module]",
      "publisher": "HIVE",
      "url": "https://hive.uwaterloo.ca/course/bet-360/76/page/4a-design-transitions/710",
      "course": true
    },
    {
      "id": "course5c",
      "author": "University of Waterloo",
      "date": "n.d.-g",
      "title": "5c. Equity-centred design, power, and privilege",
      "extra": "[BET 360 course module]",
      "publisher": "HIVE",
      "url": "https://hive.uwaterloo.ca/course/bet-360/76/page/5c-equity-centred-design-power-and-privilege/715",
      "course": true
    }
  ]
};
