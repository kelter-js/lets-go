import styled from "styled-components";
import { device } from "../../helpers";

export const HeaderContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isOpen" && prop !== "backgroundColor",
})<{ isOpen: boolean; backgroundColor?: string }>`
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

    & .template-container {
      height: 42px;
      width: 166px;
    }

    & .main-logo {
      position: absolute;
      top: 0px;
      left: 0px;
      z-index: 100;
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
