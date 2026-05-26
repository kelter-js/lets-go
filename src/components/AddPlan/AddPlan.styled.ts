import styled from "styled-components";

export const Container = styled("div")`
  position: relative;
  height: 800px;
  top: 80px;
  background-color: var(--special-blue-dark);
`;

export const Content = styled("div")`
  position: absolute;
  top: -134px;
  left: 0px;
  height: 100%;
  width: 100%;

  padding: 28px 25px 59px 25px;
  border-top-left-radius: 35px;
  border-top-right-radius: 35px;
  background-color: var(--special-blue-dark);
`;
