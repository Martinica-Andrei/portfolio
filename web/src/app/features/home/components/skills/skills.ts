import { Component } from '@angular/core';
import { skills } from './skillsData';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  private readonly _skills = skills;
}
