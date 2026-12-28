import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';

export interface Skill {
  category: string;
  values: string[];
}

@Service()
export class SkillsService {
  static readonly skillsUrl = "/data/skills.json";

  getSkills(){
    return httpResource<Skill[]>(() => SkillsService.skillsUrl);
  }
}
