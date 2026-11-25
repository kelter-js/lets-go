import { type FC } from "react";

import { Typography } from "../../../common/Typography";
import type { FilterSectionProps } from "./types";

import { useFilterSection } from "./useFilterSection";

import * as S from "./FilterSection.styled";

export const FilterSection: FC<FilterSectionProps> = ({
  title,
  children,
  titleClassName,
  containerClassName,
  isInitiallyOpen,
}) => {
  const { tablet, isCurrentStateOpen, toggle } =
    useFilterSection(isInitiallyOpen);

  return (
    <S.Container className={containerClassName} isOpen={isCurrentStateOpen}>
      <S.ControlsContainer>
        <Typography className={`filter-section-title ${titleClassName}`}>
          {title}
        </Typography>
        {!tablet && (
          <button className="open-filter-field-btn" onClick={toggle} />
        )}
      </S.ControlsContainer>
      {isCurrentStateOpen && children}
    </S.Container>
  );
};
