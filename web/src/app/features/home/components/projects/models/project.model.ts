import { TechnologyType } from "./technologyType";

export interface Project{
  name: string;
  githubUrl: string;
  livePageUrl: string;
  technologies: TechnologyType[];
  difficulty: number;
  finishDate: Date;
}
