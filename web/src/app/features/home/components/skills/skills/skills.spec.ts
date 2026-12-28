import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Skills } from './skills';
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { SkillsService } from '../services/skills-service';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills],
      providers: [provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
    await fixture.whenStable();
    httpTesting = TestBed.inject(HttpTestingController);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display skills if fetch is successful', () => {
    const req = httpTesting.expectOne(SkillsService.skillsUrl);
    const data = [
      {
        "category": "Languages",
        "values": ["C#", "JavaScript", "TypeScript", "SQL"]
      },
      {
        "category": "Frontend",
        "values": ["HTML", "CSS", "SCSS", "Angular"]
      },
    ];

    req.flush(data);

    const skillsEl = fixture.nativeElement.querySelector("#skills");
    expect(skillsEl).toBeTruthy();
    expect(skillsEl.querySelector("li")).toBeGreaterThan(2);
  });
});
