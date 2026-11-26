import { FollowerCard } from "../FollowerCard";
import { Title } from "./components/Title";
import { DEFAULT_FOLLOWERS_LIST } from "./constants";

import { useGetResolution } from "../../hooks/useGetResolutions";

import * as S from "./Followers.styled";

import { EXPAND_BUTTON } from "./jsxConstants";

export const Followers = () => {
  const { mobile, desktop } = useGetResolution();

  return (
    <S.Container>
      <S.DescriptionContainer>
        <Title />

        {desktop && EXPAND_BUTTON}
      </S.DescriptionContainer>

      <img className="follower-placeholder-first" src="/image/follower-placeholder-1.jpg" />
      <img
        className="follower-placeholder-second"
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

      {!desktop && EXPAND_BUTTON}
    </S.Container>
  );
};
