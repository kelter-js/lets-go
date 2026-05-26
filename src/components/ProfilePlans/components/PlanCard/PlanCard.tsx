import { type FC } from "react";

import type { PlanCardProps } from "./types";
import { Container, Destination, MainInfo } from "./PlanCard.styled";

import { Typography } from "../../../common/Typography";
import { getNoun } from "../../../../helpers";
import { FOLLOWER_NOUNS } from "./constants";

export const PlanCard: FC<PlanCardProps> = ({
  index,
  followersAmount,
  dateFrom,
  dateTo,
  destination,
}) => (
  <Container>
    <Destination>
      <Typography className="destination">{index + 1}.</Typography>

      <Typography className="destination">{destination}</Typography>
    </Destination>

    <MainInfo>
      <Typography className="info">
        {followersAmount} {getNoun(followersAmount, FOLLOWER_NOUNS)}
      </Typography>
      <Typography className="info">
        {dateFrom} — {dateTo}
      </Typography>
    </MainInfo>

    <button>
      <Typography className="change">Изменить</Typography>
    </button>
  </Container>
);
