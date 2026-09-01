import type { FC } from "react";
import type { FollowerCardProps } from "./types";
import {
  AvatarContainer,
  Container,
  CountriesList,
  CountryItem,
  Header,
  ProfileFooterData,
  SubmitTabletContainer,
  TagsList,
  TitleContainer,
  TitleContainerPattern,
  TitleSectionContainer,
  TransportContainer,
  TransportType,
} from "./FollowerCard.styled";
import { Typography } from "../../../common/Typography";
import { Icon } from "../../../Icon";
import {
  COUNTRY_FLAGS_LIST,
  TRANSLATED_COUNTRIES,
} from "../../../AddPlan/constants";
import { Badge } from "../../../common/Badge";
import { TRANSPORT_TYPES } from "../../constants";
import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const FollowerCard: FC<FollowerCardProps> = ({
  isLiked,
  isOnline,
  destinations,
  tags,
  transport,
  level,
  name,
  imgPath,
  amountOfLikes,
}) => {
  const { mobile, tablet } = useGetResolution();

  return (
    <Container isOnline={isOnline}>
      <Header>
        <AvatarContainer isLiked={isLiked}>
          <div className="avatar-container">
            <img className="avatar" src={imgPath} />
          </div>

          <TitleContainer isOnline={isOnline}>
            <Typography className="title">{name}</Typography>
            {mobile && (
              <Typography className="amount-of-likes">
                {amountOfLikes}
              </Typography>
            )}

            {tablet && (
              <TagsList>
                {tags.map((item) => (
                  <Typography className="tag-title" key={item}>
                    {`#${item}`}
                  </Typography>
                ))}
              </TagsList>
            )}

            {tablet && (
              <SubmitTabletContainer isLiked={isLiked}>
                <button className="follower-card-submit-btn">Позвать!</button>

                <Typography className="amount-of-likes">
                  {amountOfLikes}
                </Typography>
              </SubmitTabletContainer>
            )}
          </TitleContainer>
        </AvatarContainer>

        {mobile && (
          <TagsList>
            {tags.map((item) => (
              <Typography className="tag-title" key={item}>
                {`#${item}`}
              </Typography>
            ))}
          </TagsList>
        )}
      </Header>

      <TitleSectionContainer>
        <TitleContainerPattern />
        <Typography className="title-text">хочет посетить:</Typography>
      </TitleSectionContainer>

      <CountriesList>
        {destinations.map((country) => (
          <CountryItem key={country.id}>
            {country.countryName && (
              <Icon
                iconPath={
                  COUNTRY_FLAGS_LIST[
                    country.countryName as keyof typeof COUNTRY_FLAGS_LIST
                  ]
                }
              />
            )}
            {country.countryName && (
              <Typography className="country-title">
                {TRANSLATED_COUNTRIES[country.countryName]}
              </Typography>
            )}
          </CountryItem>
        ))}
      </CountriesList>

      {mobile && (
        <TitleSectionContainer>
          <TitleContainerPattern />
          <Typography className="title-text">транспорт:</Typography>
          <Typography className="title-text">левел:</Typography>
        </TitleSectionContainer>
      )}

      <ProfileFooterData>
        <TransportContainer transportTypes={transport}>
          {Object.keys(TRANSPORT_TYPES).map((type) => (
            <TransportType key={type}>
              <Icon
                iconName={`/icons/${type.toLowerCase()}.svg`}
                className={type}
              />
            </TransportType>
          ))}
        </TransportContainer>

        <Badge
          className="user-badge"
          level={level}
          isEmpty
          minimalistic={mobile}
          size={60}
        />
      </ProfileFooterData>

      {mobile && <button className="follower-card-submit-btn">Позвать!</button>}
    </Container>
  );
};
