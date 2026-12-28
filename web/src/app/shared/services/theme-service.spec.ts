import { TestBed } from '@angular/core/testing';
import { Theme, ThemeService } from './theme-service';
import { DOCUMENT } from '@angular/core';

describe('ThemeService', () => {
  let service: ThemeService;
  let document : Document;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
    document = TestBed.inject(DOCUMENT);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  describe('setTheme', () => {

    it('should add light class to body', () => {
      service.setTheme(Theme.light);

      expect(document.body.classList.contains('light')).toBeTruthy();
    });

    it('should add dark class to body', () => {
      service.setTheme(Theme.dark);

      expect(document.body.classList.contains('dark')).toBeTruthy();
    });

    it('should remove the previous theme class', () => {
      service.setTheme(Theme.dark);
      service.setTheme(Theme.light);

      expect(document.body.classList.contains('light')).toBeTruthy();
      expect(document.body.classList.contains('dark')).toBeFalsy();
    });

    it('should not remove other classes', () =>{
      const otherClass = 'other-class'
      document.body.classList.add(otherClass);
      service.setTheme(Theme.dark);

      expect(document.body.classList.contains(otherClass)).toBeTruthy();
      expect(document.body.classList.length).equals(2);
    })
  });
});
