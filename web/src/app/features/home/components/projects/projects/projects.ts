import { Component } from '@angular/core';
import { Project } from '../models/project.model';
import { projects } from './projectsData';
import { ProjectComponent } from '../project/project';

@Component({
  imports: [ProjectComponent],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  private readonly _projects: Project[] = projects;
}
