import styled from "styled-components";
import type { TransportTypes } from "./types";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;
  background-color: var(--white);
  border-radius: 15px;

  & .user-badge {
    position: absolute;
    top: 17px;
    left: 17px;
  }

  & > img {
    border-top-right-radius: 15px;
    border-top-left-radius: 15px;
  }

  & .tags {
    display: block;
    margin-bottom: 14px;
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;

    line-height: 18px;
    text-align: center;
    color: var(--special-grey);
    text-align: center;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 285px;

    & > img {
      width: 100%;
    }

    & .tags {
      font-size: 20px;
      line-height: 23px;
    }
  }

  @media ${device.desktop} {
    height: 483px;
    width: 285px;

    & > img {
      width: 100%;
    }

    & .tags {
      font-size: 20px;
      line-height: 23px;
      margin-bottom: 24px;
    }
  }
`;

export const TransportsContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "transportTypes",
})<{ transportTypes: TransportTypes }>`
  display: flex;
  gap: 10px;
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
    width: 25px;
    height: 25px;
  }
`;

export const DescriptionBlock = styled("div")`
  position: relative;
  padding: 27px 36px 20px 46px;
  border-bottom-right-radius: 15px;
  border-bottom-left-radius: 15px;
  background: var(--white);

  @media ${device.tablet} and ${device.maxTablet} {
    padding: 31px 31px 27px 31px;
  }

  @media ${device.desktop} {
    padding: 31px 31px 27px 31px;
  }
`;

export const FlagsContainer = styled("div")`
  position: absolute;
  top: -11px;
  left: 50%;
  transform: translate(-50%, 0);
  display: flex;
  gap: 20px;
`;

export const Status = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "status",
})<{ status: string }>`
  position: relative;
  margin-left: 7px;
  margin-bottom: 15px;
  padding-left: 16px;

  & .follower-name {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 21px;

    line-height: 21px;
    text-align: center;
    color: var(--basic-blue-light);
  }

  &::before {
    content: "";
    display: block;
    position: absolute;
    top: 7.5px;
    left: 0;
    border-radius: 50%;
    width: 6px;
    height: 6px;
    background-color: ${({ status }) =>
      status === "online" ? "var(--status-online)" : "var(--status-offline)"};
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-left: 20px;
    margin-bottom: 23px;
    padding-left: 22px;
  }

  @media ${device.desktop} {
    display: flex;
    justify-content: center;
    margin-left: 0px;
    margin-bottom: 23px;
    padding-left: 14px;

    &::before {
      display: none;
    }

    & .follower-name {
      position: relative;

      &::before {
        content: "";
        display: block;
        position: absolute;
        top: 7.5px;
        left: -14px;
        border-radius: 50%;
        width: 6px;
        height: 6px;
        background-color: ${({ status }) =>
          status === "online"
            ? "var(--status-online)"
            : "var(--status-offline)"};
      }
    }
  }
`;
