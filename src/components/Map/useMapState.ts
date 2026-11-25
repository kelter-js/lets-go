import { useMemo, useState } from "react";

import { useGetResolution } from "../../hooks/useGetResolutions";

export const useMapState = () => {
  const [isLoading, setLoading] = useState(true);
  const { mobile, tablet } = useGetResolution();

  const handleFrameLoading = () => setLoading((state) => !state);

  const mapSrc = useMemo(() => {
    if (mobile) {
      return "/image/map-mobile.png";
    }

    if (tablet) {
      return "/image/map-tablet.png";
    }

    return "/image/map-desktop.png";
  }, [mobile, tablet]);

  return { isLoading, mobile, mapSrc, handleFrameLoading };
};
