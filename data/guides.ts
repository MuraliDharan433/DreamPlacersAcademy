import type { Guide } from "@/types";

/**
 * Plain advice for people still deciding. Written to be useful even to someone
 * who joins another institute, because that is what makes it worth linking to.
 * Keep salary figures and placement percentages out unless there is a source.
 */
export const guides: Guide[] = [
  {
    id: "gde-001",
    slug: "how-to-choose-best-it-training-institute-chennai",
    title: "How to choose the best IT training institute in Chennai",
    description:
      "What to check before you pay an IT training institute in Chennai: campus, trainer, syllabus, full fee, job promises and reviews. A simple checklist.",
    intro:
      "Search for the best IT training institute in Chennai and every result says it is the best. That does not help you choose. These checks do, and you can finish most of them in one visit and two phone calls.",
    sections: [
      {
        heading: "Start with the job, not the institute",
        paragraphs: [
          "Decide what work you want first. Open a job site, search the title you have in mind, and read ten listings for freshers. Write down the skills that keep repeating.",
          "That list is your real syllabus. An institute is a good fit if it teaches most of what is on it.",
        ],
      },
      {
        heading: "Visit before you pay",
        paragraphs: [
          "Go to the campus on a normal working day while a class is running. You will learn more in twenty minutes there than from any website, including this one.",
        ],
        list: [
          "Is the address on the website the place you are standing in?",
          "Are students working on computers, or only copying notes?",
          "How many people are in one batch?",
          "Can you speak to a student without staff listening?",
        ],
      },
      {
        heading: "Ask who will teach your batch",
        paragraphs: [
          "Ask for the trainer by name and what they have worked on. A good counsellor can answer this. If the reply is only that all trainers are experts, ask again.",
        ],
      },
      {
        heading: "Read the syllabus line by line",
        paragraphs: [
          "You should be able to see the modules, the tools and the projects before you join. Look hardest at the projects. If you cannot tell what you will have built by the end, the course is mostly theory.",
        ],
      },
      {
        heading: "Get the full fee, then ask what is not in it",
        paragraphs: [
          "Ask for one final number. Then ask whether materials, exams, certificates or placement support cost extra, how instalments work, and what happens to your money if you leave early. Keep the answers in writing, even if it is only a WhatsApp message.",
        ],
      },
      {
        heading: "Be careful with job guarantees",
        paragraphs: [
          "An institute does not decide who a company hires. If you are promised a job, ask to read the condition that applies when you do not get one.",
          "Support is different from a guarantee, and it is worth having. Ask exactly what it includes: how many mock interviews, who reviews your resume, and how long it continues after the course.",
        ],
      },
      {
        heading: "Read reviews the right way",
        paragraphs: [
          "Skip the star rating and read the middle reviews, the three and four star ones. Look for details such as a trainer's name, a project or a batch timing. A long run of short five star reviews posted in the same week tells you very little.",
        ],
      },
      {
        heading: "When to walk away",
        list: [
          "You are told the offer ends today.",
          "Nobody will tell you the full fee until you visit twice.",
          "They ask for your original certificates.",
          "They cannot show you a syllabus.",
        ],
        paragraphs: [
          "A good institute will still be there tomorrow, so take a day to compare two or three. Leave straight away if:",
        ],
      },
    ],
    courseSlugs: ["full-stack-development", "ui-testing", "data-analyst"],
  },
  {
    id: "gde-002",
    slug: "best-it-course-for-freshers-without-coding",
    title: "Which IT course suits you if you have never coded?",
    description:
      "Four IT courses you can start with no coding background: manual testing, data analysis, UI/UX design and front-end development, and who each one suits.",
    intro:
      "You do not need a computer science degree to work in IT, and not every IT job is a coding job. If you are starting from zero, these four are the most sensible places to begin.",
    sections: [
      {
        heading: "Manual testing: if you notice small mistakes",
        paragraphs: [
          "Testers use an application the way a real person would, find what breaks, and describe it clearly enough for a developer to fix. You need patience and clear writing more than programming.",
          "It is also a good first step. Once you know what to test, you can learn to automate it.",
        ],
      },
      {
        heading: "Data analysis: if you like Excel",
        paragraphs: [
          "Analysts turn rows of numbers into an answer someone can act on. Basic Excel and school-level maths are enough to start. You will learn to query a database along the way, which feels closer to asking a question than writing a program.",
        ],
      },
      {
        heading: "UI/UX design: if you care how things look and feel",
        paragraphs: [
          "Designers plan the screens before anyone builds them. You do not write code, but you do need to accept feedback and redo your work. Employers look at your portfolio first, so practice matters more than your degree.",
        ],
      },
      {
        heading: "Front-end development: if you want to learn coding gently",
        paragraphs: [
          "This one is coding, but you see the result on screen straight away. You start with HTML and CSS, which are easy to read, before moving to JavaScript. If you think you might enjoy programming, start here.",
        ],
      },
      {
        heading: "Courses to leave for later",
        paragraphs: [
          "DevOps and machine learning are good careers, but both are easier once you know some programming. If either is your goal, take a beginner course first and move up.",
        ],
      },
      {
        heading: "How to decide this week",
        list: [
          "Pick the two that sound most like you.",
          "Watch one free beginner video on each.",
          "Try the first exercise yourself instead of only watching.",
          "Choose the one you did not want to stop doing.",
        ],
        paragraphs: ["You can settle this in an evening or two:"],
      },
    ],
    courseSlugs: ["ui-testing", "data-analyst", "ui-ux-design", "front-end-development"],
  },
  {
    id: "gde-003",
    slug: "front-end-back-end-or-full-stack",
    title: "Front-end, back-end or full-stack: what should you learn first?",
    description:
      "The difference between front-end, back-end and full-stack development in plain words, and how to choose the right web development course as a fresher.",
    intro:
      "Think of a food delivery app. The menu you scroll through is the front end. The part that takes the order, checks the payment and tells the restaurant is the back end. A full-stack developer can work on both.",
    sections: [
      {
        heading: "Choose front-end if you want to see your work",
        paragraphs: [
          "You build what people look at and tap. You will use HTML, CSS and JavaScript, then a framework such as React, Angular or Next.js. Progress is visible from the first week, which keeps many beginners going.",
          "It suits you if you care about detail and get annoyed by a badly placed button.",
        ],
      },
      {
        heading: "Choose back-end if you like working out how things run",
        paragraphs: [
          "You build the rules, the data storage and the connections between systems. There is less to look at and more to think through. It suits you if you enjoy logic puzzles and want to know why something works.",
        ],
      },
      {
        heading: "Choose full-stack if you have the time",
        paragraphs: [
          "You learn both sides and can build a complete application alone. The cost is time. Our MERN Stack Developer course, which covers both, runs for six months, against three for front-end or back-end on its own.",
          "Do not pick it only because it sounds bigger. Someone who knows one side well will usually interview better than someone who knows both sides a little.",
        ],
      },
      {
        heading: "Still stuck?",
        paragraphs: [
          "Start with front-end. Everything you learn there is also the first half of full-stack, so you lose nothing if you decide to continue.",
        ],
      },
    ],
    courseSlugs: ["front-end-development", "back-end-development", "full-stack-development"],
  },
];
