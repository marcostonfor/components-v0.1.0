import { PersonalTag } from "../../types/tipoElemento.ts";

export function offContent(personal_tag: string, classExtendsIn: PersonalTag): CustomElementConstructor {
  // deno-lint-ignore no-explicit-any
  const renderTag: CustomElementConstructor = customElements.define(personal_tag, classExtendsIn) as unknown as any;
  return renderTag;
}