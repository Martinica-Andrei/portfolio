import { Component, input } from '@angular/core';
import { Project } from '../models/project.model';
import { TitleCasePipe } from '@angular/common';

@Component({
  imports: [TitleCasePipe],
  selector: 'app-project',
  styleUrl: './project.scss',
  templateUrl: './project.html',
})
export class ProjectComponent {
  project = input.required<Project>();
}
