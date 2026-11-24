import styled from "styled-components";

import { device } from "../../helpers";

export { ButtonExpand } from "../common/index.styled";

export const Container = styled("div")`
  position: relative;
  top: -260px;
  left: 0px;
  display: flex;
  flex-direction: column;
  height: 238px;
  padding: 63px 25px 35px 25px;
  background-color: var(--basic-yellow);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 0;

  & .route-continue-btn {
    display: flex;
    align-items: center;
    padding: 22px 0px 25px 22px;
    background: transparent;
    border: 3px solid var(--sub-brand-color);
    border-radius: 10px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 18px;

    line-height: 18px;
    color: var(--basic-blue-light);
  }

  & .route-continue-btn:hover {
    background-color: var(--sub-brand-color);
    color: var(--white);

    &::before {
      border-left: 10px solid var(--white);
    }
  }

  & .route-continue-btn:active {
    background-color: var(--sub-brand-color);
    color: var(--white-active-alternative);

    &::before {
      border-left: 10px solid var(--white-active-alternative);
    }
  }

  & .route-continue-btn::before {
    top: 20px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 67px;
    height: 321px;
    padding: 86px 75px 84px 75px;

    & .route-continue-btn::before {
      top: 25px;
      font-size: 24px;

      line-height: 24px;
    }
  }

  @media ${device.desktop} {
    top: -122px;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    height: 230px;
    padding: 84px 135px 56px 283px;

    & .route-continue-btn {
      width: 324px;
      font-size: 24px;

      line-height: 24px;
    }

    & .route-continue-btn::before {
      top: 32px;
    }
  }
`;

export const ContactItem = styled("div")`
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 32px;

  & .route-info {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 18px;
    text-transform: uppercase;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} {
    & .route-info {
      font-size: 28px;
      line-height: 28px;
    }
  }

  @media ${device.desktop} {
    gap: 31px;
    margin-bottom: 0px;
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

  @media ${device.desktop} {
    height: 90px;
    width: 90px;

    & > img {
      height: 42px;
      width: 42px;
    }
  }
`;
