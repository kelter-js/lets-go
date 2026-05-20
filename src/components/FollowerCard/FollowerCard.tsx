import type { FC } from "react";

import { Typography } from "../common/Typography";
import type { FollowerCardProps } from "./types";
import { Badge } from "../common/Badge";
import { Icon } from "../Icon";
import * as S from "./FollowerCard.styled";

export const FollowerCard: FC<FollowerCardProps> = ({
  level,
  avatar,
  flags,
  name,
  tags,
  transportTypes,
}) => (
  <S.Container>
    <Badge className="user-badge" level={level} />

    <img alt="follower-avatar" src={avatar} />

    <S.DescriptionBlock>
      <S.FlagsContainer>
        {flags.map((item) => (
          <Icon iconName={item} key={item} />
        ))}
      </S.FlagsContainer>

      <S.Status status="offline">
        <Typography className="follower-name">{name}</Typography>
      </S.Status>

      <Typography className="tags">{tags.join(" ")}</Typography>

      <S.TransportsContainer transportTypes={transportTypes}>
        <Icon iconName="/icons/air.svg" className="air" />
        <Icon iconName="/icons/bus.svg" className="bus" />
        <Icon iconName="/icons/bicycle.svg" className="bicycle" />
        <Icon iconName="/icons/run.svg" className="run" />
      </S.TransportsContainer>
    </S.DescriptionBlock>
  </S.Container>
);
