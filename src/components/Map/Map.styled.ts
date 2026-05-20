import styled from "styled-components";

export const Container = styled("div")`
  position: absolute;
  bottom: 129px;
  left: 0px;
  height: 424px;
  width: 100%;
  z-index: -1;
`;

export const MapImageContainer = styled("div")`
  position: relative;
`;

export const MapPin = styled("div")`
  position: absolute;
  top: 149px;
  left: 159px;
  height: 40px;
  width: 40px;
  border-radius: 50%;
  background-color: var(--white);

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: block;
    height: 17.5px;
    width: 17.5px;
    border-radius: 50%;
    background-color: var(--main-color);
  }
`;
