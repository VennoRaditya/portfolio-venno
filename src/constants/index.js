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
  threejs,
} from "../assets";

import faunaworld from "../assets/faunaworld.png";
import hallopets from "../assets/hallopets.png";
import absensiguru from "../assets/absensiguru.png";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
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
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "UI/UX Designer",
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
    name: "Git",
    icon: git,
  },
  {
    name: "Figma",
    icon: figma,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Frontend Developer",
    company_name: "Fauna World",
    icon: starbucks,
    iconBg: "#383E56",
    date: "2025 - Present",
    points: [
      "Developing modern and responsive zoo websites.",
      "Creating interactive user interfaces using React.js.",
      "Implementing online ticket booking systems.",
      "Optimizing website performance and user experience.",
    ],
  },
  {
    title: "UI/UX Designer",
    company_name: "Wildlife Studio",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "2024 - 2025",
    points: [
      "Designing clean and modern website interfaces.",
      "Creating responsive layouts for mobile and desktop.",
      "Collaborating with developers for better user experience.",
      "Improving accessibility and visual consistency.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Nature Park",
    icon: shopify,
    iconBg: "#383E56",
    date: "2024 - 2025",
    points: [
      "Building booking and reservation systems.",
      "Integrating frontend with backend APIs.",
      "Developing responsive landing pages.",
      "Maintaining website functionality and security.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Zoo Explorer",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "2024 - 2025",
    points: [
      "Developing full-stack web applications.",
      "Managing databases and backend systems.",
      "Creating interactive dashboards and admin panels.",
      "Deploying and maintaining production websites.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "The website design is modern, interactive, and very user-friendly.",
    name: "Sarah Johnson",
    designation: "Manager",
    company: "Wildlife Park",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "A very talented developer who creates amazing user experiences.",
    name: "Michael Brown",
    designation: "CEO",
    company: "Nature World",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "The online booking system works perfectly and looks fantastic.",
    name: "Lisa Wang",
    designation: "Director",
    company: "Zoo Adventure",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Fauna World",
    description:
      "Web-based zoo platform that allows visitors to explore animals, book tickets online, and reserve zoo experiences easily, providing a fun and convenient way to enjoy wildlife attractions.",
    tags: [
      {
        name: "laravel",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: faunaworld,
    source_code_link: "http://faunaworld.rpl43jkt.my.id",
  },
  {
    name: "Hallo Pets",
    description:
      "Web application for a pet shop that allows users to browse and purchase pets, view detailed information about each animal, and choose pets based on their preferences such as type, age, breed, and availability.",
    tags: [
      {
        name: "laravel",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: hallopets,
    source_code_link: "http://hallopets.rpl43jkt.my.id",
  },
  {
    name: "Absensi Guru",
    description:
      "Web-based teacher journal application that allows teachers to input daily teaching journals, record student attendance individually, manage class activity reports, and generate ready-to-print PDF reports for submission to the school principal, with all features fully functional and user-friendly.",
    tags: [
      {
        name: "laravel",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: absensiguru,
    source_code_link: "https://github.com/",
  },
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
};