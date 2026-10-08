import styled from "styled-components";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: absolute;
  bottom: 129px;
  left: 0px;
  height: 424px;
  width: 100%;
  z-index: -1;

  @media ${device.tablet} and ${device.maxTablet} {
    position: relative;
    height: 581px;
    bottom: -35px;
  }

  @media ${device.desktop} {
    position: relative;
    height: 581px;
    top: -150px;
    bottom: unset;
  }
`;

export const MapImageContainer = styled("div")`
  position: relative;

  @media ${device.tablet} and ${device.maxTablet} {
    position: absolute;
    height: 581px;
    bottom: -210px;
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    position: absolute;
    height: 581px;
    bottom: -210px;
  }
`;
