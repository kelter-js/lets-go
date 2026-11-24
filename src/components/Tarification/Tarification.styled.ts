import styled from "styled-components";

import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;
  top: -196px;
  left: 0px;
  display: flex;
  flex-direction: column;
  height: 503px;
  padding: 90px 25px 38px 49px;
  background-color: var(--sub-grey-bg);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 2;

  & .show-tariffs {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 16px;
    color: var(--darkest-blue);
  }

  & .show-tariffs-btn {
    position: relative;
    cursor: pointer;
    text-align: left;
    z-index: 9999999;
  }

  @media ${device.tablet} {
    background-color: var(--second-main-color);

    & .show-tariffs-btn {
      display: flex;
      gap: 21px;
      align-items: center;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 29px;
    padding-top: 108px;
    height: 589px;
  }

  @media ${device.desktop} {
    top: -62px;
    padding: 138px 184px 165px 70px;
    height: 734px;

    & .show-tariffs-btn {
      height: 68px;
      margin-top: 30px;
    }

    & .show-tariffs-btn:hover {
      opacity: 0.7;
    }

    & .show-tariffs-btn:active {
      opacity: 0.3;
    }

    & .show-tariffs {
      font-size: 20px;
      line-height: 20px;
    }

    & .rates {
      position: absolute;
      top: 267px;
      right: 133px;
      bottom: unset;
      width: 198px;
      height: 198px;
    }

    &::before {
      content: "";
      position: absolute;
      top: 215px;
      right: 244px;
      display: block;
      height: 300px;
      width: 446px;
      border-radius: 20px;
      background-color: var(--special-light-grey);
    }
  }
`;

export const ProfileData = styled("div")`
  display: flex;
  align-items: center;
  gap: 38px;
  margin-bottom: 31px;

  & .profile-data {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--special-orange);
  }

  @media ${device.tablet} {
    & .profile-data {
      font-size: 45px;
      line-height: 45px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-bottom: 71px;
  }

  @media ${device.desktop} {
    margin-bottom: 83px;
  }
`;

export const TarificationTermsContainer = styled("div")`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 100%;
  margin-bottom: 31px;

  @media ${device.tablet} {
    gap: 0px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 94%;
    margin-bottom: 33px;

    &::before {
      content: "";
      position: absolute;
      top: -41px;
      right: -36px;
      height: 285px;
      width: 198px;
      border-radius: 20px;
      background-color: var(--special-light-grey);
    }

    & .rates {
      position: absolute;
      right: 8px;
      bottom: -117px;
      width: 100px;
      height: 100px;
    }
  }

  @media ${device.desktop} {
    width: 76.4%;
    margin-bottom: 0px;
  }
`;

export const ModalContainer = styled("div")`
  position: absolute;
  top: 129px;
  left: 50%;
  display: flex;
  align-items: center;
  flex-direction: column;
  height: 526px;
  width: 750px;
  padding-top: 54px;
  background-color: var(--white);
  box-shadow: 0 4px 22px 0 rgba(29, 46, 91, 0.18);
  border-radius: 30px;
  transform: translate(-50%, 0);
  z-index: 9999999;

  & .modal-title {
    margin-bottom: 46px;
    font-family: "Blogger Sans", sans-serif;
    font-weight: 700;
    font-size: 45px;

    line-height: 45px;
    color: var(--special-orange);
  }

  & .close-modal-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 108px;
    width: 100%;
    background-color: var(--modal-button);
    border-bottom-left-radius: 30px;
    border-bottom-right-radius: 30px;

    & > span {
      font-family: "Blogger Sans", sans-serif;
      font-weight: 700;
      font-size: 24px;

      line-height: 26px;
      color: var(--basic-blue-light);
    }
  }

  & .close-modal-btn:hover {
    background-color: var(--second-main-color);
  }

  & .close-modal-btn:active {
    background-color: var(--second-main-color);

    & > span {
      opacity: 0.3;
    }
  }
`;

export const ServiceListContainer = styled("div")`
  display: flex;
  flex-direction: column;
  width: 630px;
  margin-bottom: 53px;
`;

export const ServiceItem = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isLast",
})<{ isLast?: boolean }>`
  display: flex;
  justify-content: space-between;
  padding-top: 12px;
  padding-bottom: 15px;
  border-bottom: ${({ isLast }) =>
    isLast ? "1px solid rgba(0, 0, 0, 0.05)" : "none"};
  border-top: 1px solid rgba(0, 0, 0, 0.05);

  & .modal-point-description {
    font-family: "Blogger Sans", sans-serif;
    font-weight: 300;
    font-size: 22px;

    line-height: 28px;
    color: var(--special-grey);
  }
`;
