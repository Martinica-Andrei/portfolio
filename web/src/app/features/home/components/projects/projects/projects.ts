import { afterRenderEffect, Component, computed, ElementRef, signal, untracked, viewChild } from '@angular/core';
import { projects } from './projectsData';
import { ProjectComponent } from '../project/project';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { form, FormField } from '@angular/forms/signals';
import { Project } from '../models/project.model';
import { ProjectTechnologyType } from '../models/projectTechnologyType';
import { isElementNotVisible } from '../../../../../shared/utils/viewportUtils';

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
  private readonly _paginatorScrollTo = viewChild<ElementRef<HTMLElement>>("paginatorScrollTo");
  private readonly _orderByValues: ({ property: keyof Project, displayName: string })[] = [
    { property: "difficulty", displayName: "difficulty" },
    { property: "finishDate", displayName: "date" }
  ];
  private readonly _filterByValues = Object.values(ProjectTechnologyType);

  projects = signal(projects);
  pageIndex = signal<number>(0);
  pageSize = signal<number>(5);
  orderBy = signal<string>(this.createOrderByValueDescending(this._orderByValues[0].property));
  orderByForm = form(this.orderBy);
  filterBy = signal<string[]>([]);
  filterByForm = form(this.filterBy);

  filteredProjects = computed(() => this.filterProjects(this.projects()));
  sortedProjects = computed(() => this.orderProjects(this.filteredProjects()));
  paginatedProjects = computed(() => this.paginateProjects(this.sortedProjects()));

  constructor() {
    let firstRender = true;
    afterRenderEffect({
      read: () => {
        this.pageIndex();
        if (firstRender) {
          firstRender = false;
          return;
        }

        untracked(() => {
          const scrollToEl = this._paginatorScrollTo()?.nativeElement;
          if (scrollToEl && isElementNotVisible(scrollToEl))
            scrollToEl.scrollIntoView()
        });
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
      property: property as keyof Project,
      isAscending: isAscending === 'asc'
    };
  }

  private filterProjects(projects: Project[]) {
    return projects.filter(
      p => this.filterBy().every(filter => p.technologies.includes(filter as ProjectTechnologyType)));
  }

  private paginateProjects(projects: Project[]) {
    const startIndex = this.pageIndex() * this.pageSize();
    return projects.slice(startIndex, startIndex + this.pageSize());
  }

  private orderProjects(projects: Project[]) {
    const { property, isAscending } = this.parseOrderByValue(this.orderBy());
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
