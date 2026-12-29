import { Service, DOCUMENT, inject, RendererFactory2 } from '@angular/core';

export enum Theme{
  Light = "light",
  Dark = "dark",
}

@Service()
export class ThemeService {
  private readonly _document = inject(DOCUMENT);
  private readonly _renderer = inject(RendererFactory2).createRenderer(null, null);

  setTheme(theme: Theme){
    this.removeThemes();

    this._renderer.addClass(this._document.body, theme);
  }

  private removeThemes(){
    for(let theme of Object.values(Theme)){
      this._renderer.removeClass(this._document.body, theme);
    }
  }
}
