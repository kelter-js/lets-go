import { useState } from "react";

import { useGetResolution } from "../../hooks/useGetResolutions";

export const useTarificationModal = () => {
  const { mobile, tablet, desktop } = useGetResolution();
  const [isModalOpen, setModalOpen] = useState(false);

  const toggleModal = () => {
    if (desktop) {
      setModalOpen((state) => !state);
    }
  };

  return { mobile, tablet, desktop, isModalOpen, toggleModal };
};
