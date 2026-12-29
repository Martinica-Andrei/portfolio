import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Theme, ThemeService } from './shared/services/theme-service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly _themeService = inject(ThemeService);

  constructor(){
    this._themeService.setTheme(Theme.Light);
  }
}
