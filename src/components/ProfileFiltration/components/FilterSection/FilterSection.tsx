import { useState, type FC } from "react";
import { Container, ControlsContainer } from "./FilterSection.styled";
import { Typography } from "../../../common/Typography";
import type { FilterSectionProps } from "./types";

export const FilterSection: FC<FilterSectionProps> = ({ title, children }) => {
  const [isOpen, setOpen] = useState(false);

  return (
    <Container isOpen={isOpen}>
      <ControlsContainer>
        <Typography className="filter-section-title">{title}</Typography>
        <button
          className="open-filter-field-btn"
          onClick={() => setOpen((state) => !state)}
        />
      </ControlsContainer>
      {isOpen && children}
    </Container>
  );
};
