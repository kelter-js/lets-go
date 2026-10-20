import { useMemo } from "react";
import { useGetResolution } from "../../hooks/useGetResolutions";
import { Badge } from "../common/Badge";
import { Typography } from "../common/Typography";
import { Icon } from "../Icon";
import { TAGS, TRANSPORT_TYPES } from "./constants";
import * as S from "./ProfileEdit.styled";

export const ProfileEdit = () => {
  const { mobile, tablet, desktop } = useGetResolution();

  const avatar = useMemo(() => {
    if (desktop) {
      return "/image/form-desktop-asset.png";
    }

    if (tablet) {
      return "/image/form-tablet-asset.jpg";
    }

    return "/image/form-mobile-asset.jpg";
  }, [mobile, tablet, desktop]);

  const renderContainer = () => {
    const content = (
      <>
        <S.EntityContainer>
          <Typography className="title">ТЭГИ</Typography>
          <S.EntityList>
            <Typography className="tags">{TAGS.join(" ")}</Typography>
          </S.EntityList>
        </S.EntityContainer>

        {desktop && (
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
        )}
      </>
    );

    return desktop ? (
      <S.DesktopMainProfileDataContainer>
        {content}
      </S.DesktopMainProfileDataContainer>
    ) : (
      content
    );
  };

  return (
    <S.Container>
      <S.PatternContainer>
        <S.ProfilePattern>
          <Typography className="header-text" variant="h2">
            Направления
          </Typography>
        </S.ProfilePattern>
        {!desktop && <S.YellowPattern />}
      </S.PatternContainer>

      <S.ProfileContainer>
        <S.ProfileStatus>
          <Badge
            level={80}
            size={desktop ? 95 : 100}
            textSize="medium"
            strokeWidth={desktop ? 2 : 3}
            isEmpty
            className="profile-badge"
          />

          {tablet && (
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
          )}

          <img className="profile-picture" alt="profile picture" src={avatar} />
        </S.ProfileStatus>

        <button className="change-photo-btn">сменить фото</button>

        {renderContainer()}

        {mobile && (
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
        )}
      </S.ProfileContainer>
    </S.Container>
  );
};
