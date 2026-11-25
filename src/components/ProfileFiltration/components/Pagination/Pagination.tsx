import { TABLET_PAGINATION_DATA } from "./constants";
import { usePagination } from "./usePagination";

import * as S from "../../ProfileFiltration.styled";

export const Pagination = () => {
  const { mobile, page, setPage, handlePrevPage, handleNextPage } =
    usePagination();

  return (
    <S.ControlsContainer>
      {!mobile && (
        <S.PaginationContainer>
          {TABLET_PAGINATION_DATA.map((item) => (
            <S.PaginationItem
              isSelected={item === page}
              key={item}
              onClick={() => setPage(item)}
            >
              {item}
            </S.PaginationItem>
          ))}
        </S.PaginationContainer>
      )}

      {!mobile && (
        <S.PaginationControlsContainer>
          <button className="control" onClick={handlePrevPage} />
          <button className="control control-right" onClick={handleNextPage} />
        </S.PaginationControlsContainer>
      )}

      {mobile && (
        <>
          <button className="control"></button>
          <button className="control control-right"></button>
        </>
      )}
    </S.ControlsContainer>
  );
};
