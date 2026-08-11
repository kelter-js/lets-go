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
    margin-top: 202px;
  }
`;

export const ProfileStatus = styled("div")`
  display: flex;
  gap: 35px;
  margin: 0 auto;
  margin-bottom: 18px;

  & .profile-picture {
    border-radius: 50%;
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
`;

export const EntityListTransport = styled(EntityList)`
  padding: 16px 0px;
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
`;

export const EntityContainerTags = styled(EntityContainer)`
  & .title {
    width: 110px;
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
`;

export const TransportTypesList = styled("div")`
  margin-top: 25px;
  margin-bottom: 61px;
`;

export const TransportContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "transportTypes",
})<{ transportTypes: TransportTypes }>`
  display: flex;
  justify-content: center;
  & .air {
    opacity: ${({ transportTypes }) => (transportTypes.Air ? "1" : "0.15")};
  }

  & .bus {
    opacity: ${({ transportTypes }) => (transportTypes.Bus ? "1" : "0.15")};
  }

  & .bicycle {
    opacity: ${({ transportTypes }) => (transportTypes.Bicycle ? "1" : "0.15")};
  }

  & .run {
    opacity: ${({ transportTypes }) => (transportTypes.Run ? "1" : "0.15")};
  }

  & img {
    width: 17px;
    height: 17px;
  }
`;
