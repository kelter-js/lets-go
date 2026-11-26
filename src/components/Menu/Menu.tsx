import { useLocation } from "react-router-dom";

import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import { renderMenu } from "./utils";

import { useApp } from "../../Context/AppContext";
import { useGetResolution } from "../../hooks/useGetResolutions";
import { useHandleNavitaion } from "../../hooks/useHandleNavigation";

import * as S from "./Menu.styled";

export const Menu = () => {
  const { isMenuOpen, toggleMenu } = useApp();

  const handleNavigate = useHandleNavitaion();
  const { tablet } = useGetResolution();
  const location = useLocation();
  const isMainPage = location.pathname === "/";

  return (
    <>
      <AdaptiveWrapper isMobile isTablet>
        <S.Menu isOpen={isMenuOpen}>
          <button
            className="menu-toggle-button"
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
