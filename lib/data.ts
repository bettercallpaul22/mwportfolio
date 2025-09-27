import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import booking from "@/public/booking.png";
import golf from "@/public/golflarge.png";
import site_analyzer from "@/public/site_analyzer.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Cofebe Inc ",
    location: "California",
    description: `Frontend and Backend Development: Proficient in JavaScript and TypeScript for building dynamic, responsive web and mobile applications using React, React Native, and modern frameworks. Created scalable, maintainable applications with reusable components and optimized performance across various devices and browsers.`,

    icon: React.createElement(LuGraduationCap),
    date: "2019",
  },
  {
    title: "Ardent Pro",
    location: "Lagos, Nigeria",
    description:
      "I worked as a Front-End Developer at Ardent Pro, integrating interactive maps into their robust admin platform, debugging, solving technical issues, and later upskilling to a Full-Stack Developer."
,
    icon: React.createElement(CgWorkAlt),
    date: "2019 - 2021",
  },
 {
  title: "Full-Stack Developer",
  location: "Remotely",
  description:
    "I'm a full-stack developer freelancing remotely, building modern web applications with React, Next.js, TypeScript, Tailwind, Prisma, and MongoDB. I collaborate with clients to deliver scalable, high-quality solutions and remain open to full-time opportunities.",
  icon: React.createElement(FaReact),
  date: "2021 - present",
},

] as const;

export const projectsData = [
{
  title: "Full-Stack Developer",
  description:
    "I built a modern booking application with multi-language support, enabling users to seamlessly browse and book services in their preferred language. The project involved implementing i18n localization for dynamic translations, building an intuitive user interface with React and Tailwind CSS, and managing data flow with Prisma and MongoDB. I also integrated authentication, responsive layouts, and real-time updates to enhance user experience across regions.",
  tags: ["React", "TypeScript",],
  imageUrl: booking,
  liveUrl:'https://booking-app-beta-dun.vercel.app/',
  sourceUrl:''
},

  {
    title: "FullStack Developer",
    description:
  "I worked at Cofebe Inc, collaborating with team members using React, Ionic React, and Node.js to build and maintain their eCommerce trading platform."
,
    tags: ["ionic React", "TypeScript", "css", "Redux"],
    imageUrl: golf,
    videoUrl: "/project1.mp4", // Add video URL for auto-play
    liveUrl:'https://thenobo.com/',
  sourceUrl:'',

  },
//     {
//       title: "FullStack Developer",
//       description:
// "I built a Python script with a React frontend at SWL | Solutions that analyzes websites and provides detailed insights, including performance metrics and dimension analysis."
//   ,
//       tags: ["React", "TypeScript", "Python",],
//       imageUrl: site_analyzer,
//       // videoUrl: "/project1.mp4", // Add video URL for auto-play
//   sourceUrl:''

//     },

] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Git",
  "Tailwind",
  "MongoDB",
  "Redux",
  "Express",
  "PostgreSQL",
  "Python",
  "Framer Motion",
] as const;
