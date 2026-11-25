import { useState } from "react";

import { TABLET_PAGINATION_DATA } from "./constants";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const usePagination = () => {
  const { mobile } = useGetResolution();
  const [page, setPage] = useState(1);

  const handlePrevPage = () =>
    setPage((state) =>
      state === 1 ? TABLET_PAGINATION_DATA.length : state - 1,
    );

  const handleNextPage = () =>
    setPage((state) =>
      state === TABLET_PAGINATION_DATA.length ? 1 : state + 1,
    );

  return { mobile, page, setPage, handlePrevPage, handleNextPage };
};
