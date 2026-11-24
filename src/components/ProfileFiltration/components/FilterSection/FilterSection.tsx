import { useEffect, useState, type FC } from "react";

import { Typography } from "../../../common/Typography";
import type { FilterSectionProps } from "./types";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

import * as S from "./FilterSection.styled";

export const FilterSection: FC<FilterSectionProps> = ({
  title,
  children,
  titleClassName,
  containerClassName,
  isInitiallyOpen,
}) => {
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (isInitiallyOpen) {
      setOpen(true);
    }
  }, [isInitiallyOpen]);

  const { tablet } = useGetResolution();

  const isCurrentStateOpen = isOpen || tablet;

  return (
    <S.Container className={containerClassName} isOpen={isCurrentStateOpen}>
      <S.ControlsContainer>
        <Typography className={`filter-section-title ${titleClassName}`}>
          {title}
        </Typography>
        {!tablet && (
          <button
            className="open-filter-field-btn"
            onClick={() => setOpen((state) => !state)}
          />
        )}
      </S.ControlsContainer>
      {isCurrentStateOpen && children}
    </S.Container>
  );
};
