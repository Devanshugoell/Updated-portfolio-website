import project1 from "../assets/projects/CryptoPriceTrackerImg.png";
import project2 from "../assets/projects/GeminiImg.png";
import project3 from "../assets/projects/PersonalPortfolio.png";

export const EXPERIENCES = [
  {
    year: "2023 - Present",
    role: "Senior Full Stack Developer",
    company: "Google Inc.",
    description: `Led a team in developing and maintaining web applications using JavaScript, React.js, and Node.js. Implemented RESTful APIs and integrated with MongoDB databases. Collaborated with stakeholders to define project requirements and timelines.`,
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  {
    year: "2022 - 2023",
    role: "Frontend Developer",
    company: "Adobe",
    description: `Designed and developed user interfaces for web applications using Next.js and React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.`,
    technologies: ["HTML", "CSS", "Vue.js", "mySQL"],
  },
  {
    year: "2021 - 2022",
    role: "Full Stack Developer",
    company: "Facebook",
    description: `Developed and maintained web applications using JavaScript, React.js, and Node.js. Designed and implemented RESTful APIs for data communication. Collaborated with cross-functional teams to deliver high-quality software products on schedule.`,
    technologies: ["Python", "Svelte", "Three.js", "Postgres"],
  },
  {
    year: "2020 - 2021",
    role: "Software Engineer",
    company: "Paypal",
    description: `Contributed to the development of web applications using JavaScript, React.js, and Node.js. Managed databases and implemented data storage solutions using MongoDB. Worked closely with product managers to prioritize features and enhancements.`,
    technologies: ["Ruby", "Rails", "PHP", "Sqlite"],
  },
];

export const PROJECTS = [
  {
    title: "Crytpo Price Tracker",
    image: project1,
    description:
      "A React app tracking crypto prices in real time using the CoinGecko API, with client-side routing and data visualization via Google Charts and Context API.",
    liveWebsite: "https://gemini-clone-phi.vercel.app/",
     sourceCode: "https://gemini-clone-phi.vercel.app/",
  },
  {
    title: "Gemini Clone",
    image: project2,
    description:
      "A Google Gemini Clone built with React and Tailwind CSS, featuring seamless API integration, efficient state management, and a responsive, interactive UI with prompt-saving.",
     liveWebsite: "https://gemini-clone-phi.vercel.app/",
     sourceCode: "https://gemini-clone-phi.vercel.app/",
  },
  {
    title: "Personal Portfolio Website",
    image: project3,
    description:
  "Personal Portfolio Website: Showcases my work and skills. Built with React.js, styled with Tailwind CSS, and animated with Framer Motion for a modern, responsive look.",
    liveWebsite: "https://gemini-clone-phi.vercel.app/",
     sourceCode: "https://gemini-clone-phi.vercel.app/",
  },
];

export const CONTACT = {
  address: "767 Fifth Avenue, New York, NY 10153 ",
  phoneNo: "+12 4555 666 00 ",
  email: "me@example.com",
};
