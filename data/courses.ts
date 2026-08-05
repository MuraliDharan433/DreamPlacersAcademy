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
      "Creative Frontend Developer skilled in HTML, CSS, JavaScript, and React, building responsive, user-friendly web interfaces with modern design principles.",
    description:
      "Learn to build the interfaces people actually use. Starting from HTML and CSS fundamentals and moving through modern JavaScript into React, you will build responsive, accessible interfaces and deploy them — with every concept practised in the session it is introduced in.",
    duration: "3 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Web Development",
    image: "/assets/Images/Frontend Developer.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "Git", "Bootstrap"],
    highlights: [
      "Responsive layouts built from real design files",
      "Live projects reviewed by the trainer",
      "Portfolio-ready work hosted online",
      "Interview preparation on JavaScript fundamentals",
    ],
    outcomes: [
      "Build responsive websites from scratch",
      "Work confidently with React components and state",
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
        title: "React",
        topics: ["Components & props", "State & hooks", "Routing", "API integration"],
      },
      {
        title: "Ship It",
        topics: ["Git & GitHub", "Debugging", "Deployment", "Portfolio build"],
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
      "UI Developer",
      "Web Developer",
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
    image: "/assets/Images/Backend Developer.webp",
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
    image: "/assets/Images/Fullstack Developer.webp",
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
    slug: "software-test-engineer",
    title: "Software Test Engineer",
    tagline:
      "Software Test Engineer skilled in manual and automated testing, ensuring software quality, reliability, and performance through detailed analysis and bug detection.",
    description:
      "Quality engineering as it is actually practised. You will write test cases that catch real defects, automate them with Selenium, test APIs, and report bugs in a form developers can act on immediately.",
    duration: "3 months",
    level: "Beginner",
    mode: "Hybrid",
    category: "Quality Engineering",
    image: "/assets/Images/Test Engineer.webp",
    technologies: ["Manual Testing", "Selenium", "Java", "TestNG", "Postman", "JIRA"],
    highlights: [
      "Manual and automation testing together",
      "Build a working automation framework",
      "API testing with Postman",
      "Defect reporting practice in JIRA",
    ],
    outcomes: [
      "Write and execute effective test cases",
      "Automate web testing with Selenium",
      "Test and validate REST APIs",
      "Report defects clearly and reproducibly",
    ],
    curriculum: [
      {
        title: "Testing Fundamentals",
        topics: ["SDLC & STLC", "Test case design", "Defect lifecycle", "Agile testing"],
      },
      {
        title: "Manual Testing",
        topics: ["Functional testing", "Regression", "Test documentation", "JIRA"],
      },
      {
        title: "Automation",
        topics: ["Java basics", "Selenium WebDriver", "TestNG", "Page object model"],
      },
      {
        title: "API & Reporting",
        topics: ["Postman", "API validation", "Test reports", "Interview preparation"],
      },
    ],
    whoIsThisFor: [
      "Freshers looking for a strong entry point into IT",
      "Manual testers moving into automation",
      "Detail-oriented people who enjoy breaking things properly",
      "Non-CS graduates wanting a structured, learnable path",
    ],
    prerequisites: [
      "No prior testing or coding experience needed",
      "Basic computer and English reading comfort",
    ],
    careerRoles: [
      "Software Test Engineer",
      "QA Engineer",
      "Automation Test Engineer",
      "Quality Analyst",
    ],
    projects: [
      {
        title: "End-to-end regression suite",
        description:
          "An automated suite covering the critical journeys of a live web application, using the page object model.",
        stack: ["Selenium", "Java", "TestNG"],
      },
      {
        title: "API test collection",
        description:
          "Validation of an entire REST API — status codes, schemas, auth and negative cases — with automated assertions.",
        stack: ["Postman", "REST APIs"],
      },
      {
        title: "Test documentation pack",
        description:
          "Test plan, test cases and defect reports for a real application, written to the standard a team would accept.",
        stack: ["Test design", "JIRA"],
      },
    ],
    featured: false,
  },
  {
    id: "crs-005",
    slug: "devops-engineer",
    title: "DevOps Engineer",
    tagline:
      "DevOps Engineer specializing in CI/CD pipelines, cloud infrastructure, automation, and deployments to ensure seamless integration and reliable software delivery.",
    description:
      "The delivery side of software. Linux, containers, pipelines and cloud infrastructure — taught on a working environment you build yourself, break, and repair, so deployment stops being someone else's job.",
    duration: "4 months",
    level: "Intermediate",
    mode: "Hybrid",
    category: "Cloud & Infrastructure",
    image: "/assets/Images/DevOps engineer.webp",
    technologies: ["Linux", "Git", "Docker", "Jenkins", "Kubernetes", "AWS"],
    highlights: [
      "Hands-on cloud lab environment",
      "Build CI/CD pipelines end to end",
      "Containerisation with Docker",
      "Practical Linux and shell scripting",
    ],
    outcomes: [
      "Administer Linux servers confidently",
      "Containerise and deploy applications",
      "Build automated CI/CD pipelines",
      "Work with core AWS cloud services",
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
        title: "Cloud & Orchestration",
        topics: ["AWS core services", "IAM & security", "Kubernetes basics", "Monitoring"],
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
    image: "/assets/Images/Data Anal.webp",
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
];
