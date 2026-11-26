import { type FC } from "react";

import { CandidateCard } from "../CandidateCard";

import { useFollowersList } from "./useFollowersList";
import type { CardsListProps } from "./types";
import * as S from "../../ProfileFiltration.styled";

export const CardsList: FC<CardsListProps> = () => {
  const followersList = useFollowersList();

  return (
    <S.FollowerContainer>
      {followersList.map((item) => (
        <CandidateCard key={item.id} {...item} />
      ))}
    </S.FollowerContainer>
  );
};
