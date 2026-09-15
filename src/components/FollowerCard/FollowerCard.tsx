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
  isOnline,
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

      <S.Status status={isOnline ? "online" : "offline"}>
        <Typography className="follower-name">{name}</Typography>
      </S.Status>

      <Typography className="tags">{tags.join(" ")}</Typography>

      <S.TransportsContainer transportTypes={transportTypes}>
        <Icon iconName="/icons/air.svg" className="Air" />
        <Icon iconName="/icons/bus.svg" className="Bus" />
        <Icon iconName="/icons/bicycle.svg" className="Bicycle" />
        <Icon iconName="/icons/run.svg" className="Run" />
      </S.TransportsContainer>
    </S.DescriptionBlock>
  </S.Container>
);
