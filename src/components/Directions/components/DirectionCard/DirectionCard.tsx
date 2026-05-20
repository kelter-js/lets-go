import type { FC } from "react";

import { Typography } from "../../../common/Typography";
import type { DirectionCardProps } from "./types";
import {
  CardContainer,
  CardInfo,
  TitleContainer,
  ViewsCounter,
} from "./DirectionCard.styled";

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
      <img src={flagSrc} />
      <TitleContainer>
        <Typography className="direction-title">{countryName}</Typography>
        <Typography className="direction-description">
          {countryDescription}
        </Typography>
      </TitleContainer>

      <ViewsCounter>
        <img src="/icons/user.svg" />
        <Typography className="counter">{views}</Typography>
      </ViewsCounter>
    </CardInfo>
  </CardContainer>
);
