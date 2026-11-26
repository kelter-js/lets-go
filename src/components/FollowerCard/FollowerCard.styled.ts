import styled from "styled-components";

import type { TransportTypes } from "./types";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;
  background-color: var(--white);
  border-radius: 15px;

  &:hover {
    transform: scale(1.05);
  }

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
  }

  @media ${device.tablet} {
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

    & .tags {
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

  & .transport-air {
    opacity: ${({ transportTypes }) => (transportTypes.Air ? "1" : "0.15")};
  }

  & .transport-bus {
    opacity: ${({ transportTypes }) => (transportTypes.Bus ? "1" : "0.15")};
  }

  & .transport-bicycle {
    opacity: ${({ transportTypes }) => (transportTypes.Bicycle ? "1" : "0.15")};
  }

  & .transport-run {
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

  @media ${device.tablet} {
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

  z-index: 99999999;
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

  &:hover {
    opacity: 0.7;
  }

  &:active {
    opacity: 0.3;
  }

  @media ${device.tablet} {
    margin-bottom: 23px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-left: 20px;
    padding-left: 22px;
  }

  @media ${device.desktop} {
    display: flex;
    justify-content: center;
    margin-left: 0px;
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

export const IconContainer = styled("div")`
  position: relative;
  display: block;
  z-index: 9999999;
`;

export const TooltipContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => !prop.startsWith("$"),
})<{ $arrowLeft: number }>`
  position: fixed;
  z-index: 9999999999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px 25px;
  background-color: var(--tooltip-bg);
  border-radius: 4px;
  pointer-events: none;

  & > span {
    font-family: "Blogger Sans", sans-serif;
    font-weight: 400;
    font-size: 20px;
    line-height: 20px;
    text-align: center;
    color: var(--white);
    white-space: pre;
  }

  &::before {
    content: "";
    position: absolute;
    left: ${({ $arrowLeft }) => $arrowLeft}px;
    width: 16px;
    height: 10px;
    transform: translateX(-50%);
    background-image: url("data:image/svg+xml,%3Csvg width='14' height='8' viewBox='0 0 14 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M6.92821 0L13.8564 7.5H4.29153e-06L6.92821 0Z' fill='%23101D41'/%3E%3C/svg%3E%0A");
    top: -6px;
  }
`;
