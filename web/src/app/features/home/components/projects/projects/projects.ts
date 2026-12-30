import { afterRenderEffect, Component, effect, ElementRef, signal, untracked, viewChild } from '@angular/core';
import { projects } from './projectsData';
import { ProjectComponent } from '../project/project';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  imports: [ProjectComponent, MatPaginatorModule],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  private readonly _titleHeading = viewChild<ElementRef<HTMLElement>>("projectsHeading");
  projects = signal(projects);
  pageIndex = signal<number>(0);
  pageSize = signal<number>(10);
  processedProjects = (() => {
    const startIndex = this.pageIndex() * this.pageSize();
    return projects.slice(startIndex, startIndex + this.pageSize());
  });

  constructor() {
    let firstRender = true;
    afterRenderEffect({
      read: () => {
        this.pageIndex();
        if (firstRender) {
          firstRender = false;
          return;
        }

        untracked(() => this._titleHeading()?.nativeElement.scrollIntoView());
      }
    });
  }

  private onPageChange(e: PageEvent) {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }
}
