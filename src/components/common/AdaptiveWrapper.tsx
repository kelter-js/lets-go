import { type FC } from "react";

import { useGetResolution } from "../../hooks/useGetResolutions";
import type { AdaptiveWrapperProps } from "./types";

export const AdaptiveWrapper: FC<AdaptiveWrapperProps> = ({
  children,
  isTablet,
  isDesktop,
  isMobile,
}) => {
  const { desktop, tablet, mobile } = useGetResolution();

  if (desktop && isDesktop) {
    return <>{children}</>;
  }

  if (tablet && isTablet && !mobile) {
    return <>{children}</>;
  }

  if (mobile && isMobile) {
    return <>{children}</>;
  }

  return null;
};
