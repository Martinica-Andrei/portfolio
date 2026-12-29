import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { Skill } from './skill.model';

@Service()
export class SkillsService {
  static readonly skillsUrl = "/data/skills.json";

  getSkills(){
    return httpResource<Skill[]>(() => SkillsService.skillsUrl);
  }
}
