import { useState, type FC } from "react";

import { Typography } from "../common/Typography";
import type { FollowerCardProps, HoveredItemData } from "./types";
import { Badge } from "../common/Badge";
import { Icon } from "../Icon";
import { TooltipItem } from "./TooltipItem";
import { TRANSPORT_TYPES } from "./constants";

import * as S from "./FollowerCard.styled";

export const FollowerCard: FC<FollowerCardProps> = ({
  level,
  avatar,
  flags,
  name,
  tags,
  transportTypes,
  isOnline,
}) => {
  const [hoveredElement, setHoveredElement] = useState<HoveredItemData | null>(
    null,
  );

  const handleMouseLeave = () => setHoveredElement(null);

  return (
    <S.Container>
      <Badge className="user-badge" level={level} />

      {hoveredElement && <TooltipItem {...hoveredElement} />}
      {/* <TooltipItem {...(hoveredElement || ({} as any))} /> */}

      <img alt="follower-avatar" src={avatar} />

      <S.DescriptionBlock>
        <S.FlagsContainer>
          {flags.map((item) => (
            <S.IconContainer
              key={item.name}
              onMouseLeave={handleMouseLeave}
              onMouseEnter={(e) => {
                setHoveredElement({
                  domElement: e.currentTarget as HTMLElement,
                  text: item.name,
                });
              }}
            >
              <Icon iconName={item.src} />
            </S.IconContainer>
          ))}
        </S.FlagsContainer>

        <S.Status status={isOnline ? "online" : "offline"}>
          <Typography className="follower-name">{name}</Typography>
        </S.Status>

        <Typography className="tags">{tags.join(" ")}</Typography>

        <S.TransportsContainer transportTypes={transportTypes}>
          <S.IconContainer
            onMouseLeave={handleMouseLeave}
            onMouseEnter={(e) => {
              setHoveredElement({
                domElement: e.currentTarget as HTMLElement,
                text: TRANSPORT_TYPES.AIR,
              });
            }}
          >
            <Icon iconName="/icons/air.svg" className="Air" />
          </S.IconContainer>

          <S.IconContainer
            onMouseLeave={handleMouseLeave}
            onMouseEnter={(e) =>
              setHoveredElement({
                domElement: e.currentTarget as HTMLElement,
                text: TRANSPORT_TYPES.BUS,
              })
            }
          >
            <Icon iconName="/icons/bus.svg" className="Bus" />
          </S.IconContainer>

          <S.IconContainer
            onMouseEnter={(e) =>
              setHoveredElement({
                domElement: e.currentTarget as HTMLElement,
                text: TRANSPORT_TYPES.BICYCLE,
              })
            }
            onMouseLeave={handleMouseLeave}
          >
            <Icon iconName="/icons/bicycle.svg" className="Bicycle" />
          </S.IconContainer>

          <S.IconContainer
            onMouseLeave={handleMouseLeave}
            onMouseEnter={(e) =>
              setHoveredElement({
                domElement: e.currentTarget as HTMLElement,
                text: TRANSPORT_TYPES.RUN,
              })
            }
          >
            <Icon iconName="/icons/run.svg" className="Run" />
          </S.IconContainer>
        </S.TransportsContainer>
      </S.DescriptionBlock>
    </S.Container>
  );
};
