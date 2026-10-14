import { useEffect, useState, type FC } from "react";
import { Container, ControlsContainer } from "./FilterSection.styled";
import { Typography } from "../../../common/Typography";
import type { FilterSectionProps } from "./types";
import { useGetResolution } from "../../../../hooks/useGetResolutions";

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
    <Container className={containerClassName} isOpen={isCurrentStateOpen}>
      <ControlsContainer>
        <Typography className={`filter-section-title ${titleClassName}`}>
          {title}
        </Typography>
        {!tablet && (
          <button
            className="open-filter-field-btn"
            onClick={() => setOpen((state) => !state)}
          />
        )}
      </ControlsContainer>
      {isCurrentStateOpen && children}
    </Container>
  );
};
