import { type FC } from "react";

import { TABLET_PAGINATION_DATA } from "./constants";
import { usePagination } from "./usePagination";

import * as S from "../../ProfileFiltration.styled";

type PaginationProps = ReturnType<typeof usePagination>;

export const Pagination: FC<PaginationProps> = ({
  mobile,
  page,
  setPage,
  handlePrevPage,
  handleNextPage,
}) => {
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
          <button className="pagination-button" onClick={handlePrevPage} />
          <button
            className="pagination-button pagination-button--next"
            onClick={handleNextPage}
          />
        </S.PaginationControlsContainer>
      )}

      {mobile && (
        <>
          <button className="pagination-button" onClick={handlePrevPage} />
          <button
            className="pagination-button pagination-button--next"
            onClick={handleNextPage}
          />
        </>
      )}
    </S.ControlsContainer>
  );
};
