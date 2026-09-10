import styled from "styled-components";
import { device } from "../../../../helpers";

export const CardContainer = styled("div")`
  position: relative;
  height: 188px;
  width: 100%;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;

  & img {
    display: block;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    display: flex;
    justify-content: space-between;
    height: 140px;
    width: 618px;

    & img {
      order: 2;
      width: 320px;
    }
  }

  @media ${device.desktop} {
    display: flex;
    justify-content: space-between;
    height: 140px;
    width: 559px;

    & img {
      order: 2;
      width: 295px;
    }
  }
`;

export const CardInfo = styled("div")`
  position: absolute;
  left: 0;
  top: 99px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  height: 89px;
  width: 100%;
  padding: 26px 24px 24px 24px;
  background: var(--white);
  border-radius: 10px;

  & > img {
    position: absolute;
    top: -13px;
    left: 25px;
    height: 24px;
    width: 35px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    position: static;
    height: 140px;
    border-radius: 0px;

    border-top-left-radius: 20px;
    border-bottom-left-radius: 20px;

    & .flag-direction {
      position: absolute;
      top: 17px;
      left: unset;
      right: 170px;
      width: 70px;
      height: 47px;
    }
  }

  @media ${device.desktop} {
    position: static;
    height: 140px;
    border-radius: 0px;
    border-top-left-radius: 20px;
    border-bottom-left-radius: 20px;
    padding: 24px 24px 23px 29px;

    & .flag-direction {
      position: absolute;
      top: 17px;
      left: unset;
      right: 150px;
      width: 70px;
      height: 47px;
    }
  }
`;

export const TitleContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 2px;

  & .direction-title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 21px;

    line-height: 21px;
    color: var(--black);
  }

  & .direction-description {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;

    line-height: 18px;
    color: var(--special-grey);
    opacity: 0.3;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    & .direction-title {
      font-size: 24px;

      line-height: 24px;
    }

    & .direction-description {
      font-size: 20px;

      line-height: 20px;
    }
  }

  @media ${device.desktop} {
    gap: 0px;
    & .direction-title {
      font-size: 24px;

      line-height: 24px;
      margin-bottom: 5px;
    }

    & .direction-description {
      font-size: 20px;

      line-height: 20px;
      margin-bottom: 20px;
    }
  }
`;

export const ViewsCounter = styled("div")`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 5px;

  & .counter {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;

    line-height: 20px;
    color: var(--basic-blue);
    opacity: 0.3;
  }

  & img {
    width: 14px;
    height: 14px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-top: 19px;
    gap: 11px;
    justify-content: flex-end;

    flex-direction: row-reverse;

    & .counter {
      font-size: 20px;
      line-height: 20px;
    }

    & img {
      order: 1;
    }
  }

  @media ${device.desktop} {
    gap: 11px;
    justify-content: flex-end;

    flex-direction: row-reverse;

    & .counter {
      font-size: 20px;
      line-height: 20px;
    }

    & img {
      order: 1;
      width: 18px;
      height: 20px;
    }
  }
`;
