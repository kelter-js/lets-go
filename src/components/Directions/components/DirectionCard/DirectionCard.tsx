import type { FC } from "react";

import { Typography } from "../../../common/Typography";
import type { DirectionCardProps } from "./types";
import { AdaptiveWrapper } from "../../../common/AdaptiveWrapper";

import * as S from "./DirectionCard.styled";

export const DirectionCard: FC<DirectionCardProps> = ({
  countryName,
  countryDescription,
  views,
  flagSrc,
  countryPictureSrc,
}) => (
  <S.CardContainer>
    <img alt="direction-card" src={countryPictureSrc} />

    <S.CardInfo>
      <img className="flag-direction" src={flagSrc} />
      <S.TitleContainer>
        <Typography className="direction-title">{countryName}</Typography>
        <Typography className="direction-description">
          {countryDescription}
        </Typography>

        <AdaptiveWrapper isTablet isDesktop>
          <S.ViewsCounter>
            <img src="/icons/user.svg" />
            <Typography className="counter">{views}</Typography>
          </S.ViewsCounter>
        </AdaptiveWrapper>
      </S.TitleContainer>

      <AdaptiveWrapper isMobile>
        <S.ViewsCounter>
          <img src="/icons/user.svg" />
          <Typography className="counter">{views}</Typography>
        </S.ViewsCounter>
      </AdaptiveWrapper>
    </S.CardInfo>
  </S.CardContainer>
);
