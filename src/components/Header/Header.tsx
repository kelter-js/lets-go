import { useApp } from "../../Context/AppContext";
import { HeaderLogo } from "../HeaderLogo";
import { Menu } from "../Menu";

import * as S from "./Header.styled";

export const Header = () => {
  const { isMenuOpen } = useApp();
  console.log("are we here?");

  return (
    <S.HeaderContainer isOpen={isMenuOpen}>
      <HeaderLogo isOpen={isMenuOpen} />

      <Menu />
    </S.HeaderContainer>
  );
};
