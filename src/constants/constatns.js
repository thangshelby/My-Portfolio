import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  taskflow,
  stockviz,
  studentCredit,
} from "../assets";

export const navLinks = [
  {
    id: "hero",
    title: "Home",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "works",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "React.js Developer",
    company_name: "Starbucks",
    icon: starbucks,
    iconBg: "#383E56",
    date: "March 2020 - April 2021",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "React Native Developer",
    company_name: "Tesla",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Jan 2021 - Feb 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Shopify",
    icon: shopify,
    iconBg: "#383E56",
    date: "Jan 2022 - Jan 2023",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Full stack Developer",
    company_name: "Meta",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Present",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "TaskFlow",
    description:
      "Developed a comprehensive Agile project management web application with real-time collaboration features, Scrum/Kanban methodologies, and advanced issue tracking capabilities. The platform enables teams to efficiently manage projects, sprints, and tasks with role-based access control and team collaboration tools.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "dotnet",
        color: "pink-text-gradient",
      },
    ],
    image: taskflow,
    source_code_link: "https://github.com/thangshelby/TaskFlow",
  },
  {
    name: "Stock Visualization",
    description:
      "A web platform to analyze and visualize Vietnam’s stock market with real-time data, interactive candlestick charts, and AI-powered insights. The platform allows users to explore market trends, monitor stock performance, and gain actionable insights easily.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "d3.js",
        color: "green-text-gradient",
      },
      {
        name: "fastapi",
        color: "pink-text-gradient",
      },
    ],
    image: stockviz,
    source_code_link: "https://github.com/thangshelby/GMP1",
  },
  {
    name: "Student Credit",
    description:
      "A student-focused credit evaluation system that helps universities and lenders assess loan eligibility through transparent scoring, smart identity verification (SSI), and real-time academic insights. The platform enables students to view their credit profile, track academic performance, and access financial opportunities securely and effortlessly.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "express.js",
        color: "pink-text-gradient",
      },
    ],
    image: studentCredit,
    source_code_link: "https://github.com/thangshelby/Attacker-FrontEnd",
  },
];

const skills = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML/CSS", level: "Intermediate" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Javascript", level: "Advanced" },
      { name: "TypeScript", level: "Intermediate" },
      { name: "Angular", level: "Familiar" },
      { name: "React", level: "Advanced" },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node JS", level: "Advanced" },
      { name: "Python", level: "Advanced" },
      { name: "SqlServer", level: "Familiar" },
      { name: "Flask", level: "Intermediate" },
      { name: "Express.js", level: "Intermediate" },
      { name: "Mongo DB", level: "Intermediate" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "VS Code", level: "Advanced" },
      { name: "Docker", level: "Intermediate" },
      { name: "Figma", level: "Intermediate" },
      { name: "Adobe Photoshop", level: "Intermediate" },
    ],
  },
];

const offerings = [
  {
    title: "Product Designing",
    description:
      "I design and develop the consumer products with creative ability and hands-on approach which stisfies the customers' and markets' needs and trends.",
    features: [
      "I develop the user interfaces.",
      "Web Page design and development.",
      "I create the UX element interactions.",
      "I position your company brand.",
      "Create modern 3-D experiences.",
    ],
  },
  {
    title: "UI/UX Designing",
    description:
      "I design and develop the consumer products with creative ability and hands-on approach which stisfies the customers' and markets' needs and trends.",
    features: [
      "I develop the user interfaces.",
      "Web Page design and development.",
      "I create the UX element interactions.",
      "I position your company brand.",
      "Create modern 3-D experiences.",
    ],
  },
  {
    title: "Visual Designing",
    description:
      "I design and develop the consumer products with creative ability and hands-on approach which stisfies the customers' and markets' needs and trends.",
    features: [
      "I develop the user interfaces.",
      "Web Page design and development.",
      "I create the UX element interactions.",
      "I position your company brand.",
      "Create modern 3-D experiences.",
    ],
  },
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  skills,
  offerings,
};
