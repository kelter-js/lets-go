import styled from "styled-components";
import { device } from "../../../../helpers";

export const Term = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isLast",
})<{ isLast: boolean }>`
  position: relative;
  display: flex;
  gap: 10.25px;

  padding-bottom: ${({ isLast }) => (isLast ? "15px" : 0)};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    width: 84%;
    background-color: var(--term-border);
  }

  &::after {
    content: "";
    display: ${({ isLast }) => (isLast ? "block" : "none")};
    position: absolute;
    bottom: 0;
    left: 0;
    height: 1px;
    width: 84%;
    background-color: var(--term-border);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 24px;
    flex-direction: row-reverse;
    padding-bottom: 0px;

    &::before {
      left: 92px;
    }

    &::after {
      left: 92px;
    }
  }

  @media ${device.desktop} {
    height: 68px;
    padding-bottom: 0px;

    &::before {
      left: 92px;
      width: calc(100% - 92px);
    }

    &::after {
      left: 92px;
      width: calc(100% - 92px);
    }
  }
`;

export const Counter = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "color",
})<{ color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  width: 42px;
  border-radius: 50%;
  margin-top: 3px;
  background-color: ${({ color }) => color};

  font-family: var(--font-family);
  font-weight: 400;
  font-size: 16px;

  line-height: 16px;
  color: var(--white);

  @media ${device.tablet} and ${device.maxTablet} {
    margin-top: 0px;
    flex-shrink: 0;
    width: 68px;
    height: 68px;
  }

  @media ${device.desktop} {
    position: absolute;
    top: 0px;
    left: 0px;

    margin-top: 0px;
    flex-shrink: 0;
    width: 68px;
    height: 68px;
  }
`;

export const DescriptionContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  margin-top: 13px;

  & .term-text {
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 16px;
    color: var(--special-grey);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-top: 0px;

    & .term-text {
      font-size: 28px;
      line-height: 28px;
    }
  }

  @media ${device.desktop} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-top: 0px;
    padding-left: 92px;

    & .term-text {
      font-size: 28px;
      line-height: 28px;
    }
  }
`;
