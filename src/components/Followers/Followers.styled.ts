import styled from "styled-components";

export const Container = styled("div")`
  position: relative;
  top: -143px;
  left: 0;
  height: 1347px;
  width: 100%;
  padding: 0 25px;
  padding-top: 68px;
  background-color: var(--sub-brand-color);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 3;

  &::before {
    content: "";
    display: block;
    height: 34px;
    width: 100%;
    position: absolute;
    top: -34px;
    left: 0;
    background-color: var(--sub-brand-color);
    z-index: -1;
  }

  &::after {
    content: "";
    display: block;
    height: 132px;
    width: 113px;
    position: absolute;
    top: 34px;
    left: 0;
    background-color: var(--dark-blue);
    z-index: 0;
    border-top-right-radius: 30px;
    border-bottom-right-radius: 30px;
  }

  & .placeholder-1 {
    position: absolute;
    top: 35px;
    left: 152px;
    height: 143px;
    width: 143px;
    border-radius: 11px;
  }

  & .placeholder-2 {
    position: absolute;
    top: 330px;
    left: 0;
    height: 71px;
    width: 64px;
    border-top-right-radius: 11px;
    border-bottom-right-radius: 11px;
  }

  & .expand-btn-followers {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 18px;

    line-height: 18px;
    color: var(--basic-blue-light);
  }
`;

export const FollowersContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-bottom: 20px;
`;
