
export type PersonalTag<T extends HTMLElement = HTMLElement> = {
  // deno-lint-ignore no-explicit-any
  new (...args: any[]): T;
};


export type FragmentDocument<T extends DocumentFragment = DocumentFragment> = {
    // deno-lint-ignore no-explicit-any
    new (...args: any[]): T;
}

export type HtmlTag<T extends HTMLElement = HTMLElement> = {
  // deno-lint-ignore no-explicit-any
  new (...args: any[]): T;
  tagName: string;
};