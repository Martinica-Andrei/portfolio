import { Component, inject } from '@angular/core';
import { SkillsService } from '../services/skills-service';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  private readonly _skillsService = inject(SkillsService);
  private readonly _skills = this._skillsService.getSkills();
}
