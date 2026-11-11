import { useState, type FC, useMemo } from "react";

import {
  COUNTRIES_BY_LETTER,
  COUNTRIES_BY_REGION,
  CYRILLIC_ALPHABET,
  REGIONS,
  REGIONS_TRANSLATED,
} from "../../constants";
import type { PickCountryListProps } from "./types";
import {
  AlphabetContainer,
  Container,
  SelectDateButton,
  FullCountriesList,
  RegionsList,
  Region,
} from "./PickCountryList.styled";
import { Typography } from "../../../common/Typography";
import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const PickCountryList: FC<PickCountryListProps> = ({
  onApplyCountry,
  withList,
}) => {
  const [selectedRegion, setSelectedRegion] = useState(REGIONS.Europe);
  const [selectedCountry, setSelectedCountry] = useState(CYRILLIC_ALPHABET[0]);
  // const selectedCountriesList = COUNTRIES_BY_LETTER[selectedCountry];
  const regionsList = Object.keys(REGIONS);

  const selectedCountriesList = useMemo(() => {
    return COUNTRIES_BY_LETTER[selectedCountry].filter((country) =>
      COUNTRIES_BY_REGION[selectedRegion].includes(country.variant),
    );
  }, [selectedCountry, selectedRegion]);

  const { desktop } = useGetResolution();

  return (
    <Container className="picker-container">
      {withList && (
        <RegionsList className="region-picker-container">
          {desktop && (
            <Typography className="filter-title-name">
              Фильтрация по странам:
            </Typography>
          )}

          {regionsList.map((item) => (
            <Region
              key={item}
              isSelected={selectedRegion === item}
              onClick={() => {
                setSelectedRegion(item as REGIONS);
              }}
            >
              {REGIONS_TRANSLATED[item as keyof typeof REGIONS_TRANSLATED]}
            </Region>
          ))}
        </RegionsList>
      )}

      <AlphabetContainer
        className="alphabet-container"
        withList={Boolean(withList)}
      >
        {CYRILLIC_ALPHABET.map((item, index) => (
          <SelectDateButton
            key={index}
            isSelected={item === selectedCountry}
            className={`selector-btn ${item === selectedCountry ? "selected-btn" : ""}`}
            onClick={() => setSelectedCountry(item)}
            withList={Boolean(withList)}
          >
            <Typography>{item.toUpperCase()}</Typography>

            {withList && (
              <FullCountriesList
                isSelected={Boolean(withList)}
                className="countries-list"
              >
                {COUNTRIES_BY_LETTER[item]
                  .filter((country) =>
                    COUNTRIES_BY_REGION[selectedRegion].includes(
                      country.variant,
                    ),
                  )
                  .map((item) => (
                    <button
                      key={item.name}
                      onClick={() => onApplyCountry(item.variant)}
                    >
                      <Typography className="country-title title">
                        {item.name}
                      </Typography>
                    </button>
                  ))}
              </FullCountriesList>
            )}
          </SelectDateButton>
        ))}
      </AlphabetContainer>

      <FullCountriesList
        isSelected={Boolean(withList)}
        className="countries-list"
      >
        {selectedCountriesList.map((item) => (
          <button key={item.name} onClick={() => onApplyCountry(item.variant)}>
            <Typography className="country-title full-countries-list-title">
              {item.name}
            </Typography>
          </button>
        ))}
      </FullCountriesList>
    </Container>
  );
};
