import styled from "styled-components";

import { device } from "../../../../helpers";

export const Slider = styled("div")`
  background: var(--basic-blue-light);
  height: 2px;
  width: 100%;
  opacity: 0.2;

  @media ${device.tablet} and ${device.maxTablet} {
    width: 281px;
  }
`;

export const Container = styled("div")`
  position: relative;
`;

const CoordButton = styled("button").withConfig({
  shouldForwardProp: (prop) => prop !== "coord",
})<{ coord: number }>`
  position: absolute;
  width: 10px;
  height: 10px;
  top: -4px;
  left: ${(props) => props.coord}px;
  border-radius: 50%;
  background: var(--basic-blue-light);
  z-index: 999;

  &:hover {
    width: 19px;
    height: 19px;
    top: -8.5px;
    left: ${(props) => props.coord - 4.5}px;
  }

  &:active {
    width: 10px;
    height: 10px;
    top: -4px;
    left: ${(props) => props.coord}px;
    box-shadow: 0 3px 7px 0 rgba(0, 0, 0, 0.24);
  }
`;

export const StartCoord = CoordButton;
export const EndCoord = CoordButton;

export const SliderCollider = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "width" && prop !== "start",
})<{ width: number; start: number }>`
  height: 2px;
  position: absolute;
  top: 0px;
  left: ${(props) => props.start}px;
  width: ${(props) => props.width}px;
  background: var(--basic-blue-light);
`;
