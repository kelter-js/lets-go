import { Typography } from "../common/Typography";
import { DirectionCard } from "./components/DirectionCard";
import { AdaptiveWrapper } from "../common/AdaptiveWrapper";

import { useDirectionsList } from "./useDirectionsList";

import * as S from "./Directions.styled";

import { EXPAND_BUTTON } from "./jsxConstants";

export const Directions = () => {
  const { tablet, desktop, directionsList } = useDirectionsList();

  return (
    <S.Container>
      <S.Label>
        <Typography className="directions-title">Направления</Typography>

        <Typography className="directions-text">
          Мы не продаем туры{(tablet || desktop) && <br />} и ничего не
          рекламируем.
          {tablet && <br />} Люди сами пишут о странах, куда хотели бы
          отправиться{(tablet || desktop) && <br />} и чем можно там заняться.
        </Typography>

        <AdaptiveWrapper isDesktop>{EXPAND_BUTTON}</AdaptiveWrapper>
      </S.Label>

      <S.CardsContainer>
        {directionsList.map((direction, index) => (
          <DirectionCard key={index} {...direction} />
        ))}
      </S.CardsContainer>

      <AdaptiveWrapper isTablet isDesktop>
        <img
          src="/image/direction-static.png"
          className="static-bg-directions"
        />
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet isMobile>{EXPAND_BUTTON}</AdaptiveWrapper>
    </S.Container>
  );
};
