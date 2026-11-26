import styled from "styled-components";

import { device } from "../../helpers";

export const DesktopPattern = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isScrolledViewPort",
})<{ isScrolledViewPort: boolean }>`
  position: relative;
  top: ${(props) => (props.isScrolledViewPort ? "0px" : "27px")};

  background-color: ${(props) =>
    props.isScrolledViewPort ? "var(--sub-brand-color)" : "var(--white)"};
  height: 2px;
  width: 60px;
  margin-right: 45px;
`;

export const IconContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "backgroundColor",
})<{ backgroundColor?: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  width: 50px;
  border-radius: 50%;
  background-color: ${({ backgroundColor }) => backgroundColor};
  cursor: pointer;

  &.icon-container-phone:hover {
    background-color: var(--special-orange-hover);
  }

  &.icon-container-email:hover {
    background-color: var(--special-orange);
  }

  &:active > img {
    opacity: 0.3;
  }

  & .phone-icon,
  & .email-icon {
    color: var(--basic-blue);
  }
`;

export const SocialContainer = styled("div")`
  display: flex;
  width: 288px;
  margin-left: auto;

  & .authorization-btn {
    width: 100%;
    max-width: 188px;
    border-radius: 25px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 20px;

    line-height: 20px;
    text-align: center;
    text-transform: uppercase;
    color: var(--basic-blue);
  }

  & .authorization-btn:hover {
    background: var(--special-yellow-dark);
  }

  & .authorization-btn:active {
    color: var(--basic-blue-active);
  }
`;

export const MenuList = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isScrolledViewPort",
})<{ isScrolledViewPort: boolean }>`
  & ul {
    display: flex;
    align-items: center;
    gap: 34px;
    flex-direction: row;
    height: 52px;
    min-width: 400px;

    margin: 0;
    margin-right: auto;
    padding: 0;
    list-style: none;
  }

  & a {
    text-decoration: none;
    color: inherit;
  }

  & a:hover {
    color: var(--basic-yellow);
  }

  & a:active {
    opacity: 0.3;
  }

  & li {
    text-transform: capitalize;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;

    line-height: 20px;
    text-transform: uppercase;
    color: ${({ isScrolledViewPort }) =>
      isScrolledViewPort ? "var(--sub-brand-color)" : "var(--white)"};
    cursor: pointer;
  }
`;

export const HeaderContainer = styled("div").withConfig({
  shouldForwardProp: (prop) =>
    prop !== "isOpen" &&
    prop !== "backgroundColor" &&
    prop !== "isScrolledViewPort",
})<{ isOpen: boolean; isScrolledViewPort: boolean; backgroundColor?: string }>`
  position: ${(props) => (props.isOpen ? "absolute" : "relative")};
  display: flex;
  align-items: flex-start;
  width: 100%;
  height: ${(props) => (props.isOpen ? "569px" : "94px")};
  justify-content: center;
  background-color: ${(props) =>
    props.isOpen ? "var(--white)" : "var(--brand-color)"};

  box-shadow:
    0 1px 0 0 var(--grey-shadow),
    inset 0 1px 0 0 var(--grey-shadow);
  z-index: 1000;

  & .main-logo {
    position: absolute;
    top: 23px;
    left: 26px;
    z-index: 100;
  }

  @media ${device.desktop} {
    position: ${(props) => (props.isScrolledViewPort ? "fixed" : "relative")};
    width: ${(props) =>
      props.isScrolledViewPort ? "calc(100% - 30px)" : "100%"};
    align-items: ${(props) =>
      props.isScrolledViewPort ? "center" : "flex-start"};
    background-color: ${(props) =>
      props.isScrolledViewPort
        ? "var(--white)"
        : (props.backgroundColor ?? "var(--brand-color)")};
    padding: 0 60px;
    height: ${(props) => (props.isScrolledViewPort ? "90px" : "auto")};
    padding-top: ${(props) => (props.isScrolledViewPort ? "17px" : "46px")};
    padding-bottom: ${(props) => (props.isScrolledViewPort ? "13px" : "0px")};
    z-index: 22;

    & .main-logo {
      position: static;
      margin-right: 40px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin: 0 40px;
    justify-content: space-between;

    height: 50px;
    background-color: ${(props) =>
      props.isOpen
        ? "var(--white)"
        : (props?.backgroundColor ?? "var(--main-color)")};
    width: calc(100% - 80px);

    margin-bottom: 75px;

    & .header-logo-spacer {
      height: 42px;
      width: 166px;
    }

    & .main-logo {
      top: 0px;
      left: 0px;
      width: 166px;
      height: 42px;
    }

    & .authorization-btn {
      width: 188px;
      border-radius: 25px;
      font-size: 20px;

      line-height: 20px;
    }
  }
`;
