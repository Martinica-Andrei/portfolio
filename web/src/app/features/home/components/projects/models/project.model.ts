import { ProjectTechnologyType } from "./projectTechnologyType";

export interface Project{
  name: string;
  githubUrl: string;
  livePageUrl: string;
  technologies: ProjectTechnologyType[];
  difficulty: number;
  finishDate: Date;
  imageSrc: string;
}
