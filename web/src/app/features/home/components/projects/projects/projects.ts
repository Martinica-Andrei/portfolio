import { afterRenderEffect, Component, effect, ElementRef, signal, untracked, viewChild } from '@angular/core';
import { projects } from './projectsData';
import { ProjectComponent } from '../project/project';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { form, FormField } from '@angular/forms/signals';
import { Project } from '../models/project.model';

@Component({
  imports: [
    ProjectComponent,
    MatPaginatorModule,
    MatSelectModule,
    FormField],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  private readonly _titleHeading = viewChild<ElementRef<HTMLElement>>("projectsHeading");
  private readonly _orderByValues: ({ property: keyof Project, displayName: string })[] = [
    { property: "difficulty", displayName: "difficulty" },
    { property: "finishDate", displayName: "date" }
  ];

  projects = signal(projects);
  pageIndex = signal<number>(0);
  pageSize = signal<number>(5);
  orderBy = signal<string>(this.createOrderByValueDescending(this._orderByValues[0].property));
  orderByForm = form(this.orderBy);
  processedProjects = (() => {
    const sortedProjects = this.orderProjects(this.projects());
    return this.paginateProjects(sortedProjects);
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

  private createOrderByValueAscending(value: keyof Project) {
    return value + "-asc";
  }

  private createOrderByValueDescending(value: keyof Project) {
    return value + "-desc";
  }

  private parseOrderByValue(value: string) {
    const [property, isAscending] = value.split('-');

    return {
      property,
      isAscending: isAscending === 'asc'
    }
  }

  private paginateProjects(projects: Project[]) {
    const startIndex = this.pageIndex() * this.pageSize();
    return projects.slice(startIndex, startIndex + this.pageSize());
  }

  private orderProjects(projects: Project[]) {
    const parseValue = this.parseOrderByValue(this.orderBy());
    const property = parseValue.property as (keyof Project);
    const isAscending = parseValue.isAscending;
    projects = [...projects];

    function compare(a: Date | unknown, b: unknown) {
      if (a instanceof Date && b instanceof Date) {
        return a.getTime() - b.getTime();
      }
      else if (typeof a === "number" && typeof b === "number") {
        return a - b;
      }
      return 0;
    }

    if (isAscending) {
      return projects.sort((a, b) => compare(a[property], b[property]));
    }
    else {
      return projects.sort((a, b) => compare(b[property], a[property]));
    }
  }
}
