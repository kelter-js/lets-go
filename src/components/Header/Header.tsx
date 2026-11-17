import type { FC } from "react";
import { useApp } from "../../Context/AppContext";
import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import { Button } from "../common/Button";
import { HeaderLogo } from "../HeaderLogo";
import { Menu } from "../Menu";

import * as S from "./Header.styled";
import { Icon } from "../Icon";
import { useHandleNavitaion } from "../../hooks/useHandleNavigation";
import { useLocation } from "react-router-dom";
import { useScrollRenderHeader } from "./hooks/useScrollRenderHeader";

export const Header: FC<{ backgroundColor?: string }> = ({
  backgroundColor,
}) => {
  const location = useLocation();
  const { isMenuOpen } = useApp();
  const handleNavigate = useHandleNavitaion();
  const isMainPage = location.pathname === "/";
  const isScrolledViewPort = useScrollRenderHeader();

  return (
    <S.HeaderContainer
      className="header-container"
      isOpen={isMenuOpen}
      backgroundColor={backgroundColor}
      isScrolledViewPort={isScrolledViewPort}
    >
      <AdaptiveWrapper isTablet>
        <div className="template-container" />
      </AdaptiveWrapper>

      <HeaderLogo isOpen={isMenuOpen} />

      <AdaptiveWrapper isDesktop>
        <S.DesktopPattern isScrolledViewPort={isScrolledViewPort} />

        <S.MenuList isScrolledViewPort={isScrolledViewPort}>
          <ul>
            <li>
              <a
                onClick={() =>
                  handleNavigate(isMainPage ? "#about-service" : "/")
                }
              >
                {isMainPage ? "о сервисе" : "главная"}
              </a>
            </li>
            <li>
              <a onClick={() => handleNavigate("/form")}>направления</a>
            </li>
            <li>
              <a onClick={() => handleNavigate("/catalog")}>попутчики</a>
            </li>
          </ul>
        </S.MenuList>
      </AdaptiveWrapper>

      <Menu />

      <AdaptiveWrapper isTablet>
        <div className="template-container" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet>
        <Button className="authorization-btn">авторизация</Button>
      </AdaptiveWrapper>

      <AdaptiveWrapper isDesktop>
        <S.SocialContainer>
          <S.IconContainer
            backgroundColor="var(--special-orange)"
            className="icon-container-phone"
          >
            <Icon iconName="/icons/phone_desktop.svg" className="phone-icon" />
          </S.IconContainer>

          <S.IconContainer
            backgroundColor="var(--special-yellow-dark)"
            className="icon-container-email"
          >
            <Icon iconName="/icons/email_desktop.svg" className="email-icon" />
          </S.IconContainer>
          <Button className="authorization-btn">авторизация</Button>
        </S.SocialContainer>
      </AdaptiveWrapper>
    </S.HeaderContainer>
  );
};
