import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Skills } from './skills';
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";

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
});
