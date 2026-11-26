import type { COUNTRIES } from "../../constants";

export interface PlanAreaProps {
  index: number;
  fieldIndex: number;
  countryName: COUNTRIES;
  isLastOne: boolean;
}
