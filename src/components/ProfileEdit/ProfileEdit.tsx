import { Badge } from "../common/Badge";
import { Typography } from "../common/Typography";
import { Icon } from "../Icon";
import { TAGS, TRANSPORT_TYPES } from "./constants";
import * as S from "./ProfileEdit.styled";

export const ProfileEdit = () => (
  <S.Container>
    <S.PatternContainer>
      <S.ProfilePattern>
        <Typography className="header-text" variant="h2">
          Направления
        </Typography>
      </S.ProfilePattern>
      <S.YellowPattern />
    </S.PatternContainer>

    <S.ProfileContainer>
      <S.ProfileStatus>
        <Badge
          level={80}
          size={100}
          textSize="medium"
          strokeWidth={3}
          isEmpty
        />
        <img
          className="profile-picture"
          alt="profile picture"
          src="/image/form-mobile-asset.jpg"
        />
      </S.ProfileStatus>

      <button className="change-photo-btn">сменить фото</button>

      <S.EntityContainer>
        <Typography className="title">ТЭГИ</Typography>
        <S.EntityList>
          <Typography className="tags">{TAGS.join(" ")}</Typography>
        </S.EntityList>
      </S.EntityContainer>

      <S.TransportTypesList>
        <S.EntityContainerTags>
          <Typography className="title">ТРАНСПОРТ</Typography>
          <S.EntityListTransport>
            <S.TransportContainer transportTypes={TRANSPORT_TYPES}>
              {Object.keys(TRANSPORT_TYPES).map((type) => (
                <S.TransportType key={type}>
                  <Icon
                    iconName={`/icons/${type.toLowerCase()}.svg`}
                    className={type}
                  />
                </S.TransportType>
              ))}
            </S.TransportContainer>
          </S.EntityListTransport>
        </S.EntityContainerTags>
      </S.TransportTypesList>
    </S.ProfileContainer>
  </S.Container>
);
