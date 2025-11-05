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
    title: "Crytpo Price Tracker",
    image: project1,
    description:
      "A React app tracking crypto prices in real time using the CoinGecko API, with client-side routing and data visualization via Google Charts and Context API.",
    liveWebsite: "https://devanshu-project-1.netlify.app/",
    sourceCode: "https://github.com/Devanshugoell/Crypto-Price-Tracking-app",
  },
  {
    title: "Swiggy Clone",
    image: project2,
    description:
      "A Google Gemini Clone built with React and Tailwind CSS, featuring seamless API integration, efficient state management, and a responsive, interactive UI with prompt-saving.",
    liveWebsite: "https://devanshu-project-4.netlify.app/",
    sourceCode: "https://github.com/Devanshugoell/Swiggy-Clone"
  },
  {
    title: "Personal Portfolio Website",
    image: project3,
    description:
      "Personal Portfolio Website: Showcases my work and skills. Built with React.js, styled with Tailwind CSS, and animated with Framer Motion for a modern, responsive look.",
    liveWebsite: "https://devanshu-personal.netlify.app/",
    sourceCode: "https://github.com/Devanshugoell/Updated-portfolio-website",
  },
];
