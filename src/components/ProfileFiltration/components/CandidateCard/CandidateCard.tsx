import { type FC, useState } from "react";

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
  const [liked, setLiked] = useState(isLiked);
  const [likes, setLikes] = useState<number | string>(amountOfLikes);
  const [isInvited, setIsInvited] = useState(false);

  const toggleLike = () => {
    const nextLiked = !liked;

    setLiked(nextLiked);

    if (typeof amountOfLikes === "number") {
      setLikes(amountOfLikes + (nextLiked ? 1 : 0));
    }
  };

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

  const tagsList = (
    <S.TagsList>
      {tags.map((item) => (
        <Typography className="tag-title" key={item}>
          {`#${item}`}
        </Typography>
      ))}
    </S.TagsList>
  );

  const amountOfLikesText = (
    <Typography className="amount-of-likes">{likes}</Typography>
  );

  const submitButton = (
    <button
      type="button"
      className="candidate-card-submit-btn"
      disabled={isInvited}
      onClick={() => setIsInvited(true)}
    >
      {isInvited ? "Приглашение отправлено" : "Позвать!"}
    </button>
  );

  return (
    <S.Container isOnline={isOnline}>
      <S.Header>
        <S.AvatarContainer isLiked={liked}>
          <div className="avatar-container">
            <img className="avatar" src={imgPath} />
          </div>

          <S.TitleContainer isOnline={isOnline}>
            <Typography className="title">{name}</Typography>
            {mobile && amountOfLikesText}

            {!mobile && tagsList}

            {!mobile && (
              <S.SubmitTabletContainer isLiked={liked}>
                {submitButton}

                <button
                  type="button"
                  className="heart-icon"
                  aria-label={liked ? "Убрать лайк" : "Поставить лайк"}
                  aria-pressed={liked}
                  onClick={toggleLike}
                />

                {amountOfLikesText}
              </S.SubmitTabletContainer>
            )}
          </S.TitleContainer>
        </S.AvatarContainer>

        {mobile && tagsList}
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

      {mobile && submitButton}
    </S.Container>
  );
};
