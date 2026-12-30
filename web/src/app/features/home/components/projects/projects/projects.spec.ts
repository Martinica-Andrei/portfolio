import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects } from './projects';
import { ProjectTechnologyType } from '../models/projectTechnologyType';
import { Project } from '../models/project.model';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('signals should run succesfully', () => {
    component.pageSize.set(3);
    TestBed.tick();
    component.orderBy.set("finishDate-asc");
    TestBed.tick();
    component.orderBy.set("finishDate-desc");
    TestBed.tick();


    const nextPageBtn = fixture.nativeElement.querySelector("#projects-paginator .mat-mdc-paginator-navigation-next") as HTMLButtonElement;
    nextPageBtn.click();
    TestBed.tick();
  });

  it('should filter, sort and paginate', () => {
    const mockProjects: Project[] = [
      {
        name: 'Portfolio Website',
        description: 'A personal portfolio website showcasing projects, skills, and professional experience.',
        githubUrl: 'https://github.com/example/portfolio',
        livePageUrl: 'https://example.com/portfolio',
        technologies: [
          ProjectTechnologyType.Html,
          ProjectTechnologyType.Css,
        ],
        difficulty: 1,
        finishDate: new Date('2025-03-15'),
        imageSrc: 'assets/images/portfolio.jpg'
      },
      {
        name: 'Task Management App',
        description: 'A task management application with project boards, task tracking, and filtering capabilities.',
        githubUrl: 'https://github.com/example/task-manager',
        livePageUrl: 'https://example.com/task-manager',
        technologies: [
          ProjectTechnologyType.Html,
          ProjectTechnologyType.Scss,
          ProjectTechnologyType.TypeScript,
          ProjectTechnologyType.Angular
        ],
        difficulty: 3,
        finishDate: new Date('2025-06-20'),
        imageSrc: 'assets/images/task-manager.jpg'
      },
      {
        name: 'Weather Dashboard',
        description: 'A responsive weather dashboard displaying current weather conditions and forecasts.',
        githubUrl: 'https://github.com/example/weather-dashboard',
        livePageUrl: 'https://example.com/weather',
        technologies: [
          ProjectTechnologyType.Html,
          ProjectTechnologyType.Css,
          ProjectTechnologyType.JavaScript
        ],
        difficulty: 2,
        finishDate: new Date('2025-01-10'),
        imageSrc: 'assets/images/weather-dashboard.jpg'
      },
      {
        name: 'E-commerce Platform',
        description: 'An online shopping platform featuring product listings, category filtering, and shopping cart functionality.',
        githubUrl: 'https://github.com/example/ecommerce',
        livePageUrl: 'https://example.com/shop',
        technologies: [
          ProjectTechnologyType.Html,
          ProjectTechnologyType.Scss,
          ProjectTechnologyType.TypeScript,
          ProjectTechnologyType.Angular
        ],
        difficulty: 5,
        finishDate: new Date('2025-11-05'),
        imageSrc: 'assets/images/ecommerce.jpg'

      },
      {
        name: 'Interactive Quiz App',
        description: 'An interactive quiz application with multiple-choice questions, score tracking, and results visualization.',
        githubUrl: 'https://github.com/example/quiz-app',
        livePageUrl: 'https://example.com/quiz',
        technologies: [
          ProjectTechnologyType.Html,
          ProjectTechnologyType.Css,
          ProjectTechnologyType.JavaScript,
          ProjectTechnologyType.TypeScript
        ],
        difficulty: 2,
        finishDate: new Date('2025-08-12'),
        imageSrc: 'assets/images/quiz-app.jpg'
      }
    ];

    component.projects.set(mockProjects);
    component.pageSize.set(1);
    component.pageIndex.set(1);
    component.filterBy.set([ProjectTechnologyType.TypeScript, ProjectTechnologyType.Angular]);
    component.orderBy.set("difficulty-desc");


    expect(component.filteredProjects()).toEqual([mockProjects[1], mockProjects[3]]);
    expect(component.sortedProjects()).toEqual([mockProjects[3], mockProjects[1]]);
    // second project because pageIndex = 1
    expect(component.paginatedProjects()).toEqual([mockProjects[1]]);
  });
});
