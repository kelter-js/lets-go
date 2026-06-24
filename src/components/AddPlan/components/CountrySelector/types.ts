import type { Country } from "../../../../modules/Form/Form";

export interface CountrySelectorProps {
  country: Country;
  onSelectCountry: VoidFunction;
  onDelete: VoidFunction;
}
