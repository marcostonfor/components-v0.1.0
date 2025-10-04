import { Header } from "../elements/headerTag.ts";
import { Main } from "../elements/mainTag.ts";


export interface Headers {
  headerSite: new () => Header;
}

export interface Mains {
  mainSite: new () => Main;
}