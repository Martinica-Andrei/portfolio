import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  private readonly _year = new Date().getFullYear();
  private readonly _email = "ni3r4ut0m4t4@gmail.com";
}
