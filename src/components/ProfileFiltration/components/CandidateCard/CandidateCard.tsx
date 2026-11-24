import type { FC } from "react";

import type { CandidateCardProps } from "./types";
import { Typography } from "../../../common/Typography";
import { Icon } from "../../../Icon";
import {
  COUNTRY_FLAGS_LIST,
  TRANSLATED_COUNTRIES,
} from "../../../AddPlan/constants";
import { Badge } from "../../../common/Badge";
import { TRANSPORT_TYPES } from "../../constants";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

import * as S from "./CandidateCard.styled";

export const CandidateCard: FC<CandidateCardProps> = ({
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
  const { mobile, desktop } = useGetResolution();

  const countriesList = (
    <S.CountriesList>
      {destinations.map((country) => (
        <S.CountryItem key={country.id}>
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
        </S.CountryItem>
      ))}
    </S.CountriesList>
  );

  const profileFooterData = (
    <S.ProfileFooterData>
      <S.TransportContainer transportTypes={transport}>
        {Object.keys(TRANSPORT_TYPES).map((type) => (
          <S.TransportType key={type}>
            <Icon
              iconName={`/icons/${type.toLowerCase()}.svg`}
              className={type}
            />
          </S.TransportType>
        ))}
      </S.TransportContainer>

      <Badge
        className="user-badge"
        level={level}
        isEmpty
        minimalistic={mobile}
        size={60}
      />
    </S.ProfileFooterData>
  );

  return (
    <S.Container isOnline={isOnline}>
      <S.Header>
        <S.AvatarContainer isLiked={isLiked}>
          <div className="avatar-container">
            <img className="avatar" src={imgPath} />
          </div>

          <S.TitleContainer isOnline={isOnline}>
            <Typography className="title">{name}</Typography>
            {mobile && (
              <Typography className="amount-of-likes">
                {amountOfLikes}
              </Typography>
            )}

            {!mobile && (
              <S.TagsList>
                {tags.map((item) => (
                  <Typography className="tag-title" key={item}>
                    {`#${item}`}
                  </Typography>
                ))}
              </S.TagsList>
            )}

            {!mobile && (
              <S.SubmitTabletContainer isLiked={isLiked}>
                <button className="candidate-card-submit-btn">Позвать!</button>

                <Typography className="amount-of-likes">
                  {amountOfLikes}
                </Typography>
              </S.SubmitTabletContainer>
            )}
          </S.TitleContainer>
        </S.AvatarContainer>

        {mobile && (
          <S.TagsList>
            {tags.map((item) => (
              <Typography className="tag-title" key={item}>
                {`#${item}`}
              </Typography>
            ))}
          </S.TagsList>
        )}
      </S.Header>

      {!desktop && (
        <S.TitleSectionContainer>
          <S.TitleContainerPattern />
          <Typography className="title-text">хочет посетить:</Typography>
        </S.TitleSectionContainer>
      )}

      {!desktop && countriesList}

      {mobile && (
        <S.TitleSectionContainer>
          <S.TitleContainerPattern />
          <Typography className="title-text">транспорт:</Typography>
          <Typography className="title-text">левел:</Typography>
        </S.TitleSectionContainer>
      )}

      {!desktop && profileFooterData}

      {desktop && (
        <S.ProfileDataContainer>
          {countriesList} {profileFooterData}
        </S.ProfileDataContainer>
      )}

      {mobile && <button className="candidate-card-submit-btn">Позвать!</button>}
    </S.Container>
  );
};
