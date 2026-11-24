import styled from "styled-components";

import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;

  height: 458px;
`;

export const Content = styled("div")`
  position: absolute;
  top: -27px;
  left: 0px;
  height: 100%;
  width: 100%;

  padding: 28px 25px 59px 25px;
  border-top-left-radius: 35px;
  border-top-right-radius: 35px;
  background-color: var(--special-blue-light);

  & .title {
    margin-bottom: 29px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    text-align: start;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} {
    & .title {
      font-size: 36px;
      line-height: 36px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: -36px;
    height: 574px;
    padding: 57px 75px 76px 75px;

    & .title {
      margin-bottom: 48px;
    }
  }

  @media ${device.desktop} {
    height: 470px;
    padding: 54px 58px 121px 124px;

    & .title {
      margin-bottom: 49px;
    }
  }
`;

export const PlansContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 11px;
  }

  @media ${device.desktop} {
    gap: 15px;
  }
`;
