import type { Course } from "@/types";

/**
 * Included with every course, so it lives in one place rather than being
 * repeated six times. Shown on each course detail page.
 */
export const courseIncludes: string[] = [
  "Live instructor-led sessions",
  "Hands-on real-time project work",
  "Small batch sizes with individual attention",
  "Doubt-clearing and one-to-one mentor support",
  "Resume preparation and profile review",
  "Mock interviews with feedback",
  "Course completion certificate",
  "Placement support until you are hired",
];

/** Batch formats offered across all courses. */
export const batchFormats: { label: string; detail: string }[] = [
  {
    label: "Weekday batch",
    detail: "Monday to Friday, morning or evening sessions.",
  },
  {
    label: "Weekend batch",
    detail: "Saturday and Sunday, built for working professionals.",
  },
  {
    label: "Online or classroom",
    detail: "Attend at our Chennai campus or join the same session live online.",
  },
];

/**
 * Course copy carried over from the existing dreamplacersacademy.com site.
 * `tagline` is the original card description, word for word. Curriculum,
 * highlights and outcomes are drafted for the detail pages — review them
 * against what is actually taught before launch.
 */
export const courses: Course[] = [
  {
    id: "crs-001",
    slug: "front-end-development",
    title: "Front-End Development",
    tagline:
      "Creative Frontend Developer skilled in HTML, CSS, JavaScript and a framework of your choice — React, Angular or Next.js — building responsive, user-friendly web interfaces with modern design principles.",
    description:
      "Learn to build the interfaces people actually use. Starting from HTML and CSS fundamentals and moving through modern JavaScript, you will then specialise in React, Angular or Next.js — three distinct, in-demand tracks — and build responsive, accessible interfaces and deploy them, with every concept practised in the session it is introduced in.",
    duration: "3 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Web Development",
    image: "/assets/Images/illustrations/course-web-development.svg",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "Angular", "Next.js", "Git", "Bootstrap"],
    highlights: [
      "Choose a specialisation track: React, Angular or Next.js",
      "Responsive layouts built from real design files",
      "Live projects reviewed by the trainer",
      "Portfolio-ready work hosted online",
      "Interview preparation on JavaScript fundamentals",
    ],
    outcomes: [
      "Build responsive websites from scratch",
      "Work confidently with components, state and routing in your chosen framework",
      "Consume REST APIs from the browser",
      "Present a live portfolio in interviews",
    ],
    curriculum: [
      {
        title: "Web Foundations",
        topics: ["HTML5 semantics", "CSS layout & Flexbox", "Responsive design", "Bootstrap"],
      },
      {
        title: "JavaScript",
        topics: ["Core JavaScript", "DOM manipulation", "ES6+ features", "Async & fetch"],
      },
      {
        title: "Framework Track",
        topics: ["Choose React, Angular or Next.js", "Components & state", "Routing", "API integration"],
      },
      {
        title: "Ship It",
        topics: ["Git & GitHub", "Debugging", "Deployment", "Portfolio build"],
      },
    ],
    tracks: [
      {
        name: "React",
        description:
          "The most widely hired-for front-end library. Best if you want the largest number of open roles and the most transferable skill.",
        topics: ["Components & props", "Hooks & state", "React Router", "Consuming REST APIs"],
      },
      {
        name: "Angular",
        description:
          "A full framework with strong conventions, commonly used in larger enterprise codebases. Best if you are targeting corporate or enterprise product teams.",
        topics: ["Components & modules", "TypeScript in Angular", "Services & RxJS basics", "Angular Router"],
      },
      {
        name: "Next.js",
        description:
          "React with server-side rendering, routing and deployment built in. Best if you want to also understand how production React apps are actually shipped.",
        topics: ["App Router & pages", "Server & client components", "Data fetching", "Deploying a Next.js app"],
      },
    ],
    whoIsThisFor: [
      "Students and fresh graduates from any degree background",
      "Designers who want to build what they design",
      "Career switchers moving into web development",
      "Anyone who prefers visual, immediately visible results",
    ],
    prerequisites: [
      "Basic computer familiarity",
      "No prior coding experience needed",
    ],
    careerRoles: [
      "Front-End Developer",
      "React Developer",
      "Angular Developer",
      "Next.js Developer",
      "UI Developer",
    ],
    projects: [
      {
        title: "Responsive business website",
        description:
          "A multi-page marketing site built from a real design file, responsive from 320px up and deployed live.",
        stack: ["HTML5", "CSS3", "Bootstrap"],
      },
      {
        title: "Interactive dashboard UI",
        description:
          "A data dashboard with filtering, sorting and charts, wired to a public API.",
        stack: ["JavaScript", "React", "REST APIs"],
      },
      {
        title: "E-commerce storefront",
        description:
          "Product listing, search, cart and checkout flow with persistent state and routing.",
        stack: ["React", "React Router", "State management"],
      },
    ],
    featured: true,
  },
  {
    id: "crs-002",
    slug: "back-end-development",
    title: "Back-End Development",
    tagline:
      "Backend Developer specializing in server-side logic, database management, API integration, and ensuring efficient, secure, and scalable web applications.",
    description:
      "Everything that runs behind the interface. You will design REST APIs, model data in a real database, handle authentication and security properly, and deploy a working server — the skills back-end interviews are built around.",
    duration: "3 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Web Development",
    image: "/assets/Images/illustrations/course-web-development.svg",
    technologies: ["Node.js", "Express", "MongoDB", "MySQL", "REST APIs", "JWT"],
    highlights: [
      "Design and build APIs from the first week",
      "Database modelling with real datasets",
      "Authentication and security practices",
      "API testing with Postman",
    ],
    outcomes: [
      "Build secure REST APIs end to end",
      "Model and query relational and document databases",
      "Implement authentication and authorisation",
      "Deploy and troubleshoot a live server",
    ],
    curriculum: [
      {
        title: "Server Foundations",
        topics: ["How the web works", "Node.js basics", "npm & modules", "Environment setup"],
      },
      {
        title: "APIs with Express",
        topics: ["Routing", "Middleware", "REST design", "Error handling"],
      },
      {
        title: "Databases",
        topics: ["MongoDB & Mongoose", "MySQL & joins", "Schema design", "Queries & indexing"],
      },
      {
        title: "Security & Deployment",
        topics: ["JWT authentication", "Validation", "Postman testing", "Hosting"],
      },
    ],
    whoIsThisFor: [
      "Students and graduates aiming for backend or API roles",
      "Front-end developers who want to own the full request cycle",
      "Anyone who enjoys logic, data and system thinking",
      "Career switchers targeting server-side development",
    ],
    prerequisites: [
      "Basic programming logic helps but is not required",
      "Comfort with a computer and file systems",
    ],
    careerRoles: [
      "Backend Developer",
      "Node.js Developer",
      "API Developer",
      "Junior Software Engineer",
    ],
    projects: [
      {
        title: "Authentication API",
        description:
          "Registration, login, password reset and role-based access, secured with JWT and tested end to end.",
        stack: ["Node.js", "Express", "JWT"],
      },
      {
        title: "Inventory management service",
        description:
          "CRUD APIs over a relational schema with validation, pagination, search and error handling.",
        stack: ["Express", "MySQL", "Postman"],
      },
      {
        title: "Blog platform backend",
        description:
          "Posts, comments and file uploads with a document database, deployed and documented.",
        stack: ["Node.js", "MongoDB", "Mongoose"],
      },
    ],
    featured: true,
  },
  {
    id: "crs-003",
    slug: "full-stack-development",
    title: "Full-Stack Development",
    tagline:
      "Full Stack Developer skilled in both frontend and backend development, building dynamic, responsive, and scalable web applications with seamless integration.",
    description:
      "Our most complete programme. Front-end and back-end taught as one connected skill, finishing with a full application you have built, integrated and deployed yourself — the strongest portfolio piece we produce.",
    duration: "6 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Web Development",
    image: "/assets/Images/illustrations/course-web-development.svg",
    technologies: ["React", "Node.js", "Express", "MongoDB", "MySQL", "Git"],
    highlights: [
      "Complete front-end and back-end coverage",
      "A full application built end to end",
      "Real-time project work every module",
      "Dedicated mock interview rounds",
    ],
    outcomes: [
      "Build and deploy complete web applications",
      "Connect a React front end to your own API",
      "Work comfortably across the whole stack",
      "Clear full-stack developer interviews",
    ],
    curriculum: [
      {
        title: "Front-End",
        topics: ["HTML, CSS & Bootstrap", "JavaScript ES6+", "React", "Responsive UI"],
      },
      {
        title: "Back-End",
        topics: ["Node.js & Express", "REST API design", "Authentication", "File handling"],
      },
      {
        title: "Databases",
        topics: ["MongoDB", "MySQL", "Schema design", "CRUD operations"],
      },
      {
        title: "Capstone & Career",
        topics: ["Full application build", "Git workflow", "Deployment", "Mock interviews"],
      },
    ],
    whoIsThisFor: [
      "Freshers who want the widest possible set of job openings",
      "Career switchers committing to a full transition into IT",
      "Students who want one strong end-to-end portfolio project",
      "Anyone unsure whether they prefer front-end or back-end work",
    ],
    prerequisites: [
      "No prior coding experience needed",
      "Around 12–15 hours a week outside class",
    ],
    careerRoles: [
      "Full-Stack Developer",
      "MERN Stack Developer",
      "Software Engineer",
      "Web Application Developer",
    ],
    projects: [
      {
        title: "Job portal application",
        description:
          "Separate recruiter and candidate roles, job posting, applications and dashboards — built and deployed end to end.",
        stack: ["React", "Node.js", "MongoDB"],
      },
      {
        title: "Learning management system",
        description:
          "Course listings, enrolment, progress tracking and an admin panel over a relational schema.",
        stack: ["React", "Express", "MySQL"],
      },
      {
        title: "Real-time chat application",
        description:
          "Authenticated multi-room messaging with live updates and message history.",
        stack: ["React", "Node.js", "WebSockets"],
      },
    ],
    featured: true,
  },
  {
    id: "crs-004",
    slug: "ui-testing",
    title: "UI Testing",
    tagline:
      "UI Test Engineer skilled in both manual and automated web testing — validating that what users see and click actually works, then automating it with Selenium.",
    description:
      "Everything a user touches on screen, tested properly. You will start with manual UI testing — functional, cross-browser and regression checks — then move into the Automation track and rebuild those same checks with Selenium, so a full regression pass runs in minutes instead of a day of clicking.",
    duration: "2 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Quality Engineering",
    image: "/assets/Images/illustrations/course-quality-engineering.svg",
    technologies: ["Manual Testing", "Selenium", "Java", "TestNG", "Cross-Browser Testing", "JIRA"],
    highlights: [
      "Choose a track: Manual or Automation",
      "Real cross-browser and regression testing practice",
      "Selenium framework built from scratch in the Automation track",
      "Defect reporting practice in JIRA",
    ],
    outcomes: [
      "Design and execute effective manual UI test cases",
      "Test across browsers and catch regressions before release",
      "Automate UI checks with Selenium and the page object model",
      "Report and track defects clearly and reproducibly",
    ],
    curriculum: [
      {
        title: "Testing Fundamentals",
        topics: ["SDLC & STLC", "Test case design", "Defect lifecycle", "Agile testing"],
      },
      {
        title: "UI Testing Track",
        topics: ["Choose Manual or Automation", "Functional & regression testing", "Cross-browser testing", "Test documentation"],
      },
      {
        title: "Selenium Automation",
        topics: ["Selenium WebDriver", "Locators & waits", "Page object model", "TestNG framework"],
      },
      {
        title: "Reporting & Career",
        topics: ["JIRA defect reporting", "Test reports", "Mock interviews", "Portfolio build"],
      },
    ],
    tracks: [
      {
        name: "Manual",
        description:
          "Test case design and hands-on execution without writing code. Best if you are starting out and want the fastest entry point into QA.",
        topics: ["Functional & UI testing", "Cross-browser testing", "Regression testing", "Test documentation"],
      },
      {
        name: "Automation",
        description:
          "The same UI checks, rebuilt as Selenium scripts. Best if you already know manual testing and want to add automation to your profile.",
        topics: ["Selenium WebDriver", "Page object model", "TestNG", "CI-ready test suites"],
      },
    ],
    whoIsThisFor: [
      "Freshers looking for a strong entry point into IT",
      "Detail-oriented people who enjoy breaking things properly",
      "Non-CS graduates wanting a structured, learnable path",
      "Manual testers who want to add Selenium to their skillset",
    ],
    prerequisites: [
      "No prior testing experience needed for the Manual track",
      "Basic programming logic helps for the Automation track — taught from scratch",
    ],
    careerRoles: [
      "UI Test Engineer",
      "QA Engineer",
      "Automation Test Engineer",
      "Quality Analyst",
    ],
    projects: [
      {
        title: "Manual UI test suite",
        description:
          "A full manual test plan and executed test cases covering the critical journeys of a live web application.",
        stack: ["Test design", "Cross-browser testing"],
      },
      {
        title: "Selenium regression suite",
        description:
          "An automated Selenium suite covering the same critical journeys, built using the page object model.",
        stack: ["Selenium", "Java", "TestNG"],
      },
      {
        title: "Live e-commerce site test cycle",
        description:
          "A real-time, client-style engagement: you're handed a live-style e-commerce site with a release deadline, write the manual test plan, execute it under time pressure, then automate the regression-critical flows so the next release can be verified in minutes.",
        stack: ["Manual Testing", "Selenium", "TestNG"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-007",
    slug: "mobile-testing",
    title: "Mobile Testing",
    tagline:
      "Mobile Test Engineer skilled in both manual and automated testing for Android and iOS apps — from usability checks to Appium automation.",
    description:
      "Apps break differently than websites — devices, OS versions and gestures all add failure points a web tester never sees. You will learn manual mobile testing first, then move into the Automation track and script the same checks with Appium so they run unattended across devices.",
    duration: "2 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Quality Engineering",
    image: "/assets/Images/illustrations/course-quality-engineering.svg",
    technologies: ["Manual Testing", "Appium", "Java", "Android Testing", "iOS Testing", "JIRA"],
    highlights: [
      "Choose a track: Manual or Automation",
      "Real device and emulator testing practice",
      "Appium framework built from scratch in the Automation track",
      "Defect reporting practice in JIRA",
    ],
    outcomes: [
      "Design and execute manual test cases for Android and iOS apps",
      "Test across devices, OS versions and screen sizes",
      "Automate mobile app testing with Appium",
      "Report and track mobile-specific defects clearly",
    ],
    curriculum: [
      {
        title: "Testing Fundamentals",
        topics: ["SDLC & STLC", "Test case design", "Defect lifecycle", "Agile testing"],
      },
      {
        title: "Mobile Testing Track",
        topics: ["Choose Manual or Automation", "Android & iOS fundamentals", "Device & OS fragmentation", "Usability testing"],
      },
      {
        title: "Appium Automation",
        topics: ["Appium setup", "Android & iOS automation", "Gestures & mobile locators", "Running on real devices"],
      },
      {
        title: "Reporting & Career",
        topics: ["JIRA defect reporting", "Test reports", "Mock interviews", "Portfolio build"],
      },
    ],
    tracks: [
      {
        name: "Manual",
        description:
          "Hands-on functional and usability testing across real devices. Best if you are starting out in mobile QA.",
        topics: ["Android & iOS test fundamentals", "Device & OS fragmentation", "Usability testing", "Mobile-specific defect classes"],
      },
      {
        name: "Automation",
        description:
          "The same mobile checks, scripted with Appium. Best once you already know manual mobile testing and want automation on your profile.",
        topics: ["Appium setup", "Android & iOS automation", "Gestures & locators", "Running on real devices"],
      },
    ],
    whoIsThisFor: [
      "Freshers looking to specialise in mobile QA",
      "Manual testers who want to add Appium to their skillset",
      "Detail-oriented people who enjoy breaking things properly",
      "Non-CS graduates wanting a structured, learnable path",
    ],
    prerequisites: [
      "No prior testing experience needed for the Manual track",
      "Basic programming logic helps for the Automation track — taught from scratch",
    ],
    careerRoles: [
      "Mobile Test Engineer",
      "QA Engineer",
      "Mobile Automation Test Engineer",
      "Quality Analyst",
    ],
    projects: [
      {
        title: "Manual mobile test cycle",
        description:
          "Functional and usability testing of an Android app across multiple devices, with a logged defect list.",
        stack: ["Mobile testing", "Device labs"],
      },
      {
        title: "Appium automation suite",
        description:
          "Automated functional tests for the same app's core flows, run against a real or emulated device.",
        stack: ["Appium", "Java"],
      },
      {
        title: "Pre-release app test cycle",
        description:
          "A real-time release scenario: test a live-style Android app against a feature checklist under a tight deadline, log every defect found, then automate the highest-risk flows so future releases catch regressions before QA even opens the app.",
        stack: ["Mobile Testing", "Appium", "Device labs"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-009",
    slug: "api-testing",
    title: "API Testing",
    tagline:
      "API Test Engineer skilled in both manual and automated API testing with Postman and REST Assured — validating services before the UI ever sees them.",
    description:
      "Most defects are cheaper to catch at the API layer than the UI. You will learn manual API testing with Postman — requests, responses, status codes and auth — then move into the Automation track and script the same validations with REST Assured so they run in every build.",
    duration: "2 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Quality Engineering",
    image: "/assets/Images/illustrations/course-quality-engineering.svg",
    technologies: ["Postman", "REST Assured", "Java", "JSON", "API Testing", "JIRA"],
    highlights: [
      "Choose a track: Manual or Automation",
      "Real API validation practice with Postman",
      "REST Assured framework built from scratch in the Automation track",
      "Defect reporting practice in JIRA",
    ],
    outcomes: [
      "Manually validate API requests, responses and status codes",
      "Test authentication, error handling and negative cases",
      "Automate API testing with REST Assured",
      "Integrate API test suites into a CI pipeline",
    ],
    curriculum: [
      {
        title: "Testing Fundamentals",
        topics: ["SDLC & STLC", "REST API basics", "Defect lifecycle", "Agile testing"],
      },
      {
        title: "API Testing Track",
        topics: ["Choose Manual or Automation", "Postman collections", "Request/response validation", "Auth & negative testing"],
      },
      {
        title: "REST Assured Automation",
        topics: ["REST Assured basics", "JSON schema validation", "Postman scripting & Newman", "CI integration"],
      },
      {
        title: "Reporting & Career",
        topics: ["JIRA defect reporting", "Test reports", "Mock interviews", "Portfolio build"],
      },
    ],
    tracks: [
      {
        name: "Manual",
        description:
          "Hands-on API validation with Postman, no coding required. Best if you are starting out and want to understand APIs before automating them.",
        topics: ["Postman collections", "Request/response validation", "Status codes & auth", "Negative testing"],
      },
      {
        name: "Automation",
        description:
          "The same API checks, scripted with REST Assured and run in CI. Best once you already know manual API testing.",
        topics: ["REST Assured", "JSON schema validation", "Postman scripting & Newman", "CI integration"],
      },
    ],
    whoIsThisFor: [
      "Freshers looking to specialise in API/backend QA",
      "Manual testers who want to add automation to their skillset",
      "Developers interested in quality engineering",
      "Anyone who enjoys logic and structured validation",
    ],
    prerequisites: [
      "No prior testing experience needed for the Manual track",
      "Basic programming logic helps for the Automation track — taught from scratch",
    ],
    careerRoles: [
      "API Test Engineer",
      "QA Engineer",
      "SDET",
      "Quality Analyst",
    ],
    projects: [
      {
        title: "Manual API test collection",
        description:
          "A Postman collection validating an entire REST API — status codes, schemas, auth and negative cases.",
        stack: ["Postman", "REST APIs"],
      },
      {
        title: "REST Assured automation suite",
        description:
          "The same API validated end to end through a scripted REST Assured suite, ready to run in CI.",
        stack: ["REST Assured", "Java"],
      },
      {
        title: "New API endpoint sign-off",
        description:
          "A real-time scenario: a developer hands you a freshly built API and a deadline. You write the manual test cases, validate it against the spec, then script the same checks into a REST Assured suite so it's covered on every future build.",
        stack: ["Postman", "REST Assured", "CI"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-010",
    slug: "database-testing",
    title: "Database Testing",
    tagline:
      "Database Test Engineer skilled in both manual and automated data validation — SQL queries and scripted checks that catch what the UI hides.",
    description:
      "Bad data breaks products in ways the UI never shows you. You will learn manual database testing — writing SQL to validate data directly against business rules — then move into the Automation track and script those same checks so they run automatically after every release.",
    duration: "2 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Quality Engineering",
    image: "/assets/Images/illustrations/course-quality-engineering.svg",
    technologies: ["SQL", "Manual Testing", "JDBC", "Java", "MySQL", "JIRA"],
    highlights: [
      "Choose a track: Manual or Automation",
      "Real SQL practice against messy schemas",
      "Scripted validation framework built in the Automation track",
      "Defect reporting practice in JIRA",
    ],
    outcomes: [
      "Write SQL queries to validate data against business rules",
      "Test data integrity, migrations and stored procedures",
      "Script automated database checks with JDBC",
      "Report and track data defects clearly",
    ],
    curriculum: [
      {
        title: "Testing Fundamentals",
        topics: ["SDLC & STLC", "SQL fundamentals", "Defect lifecycle", "Agile testing"],
      },
      {
        title: "Database Testing Track",
        topics: ["Choose Manual or Automation", "Data integrity checks", "Joins & aggregations for validation", "Stored procedure testing"],
      },
      {
        title: "Scripted Automation",
        topics: ["JDBC basics", "Automated data validation scripts", "Comparing datasets programmatically", "CI integration"],
      },
      {
        title: "Reporting & Career",
        topics: ["JIRA defect reporting", "Test reports", "Mock interviews", "Portfolio build"],
      },
    ],
    tracks: [
      {
        name: "Manual",
        description:
          "Hands-on SQL-driven validation, no scripting required beyond queries. Best if you are starting out and want a strong SQL foundation.",
        topics: ["SQL queries for validation", "Data integrity checks", "Joins & aggregations", "Test documentation"],
      },
      {
        name: "Automation",
        description:
          "The same data checks, scripted with JDBC and run automatically. Best once you already know manual database testing.",
        topics: ["JDBC basics", "Scripted data validation", "Dataset comparison", "CI integration"],
      },
    ],
    whoIsThisFor: [
      "Freshers who enjoy working with data and logic",
      "Manual testers who want to add scripted validation to their skillset",
      "Anyone targeting backend or data-heavy QA roles",
      "Non-CS graduates wanting a structured, learnable path",
    ],
    prerequisites: [
      "No prior testing experience needed for the Manual track",
      "Basic programming logic helps for the Automation track — taught from scratch",
    ],
    careerRoles: [
      "Database Test Engineer",
      "QA Engineer",
      "Backend Test Engineer",
      "Quality Analyst",
    ],
    projects: [
      {
        title: "Manual data validation pack",
        description:
          "SQL-driven validation of a real application's data against its documented business rules.",
        stack: ["SQL", "MySQL"],
      },
      {
        title: "Scripted validation suite",
        description:
          "The same checks automated via JDBC, comparing expected and actual datasets programmatically.",
        stack: ["JDBC", "Java"],
      },
      {
        title: "Post-migration data sign-off",
        description:
          "A real-time scenario: after a database migration, you write SQL to validate that every business rule still holds, then script the same checks with JDBC so any future migration can be verified automatically instead of by hand.",
        stack: ["SQL", "JDBC", "MySQL"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-005",
    slug: "devops-engineer",
    title: "DevOps Engineer",
    tagline:
      "DevOps or AWS Cloud specialist — CI/CD pipelines, containers, automation and cloud infrastructure, taught on a working environment you build, break and repair yourself.",
    description:
      "The delivery side of software. Linux, containers and CI/CD form the shared foundation, then you pick a track: go deeper on DevOps pipelines and orchestration, or specialise in AWS Cloud infrastructure — so deployment stops being someone else's job.",
    duration: "4 months",
    level: "Intermediate",
    mode: "Hybrid",
    category: "Cloud & Infrastructure",
    image: "/assets/Images/illustrations/course-cloud-infrastructure.svg",
    technologies: ["Linux", "Git", "Docker", "Jenkins", "Kubernetes", "AWS"],
    highlights: [
      "Choose a specialisation track: DevOps or AWS Cloud",
      "Hands-on cloud lab environment",
      "Build CI/CD pipelines end to end",
      "Containerisation with Docker",
      "Practical Linux and shell scripting",
    ],
    outcomes: [
      "Administer Linux servers confidently",
      "Containerise and deploy applications",
      "Build automated CI/CD pipelines or AWS cloud infrastructure",
      "Work confidently in your chosen specialisation",
    ],
    curriculum: [
      {
        title: "Linux & Git",
        topics: ["Linux administration", "Shell scripting", "Networking basics", "Git workflows"],
      },
      {
        title: "Containers",
        topics: ["Docker fundamentals", "Images & volumes", "Docker Compose", "Registries"],
      },
      {
        title: "CI/CD",
        topics: ["Jenkins pipelines", "Build automation", "Testing in CI", "Release strategies"],
      },
      {
        title: "Specialisation Track",
        topics: ["Choose DevOps or AWS Cloud", "Kubernetes basics", "Monitoring", "Career preparation"],
      },
    ],
    tracks: [
      {
        name: "DevOps",
        description:
          "Deeper CI/CD, orchestration and release engineering. Best if you want to own the whole delivery pipeline, cloud-agnostic.",
        topics: ["Advanced Jenkins pipelines", "Kubernetes orchestration", "Release strategies", "Monitoring & alerting"],
      },
      {
        name: "AWS Cloud",
        description:
          "Core AWS services, IAM and cloud infrastructure design. Best if you want to specialise in a specific cloud platform.",
        topics: ["AWS core services", "IAM & security", "Cost-aware infrastructure", "Cloud monitoring"],
      },
    ],
    whoIsThisFor: [
      "Developers who want to own deployment and infrastructure",
      "System or IT support engineers moving into cloud roles",
      "Graduates targeting cloud and platform engineering",
      "Testers automating their own build and release pipelines",
    ],
    prerequisites: [
      "Basic programming or scripting familiarity",
      "Comfort working in a terminal — taught from scratch if not",
    ],
    careerRoles: [
      "DevOps Engineer",
      "Cloud Engineer",
      "Site Reliability Engineer",
      "Build & Release Engineer",
    ],
    projects: [
      {
        title: "Automated CI/CD pipeline",
        description:
          "Commit-to-production pipeline with build, test, containerise and deploy stages, plus rollback.",
        stack: ["Jenkins", "Docker", "Git"],
      },
      {
        title: "Containerised microservices deployment",
        description:
          "Multi-service application orchestrated with health checks, scaling and service networking.",
        stack: ["Docker", "Kubernetes"],
      },
      {
        title: "Cloud infrastructure setup",
        description:
          "A secure AWS environment with networking, IAM roles, monitoring and cost awareness built in.",
        stack: ["AWS", "Linux", "IAM"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-006",
    slug: "data-analyst",
    title: "Data Analyst",
    tagline:
      "Data Analyst skilled in data collection, visualization, and interpretation to deliver actionable insights and support data-driven decision-making.",
    description:
      "Turn raw data into decisions. Excel, SQL, Python and Power BI taught against messy real datasets, ending with dashboards and analysis you can walk an interviewer through.",
    duration: "3 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Data & Analytics",
    image: "/assets/Images/illustrations/course-data-analytics.svg",
    technologies: ["Excel", "SQL", "Python", "Power BI", "Tableau", "Statistics"],
    highlights: [
      "Real datasets, not tidy sample files",
      "Dashboard projects for your portfolio",
      "SQL practice aimed at interviews",
      "Business storytelling with data",
    ],
    outcomes: [
      "Clean and analyse real-world datasets",
      "Write SQL queries with confidence",
      "Build clear dashboards in Power BI",
      "Present findings to non-technical audiences",
    ],
    curriculum: [
      {
        title: "Excel & Statistics",
        topics: ["Advanced Excel", "Pivot tables", "Descriptive statistics", "Data cleaning"],
      },
      {
        title: "SQL",
        topics: ["Queries & filtering", "Joins", "Aggregations", "Subqueries"],
      },
      {
        title: "Python for Analysis",
        topics: ["Python basics", "pandas", "Data wrangling", "Visualisation"],
      },
      {
        title: "Visualisation & Reporting",
        topics: ["Power BI", "Tableau basics", "Dashboard design", "Case study project"],
      },
    ],
    whoIsThisFor: [
      "Commerce, statistics and science graduates",
      "Working professionals who already live in Excel",
      "Anyone who prefers analysis and insight over building software",
      "Freshers targeting analyst roles rather than developer roles",
    ],
    prerequisites: [
      "Comfort with basic Excel",
      "School-level mathematics — no programming needed",
    ],
    careerRoles: [
      "Data Analyst",
      "Business Analyst",
      "MIS Executive",
      "Reporting Analyst",
    ],
    projects: [
      {
        title: "Sales performance dashboard",
        description:
          "An interactive Power BI dashboard over messy multi-source sales data, with drill-downs stakeholders can use.",
        stack: ["Power BI", "Excel", "SQL"],
      },
      {
        title: "Customer behaviour analysis",
        description:
          "Segmentation and retention analysis on a real transactional dataset, presented as a written case study.",
        stack: ["Python", "pandas", "SQL"],
      },
      {
        title: "End-to-end reporting pipeline",
        description:
          "Cleaning, transformation and automated reporting for a recurring business question.",
        stack: ["SQL", "Python", "Power BI"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-008",
    slug: "ai-and-ml",
    title: "AI & Machine Learning",
    tagline:
      "AI & Machine Learning Engineer skilled in Python, machine learning algorithms and deep learning, building and deploying real predictive models.",
    description:
      "From Python and statistics through to trained, deployed models. You will build machine learning models on real datasets, get a working introduction to deep learning and modern AI tools, and finish with a deployed project you can explain end to end in an interview.",
    duration: "4 months",
    level: "Intermediate",
    mode: "Hybrid",
    category: "Data & Analytics",
    image: "/assets/Images/illustrations/course-data-analytics.svg",
    technologies: ["Python", "NumPy", "pandas", "Scikit-learn", "TensorFlow", "SQL"],
    highlights: [
      "Real datasets, not tidy textbook examples",
      "Classical ML and an introduction to deep learning",
      "A deployed model as your capstone project",
      "Maths and statistics taught alongside the code, not before it",
    ],
    outcomes: [
      "Build and evaluate machine learning models in Python",
      "Prepare and engineer features from raw, messy data",
      "Train and fine-tune a basic neural network",
      "Deploy a model behind a simple API",
    ],
    curriculum: [
      {
        title: "Python & Maths for ML",
        topics: ["Python for data", "NumPy & pandas", "Statistics & probability", "Linear algebra essentials"],
      },
      {
        title: "Machine Learning",
        topics: ["Regression & classification", "Scikit-learn", "Model evaluation", "Feature engineering"],
      },
      {
        title: "Deep Learning & AI Tools",
        topics: ["Neural network basics", "TensorFlow/Keras", "Intro to NLP & computer vision", "Working with modern AI APIs"],
      },
      {
        title: "Deployment & Career",
        topics: ["Model packaging", "Serving via a simple API", "Portfolio project", "Interview preparation"],
      },
    ],
    whoIsThisFor: [
      "Data analysts or developers moving into ML roles",
      "Science, statistics and engineering graduates",
      "Anyone comfortable with basic programming logic",
      "Freshers targeting AI/ML or data science entry roles",
    ],
    prerequisites: [
      "Basic Python or programming familiarity helps",
      "School-level mathematics — statistics is taught from scratch",
    ],
    careerRoles: [
      "Machine Learning Engineer",
      "AI Engineer",
      "Data Scientist (Junior)",
      "ML Ops Engineer",
    ],
    projects: [
      {
        title: "Predictive model on real data",
        description:
          "A trained and evaluated classification or regression model on a real, messy dataset, with documented feature engineering.",
        stack: ["Python", "Scikit-learn", "pandas"],
      },
      {
        title: "Deep learning mini-project",
        description:
          "A neural network trained for an image or text task, covering the full train/validate/tune cycle.",
        stack: ["TensorFlow", "Keras"],
      },
      {
        title: "Deployed ML API",
        description:
          "A trained model served behind a simple REST API so it can be called and demonstrated live.",
        stack: ["Python", "REST APIs"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-011",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    tagline:
      "UI/UX Designer skilled in user research, wireframing, prototyping and visual design — designing digital products people can actually use.",
    description:
      "Design that starts with the user, not the canvas. You will learn how to research a real problem, structure it into wireframes and user flows, then design a polished, consistent interface in Figma — and hand it off the way a design team actually works with developers, with a portfolio case study to show for it.",
    duration: "2.5 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Design",
    image: "/assets/Images/illustrations/course-design.svg",
    technologies: ["Figma", "Wireframing", "Prototyping", "User Research", "Design Systems", "Adobe XD"],
    highlights: [
      "Full process: research → wireframes → high-fidelity UI → prototype",
      "Real Figma practice, not just theory slides",
      "A design system / component library you build yourself",
      "Portfolio case studies written the way hiring managers actually read them",
    ],
    outcomes: [
      "Run lightweight user research and turn it into design decisions",
      "Wireframe and prototype a multi-screen product flow",
      "Design a consistent, accessible UI in Figma",
      "Present a portfolio case study confidently in interviews",
    ],
    curriculum: [
      {
        title: "Design Fundamentals",
        topics: ["Design principles", "Colour, type & layout", "Accessibility basics", "Design thinking"],
      },
      {
        title: "UX Research & Structure",
        topics: ["User research methods", "Personas & user flows", "Information architecture", "Low-fidelity wireframing"],
      },
      {
        title: "UI Design in Figma",
        topics: ["Figma fundamentals", "Components & auto layout", "Design systems", "High-fidelity screens"],
      },
      {
        title: "Prototyping & Handoff",
        topics: ["Interactive prototypes", "Usability testing basics", "Developer handoff", "Portfolio case study"],
      },
    ],
    whoIsThisFor: [
      "Creative-minded students and graduates from any background",
      "Front-end developers who want to design what they build",
      "Career switchers moving into product or UX design",
      "Anyone who notices when an app or website feels wrong to use",
    ],
    prerequisites: [
      "No prior design experience needed",
      "Basic computer familiarity",
    ],
    careerRoles: [
      "UI/UX Designer",
      "Product Designer",
      "UI Designer",
      "UX Researcher (Junior)",
    ],
    projects: [
      {
        title: "Mobile app UI design",
        description:
          "A complete, multi-screen mobile app interface designed from wireframe to high-fidelity in Figma, with a working prototype.",
        stack: ["Figma", "Prototyping"],
      },
      {
        title: "Website UX case study",
        description:
          "A full case study for a real or brief-based website — research, personas, user flows, wireframes and final UI, written up for a portfolio.",
        stack: ["User Research", "Wireframing", "Figma"],
      },
      {
        title: "Design system starter kit",
        description:
          "A reusable component library — colours, type scale, buttons, forms and cards — built with consistent design tokens.",
        stack: ["Figma", "Design Systems"],
      },
    ],
    featured: false,
  },
];
