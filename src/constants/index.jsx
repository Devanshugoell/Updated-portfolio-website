import project1 from "../assets/projects/CryptoPriceTrackerImg.png";
import project2 from "../assets/projects/SwiggyClone.png";
import project3 from "../assets/projects/PersonalPortfolio.png";

export const EXPERIENCES = [
  {
    year: "JUL 2025 - Present",
    role: "UI Developer Intern",
    company: "Roadcast",
    description: `Developed and maintained responsive user interfaces using Angular, Tailwind CSS, HTML, CSS, and Bootstrap.Collaborated with the design team to translate Figma mockups into functional UI components.`,
    technologies: ["Bootstrap", "TailwindCss", "Typescript", "Angular"],
  },
  {
    year: "Dec 2024 -  Mar 2025",
    role: "React js Intern",
    company: "Rynex",
    description: `Built and maintained the website using React.js, TypeScript, HTML, and Tailwind CSS. Optimized components with lazy loading and memoization, improving page load time by 30%. Integrated RESTful APIs for smooth frontend-backend communication and used JIRA for task tracking.`,
    technologies: ["Javascript", "Typescript", "TailwindCss", "React"],
  },
  {
    year: "Nov 2024 - Dec 2024",
    role: "Web Developer Intern",
    company: "Centennial Infotech",
    description: `Debugged and resolved frontend issues to improve user
experience.Assisted in creating responsive designs and ensuring cross-browser
compatibility.Developed a complete website from scratch, ensuring
responsive design, user-friendly navigation, and optimal
performance.`,
    technologies: ["HTML", "CSS", "Javascript", "React"],
  },
];

export const PROJECTS = [
  {
    title: "Swiggy Clone",
    image: project2,
    description:
      "Built a food delivery application with real-time restaurant browsing, search functionality, and shopping cart features using React. Implemented Redux Toolkit for cart management with localStorage persistence and custom hooks for API integration. Integrated user authentication with protected routes, React Router DOM for client-side routing, shimmer loading effects, and responsive UI with Tailwind CSS.",
    liveWebsite: "https://devanshu-project-4.netlify.app/",
    sourceCode: "https://github.com/Devanshugoell/Swiggy-Clone"
  },
  {
    title: "Personal Portfolio Website",
    image: project3,
    description:
      "A modern, fully responsive portfolio showcasing professional experience, projects, and tech stack. Features an animated multi-language preloader with geolocation tracking, scroll-triggered animations using Framer Motion, interactive technology icons with hover effects, and a custom radial gradient background. Built with React.js, styled with Tailwind CSS, and integrated with EmailJS for visitor notifications. Includes smooth page transitions, dynamic content rendering, and optimized for all screen sizes.",
    liveWebsite: "https://devanshu-personal.netlify.app/",
    sourceCode: "https://github.com/Devanshugoell/Updated-portfolio-website",
  },
  {
    title: "Crytpo Price Tracker",
    image: project1,
    description:
      "A React cryptocurrency tracking application featuring real-time price monitoring via CoinGecko API, interactive historical price charts using Google Charts, search/filter functionality, multi-currency support (USD/EUR/INR), and individual coin detail pages with market statistics. Built with React Router v6 for client-side routing and Context API for global state management.",
    liveWebsite: "https://devanshu-project-1.netlify.app/",
    sourceCode: "https://github.com/Devanshugoell/Crypto-Price-Tracking-app",
  },
];
