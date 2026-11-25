import type { COUNTRIES } from "../../components/AddPlan/constants";

export interface Country {
  countryName: COUNTRIES | null;
  text: string;
  id: string;
}

export interface FormValues {
  tags: string;
  followers: number;
  duration: number;
  childrensAllowed: boolean;
  countriesToVisitList: Country[];
}
