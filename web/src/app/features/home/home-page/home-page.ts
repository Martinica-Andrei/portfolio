import { Component } from '@angular/core';
import { Skills } from '../components/skills/skills/skills';

@Component({
  imports: [Skills],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {
}
