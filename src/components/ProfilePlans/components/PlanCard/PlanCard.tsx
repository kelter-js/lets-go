import { type FC } from "react";

import type { PlanCardProps } from "./types";
import { Typography } from "../../../common/Typography";
import { getNoun } from "../../../../helpers";
import { FOLLOWER_NOUNS } from "./constants";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

import * as S from "./PlanCard.styled";

export const PlanCard: FC<PlanCardProps> = ({
  index,
  followersAmount,
  dateFrom,
  dateTo,
  destination,
}) => {
  const { tablet } = useGetResolution();

  return (
    <S.Container>
      <S.Destination>
        <Typography className="destination">{index + 1}.</Typography>

        <Typography className="destination">{destination}</Typography>
      </S.Destination>

      {tablet && <S.Divider />}

      <S.MainInfo>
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
      </S.MainInfo>

      {!tablet && (
        <button>
          <Typography className="change">Изменить</Typography>
        </button>
      )}
    </S.Container>
  );
};
