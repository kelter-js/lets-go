import styled from "styled-components";

import { device } from "../../../../helpers";

export const Container = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isLastOne" && prop !== "isFirst",
})<{ isLastOne: boolean; isFirst: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;

  & .textarea {
    width: 220px;
    height: 220px;
  }

  & textarea {
    height: 100%;
    resize: none;
    border: 1px solid var(--grey-border);
    border-radius: 4px;
  }

  & textarea:hover {
    border: 1px solid var(--field-border-hover);
  }

  & textarea:active,
  & textarea:focus {
    border: 1px solid var(--basic-blue);
  }

  &::before {
    content: "";
    display: ${({ isLastOne }) => (isLastOne ? "none" : "block")};
    position: absolute;
    top: 8px;
    left: -14px;
    width: 2px;
    height: 287px;
    background-color: var(--basic-blue-light);
  }

  @media ${device.tablet} {
    & .textarea {
      height: 142px;
    }

    & textarea {
      padding: 18px 19px;
    }

    &::before {
      left: unset;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 30px;

    padding-right: 30px;

    & .textarea {
      width: 100%;
    }

    &::before {
      top: 31px;
      right: 6px;
      width: 2px;
      height: 248px;
    }
  }

  @media ${device.desktop} {
    gap: 37px;

    padding-right: 113px;

    & .textarea {
      width: 81.5%;
    }

    &::before {
      top: 30px;
      right: 223px;
      width: 2px;
      height: ${({ isFirst }) => (isFirst ? "261px" : "258px")};
    }
  }
`;

export const PlanTitleContainer = styled("div")`
  position: relative;
  display: flex;
  justify-content: space-between;
  padding-left: 11px;

  &::before {
    content: "";
    position: absolute;
    top: 6px;
    left: -3px;
    display: block;
    border-radius: 50%;
    width: 6px;
    height: 6px;
    background-color: var(--basic-blue-light);
  }

  &::after {
    content: "";
    display: block;
    position: absolute;
    top: 8px;
    left: -12px;
    width: 11px;
    height: 2px;
    background-color: var(--basic-blue-light);
  }

  & .title {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 18px;

    line-height: 18px;
    color: var(--basic-blue-light);
  }

  & .icon {
    width: 35px;
    height: 24px;
  }

  @media ${device.tablet} {
    align-items: center;
    padding-left: 0px;

    & .icon {
      width: 70px;
      height: 47px;
    }

    & .title {
      font-weight: 700;
      font-size: 30px;

      line-height: 30px;
    }

    &::after {
      display: none;
    }

    &::before {
      top: 18px;
      left: unset;
      height: 14px;
      width: 14px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    &::before {
      right: -30px;
    }
  }

  @media ${device.desktop} {
    & .title {
      margin-left: 0px;
    }

    &::before {
      right: 104px;
    }
  }
`;
