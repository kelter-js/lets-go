import { useMemo } from "react";

import { DIRECTIONS_LIST, DIRECTIONS_LIST_TABLET } from "./constants";

import { useGetResolution } from "../../hooks/useGetResolutions";

export const useDirectionsList = () => {
  const { tablet, desktop } = useGetResolution();

  const directionsList = useMemo(() => {
    if (tablet || desktop) {
      return DIRECTIONS_LIST_TABLET;
    }

    return DIRECTIONS_LIST;
  }, [tablet, desktop]);

  return { tablet, desktop, directionsList };
};
