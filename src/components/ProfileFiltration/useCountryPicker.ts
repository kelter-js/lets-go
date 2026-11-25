import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { REGIONS } from "../AddPlan/constants";

import { useGetResolution } from "../../hooks/useGetResolutions";

export const useCountryPicker = () => {
  const [isCountryPickerOpen, setCountryPickerOpen] = useState(false);

  const { mobile, desktop } = useGetResolution();
  const navigate = useNavigate();

  const handleToggleList = () => setCountryPickerOpen((state) => !state);
  const handleNavigateToMain = () => navigate("/");

  const regionsList = useMemo(() => {
    if (!mobile) {
      return Object.keys(REGIONS);
    }

    return [];
  }, [mobile]);

  return {
    mobile,
    desktop,
    isCountryPickerOpen,
    regionsList,
    handleToggleList,
    handleNavigateToMain,
  };
};
