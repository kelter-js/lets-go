import styled from "styled-components";

import { device } from "../../../../helpers";

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  padding: 24px 23px 23px 23px;
  background-color: var(--white);
  border-radius: 10px;
  width: 100%;
  height: 154px;

  & .change {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 14px;

    line-height: 14px;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    text-align: start;
    color: var(--black);
    opacity: 0.3;
  }

  & .change:hover {
    opacity: 0.6;
  }

  & .change:active {
    opacity: 0.1;
  }

  & button {
    width: min-content;
  }

  @media ${device.tablet} {
    & .change {
      font-size: 20px;

      line-height: 20px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    height: 152px;
    padding: 0px;

    & .change {
      letter-spacing: 0.1em;
    }
  }

  @media ${device.desktop} {
    flex-direction: row;
    align-items: center;
    height: 97px;
    padding: 36px 42px 36px 43px;

    & .change {
      letter-spacing: 0.08em;
    }
  }
`;

export const Destination = styled("div")`
  display: flex;
  gap: 5px;
  margin-bottom: 20px;

  & .destination {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 16px;
    text-align: center;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} {
    margin-bottom: 0px;

    & .destination {
      font-size: 24px;

      line-height: 24px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    padding-left: 40px;
    padding-top: 40px;
    padding-right: 32px;
    justify-content: space-between;
    flex-direction: row-reverse;
  }

  @media ${device.desktop} {
    gap: 36px;
    margin-right: auto;
  }
`;

export const MainInfo = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: max-content;
  margin-bottom: 24px;

  & .info {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 14px;

    line-height: 14px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-align: start;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} {
    margin-bottom: 0px;

    & .info {
      font-size: 20px;
      line-height: 20px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    height: 35px;
    flex-direction: row;
    justify-content: space-between;
    width: 100%;
    padding-left: 40px;
    padding-bottom: 15px;
    padding-right: 40px;

    & .info {
      letter-spacing: 0.06em;
    }
  }

  @media ${device.desktop} {
    flex-direction: row;
    min-width: 352px;
    margin-right: 116px;

    & .info-follower {
      margin-right: auto;
    }

    & .info {
      letter-spacing: 0.1em;
    }
  }
`;

export const Divider = styled("div")`
  width: 100%;
  min-height: 1px;
  background-color: var(--grey-border);
  margin-bottom: 18px;
  margin-top: 34px;
  opacity: 0.3;
`;
