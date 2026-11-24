import styled from "styled-components";

import { device } from "../../helpers";

export const Container = styled("div")`
  height: 239px;
  width: 100%;
  padding-top: 37.4px;
  padding-right: 25px;
  padding-left: 25px;
  padding-bottom: 19px;
  z-index: 1;
  background-color: var(--white);
  border-top-left-radius: 35px;
  border-top-right-radius: 35px;

  @media ${device.tablet} {
    display: flex;
    align-items: center;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    height: 140px;
    padding: 46px 40px 32px 38px;

    & > img {
      height: 42px;
      width: 164px;
    }
  }

  @media ${device.desktop} {
    height: 152px;

    & > img {
      height: 55px;
      width: 200px;
    }
  }
`;

export const SocialsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  margin: 0 auto;

  & > img {
    height: 15px;
    width: 96px;
  }
`;

export const SocialItem = styled("div")`
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  width: 45px;
  height: 45px;
  cursor: pointer;
  background-color: var(--basic-yellow);

  &:hover {
    background-color: var(--special-yellow-dark);
  }

  &:active {
    background-color: var(--special-yellow-dark);
    opacity: 0.3;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    height: 62px;
    width: 62px;

    & > img {
      width: 28px;
      height: 22px;
    }
  }
`;

export const SocialItemsContainer = styled("div")`
  display: flex;
`;

export const Divider = styled("div")`
  height: 1px;
  width: 100%;
  margin-top: 37px;
  background-color: var(--basic-divider-color);
`;

export const CopyrightSection = styled("div")`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;
  cursor: pointer;

  & .developed-by {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;
    line-height: 100%;
    color: var(--special-grey);
  }

  &:hover {
    opacity: 0.6;
  }

  &:active {
    opacity: 0.3;
  }

  @media ${device.tablet} {
    margin-top: 0px;

    & .developed-by {
      font-size: 20px;
      line-height: 20px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 23px;
  }

  @media ${device.desktop} {
    gap: 24px;
  }
`;
