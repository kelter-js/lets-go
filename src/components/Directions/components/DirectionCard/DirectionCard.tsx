import type { FC } from "react";

import { Typography } from "../../../common/Typography";
import type { DirectionCardProps } from "./types";
import {
  CardContainer,
  CardInfo,
  TitleContainer,
  ViewsCounter,
} from "./DirectionCard.styled";
import { AdaptiveWrapper } from "../../../common/AdaptiveWrapper";

export const DirectionCard: FC<DirectionCardProps> = ({
  countryName,
  countryDescription,
  views,
  flagSrc,
  countryPictureSrc,
}) => (
  <CardContainer>
    <img alt="direction-card" src={countryPictureSrc} />

    <CardInfo>
      <img className="flag-direction" src={flagSrc} />
      <TitleContainer>
        <Typography className="direction-title">{countryName}</Typography>
        <Typography className="direction-description">
          {countryDescription}
        </Typography>

        <AdaptiveWrapper isTablet isDesktop>
          <ViewsCounter>
            <img src="/icons/user.svg" />
            <Typography className="counter">{views}</Typography>
          </ViewsCounter>
        </AdaptiveWrapper>
      </TitleContainer>

      <AdaptiveWrapper isMobile>
        <ViewsCounter>
          <img src="/icons/user.svg" />
          <Typography className="counter">{views}</Typography>
        </ViewsCounter>
      </AdaptiveWrapper>
    </CardInfo>
  </CardContainer>
);
