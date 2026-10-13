import styled from "styled-components";
import { device } from "../../helpers";

export const MainContainer = styled("main").withConfig({
  shouldForwardProp: (prop) =>
    prop !== "isMenuOpen" && prop !== "backgroundColor",
})<{ isMenuOpen?: boolean; backgroundColor?: string }>`
  position: relative;
  background-color: var(--second-main-color);

  & .catalog-footer {
    position: relative;
    bottom: 0px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    position: ${({ isMenuOpen }) => (isMenuOpen ? "static" : "relative")};
    padding-top: 40px;
    background: ${({ backgroundColor }) =>
      backgroundColor ?? "var(--main-color)"};
    z-index: 0;
  }

  @media ${device.desktop} {
    position: ${({ isMenuOpen }) => (isMenuOpen ? "static" : "relative")};
    background: ${({ backgroundColor }) =>
      backgroundColor ?? "var(--main-color)"};
    z-index: 0;
  }
`;
