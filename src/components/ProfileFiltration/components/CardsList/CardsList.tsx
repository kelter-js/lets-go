import { type FC, useMemo } from "react";

import { CandidateCard } from "../CandidateCard";

import { CARDS_PER_PAGE } from "../../constants";
import { useFollowersList } from "./useFollowersList";

import * as S from "../../ProfileFiltration.styled";

interface CardsListProps {
  page: number;
}

export const CardsList: FC<CardsListProps> = ({ page }) => {
  const followersList = useFollowersList();

  const visibleFollowers = useMemo(() => {
    const startIndex = (page - 1) * CARDS_PER_PAGE;

    return followersList.slice(startIndex, startIndex + CARDS_PER_PAGE);
  }, [followersList, page]);

  return (
    <S.FollowerContainer>
      {visibleFollowers.map((item) => (
        <CandidateCard key={item.id} {...item} />
      ))}
    </S.FollowerContainer>
  );
};
