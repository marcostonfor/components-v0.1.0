import { Header } from "../../elements/headerTag.ts";
import { Headers } from "../../interfaces/body.ts";
import { offContent } from "./offContent.ts";


class SiteHeader extends HTMLElement implements Headers {
  headerSite: new () => Header;
  public contentIn: Header;

  constructor() {
    super();

    // Definimos la clase interna que extiende Header
    this.headerSite = class extends Header {
      protected override contentInHeader: string;
      protected override injectedTag: HTMLElement;

      constructor() {
        super();
        this.contentInHeader = `
        <section>
            <h1>Hola mundo!¡ Soy marcos.</h1>
            <p>Y esto es, <mark><small>TYPESCRIPT</small></mark> usando programacíon orientada a objetos¡¡</p>
          </section>        
        `;
        this.injectedTag = document.createElement("header");
        this.content();
      }
      // deno-lint-ignore no-explicit-any
      public override content(): CustomElementConstructor | any {
        this.injectedTag.innerHTML = `
          <div>
            ${this.contentInHeader}
          </div>
        `;
      }
      public override getResult(): HTMLElement {
        return this.injectedTag;
      }
    };
    this.contentIn = new this.headerSite();
    this.appendChild(this.contentIn.getResult());
    this.render();
  }

  public render() {
    return this.contentIn;
  }
}



export const headerOut: CustomElementConstructor = offContent("header-tag", SiteHeader);
