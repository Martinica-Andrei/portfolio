import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Skills } from './skills';
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { SkillsService } from '../services/skills-service';
import { provideHttpClient } from '@angular/common/http';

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
    httpTesting = TestBed.inject(HttpTestingController);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display skills if fetch is successful', async () => {
    TestBed.tick();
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

    await fixture.whenStable();

    const skillsEl = fixture.nativeElement.querySelector("#skills");
    expect(skillsEl).toBeTruthy();
    expect(skillsEl.querySelectorAll("li").length).toBeGreaterThan(2);
  });

  it('should display loading', () => {
    TestBed.tick();
    const req = httpTesting.expectOne(SkillsService.skillsUrl);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector("#load-message")).toBeTruthy();

    req.flush([]);
  });

  it('should display error', async () => {
    TestBed.tick();
    const req = httpTesting.expectOne(SkillsService.skillsUrl);

    req.flush(null, {status: 404, statusText: "not found"});

    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector("#error-message")).toBeTruthy();
  });
});
