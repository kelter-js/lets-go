import styled from "styled-components";
import type { TransportTypes } from "../FollowerCard/types";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;

  background-color: var(--second-main-color);

  & .header-text {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 36px;
    line-height: 100%;
    color: var(--white);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    & .header-text {
      font-size: 60px;
      line-height: 60px;
    }
  }

  @media ${device.desktop} {
    & .header-text {
      margin-top: 124px;
      margin-left: 99px;
      font-size: 60px;
      line-height: 60px;
    }
  }
`;

export const PatternContainer = styled("div")`
  position: relative;
  min-height: 49px;
`;

export const ProfilePattern = styled("div")`
  position: absolute;
  width: 100%;
  height: 49px;
  padding-left: 25px;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  background-color: var(--brand-color);
  z-index: 1;

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    display: block;
    background-color: var(--special-orange);
    border-radius: 4px;
    height: 5px;
    width: 67%;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    height: 185px;
    padding-top: 59px;
    padding-left: 75px;
    border-bottom-left-radius: 45px;
    border-bottom-right-radius: 45px;

    &::after {
      bottom: -4px;
      height: 8px;
      width: 47%;
    }
  }

  @media ${device.desktop} {
    height: 252px;
    background-color: var(--sub-brand-color);

    &::after {
      left: 126px;
      bottom: -4px;

      height: 8px;
      width: 24.8%;
    }
  }
`;

export const YellowPattern = styled("div")`
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 20px;
  background-color: var(--basic-yellow);
  z-index: 0;
`;

export const ProfileContainer = styled("div")`
  display: flex;
  padding: 0 25px;
  flex-direction: column;
  margin-top: 24px;

  & .change-photo-btn {
    background-color: var(--special-blue-light);
    border-radius: 20px;
    height: 40px;
    width: 100%;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    margin-bottom: 33px;

    line-height: 90%;
    text-transform: uppercase;
    text-align: center;
    color: var(--basic-blue);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin: 0 50px;
    margin-top: 202px;
    padding-bottom: 90.5px;

    & .change-photo-btn {
      height: 60px;
      margin-bottom: 52px;
      border-radius: 10px;
    }
  }

  @media ${device.desktop} {
    padding-bottom: 92.5px;

    & .change-photo-btn {
      position: absolute;
      top: 253px;
      right: 155px;
      height: 47px;
      width: 190px;
      border-radius: 0px;
      border-bottom-left-radius: 20px;
      border-bottom-right-radius: 20px;
      z-index: 9999;
    }
  }
`;

export const DesktopMainProfileDataContainer = styled("div")`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 252px;
  margin-right: 35px;
  margin-left: 99px;
`;

export const ProfileStatus = styled("div")`
  display: flex;
  gap: 35px;
  margin: 0 auto;
  margin-bottom: 18px;

  & .profile-picture {
    border-radius: 50%;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin: 0px;
    gap: 0px;
    justify-content: space-between;

    align-items: center;
    margin-bottom: 40px;

    & .profile-picture {
      border-radius: 7px;
    }
  }

  @media ${device.desktop} {
    position: absolute;
    top: 62px;
    right: 155px;
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 44px;

    & .profile-picture {
    display: block;
      height: 190px;
      width: 190px;
      border-radius: 0px;
    }

    & .level, & .level-desc {
      color:var(--white);
    }

    & .profile-badge::before {
      width: 50px;
      background-color: var(--white);
    }
`;

export const EntityList = styled("div")`
  position: relative;
  z-index: 1;
  width: 100%;
  border: 1px solid var(--grey-border);
  border-radius: 10px;
  padding: 28px 28px 27px 25px;

  & .tags {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;

    line-height: 18px;
    color: var(--special-grey);
    opacity: 0.6;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    padding: 35.7px 40px 35.7px 40px;

    & .tags {
      font-size: 20px;

      line-height: 22px;
    }
  }

  @media ${device.desktop} {
    height: 94.5px;
    min-width: 732px;
    padding: 33px 39px 37px 39px;

    & .tags {
      font-size: 20px;

      line-height: 22px;
    }
  }
`;

export const EntityListTransport = styled(EntityList)`
  padding: 16px 0px;

  @media ${device.desktop} {
    height: 93.6px;
    min-width: 384px;
    padding: 23px 104px 25px 108px;
  }
`;

export const EntityContainer = styled("div")`
  position: relative;


  & .title {
    position: absolute;
    top: -11px;
    left: 50%;
    width: 70px;
    background-color: var(--second-main-color);
    transform: translate(-50%, 0);

    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height:18px
    text-transform: uppercase;
    text-align: center;
    color: var(--basic-blue-light);
    z-index: 3;
  }

   @media ${device.tablet} and ${device.maxTablet} {
    & .title {
      top:84px;
      font-weight: 500;
      font-size: 20px;

      line-height: 20px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--basic-blue-light);
    }
   }
  
  @media ${device.desktop} {

  & .title {
      top:83px;
      left:64px;
      width: 83px;
      font-weight: 500;
      font-size: 20px;

      line-height: 20px;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: var(--basic-blue-light);
    }
  } 
`;

export const EntityContainerTags = styled(EntityContainer)`
  & .title {
    width: 110px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 308px;

    & .title {
      top: 65px;
      width: 152px;
    }
  }

  @media ${device.desktop} {
    width: 384px;

    & .title {
      top: 80px;
      left: 50%;
      transform: translate(-50%, 0);
      width: 154px;
    }
  }
`;

export const TransportType = styled("div")`
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background-color: var(--white);
  width: 32px;
  height: 32px;

  @media ${device.tablet} and ${device.maxTablet} {
    width: 43px;
    height: 43px;
  }

  @media ${device.desktop} {
    width: 43px;
    height: 45px;
  }
`;

export const TransportTypesList = styled("div")`
  margin-top: 25px;
  margin-bottom: 61px;

  @media ${device.tablet} and ${device.maxTablet} {
    margin: 0;
  }

  @media ${device.desktop} {
    margin: 0;
  }
`;

export const TransportContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "transportTypes",
})<{ transportTypes: TransportTypes }>`
  display: flex;
  justify-content: center;

  & .Air {
    opacity: ${({ transportTypes }) => (transportTypes.Air ? "1" : "0.15")};
  }

  & .Bus {
    opacity: ${({ transportTypes }) => (transportTypes.Bus ? "1" : "0.15")};
  }

  & .Bicycle {
    opacity: ${({ transportTypes }) => (transportTypes.Bicycle ? "1" : "0.15")};
  }

  & .Run {
    opacity: ${({ transportTypes }) => (transportTypes.Run ? "1" : "0.15")};
  }

  & img {
    width: 17px;
    height: 17px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    & img {
      width: 23px;
      height: 22px;
    }
  }

  @media ${device.desktop} {
    & img {
      width: 23px;
      height: 22px;
    }
  }
`;
