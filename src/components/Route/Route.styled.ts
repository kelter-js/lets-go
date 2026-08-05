import styled from "styled-components";
import { device } from "../../helpers";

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

  @media ${device.tablet} and ${device.maxTablet} {
    & .route-info {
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
`;
