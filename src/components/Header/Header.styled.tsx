import styled from "styled-components";

export const HeaderContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isOpen",
})<{ isOpen: boolean }>`
  position: relative;
  position: ${(props) => (props.isOpen ? "absolute" : "relative")};
  display: flex;
  align-items: flex-start;
  width: 100%;
  height: ${(props) => (props.isOpen ? "569px" : "94px")};
  justify-content: center;
  background-color: ${(props) =>
    props.isOpen ? "var(--white)" : "var(--brand-color)"};

  box-shadow: 0 1px 0 0 var(--grey-shadow), inset 0 1px 0 0 var(--grey-shadow);
  z-index: 1000;

  & .main-logo {
    position: absolute;
    top: 23px;
    left: 26px;
    z-index: 100;
  }
`;
