import { Project } from "../models/project.model";
import { ProjectTechnologyType } from "../models/projectTechnologyType";

export const projects: Project[] = [
  {
    name: "calculator app",
    description: "A responsive calculator supporting basic arithmetic operations and customizable color themes.",
    githubUrl: "https://github.com/Martinica-Andrei/calculator-app",
    livePageUrl: "https://martinica-andrei.github.io/calculator-app/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.TypeScript,
      ProjectTechnologyType.Css],
    difficulty: 2,
    finishDate: new Date(2026, 10, 4),
    imageSrc: "images/projects/project-calculator-app.png",
  },
  {
    name: "expenses chart component",
    description: "A responsive expenses chart displaying daily spending with interactive bars and hover details.",
    githubUrl: "https://github.com/Martinica-Andrei/expenses-chart-component",
    livePageUrl: "https://martinica-andrei.github.io/expenses-chart-component/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.JavaScript,
      ProjectTechnologyType.Css],
    difficulty: 1.5,
    finishDate: new Date(2026, 9, 21),
    imageSrc: "images/projects/project-expenses-chart-component.png",
  },
  {
    name: "typing speed test",
    description: "A typing speed test that measures words per minute, accuracy, and typing performance.",
    githubUrl: "https://github.com/Martinica-Andrei/typing-speed-test",
    livePageUrl: "https://martinica-andrei.github.io/typing-speed-test/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.JavaScript,
      ProjectTechnologyType.Css],
    difficulty: 2.5,
    finishDate: new Date(2026, 9, 29),
    imageSrc: "images/projects/project-typing-speed-test.png",
  },
  {
    name: "testimonials grid section",
    description: "A responsive testimonials layout showcasing customer reviews in a multi-column grid.",
    githubUrl: "https://github.com/Martinica-Andrei/testimonials-grid-section",
    livePageUrl: "https://martinica-andrei.github.io/testimonials-grid-section/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1,
    finishDate: new Date(2026, 7, 16),
    imageSrc: "images/projects/project-testimonials-grid-section.png",
  },
  {
    name: "chat app css illustration",
    description: "A responsive chat application interface built entirely with HTML and CSS.",
    githubUrl: "https://github.com/Martinica-Andrei/chat-app-CSS-illustration",
    livePageUrl: "https://martinica-andrei.github.io/chat-app-CSS-illustration/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.2,
    finishDate: new Date(2026, 7, 15),
    imageSrc: "images/projects/project-chat-app-css-illustration.png",
  },
  {
    name: "hotel booking html and css",
    description: "A responsive single-page hotel booking website with a clean and user-friendly layout.",
    githubUrl: "https://github.com/Martinica-Andrei/hotel-booking-html-and-css",
    livePageUrl: "https://martinica-andrei.github.io/hotel-booking-html-and-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.1,
    finishDate: new Date(2026, 7, 15),
    imageSrc: "images/projects/project-hotel-booking-html-and-css.png",
  },
  {
    name: "clipboard landing page",
    description: "A responsive landing page for a clipboard application, featuring a clean layout and product highlights.",
    githubUrl: "https://github.com/Martinica-Andrei/clipboard-landing-page-html-css",
    livePageUrl: "https://martinica-andrei.github.io/clipboard-landing-page-html-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.1,
    finishDate: new Date(2026, 7, 14),
    imageSrc: "images/projects/project-clipboard-landing-page.png",
  },
  {
    name: "fylo data storage component html css",
    description: "A responsive data storage component displaying storage usage with a visual progress indicator.",
    githubUrl: "https://github.com/Martinica-Andrei/fylo-data-storage-component-html-css",
    livePageUrl: "https://martinica-andrei.github.io/fylo-data-storage-component-html-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1,
    finishDate: new Date(2026, 7, 13),
    imageSrc: "images/projects/project-fylo-data-storage-component-html-css.png",
  },
  {
    name: "bento grid html css",
    description: "A responsive bento grid layout featuring content cards arranged in a structured, modern design.",
    githubUrl: "https://github.com/Martinica-Andrei/bento-grid-html-css",
    livePageUrl: "https://martinica-andrei.github.io/bento-grid-html-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1,
    finishDate: new Date(2026, 7, 13),
    imageSrc: "images/projects/project-bento-grid-html-css.png",
  },
  {
    name: "simple grid landing page",
    description: "A responsive landing page featuring a clean layout built with CSS Grid.",
    githubUrl: "https://github.com/Martinica-Andrei/simple-grid-landing-page",
    livePageUrl: "https://martinica-andrei.github.io/simple-grid-landing-page/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.1,
    finishDate: new Date(2026, 7, 12),
    imageSrc: "images/projects/project-simple-grid-landing-page.png",
  },
];
