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
        <Icon iconPath="/icons/logo_tablet.svg" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isDesktop>
        <Icon iconPath="/icons/logo_desktop.svg" />
      </AdaptiveWrapper>
    </>
  );
};
