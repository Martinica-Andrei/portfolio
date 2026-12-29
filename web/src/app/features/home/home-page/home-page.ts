import { Component } from '@angular/core';
import { Skills } from '../components/skills/skills';
import { Projects } from '../components/projects/projects/projects';

@Component({
  imports: [Skills, Projects],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {
}
