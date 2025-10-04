// src/elements/headerTag.ts
var Header = class {
  constructor() {
  }
};

// src/components/helpers/offContent.ts
function offContent(personal_tag, classExtendsIn) {
  const renderTag = customElements.define(personal_tag, classExtendsIn);
  return renderTag;
}

// src/components/helpers/tagHeader.ts
var SiteHeader = class extends HTMLElement {
  headerSite;
  contentIn;
  constructor() {
    super();
    this.headerSite = class extends Header {
      contentInHeader;
      injectedTag;
      constructor() {
        super();
        this.contentInHeader = `
        <section>
            <h1>Hola mundo!\xA1 Soy marcos.</h1>
            <p>Y esto es, <mark><small>TYPESCRIPT</small></mark> usando programac\xEDon orientada a objetos\xA1\xA1</p>
          </section>        
        `;
        this.injectedTag = document.createElement("header");
        this.content();
      }
      // deno-lint-ignore no-explicit-any
      content() {
        this.injectedTag.innerHTML = `
          <div>
            ${this.contentInHeader}
          </div>
        `;
      }
      getResult() {
        return this.injectedTag;
      }
    };
    this.contentIn = new this.headerSite();
    this.appendChild(this.contentIn.getResult());
    this.render();
  }
  render() {
    return this.contentIn;
  }
};
var headerOut = offContent("header-tag", SiteHeader);

// src/components/tagBody.ts
function contenido() {
  return `
        ${headerOut}
        <header-tag></header-tag>
        `;
}

// main.ts
contenido();
