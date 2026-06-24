import czech from "../../../public/icons/czech.svg";
import bosnia from "../../../public/icons/bosnia_herzegovina.svg";

export const ORNAMENT = new Array(3).fill(null);
export enum COUNTRIES {
  BOSNIA = "BOSNIA",
  CZECH = "CZECH",
}
export const TRANSLATED_COUNTRIES = {
  [COUNTRIES.BOSNIA]: "Босния и герцеговина",
  [COUNTRIES.CZECH]: "Чехия",
};

export const COUNTRY_FLAGS_LIST = {
  [COUNTRIES.BOSNIA]: czech,
  [COUNTRIES.CZECH]: bosnia,
};
