import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectComponent } from './project';
import { ProjectTechnologyType } from '../models/projectTechnologyType';

describe('Project', () => {
  let component: ProjectComponent;
  let fixture: ComponentFixture<ProjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectComponent);
    fixture.componentRef.setInput("project", {
      name: "test",
      technologies: [ProjectTechnologyType.Angular] });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
