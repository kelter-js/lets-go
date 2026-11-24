import styled from "styled-components";

import { device } from "../../helpers";

export const StaticBackground = styled("img")`
  position: absolute;
  top: 0px;
  left: 0px;
  z-index: 0;

  width: 100%;

  @media ${device.tablet} and ${device.maxTablet} {
    top: 221px;
    left: -40px;
    width: 100vw;
  }

  @media ${device.desktop} {
    top: -98px;
  }
`;

export const Container = styled("div")`
  background-color: var(--icon-bg);
  text-align: center;
  margin: 0 40px;
  margin-bottom: 113px;

  & .promo-image {
    position: relative;
    margin-top: 10px;
    margin-left: 80px;
    z-index: 1;

    @media ${device.tablet} and ${device.maxTablet} {
      margin-top: 32px;
      margin-left: auto;
      margin-right: 71px;
    }

    @media ${device.desktop} {
      position: absolute;
      top: 12px;
      right: 28.2%;
      margin: 0px;
      z-index: 8;
    }
  }

  @media ${device.tablet} {
    position: relative;
    border-bottom-left-radius: 35px;
    border-bottom-right-radius: 35px;
  }

  @media ${device.desktop} {
    background-color: var(--sub-brand-color);
    margin: 0px;
    padding: 0 60px;
    padding-top: 11px;
    z-index: 20;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    height: 1695px;
    background-color: var(--main-color);
    margin-bottom: 0px;

    z-index: 999;

    &::before {
      content: "";
      display: block;
      width: 100vw;
      height: 100%;
      position: absolute;
      top: 65px;
      left: -40px;
      background-color: var(--main-color);
      border-bottom-left-radius: 65px;
      border-bottom-right-radius: 65px;
    }
  }

  & .title {
    position: relative;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 36px;
    line-height: 40px;

    color: var(--white);
    z-index: 1;

    @media ${device.tablet} {
      font-size: 60px;
      line-height: 70px;
    }

    @media ${device.tablet} and ${device.maxTablet} {
      text-align: center;
    }

    @media ${device.desktop} {
      display: block;
      width: 418px;
      margin-top: 99px;
      margin-left: 67px;
      text-align: start;
    }
  }
`;

export const Promo = styled("div")`
  position: relative;
  z-index: 0;
  background-color: var(--icon-bg);
  width: 100%;
  height: 285px;
  padding-top: 48px;
  padding-left: 50px;

  @media ${device.tablet} {
    position: absolute;
    padding: 0;
    background-color: unset;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 297px;
    left: 72px;
    width: calc(100% - 72px);
  }

  @media ${device.desktop} {
    top: 122px;
    left: unset;
    right: 83px;
    width: 264px;
  }
`;

export const IconContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "color",
})<{ color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  border-radius: 50%;
  background-color: ${({ color }) => color};
  cursor: pointer;

  & .call {
    width: 16px;
    height: 16px;
  }
  & .message {
    width: 16px;
    height: 13px;
  }
`;

export const ContactSection = styled("div")`
  position: absolute;
  top: 457px;
  left: 0;
  display: flex;
  justify-content: center;
  z-index: 1;
  display: flex;
  margin: 0 auto;
  width: 100%;

  & .authorization-button {
    width: 190px;
    height: 40px;
    border-radius: 25px;
    font-weight: 700;
    font-size: 17px;
    line-height: 30px;
    margin-bottom: 51px;
  }
`;

export const AboutText = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 18px;

  width: 161px;

  & .annotation {
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 22px;
    color: var(--white);
    text-align: left;
  }

  & .author {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 22px;
    color: var(--white);
    text-align: left;
  }

  @media ${device.tablet} {
    gap: 45px;
    width: 264px;

    & .annotation {
      font-size: 28px;
    }

    & .author {
      font-size: 21px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    & .annotation {
      line-height: 33px;
    }

    & .author {
      line-height: 25px;
    }
  }

  @media ${device.desktop} {
    & .annotation {
      line-height: 32px;
    }

    & .author {
      line-height: 24px;
    }
  }
`;

export const Guide = styled("div")`
  position: relative;
  z-index: 5;
  background-color: var(--sub-brand-color);
  width: 100vw;
  left: -40px;
  height: 632px;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;

  @media ${device.tablet} {
    width: 100%;
    background-color: unset;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    left: unset;
  }

  @media ${device.desktop} {
    height: 584px;
    position: static;
  }
`;

export const StepsContainer = styled("div")`
  position: absolute;
  top: -80px;
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;

  @media ${device.tablet} and ${device.maxTablet} {
    top: 0px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  @media ${device.desktop} {
    top: 421px;
    left: 60px;
    width: calc(100% - 120px);
    flex-direction: row;
    z-index: 10;
  }
`;

export const ServiceDetails = styled("div")`
  position: absolute;
  top: 279px;
  left: 0px;
  width: calc(100% - 109px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-left: 49px;
  margin-right: 60px;
  padding-top: 33px;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -49px;
    width: 113px;
    height: 132px;
    background-color: var(--dark-blue);
    border-top-right-radius: 25px;
    border-bottom-right-radius: 25px;
    z-index: -2;
  }

  & .sub-promo {
    position: absolute;
    top: 0;
    left: -29px;
    z-index: -1;
  }

  & .promo-title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--special-orange);
  }

  & .promo-description {
    margin-top: 19px;
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 22px;
    color: var(--white);
    text-align: left;
  }

  & .promo-annotation {
    margin-top: 20px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 22px;
    color: var(--white);
    text-align: left;
  }

  @media ${device.tablet} {
    margin-right: 0px;

    &::before {
      height: 212px;
      border-radius: 20px;
    }

    & .service-details-btn {
      position: relative;
      height: 80px;
      padding-left: 33px;
      font-weight: 700;
      font-size: 24px;

      color: var(--basic-blue-light);
      border-radius: 20px;
      text-transform: initial;
      text-align: start;

      &::before {
        content: "";
        position: absolute;
        top: 33px;
        right: 36px;
        display: block;
        width: 14px;
        height: 14px;
        background-image: url("data:image/svg+xml,%3Csvg width='11' height='13' viewBox='0 0 11 13' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.1328 6.06213L-4.95911e-05 12.1243V-4.3869e-05L10.1328 6.06213Z' fill='%231D2E5B'/%3E%3C/svg%3E%0A");
        background-repeat: no-repeat;
        background-position: center;
      }
    }

    & .sub-promo {
      left: auto;
    }

    & .promo-title {
      font-size: 45px;
      line-height: 45px;
    }

    & .promo-description {
      font-size: 28px;
    }

    & .promo-annotation {
      font-size: 21px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 380px;
    margin-left: 34px;
    padding-top: 41px;

    & .service-details-btn {
      width: 276px;
      margin-top: 52px;
    }

    &::before {
      left: -33px;
      width: 89.6vw;
    }

    & .sub-promo {
      height: 548px;
      width: 376px;
      top: 48px;
      right: -19%;
    }

    & .promo-description {
      width: 308px;
      margin-top: 40px;
      line-height: 33px;
    }

    & .promo-annotation {
      margin-top: 31px;
      width: 265px;
      line-height: 25px;
    }
  }

  @media ${device.desktop} {
    position: relative;
    top: unset;
    left: unset;
    height: auto;
    margin-left: 70px;
    margin-top: 463px;
    padding-top: 0px;

    &::before {
      top: -62px;
      left: -70px;
      width: 212px;
    }

    & .promo-title {
      margin-bottom: 57px;
    }

    & .promo-description {
      width: 619px;
      margin-top: 0px;
      margin-bottom: 38px;
      line-height: 34px;
    }

    & .promo-annotation {
      width: 425px;
      margin-top: 0px;
      margin-bottom: 85px;
      line-height: 24px;
    }

    & .sub-promo {
      height: 630px;
      width: 665px;
      top: unset;
      bottom: -129px;
      right: 60px;
    }

    & .service-details-btn {
      width: 274px;
    }
  }
`;
