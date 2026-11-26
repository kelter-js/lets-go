import { type FC, useRef } from "react";

import type { CountrySelectorProps } from "./types";
import { COUNTRY_FLAGS_LIST, TRANSLATED_COUNTRIES } from "../../constants";
import { Typography } from "../../../common/Typography";
import { Icon } from "../../../Icon";
import { PickCountryList } from "../PickCountryList";

import { useHandleClickOutside } from "../../../../hooks/useHandleClickOutside";

import * as S from "./CountrySelector.styled";

import { DEFAULT_TITLE } from "./constants";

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
    <S.FieldContainer
      hasSelectedCountry={Boolean(country.countryName)}
      ref={selectorListContainer}
    >
      <S.FieldSelector
        onClick={onSelectCountry}
        isChangingCountry={isChangingCountry}
      >
        <Typography className="country-selector-title">
          {translatedName ?? DEFAULT_TITLE}
        </Typography>
      </S.FieldSelector>

      {country.countryName && (
        <S.FlagContainer>
          {flag ? (
            <Icon className="flag-icon" iconPath={flag} />
          ) : (
            <S.FallbackFlag />
          )}
        </S.FlagContainer>
      )}

      {!country.countryName && <S.FlagContainer></S.FlagContainer>}

      <S.CountryPickerContainer>
        {isChangingCountry && (
          <PickCountryList onApplyCountry={onApplyCountry} withRegions />
        )}
      </S.CountryPickerContainer>

      <button className="close-country-button" onClick={onDelete} />
    </S.FieldContainer>
  );
};
