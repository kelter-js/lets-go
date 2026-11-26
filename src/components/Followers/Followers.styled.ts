import styled from "styled-components";

import { device } from "../../helpers";

export { ButtonExpand } from "../common/index.styled";

export const Container = styled("div")`
  position: relative;
  top: -143px;
  left: 0;
  height: 1347px;
  width: 100%;
  padding: 0 25px;
  padding-top: 68px;
  background-color: var(--sub-brand-color);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 3;

  &::before {
    content: "";
    display: block;
    height: 34px;
    width: 100%;
    position: absolute;
    top: -34px;
    left: 0;
    background-color: var(--sub-brand-color);
    z-index: -1;
  }

  &::after {
    content: "";
    display: block;
    height: 132px;
    width: 113px;
    position: absolute;
    top: 34px;
    left: 0;
    background-color: var(--dark-blue);
    z-index: 0;
    border-top-right-radius: 30px;
    border-bottom-right-radius: 30px;
  }

  & .follower-placeholder-first {
    position: absolute;
    top: 35px;
    left: 152px;
    height: 143px;
    width: 143px;
    border-radius: 11px;
  }

  & .follower-placeholder-second {
    position: absolute;
    top: 330px;
    left: 0;
    height: 71px;
    width: 64px;
    border-top-right-radius: 11px;
    border-bottom-right-radius: 11px;
  }

  & .expand-btn-followers {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 18px;

    line-height: 18px;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} {
    &::after {
      height: 212px;
      width: 212px;
      border-radius: 30px;
    }

    & .follower-placeholder-first {
      right: unset;
    }

    & .follower-placeholder-second {
      height: 285px;
      width: 285px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 63px;
    height: 1104px;
    padding-top: 0px;

    &::after {
      top: 71px;
      left: 40px;
    }

    & .follower-placeholder-second {
      top: 80px;
      left: unset;
      right: 74px;
    }

    & .follower-placeholder-first {
      top: 426px;
      left: 40px;
    }
  }

  @media ${device.desktop} {
    top: -31px;
    display: flex;
    justify-content: space-between;
    height: 748px;
    padding: 130px 60px 134px 129px;

    &::after {
      top: 70px;
      left: 60px;
    }

    & .follower-placeholder-second {
      top: 386px;
      left: 190px;
    }

    & .follower-placeholder-first {
      top: 134px;
      left: 38%;
    }
  }
`;

export const FollowersContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-bottom: 20px;

  @media ${device.tablet} {
    flex-direction: row;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 50px;
    justify-content: center;
    margin-bottom: 81px;
  }

  @media ${device.desktop} {
    gap: 60px;
    height: 483px;
    margin-bottom: 0px;
  }
`;

export const DescriptionContainer = styled("div")`
  @media ${device.desktop} {
    display: flex;
    flex-direction: column;
    gap: 85px;

    & > button {
      z-index: 9;
    }

    & .expand-btn-followers {
      font-weight: 700;
      font-size: 24px;

      line-height: 24px;
      color: var(--basic-blue-light);
    }
  }
`;
