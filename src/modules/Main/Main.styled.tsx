import styled from "styled-components";

import { device } from "../../helpers";

export const ContactsContainer = styled("section")`
  display: flex;
  flex-direction: row;
  width: 100%;
  margin: 0 auto;
  padding-right: 50px;
  padding-left: 113px;
  padding-top: 71px;
  padding-bottom: 105px;
`;

export const MainContainer = styled("main").withConfig({
  shouldForwardProp: (prop) =>
    prop !== "isMenuOpen" && prop !== "backgroundColor",
})<{ isMenuOpen?: boolean; backgroundColor?: string }>`
  position: relative;

  & .form-footer {
    position: relative;
    bottom: 0px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    position: ${({ isMenuOpen }) => (isMenuOpen ? "static" : "relative")};
    padding-top: 40px;
    background-color: ${({ backgroundColor }) =>
      backgroundColor ?? "var(--main-color)"};
    z-index: 0;
  }

  @media ${device.mobile} and ${device.maxMobile} {
    background-color: var(--basic-blue);
    z-index: 0;
  }

  @media ${device.desktop} {
    & .main-footer {
      margin-top: -175px;
    }
  }
`;
