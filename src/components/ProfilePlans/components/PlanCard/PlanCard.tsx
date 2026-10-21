import { type FC } from "react";

import type { PlanCardProps } from "./types";
import { Container, Destination, MainInfo, Divider } from "./PlanCard.styled";

import { Typography } from "../../../common/Typography";
import { getNoun } from "../../../../helpers";
import { FOLLOWER_NOUNS } from "./constants";
import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const PlanCard: FC<PlanCardProps> = ({
  index,
  followersAmount,
  dateFrom,
  dateTo,
  destination,
}) => {
  const { mobile, tablet } = useGetResolution();

  return (
    <Container>
      <Destination>
        <Typography className="destination">{index + 1}.</Typography>

        <Typography className="destination">{destination}</Typography>
      </Destination>

      {tablet && <Divider />}

      <MainInfo>
        <Typography className="info info-follower">
          {followersAmount} {getNoun(followersAmount, FOLLOWER_NOUNS)}
        </Typography>
        <Typography className="info">
          {dateFrom} — {dateTo}
        </Typography>

        {tablet && (
          <button>
            <Typography className="change">Изменить</Typography>
          </button>
        )}
      </MainInfo>

      {!tablet && (
        <button>
          <Typography className="change">Изменить</Typography>
        </button>
      )}
    </Container>
  );
};
