import { useMemo } from "react";

import { STEPS, STEPS_TABLET } from "./constants";

import { useGetResolution } from "../../hooks/useGetResolutions";

export const useAboutSteps = () => {
  const { tablet, desktop } = useGetResolution();

  const steps = useMemo(() => {
    if (tablet) {
      return STEPS_TABLET;
    }

    return STEPS;
  }, [tablet]);

  return { tablet, desktop, steps };
};
