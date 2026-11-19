import { type FC, useRef } from "react";
import type { CountrySelectorProps } from "./types";
import {
  FieldContainer,
  FlagContainer,
  FieldSelector,
  CountryPickerContainer,
  FallbackFlag,
} from "./CountrySelector.styled";
import { COUNTRY_FLAGS_LIST, TRANSLATED_COUNTRIES } from "../../constants";
import { Typography } from "../../../common/Typography";
import { Icon } from "../../../Icon";
import { PickCountryList } from "../PickCountryList";
import { useHandleClickOutside } from "../../../../hooks/useHandleClickOutside";

const DEFAULT_TITLE = "ВЫБЕРИТЕ СТРАНУ";

export const CountrySelector: FC<CountrySelectorProps> = ({
  country,
  onSelectCountry,
  onDelete,
  onApplyCountry,
  selectedCountryId,
  onClear,
}) => {
  const selectorListContainer = useRef<HTMLDivElement | null>(null);

  const isChangingCountry = selectedCountryId === country.id;
  const flag =
    country?.countryName && country?.countryName in COUNTRY_FLAGS_LIST
      ? // @ts-expect-error - COUNTRY_FLAGS_LIST is typed with a subset of COUNTRIES keys
        COUNTRY_FLAGS_LIST[country.countryName]
      : null;
  const translatedName = country.countryName
    ? TRANSLATED_COUNTRIES[country.countryName]
    : null;

  useHandleClickOutside(selectorListContainer, onClear, isChangingCountry);

  return (
    <FieldContainer
      hasSelectedCountry={Boolean(country.countryName)}
      ref={selectorListContainer}
    >
      <FieldSelector
        onClick={onSelectCountry}
        isChangingCountry={isChangingCountry}
      >
        <Typography className="country-selector-title">
          {translatedName ?? DEFAULT_TITLE}
        </Typography>
      </FieldSelector>

      {country.countryName && (
        <FlagContainer>
          {flag ? (
            <Icon className="flag-icon" iconPath={flag} />
          ) : (
            <FallbackFlag />
          )}
        </FlagContainer>
      )}

      {!country.countryName && <FlagContainer></FlagContainer>}

      <CountryPickerContainer>
        {isChangingCountry && (
          <PickCountryList onApplyCountry={onApplyCountry} />
        )}
      </CountryPickerContainer>

      <button className="close-btn" onClick={onDelete} />
    </FieldContainer>
  );
};
