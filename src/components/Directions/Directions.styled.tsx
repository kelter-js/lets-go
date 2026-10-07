import styled from "styled-components";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;
  top: -143px;
  height: 1022px;
  width: 100vw;
  display: flex;
  flex-direction: column;
  padding: 0 25px;
  padding-top: 101px;
  background-color: var(--second-main-color);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 4;

  & .expand-btn-directions {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 18px;

    line-height: 18px;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    position: relative;
    top: -8px;
    height: 1120px;
    padding-top: 146px;

    & .static-bg-directions {
      position: absolute;
      top: 147px;
      right: 40px;
      z-index: -1;
    }
  }

  @media ${device.desktop} {
    position: relative;
    top: -32px;
    height: auto;
    width: 100%;
    flex-direction: row-reverse;
    justify-content: space-between;
    padding: 161px 200px 138px 130px;

    & .static-bg-directions {
      position: absolute;
      top: 88px;
      right: 60px;
      z-index: -1;
    }

    & .expand-btn-directions {
      font-size: 24px;

      line-height: 24px;
    }
  }
`;

export const Label = styled("div")`
  display: flex;
  flex-direction: column;
  width: 216px;
  gap: 19px;
  margin-left: 24px;
  margin-bottom: 60px;

  & .directions-title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--special-orange);
  }

  & .directions-text {
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 22px;
    color: var(--special-grey);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 57px;
    width: auto;
    margin-left: 50px;
    margin-bottom: 104px;

    & .directions-title {
      font-size: 45px;
      line-height: 45px;
    }

    & .directions-text {
      font-size: 28px;
      line-height: 33px;
      width: 378px;
    }
  }

  @media ${device.desktop} {
    gap: 0px;
    width: auto;
    margin-left: 0px;
    margin-bottom: 0px;

    & .directions-title {
      font-size: 45px;
      line-height: 45px;
      margin-bottom: 58px;
    }

    & .directions-text {
      margin-bottom: 98px;
      width: 378px;
      font-size: 28px;
      line-height: 33px;
    }
  }
`;

export const CardsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 11px;
  margin-bottom: 27px;

  @media ${device.tablet} and ${device.maxTablet} {
    position: relative;
    margin-left: 35px;

    &::before {
      content: "";
      position: absolute;
      top: -38px;
      left: -36px;
      display: block;
      height: 141px;
      width: 141px;
      border-radius: 20px;
      background-color: var(--special-light-grey);
    }
  }

  @media ${device.desktop} {
    position: relative;
    gap: 10px;
    margin-left: 71px;
    margin-bottom: 0px;

    &::before {
      content: "";
      position: absolute;
      top: -71px;
      left: -70px;
      display: block;
      height: 140px;
      width: 140px;
      border-radius: 20px;
      background-color: var(--special-light-grey);
    }
  }
`;
