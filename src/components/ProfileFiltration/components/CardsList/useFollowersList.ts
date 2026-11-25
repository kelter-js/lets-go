import { useMemo } from "react";

import {
  FOLLOWERS_LIST,
  FOLLOWERS_LIST_DESKTOP,
  FOLLOWERS_LIST_TABLET,
} from "./constants";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const useFollowersList = () => {
  const { mobile, tablet } = useGetResolution();

  return useMemo(() => {
    if (mobile) {
      return FOLLOWERS_LIST;
    }

    if (tablet) {
      return FOLLOWERS_LIST_TABLET;
    }

    return FOLLOWERS_LIST_DESKTOP;
  }, [mobile, tablet]);
};
