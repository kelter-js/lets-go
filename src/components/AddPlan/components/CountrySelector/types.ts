import type { Country } from "../../../../modules/Form/Form";
import type { COUNTRIES } from "../../constants";

export interface CountrySelectorProps {
  country: Country;
  onSelectCountry: VoidFunction;
  onDelete: VoidFunction;
  onClear: VoidFunction;
  onApplyCountry: (country: COUNTRIES) => void;
  selectedCountryId: string | null;
}
