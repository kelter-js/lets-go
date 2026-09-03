import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import { useApp } from "../../Context/AppContext";

import * as S from "./Menu.styled";
import { useGetResolution } from "../../hooks/useGetResolutions";

import { renderMenu } from "./utils";
import { useHandleNavitaion } from "../../hooks/useHandleNavigation";
import { useLocation } from "react-router-dom";

export const Menu = () => {
  const { isMenuOpen, toggleMenu } = useApp();

  const handleNavigate = useHandleNavitaion();
  const { tablet } = useGetResolution();
  const location = useLocation();
  const isMainPage = location.pathname === "/";

  const getBackgroundSource = () => {
    if (tablet) {
      return "/image/globe-back-tablet.png";
    }

    return "/image/globe-back-desktop.png";
  };

  return (
    <>
      <AdaptiveWrapper isMobile isTablet>
        <S.Menu isOpen={isMenuOpen}>
          <button
            className="toggle-button 123"
            onClick={() => {
              toggleMenu();
            }}
          />
        </S.Menu>

        {renderMenu(isMenuOpen, tablet, handleNavigate, isMainPage)}
      </AdaptiveWrapper>
    </>
  );
};
