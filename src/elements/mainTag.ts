export abstract class Main {
  protected abstract contentInMain: string;
  protected abstract injectedTag: HTMLElement;
  constructor() {}
  public abstract getResult(): HTMLElement;
  public abstract content(): CustomElementConstructor;
}
