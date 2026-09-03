import styled from "styled-components";
import { device } from "../../helpers";

export const Menu = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isOpen",
})<{ isOpen: boolean }>`
  position: absolute;
  top: 32px;
  right: 31px;
  width: 20px;
  height: 14px;
  cursor: pointer;

  & .toggle-button {
    position: relative;
    top: -26.5px;
    left: -2.5px;
    height: 40px;
    width: 40px;
  }

  &::before,
  &::after {
    content: "";
    left: ${(props) => (props.isOpen ? "5px" : "5px")};
    position: absolute;
    display: block;
    height: 3px;
    width: ${(props) => (props.isOpen ? "25px" : "25px")};
    background: ${(props) =>
      props.isOpen ? "var(--light-grey)" : "var(--white)"};

    pointer-events: none;
    border-radius: 1px;
  }

  &::before {
    top: ${(props) => (props.isOpen ? "-4px" : "-5.5px")};
    transform: ${(props) => (props.isOpen ? "rotate(45deg)" : "unset")};

    transition: ${(props) =>
      props.isOpen
        ? "box-shadow .15s, top .1s, transform .1s .15s"
        : "box-shadow .1s .15s, top .1s .15s, transform .1s"};
  }

  &::after {
    bottom: ${(props) => (props.isOpen ? "15px" : "8px")};
    transition: ${(props) =>
      props.isOpen
        ? "bottom .1s, transform .1s .15s"
        : "bottom .1s .15s, transform .1s"};
    transform: ${(props) => (props.isOpen ? "rotate(-45deg)" : "unset")};
  }

  @media ${device.tablet} and ${device.maxTablet} {
    left: 50%;
    transform: translate(-50%, -50%);
  }
`;

export const NavContainer = styled("nav")`
  display: flex;
  flex-direction: column;
  margin-top: 118px;
  width: 100%;
  padding: 0 25px;
  padding-bottom: 41px;

  & a {
    text-decoration: none;
    color: inherit;
  }

  & ul {
    margin: 0;
    margin-bottom: 51px;
    padding: 0;
    list-style: none;
  }

  & li {
    text-transform: capitalize;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 30px;

    line-height: 35px;
    text-transform: uppercase;
    text-align: center;
    color: var(--sub-brand-color);
    cursor: pointer;
  }

  & .title {
    margin-left: 64px;
    margin-right: 63px;
  }

  & .authorization-button {
    border-radius: 25px;
    font-weight: 700;
    font-size: 17px;
    line-height: 30px;
    margin-bottom: 51px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    position: absolute;
    top: 0px;
    left: 0px;
    margin-top: 0px;
    padding: 0px;
    z-index: 999;
    padding-top: 185px;

    height: 910px;
    background-color: var(--white);

    & ul {
      margin-left: 97px;
      margin-bottom: 144px;
    }

    & li {
      text-align: start;
      font-size: 60px;
      line-height: 71px;
    }
  }
`;

export const AdditionalOptionsContainer = styled("div")`
  display: flex;
  gap: 45px;

  @media ${device.desktop} {
    position: absolute;
    left: 51px;
    top: 107px;
    width: 349px;
    z-index: 1;

    & .additional-option {
      font-family: var(--font-family);
      font-weight: 700;
      font-size: 15px;

      line-height: 24px;
      color: var(--black);
      cursor: pointer;

      &:hover {
        opacity: 0.6;
      }

      &:active {
        opacity: 0.3;
      }
    }
  }
`;

export const BackgroundFilled = styled("div")`
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100vw;
  height: 1915px;
  box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.25);
  border-radius: 0 0 65px 65px;
  background-color: var(--main-color);
  z-index: -5;
`;

export const MenuItem = styled("li").withConfig({
  shouldForwardProp: (prop) => prop !== "isButton",
})<{ isButton?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  height: 79px;
  width: 100%;
  box-shadow:
    0 1px 0 0 var(--grey-shadow),
    inset 0 1px 0 0 var(--grey-shadow);

  @media ${device.tablet} and ${device.maxTablet} {
    height: ${(props) => (props.isButton ? "88px" : "auto")};
    min-width: ${(props) => (props.isButton ? "82px" : "auto")};
    cursor: ${(props) => (props.isButton ? "pointer" : "auto")};

    border-left: 1px solid var(--fade-gray);
    box-shadow: none;
  }

  @media ${device.desktop} {
    height: ${(props) => (props.isButton ? "88px" : "auto")};
    min-width: ${(props) => (props.isButton ? "82px" : "auto")};
    cursor: ${(props) => (props.isButton ? "pointer" : "auto")};

    border-left: 1px solid var(--fade-gray);
    box-shadow: none;
  }

  &.cart-item {
    &:hover .catalog-item {
      opacity: 0.6;
    }

    &:hover .cart-icon {
      color: #63d1bb;
    }

    &:active .cart-icon {
      color: #63d1bb;
      opacity: 0.3;
    }

    &:active .catalog-item {
      opacity: 0.3;
    }
  }

  & .search-icon,
  & .cart-icon {
    position: absolute;
    left: 31px;
    height: 18px;
    color: black;
  }

  &:hover .search-icon {
    color: #63d1bb;
  }

  &:active .search-icon {
    color: #63d1bb;
    opacity: 0.3;
  }

  & .catalog-item {
    margin-left: 76px;
    font-weight: 700;
    font-size: 17px;
    line-height: 24px;
    color: var(--black);

    @media ${device.tablet} and ${device.maxTablet} {
      min-width: 182px;
      margin-left: 82px;
      white-space: nowrap;
      text-align: end;
    }

    @media ${device.desktop} {
      min-width: 182px;
      margin-left: 82px;
      white-space: nowrap;
      text-align: end;
    }
  }

  & .search-icon {
    width: 18px;
  }

  & .cart-icon {
    width: 21px;
  }
`;

export const Actions = styled("div")`
  display: flex;
  margin-left: auto;
`;

export const LinksList = styled("div")`
  position: absolute;
  bottom: -44.5px;
  left: 50px;
  display: flex;
  z-index: 1;

  & .catalog-link {
    display: block;
    min-width: 167px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 15px;

    line-height: 24px;
    color: var(--black);

    &:hover {
      opacity: 0.6;
    }

    &:active {
      opacity: 0.3;
    }
  }

  @media ${device.desktop} {
    bottom: unset;
    width: 358px;
    justify-content: space-between;

    &::before {
      content: "";
      position: absolute;
      top: -32px;
      left: 50%;
      display: block;
      height: 88px;
      width: 1px;
      background-color: var(--black);
      opacity: 0.1;
    }

    & .catalog-link {
      position: relative;
      display: block;
      min-width: 149px;
      font-family: var(--font-family);
      font-weight: 700;
      font-size: 17px;

      line-height: 24px;
      color: var(--black);
    }
  }
`;

export const ContactsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  margin-bottom: 41px;

  @media ${device.tablet} and ${device.maxTablet} {
    margin-bottom: 129px;
  }
`;

export const ContactItem = styled("div")`
  display: flex;
  gap: 16px;
  align-items: center;

  & .contact-info {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 18px;
    text-transform: uppercase;
    color: var(--sub-brand-color);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 23px;
    margin-left: 97px;

    & .contact-info {
      font-size: 28px;
      line-height: 28px;
    }
  }
`;

export const IconContainer = styled("div")`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 45px;
  width: 45px;
  border-radius: 50%;
  background-color: var(--icon-bg);

  @media ${device.tablet} and ${device.maxTablet} {
    height: 68px;
    width: 68px;

    & .phone-icon {
      width: 27px;
      height: 26px;
    }

    & .email-icon {
      width: 28px;
      height: 19px;
    }
  }
`;

export const Socials = styled("div")`
  display: flex;
  margin: 0 auto;
  justify-content: space-between;
  align-items: center;
  width: 105px;

  & img {
    cursor: pointer;
  }

  & .fb {
    width: 11px;
    height: 21px;
  }

  & .vk {
    width: 23px;
    height: 12px;
  }

  & .insta {
    width: 18px;
    height: 18px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-left: 123px;

    & .fb {
      width: 14px;
      height: 28px;
    }

    & .vk {
      width: 31px;
      height: 16px;
    }

    & .insta {
      width: 24px;
      height: 24px;
    }
  }
`;
