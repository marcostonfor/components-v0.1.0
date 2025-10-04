export abstract class Header {
  protected abstract contentInHeader: string;
  protected abstract injectedTag: HTMLElement;
  constructor() {}
  public abstract getResult(): HTMLElement;
  public abstract content(): CustomElementConstructor;
}
