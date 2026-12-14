export const PROFILE = {
  name: "Luan Lima Campos",
  shortName: "Luan Campos",
  handle: "luanlcampos",
  title: "Software Engineer",
  location: "São Paulo, Brazil",
  github: "https://github.com/luanlcampos",
  linkedin: "https://www.linkedin.com/in/luan-campos/",
  portrait: "profile.jpg",
  currentRole: {
    company: "BTG Pactual",
    role: "Frontend Engineer",
    period: "Feb 2025 – Present",
  },
};

export const HERO_METRICS = [
  {
    value: "~30%",
    label: "Faster page loads (AWS S3 + CloudFront)",
  },
  {
    value: "5×",
    label: "Mobile write speed (Turbo Modules)",
  },
  {
    value: "4.0 / 4.0",
    label: "GPA (Seneca College)",
  },
];

export const EXPERIENCE_FILTERS = [
  { id: "all", label: "All Roles" },
  { id: "frontend", label: "Frontend" },
  { id: "mobile", label: "Mobile" },
  { id: "fullstack", label: "Full-Stack" },
];

export const EXPERIENCES = [
  {
    id: "btg-pactual",
    company: "BTG Pactual",
    role: "Frontend Engineer",
    location: "Brazil",
    period: "Feb 2025 – Present",
    categories: ["frontend", "fullstack"],
    stack: [
      "Micro-Frontends",
      "React",
      "TypeScript",
      "Generative UI",
      "MCP",
      "SDD",
      ".NET BFF",
      "AWS S3 / CloudFront / Lambda",
    ],
    highlights: [
      "Implemented Spec-Driven Development (SDD) workflows and mapped the frontend repository architecture to improve context grounding and AI-assisted code generation quality.",
      "Built a Generative UI solution mapped to internal design system components, enabling users to compose custom interfaces powered by multiple MCP servers retrieving customer data.",
      "Led the migration of a production micro-frontend from dedicated clusters to AWS S3 and CloudFront, reducing deployment complexity and improving page load times by ~30% while increasing system reliability.",
      "Designed and implemented shared libraries for types, utilities, and UI components across micro-frontends, reducing duplicated code by ~25%.",
      "Rebuilt legacy workflows into a user-centric page, clarifying multi-step processes and improving task completion rates with reduced user friction.",
      "Maintained and evolved a .NET BFF / API Gateway to centralize frontend requests, improve API orchestration, and reduce over-fetching and client-side complexity.",
      "Developed a serverless AWS Lambda pipeline to dynamically scrape web pages, generate PDFs, and distribute them via email, automating a manual workflow.",
      "Conducted UX research and user flow analysis to identify usability pain points and guide new feature development.",
    ],
  },
  {
    id: "amaggi",
    company: "Amaggi",
    role: "Mobile Application Developer",
    location: "Brazil",
    period: "Sep 2023 – Feb 2025",
    categories: ["mobile", "fullstack"],
    stack: ["React Native", "TypeScript", "WatermelonDB", "Turbo Modules", "Azure DevOps", "CodePush", ".NET API"],
    highlights: [
      "Spearheaded scalable React Native and TypeScript mobile solutions across the full software development life cycle, from ideation to deployment.",
      "Engineered an offline-first architecture using WatermelonDB, optimizing initial sync for >150MB of data via schema-based requests on Android and iOS.",
      "Accelerated data writing performance by 5× through Native HTTP Request modules and Turbo Modules integration.",
      "Automated build and release workflows by integrating AppCenter and CodePush with Azure DevOps pipelines.",
      "Scoped, estimated, and shipped core business features on time while bridging business stakeholders and engineering during feature discovery.",
      "Performed backend adjustments in a .NET API to optimize system performance and satisfy mobile project requirements.",
    ],
  },
  {
    id: "j2a",
    company: "J2A Consultancy",
    role: "Front-End Engineer",
    location: "Brazil",
    period: "Jun 2023 – Sep 2023",
    categories: ["frontend"],
    stack: ["Angular", "TypeScript", "Protheus ERP", "Responsive Web"],
    highlights: [
      "Designed and built Angular and TypeScript web applications integrated with the Protheus ERP system.",
      "Modernized user experience by delivering responsive interfaces using contemporary Angular patterns.",
      "Collaborated closely with developers and IT specialists to ensure seamless integration between web screens and Protheus.",
    ],
  },
  {
    id: "mpac",
    company: "Municipal Property Assessment Corporation",
    role: "Junior Systems Developer",
    location: "Toronto, ON",
    period: "Apr 2021 – Dec 2021",
    categories: ["frontend", "fullstack"],
    stack: ["Angular", "React", "Spring Boot", "Python", "RESTful APIs", "CI"],
    highlights: [
      "Resolved complex engineering tickets and delivered features across Angular and React web applications.",
      "Reduced backlog volume by fixing bugs and shipping improvements in Spring Boot RESTful APIs.",
      "Accelerated user workflows by building a React multi-step form that replaced a telephone-based questionnaire system.",
      "Increased deployment reliability by creating a Python CI script to synchronize server data with repository data before release.",
    ],
  },
];

export const EDUCATION = {
  institution: "Seneca College",
  degree: "Associate's Degree in Computer Programming and Analysis",
  period: "Fall 2019 – Summer 2022",
  gpa: "4.0 / 4.0",
  location: "Toronto, Canada",
};

export const SPOKEN_LANGUAGES = ["Portuguese (Native)", "English (Fluent)"];

export const SKILL_GROUPS = [
  {
    title: "Front-End Development",
    items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "SCSS", "HTML5", "CSS3"],
  },
  {
    title: "Mobile Development",
    items: ["React Native", "WatermelonDB", "Turbo Modules", "Native HTTP", "AppCenter", "CodePush"],
  },
  {
    title: "AI Engineering & Architecture",
    items: ["Generative UI", "MCP Integrations", "Spec-Driven Development (SDD)", "Codebase Mapping", "Design System Mapping"],
  },
  {
    title: "Back-End & APIs",
    items: ["Node.js", "Express.js", "Nest.js", ".NET BFF / API", "Spring Boot", "Java", "Python"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS (S3, CloudFront, Lambda)", "Azure", "Azure DevOps", "Firebase", "Docker", "CI/CD"],
  },
  {
    title: "Databases & Storage",
    items: ["PostgreSQL", "MongoDB", "DynamoDB", "Firestore", "SQLite", "AWS S3"],
  },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "cloud", label: "Cloud & Full-Stack" },
  { id: "web", label: "Web Apps" },
];

export const PROJECTS = [
  {
    id: 1,
    name: "The Health Cast",
    category: "cloud",
    categoryLabel: "Full-Stack",
    summary:
      "Healthcare media and community forum platform with live streams, recorded sessions, real-time notifications, and verified practitioner workflows.",
    keywords: ["Next.js", "React", "Firebase", "Tailwind CSS"],
    highlights: [
      "Built a web application combining live streams, recorded video content, and a community forum focused on healthcare topics.",
      "Implemented Firebase Authentication for secure sign-in and Firestore to persist user, follower, and administrator records.",
      "Built profile following so users can track creators, receive notifications, and participate in forum discussions.",
      "Created an automated notification flow triggered when followed users start a live stream or open a new forum thread.",
    ],
    image: "thc-app.jpg",
    link: "https://the-health-cast.vercel.app",
    linkLabel: "Visit Live Site",
  },
  {
    id: 2,
    name: "Fragments",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    summary:
      "Cloud microservice REST API and Next.js client for storing, converting, and managing authenticated file fragments on AWS.",
    keywords: ["AWS S3", "DynamoDB", "Docker", "Node.js", "Next.js", "CI/CD"],
    highlights: [
      "Developed a RESTful microservice API and Next.js web client for cloud file storage and format management.",
      "Integrated AWS Cognito for authentication, AWS S3 for object storage, and DynamoDB for fragment metadata.",
      "Containerized the service with Docker for consistent cross-platform execution.",
      "Configured CI/CD pipelines with unit and integration testing, pushing images to Docker Hub and AWS ECR for Elastic Beanstalk deployment.",
    ],
    image: "frag.jpg",
    link: "https://github.com/luanlcampos/fragments",
    linkLabel: "View on GitHub",
  },
  {
    id: 3,
    name: "New York Restaurants",
    category: "web",
    categoryLabel: "Web App",
    summary:
      "Full-stack restaurant directory with borough filtering, location views, and a Node.js + MongoDB MVC REST API.",
    keywords: ["React", "Node.js", "Express.js", "MongoDB", "REST API"],
    highlights: [
      "Built a REST API and React single-page application to browse and filter New York City restaurants by borough.",
      "Implemented an MVC server stack using Node.js, Express.js, and MongoDB supporting full CRUD operations.",
      "Crafted a responsive UI with reusable React components for searchable restaurant listings and location details.",
    ],
    image: "ny-rest.jpg",
    link: "https://ny-restaurants.vercel.app",
    linkLabel: "Visit Live Site",
  },
  {
    id: 4,
    name: "System Manager",
    category: "web",
    categoryLabel: "Web App",
    summary:
      "Organizational administration app for managing departments, employee records, authentication, and image uploads.",
    keywords: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Handlebars.js"],
    highlights: [
      "Designed and built an MVC web application for managing company departments and employee records.",
      "Combined PostgreSQL for relational department/employee data with MongoDB and bcrypt.js for hashed user authentication.",
      "Added multipart form and image upload support using Express middleware (multer and body-parser).",
    ],
    image: "sm-logo.jpg",
    link: "https://mysystemmanager.herokuapp.com/",
    linkLabel: "Visit Website",
  },
  {
    id: 5,
    name: "Pasta Chef",
    category: "web",
    categoryLabel: "Web App",
    summary:
      "Weekly meal-planning web app with authenticated user accounts, interactive meal selection, and MongoDB persistence.",
    keywords: ["Node.js", "Express.js", "MongoDB", "Handlebars.js", "MVC"],
    highlights: [
      "Built a dynamic web application enabling users to register, sign in, and configure weekly meal plans.",
      "Connected MongoDB for user accounts and meal catalog storage, secured with bcrypt.js password hashing.",
      "Implemented modal workflows for authentication and meal plan management with responsive styling.",
    ],
    image: "pasta-chef.jpg",
    link: "https://pasta-chef.herokuapp.com/",
    linkLabel: "Visit Website",
  },
];

export const ABOUT_PARAGRAPHS = [
  "I'm a Software Engineer based in São Paulo, Brazil, focused on building fast, end-to-end web, mobile, cloud, and AI-powered systems.",
  "My path into software started while studying Geology, when an introductory computer science course turned problem-solving with code into my primary focus. That led me to Canada to graduate from Seneca College in Computer Programming and Analysis (4.0/4.0 GPA) and begin my career at MPAC in Toronto.",
  "Since returning to Brazil, I've progressed from ERP-integrated Angular apps at J2A Consultancy to spearheading offline-first React Native architecture at Amaggi, and now engineering micro-frontends, Generative UI + MCP workflows, SDD-driven codebase architecture, AWS cloud pipelines, and .NET BFF services at BTG Pactual.",
];
