import { useMemo, useState } from "react";

import {
  COUNTRIES_BY_LETTER,
  COUNTRIES_BY_REGION,
  CYRILLIC_ALPHABET,
  REGIONS,
} from "../../constants";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const usePickCountryList = () => {
  const [selectedRegion, setSelectedRegion] = useState(REGIONS.Europe);
  const [selectedCountry, setSelectedCountry] = useState(CYRILLIC_ALPHABET[0]);
  const regionsList = Object.keys(REGIONS);

  const selectedCountriesList = useMemo(() => {
    return COUNTRIES_BY_LETTER[selectedCountry].filter((country) =>
      COUNTRIES_BY_REGION[selectedRegion].includes(country.variant),
    );
  }, [selectedCountry, selectedRegion]);

  const { desktop, tablet, mobile } = useGetResolution();

  return {
    desktop,
    tablet,
    mobile,
    regionsList,
    selectedRegion,
    selectedCountry,
    setSelectedRegion,
    setSelectedCountry,
    selectedCountriesList,
  };
};
