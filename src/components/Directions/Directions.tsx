import { CardsContainer, Container, Label } from "./Directions.styled";
import { Typography } from "../common/Typography";
import { DirectionCard } from "./components/DirectionCard";
import { DIRECTIONS_LIST, DIRECTIONS_LIST_TABLET } from "./constants";
import { ButtonExpand } from "../common/index.styled";
import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import { useGetResolution } from "../../hooks/useGetResolutions";
import { useMemo } from "react";

export const Directions = () => {
  const { tablet, desktop } = useGetResolution();

  const directionsList = useMemo(() => {
    if (tablet || desktop) {
      return DIRECTIONS_LIST_TABLET;
    }

    return DIRECTIONS_LIST;
  }, [tablet, desktop]);

  return (
    <Container>
      <Label>
        <Typography className="directions-title">Направления</Typography>

        <Typography className="directions-text">
          Мы не продаем туры{(tablet || desktop) && <br />} и ничего не
          рекламируем.
          {tablet && <br />} Люди сами пишут о странах, куда хотели бы
          отправиться{(tablet || desktop) && <br />} и чем можно там заняться.
        </Typography>

        <AdaptiveWrapper isDesktop>
          <ButtonExpand>
            <Typography className="expand-btn-directions">
              Показать все
            </Typography>
          </ButtonExpand>
        </AdaptiveWrapper>
      </Label>

      <CardsContainer>
        {directionsList.map((direction, index) => (
          <DirectionCard key={index} {...direction} />
        ))}
      </CardsContainer>

      <AdaptiveWrapper isTablet isDesktop>
        <img
          src="/image/direction-static.png"
          className="static-bg-directions"
        />
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet isMobile>
        <ButtonExpand>
          <Typography className="expand-btn-directions">
            Показать все
          </Typography>
        </ButtonExpand>
      </AdaptiveWrapper>
    </Container>
  );
};
