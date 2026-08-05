import type { Course } from "@/types";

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
    featured: false,
  },
];
