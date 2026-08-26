import type { FC } from "react";
import { useApp } from "../../Context/AppContext";
import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import { Button } from "../common/Button";
import { HeaderLogo } from "../HeaderLogo";
import { Menu } from "../Menu";

import * as S from "./Header.styled";

export const Header: FC<{ backgroundColor?: string }> = ({
  backgroundColor,
}) => {
  const { isMenuOpen } = useApp();
  console.log("are we here?");

  return (
    <S.HeaderContainer
      className="header-container"
      isOpen={isMenuOpen}
      backgroundColor={backgroundColor}
    >
      <AdaptiveWrapper isTablet>
        <div className="template-container" />
      </AdaptiveWrapper>
      <HeaderLogo isOpen={isMenuOpen} />

      <Menu />

      <AdaptiveWrapper isTablet>
        <div className="template-container" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet>
        <Button className="authorization-btn">авторизация</Button>
      </AdaptiveWrapper>
    </S.HeaderContainer>
  );
};
