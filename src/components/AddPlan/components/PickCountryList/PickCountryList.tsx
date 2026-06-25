import { useState, type FC } from "react";

import { COUNTRIES_BY_LETTER, CYRILLIC_ALPHABET } from "../../constants";
import type { PickCountryListProps } from "./types";
import {
  AlphabetContainer,
  Container,
  SelectDateButton,
  FullCountriesList,
} from "./PickCountryList.styled";
import { Typography } from "../../../common/Typography";

export const PickCountryList: FC<PickCountryListProps> = ({
  onApplyCountry,
}) => {
  const [selectedCountry, setSelectedCountry] = useState(CYRILLIC_ALPHABET[0]);
  const selectedCountriesList = COUNTRIES_BY_LETTER[selectedCountry];

  return (
    <Container>
      <AlphabetContainer>
        {CYRILLIC_ALPHABET.map((item, index) => (
          <SelectDateButton
            key={index}
            isSelected={item === selectedCountry}
            className="selector-btn"
            onClick={() => setSelectedCountry(item)}
          >
            <Typography>{item.toUpperCase()}</Typography>
          </SelectDateButton>
        ))}
      </AlphabetContainer>

      <FullCountriesList>
        {selectedCountriesList.map((item) => (
          <button key={item.name} onClick={() => onApplyCountry(item.variant)}>
            <Typography className="title">{item.name}</Typography>
          </button>
        ))}
      </FullCountriesList>
    </Container>
  );
};
