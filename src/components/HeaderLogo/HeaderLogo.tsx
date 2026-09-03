import type { FC } from "react";
import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import type { HeaderLogoProps } from "./types";
import { Icon } from "../Icon";

export const HeaderLogo: FC<HeaderLogoProps> = ({ isOpen }) => {
  return (
    <>
      <AdaptiveWrapper isMobile>
        <img
          className="main-logo"
          src={`/icons/logo_mobile_${isOpen ? "black" : "white"}.png`}
        />
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet>
        <img
          className="main-logo"
          src={`/icons/logo_tablet_${isOpen ? "white" : "black"}.png`}
        />
      </AdaptiveWrapper>

      <AdaptiveWrapper isDesktop>
        <img className="main-logo" src={`/icons/logo_desktop.svg`} />
      </AdaptiveWrapper>
    </>
  );
};
