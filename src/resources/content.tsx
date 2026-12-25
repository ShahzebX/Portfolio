import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";

const person: Person = {
  firstName: "Muhammad",
  lastName: "Shahzeb",
  name: `Muhammad Shahzeb`,
  role: "Backend & Full-Stack Software Engineer",
  avatar: "/images/avatar.png",
  email: "muhammadsfk@gmail.com",
  location: "Lahore, Pakistan",
  timeZone: "Asia/Karachi",
  languages: ["English", "Urdu"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>Updates on backend architecture and full-stack software engineering</>
  ),
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /resources/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/ShahzebX",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/shahzebx",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: `/api/og/generate?title=${encodeURIComponent(`${person.name} — ${person.role}`)}`,
  label: "Home",
  title: `${person.name} — ${person.role}`,
  description:
    "Backend & Full-Stack Software Engineer building scalable REST APIs, concurrency-safe relational systems, real-time and asynchronous architectures, and full-stack web applications with Node.js, PostgreSQL, TypeScript, React, and Java/Spring Boot.",
  headline: <>Backend &amp; Full-Stack Software Engineer</>,
  featured: {
    display: true,
    title: "EventDesk — Real-Time Ticketing Platform",
    href: "/work/eventdesk-ticketing-platform",
  },
  subline: (
    <>
      Building scalable APIs, concurrency-safe relational systems, real-time and
      asynchronous architectures, and full-stack web applications with{" "}
      <span className="font-medium text-zinc-900 dark:text-zinc-200">
        Node.js, PostgreSQL, TypeScript, React, and Java/Spring Boot
      </span>
      .
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About Me",
  title: `About Me – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in ${person.location}.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <p>
          I am a Backend &amp; Full-Stack Software Engineer focused on designing
          reliable REST APIs, concurrency-safe relational systems, real-time
          and queue-backed workflows, and responsive React applications.
        </p>
        <p>
          Across full-stack builds in Node.js/Express, PostgreSQL, TypeScript,
          React, and Java/Spring Boot, I emphasize transactional data integrity,
          clean domain boundaries, automated testing, and containerized CI/CD
          delivery.
        </p>
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "WAMO Labs",
        timeframe: "Nov 2026 - Present",
        role: "Full-Stack Developer",
        achievements: [
          <>
            Developing and maintaining full-stack web features, RESTful backend
            services, and relational database workflows using Node.js,
            TypeScript, and React.
          </>,
          <>
            Collaborating on API contract design, schema modeling,
            authentication/authorization flows, and responsive client
            integration with an emphasis on data integrity and maintainability.
          </>,
        ],
        images: [],
      },
      {
        company: "10Pearls",
        timeframe: "Jul 2026 - Sep 2026",
        role: "Software Engineering Intern",
        achievements: [
          <>
            Engineered a stateless full-stack Contact Management System with
            Java 21, Spring Boot 4, Spring Security (single-pass HS256 JWT),
            MySQL, Flyway, and React 19.
          </>,
          <>
            Implemented owner-scoped relational schemas with fail-safe Flyway
            preflight migrations, transactional partial updates, 62 backend
            tests (JUnit 5, MockMvc, Mockito), SonarQube gates, and multi-stage
            Docker CI/CD.
          </>,
        ],
        images: [],
      },
      {
        company: "National Assembly of Pakistan",
        timeframe: "Jun 2025 - Aug 2025",
        role: "Software Engineering Intern",
        achievements: [
          <>
            Designed and built a centralized Case Management &amp; Tracking
            System (MERN) for the Litigation Department to replace manual
            spreadsheet and paper workflows.
          </>,
          <>
            Modeled 10 linked MongoDB collections for cases, courts, benches,
            judges, and dated remarks, supporting multi-field document uploads,
            permission-aware workflows, and printable legal reports.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Sukkur IBA University",
        description: (
          <>
            Bachelor of Science in Computer Science (Sep 2022 - Jun 2026)
            <br />
            Relevant Coursework: Enterprise Application Development, Data
            Structures &amp; Algorithms, Database Systems, Software Engineering.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical Skills",
    skills: [
      {
        title: "Backend",
        description: (
          <>
            Designing modular REST APIs, authentication systems, real-time
            sockets, and background job workers.
          </>
        ),
        tags: [
          { name: "Node.js", icon: "nodejs" },
          { name: "Express.js", icon: "express" },
          { name: "Java", icon: "java" },
          { name: "Spring Boot", icon: "springboot" },
          { name: "REST APIs", icon: "rest" },
          { name: "Spring Security & JWT", icon: "jwt" },
          { name: "Socket.IO", icon: "socketio" },
          { name: "BullMQ", icon: "queue" },
          { name: "Zod", icon: "zod" },
        ],
        images: [],
      },
      {
        title: "Databases & Caching",
        description: (
          <>
            Modeling relational and document schemas with transactional
            integrity, migrations, and queue caching.
          </>
        ),
        tags: [
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "MySQL", icon: "mysql" },
          { name: "MongoDB", icon: "mongodb" },
          { name: "Prisma", icon: "prisma" },
          { name: "Redis", icon: "redis" },
          { name: "Spring Data JPA", icon: "sql" },
          { name: "Flyway", icon: "sql" },
          { name: "Mongoose", icon: "mongodb" },
        ],
        images: [],
      },
      {
        title: "Frontend",
        description: (
          <>
            Building responsive, type-safe single-page applications and role-guarded
            client workflows.
          </>
        ),
        tags: [
          { name: "React", icon: "react" },
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript", icon: "javascript" },
          { name: "Tailwind CSS", icon: "tailwind" },
          { name: "Vite", icon: "vite" },
        ],
        images: [],
      },
      {
        title: "Tools & Engineering",
        description: (
          <>
            Containerized delivery, automated testing, code quality gates, and
            version control.
          </>
        ),
        tags: [
          { name: "Git", icon: "git" },
          { name: "SQL", icon: "sql" },
          { name: "Docker", icon: "docker" },
          { name: "Nginx", icon: "nginx" },
          { name: "GitHub Actions", icon: "githubactions" },
          { name: "JUnit 5 & Mockito", icon: "junit" },
          { name: "SonarQube", icon: "sonarqube" },
          { name: "Maven" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

/**
 * Metadata for the Projects page and its navigation entry.
 */
const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Backend and full-stack software engineering projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the / and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
