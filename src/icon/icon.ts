import { PersonalTag } from "../types/tipoElemento.ts";

class Icon extends HTMLElement {
  constructor() {
    super();
    this.innerHTML = `
        <template id="template-icon">
        <div id="icon-container">
        <div class="bar-icon"></div>
        <div class="bar-icon"></div>
        <div class="bar-icon"></div>
        </div>
        </template>
        `;
  }
}

export function tag() {
  const view: PersonalTag<Icon> = Icon;
  const render = customElements.define("menu-icon", view);
  const tagView = document.querySelector(
    "template#template-icon",
  ) as HTMLTemplateElement;
  const renderTag = tagView.content.cloneNode(true);
  document.body.appendChild(renderTag);
  render;
}
