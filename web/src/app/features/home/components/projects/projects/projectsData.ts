import { Project } from "../models/project.model";
import { ProjectTechnologyType } from "../models/projectTechnologyType";

export const projects: Project[] = [
  {
    name: "calculator app",
    githubUrl: "https://github.com/Martinica-Andrei/calculator-app",
    livePageUrl: "https://martinica-andrei.github.io/calculator-app/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.TypeScript,
      ProjectTechnologyType.Css],
    difficulty: 2,
    finishDate: new Date(2026, 10, 4),
    imageSrc: "/images/projects/project-calculator-app.png",
  },
  {
    name: "expenses chart component",
    githubUrl: "https://github.com/Martinica-Andrei/expenses-chart-component",
    livePageUrl: "https://martinica-andrei.github.io/expenses-chart-component/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.JavaScript,
      ProjectTechnologyType.Css],
    difficulty: 1.5,
    finishDate: new Date(2026, 9, 21),
    imageSrc: "/images/projects/project-expenses-chart-component.png",
  },
  {
    name: "typing speed test",
    githubUrl: "https://github.com/Martinica-Andrei/typing-speed-test",
    livePageUrl: "https://martinica-andrei.github.io/typing-speed-test/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.JavaScript,
      ProjectTechnologyType.Css],
    difficulty: 2.5,
    finishDate: new Date(2026, 9, 29),
    imageSrc: "/images/projects/project-typing-speed-test.png",
  },
  {
    name: "testimonials grid section",
    githubUrl: "https://github.com/Martinica-Andrei/testimonials-grid-section",
    livePageUrl: "https://martinica-andrei.github.io/testimonials-grid-section/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1,
    finishDate: new Date(2026, 7, 16),
    imageSrc: "/images/projects/project-testimonials-grid-section.png",
  },
  {
    name: "chat app css illustration",
    githubUrl: "https://github.com/Martinica-Andrei/chat-app-CSS-illustration",
    livePageUrl: "https://martinica-andrei.github.io/chat-app-CSS-illustration/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.2,
    finishDate: new Date(2026, 7, 15),
    imageSrc: "/images/projects/project-chat-app-css-illustration.png",
  },
  {
    name: "hotel booking html and css",
    githubUrl: "https://github.com/Martinica-Andrei/hotel-booking-html-and-css",
    livePageUrl: "https://martinica-andrei.github.io/hotel-booking-html-and-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.1,
    finishDate: new Date(2026, 7, 15),
    imageSrc: "/images/projects/project-hotel-booking-html-and-css.png",
  },
  {
    name: "clipboard landing page",
    githubUrl: "https://github.com/Martinica-Andrei/clipboard-landing-page-html-css",
    livePageUrl: "https://martinica-andrei.github.io/clipboard-landing-page-html-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.1,
    finishDate: new Date(2026, 7, 14),
    imageSrc: "/images/projects/project-clipboard-landing-page.png",
  },
  {
    name: "fylo data storage component html css",
    githubUrl: "https://github.com/Martinica-Andrei/fylo-data-storage-component-html-css",
    livePageUrl: "https://martinica-andrei.github.io/fylo-data-storage-component-html-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1,
    finishDate: new Date(2026, 7, 13),
    imageSrc: "/images/projects/project-fylo-data-storage-component-html-css.png",
  },
  {
    name: "bento grid html css",
    githubUrl: "https://github.com/Martinica-Andrei/bento-grid-html-css",
    livePageUrl: "https://martinica-andrei.github.io/bento-grid-html-css/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1,
    finishDate: new Date(2026, 7, 13),
    imageSrc: "/images/projects/project-bento-grid-html-css.png",
  },
  {
    name: "simple grid landing page",
    githubUrl: "https://github.com/Martinica-Andrei/simple-grid-landing-page",
    livePageUrl: "https://martinica-andrei.github.io/simple-grid-landing-page/",
    technologies: [
      ProjectTechnologyType.Html,
      ProjectTechnologyType.Css],
    difficulty: 1.1,
    finishDate: new Date(2026, 7, 12),
    imageSrc: "/images/projects/project-simple-grid-landing-page.png",
  },
];
