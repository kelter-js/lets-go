import type { COUNTRIES } from "../../constants";

export interface PickCountryListProps {
  onApplyCountry: (country: COUNTRIES) => void;
  withList?: boolean;
  withRegions?: boolean;
}
