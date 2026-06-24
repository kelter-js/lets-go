import type { FC } from "react";
import type { CountrySelectorProps } from "./types";
import {
  FieldContainer,
  FlagContainer,
  FieldSelector,
} from "./CountrySelector.styled";
import { COUNTRY_FLAGS_LIST, TRANSLATED_COUNTRIES } from "../../constants";
import { Typography } from "../../../common/Typography";
import { Icon } from "../../../Icon";

const DEFAULT_TITLE = "ВЫБЕРИТЕ СТРАНУ";

export const CountrySelector: FC<CountrySelectorProps> = ({
  country,
  onSelectCountry,
  onDelete,
}) => {
  const flag = country.countryName
    ? COUNTRY_FLAGS_LIST[country.countryName]
    : null;
  const translatedName = country.countryName
    ? TRANSLATED_COUNTRIES[country.countryName]
    : null;

  return (
    <FieldContainer hasSelectedCountry={Boolean(country.countryName)}>
      <FieldSelector onClick={onSelectCountry}>
        <Typography className="title">
          {translatedName ?? DEFAULT_TITLE}
        </Typography>
      </FieldSelector>

      {country.countryName && (
        <FlagContainer>
          {flag && <Icon className="flag-icon" iconPath={flag} />}
        </FlagContainer>
      )}

      <button className="close-btn" onClick={onDelete} />
    </FieldContainer>
  );
};
