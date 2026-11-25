import { CandidateCard } from "../CandidateCard";

import { useFollowersList } from "./useFollowersList";

import * as S from "../../ProfileFiltration.styled";

export const CardsList = () => {
  const followersList = useFollowersList();

  return (
    <S.FollowerContainer>
      {followersList.map((item) => (
        <CandidateCard key={item.id} {...item} />
      ))}
    </S.FollowerContainer>
  );
};
