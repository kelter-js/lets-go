import { useEffect, useState } from "react";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const useFilterSection = (isInitiallyOpen?: boolean) => {
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (isInitiallyOpen) {
      setOpen(true);
    }
  }, [isInitiallyOpen]);

  const { tablet } = useGetResolution();

  const toggle = () => setOpen((state) => !state);

  return { tablet, isCurrentStateOpen: isOpen || tablet, toggle };
};
