import { Header } from "./src/elements/header.ts";
import { Body } from "./src/interfaces/body.ts";
import { PersonalTag } from "./src/types/tipoElemento.ts";

class SiteHeader extends HTMLElement implements Body {
  headerSite: new () => Header;
  public contentIn: HTMLElement | Header;
  constructor() {
    super();
    this.contentIn = document.createElement('div');    
    this.headerSite = class extends Header {
      protected override contentInHeader: string;
      protected override injectedTag: HTMLElement; 
      constructor(){
        super();
        this.contentInHeader = ``;
        this.injectedTag = document.createElement('header');
         
      public override content(): void {
        this.injectedTag.innerHTML = `
          <header>
            ${this.contentInHeader}
          </header>
          `;
      }
    }
    
    new this.headerSite;
}
}
}

function offHeader(personal_tag: string, classExtendsIn: PersonalTag) {
    const render = customElements.define(personal_tag, classExtendsIn);
    return render;
  }
offHeader("header-tag", SiteHeader);
