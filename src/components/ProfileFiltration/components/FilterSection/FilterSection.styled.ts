import styled from "styled-components";

import { device } from "../../../../helpers";

export const Container = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isOpen",
})<{ isOpen: boolean }>`
  display: flex;
  flex-direction: column;
  padding-top: 12px;
  border-top: 1px solid var(--secondary-orange);
  margin-bottom: 14px;

  & .open-filter-field-btn {
    width: 25px;
    height: 25px;
    background-repeat: no-repeat;
    background-position: center;
    background-image: ${({ isOpen }) =>
      isOpen
        ? `url("data:image/svg+xml,%3Csvg width='9' height='5' viewBox='0 0 9 5' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4.33008 0L8.66021 4.5H-4.91142e-05L4.33008 0Z' fill='%23192144' /%3E%3C/svg%3E")`
        : `url("data:image/svg+xml,%3Csvg width='9' height='5' viewBox='0 0 9 5' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4.33008 4.5L-4.95911e-05 0L8.66021 0L4.33008 4.5Z' fill='%23192144' /%3E%3C/svg%3E")`};
  }

  & .filter-section-title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 18px;
    text-transform: uppercase;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} {
    padding-top: 0px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    flex-direction: row;
    border-top: none;
    margin-bottom: 25px;

    & .open-filter-field-btn {
      background: none;
    }

    & .filter-section-title {
      margin-right: 18px;
      width: 104px;
    }
  }

  @media ${device.desktop} {
    border: none;

    & .filter-section-title {
      line-height: 22px;
      font-size: 20px;
    }
  }
`;

export const ControlsContainer = styled("div")`
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:hover {
    opacity: 0.6;
  }

  &:active {
    opacity: 0.3;
  }
`;
