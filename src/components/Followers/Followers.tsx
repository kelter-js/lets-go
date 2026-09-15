import { useGetResolution } from "../../hooks/useGetResolutions";
import { ButtonExpand } from "../common/index.styled";
import { Typography } from "../common/Typography";
import { FollowerCard } from "../FollowerCard";
import { Title } from "./components/Title";
import { DEFAULT_FOLLOWERS_LIST } from "./constants";
import * as S from "./Followers.styled";

export const Followers = () => {
  const { mobile, desktop } = useGetResolution();

  return (
    <S.Container>
      <S.DescriptionContainer>
        <Title />

        {desktop && (
          <ButtonExpand>
            <Typography className="expand-btn-followers">
              Показать все
            </Typography>
          </ButtonExpand>
        )}
      </S.DescriptionContainer>

      <img className="placeholder-1" src="/image/follower-placeholder-1.jpg" />
      <img
        className="placeholder-2"
        src={
          mobile
            ? "/image/follower-placeholder-2.jpg"
            : "/image/follower-placeholder-desktop-1.jpg"
        }
      />

      <S.FollowersContainer>
        {DEFAULT_FOLLOWERS_LIST.map((item, index) => (
          <FollowerCard {...item} key={index} />
        ))}
      </S.FollowersContainer>

      {!desktop && (
        <ButtonExpand>
          <Typography className="expand-btn-followers">Показать все</Typography>
        </ButtonExpand>
      )}
    </S.Container>
  );
};
