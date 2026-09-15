import styled from "styled-components";
import { device } from "../../../../helpers";

export const Container = styled("div")`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 217px;
  margin-bottom: 54px;
  padding-left: 24px;
  z-index: 1;

  & .title-header {
    margin-bottom: 19px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--special-orange);
  }

  & .title-description {
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 22px;
    color: var(--white);
    margin-bottom: 25px;
  }

  & .title-resume {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 22px;
    color: var(--white);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 460px;
    margin-bottom: 59px;
    padding-left: 33px;

    & .title-header {
      font-size: 45px;

      line-height: 45px;
      margin-bottom: 55px;
    }

    & .title-description {
      font-size: 28px;

      line-height: 34px;
      margin-bottom: 39px;
    }

    & .title-resume {
      font-size: 21px;
      line-height: 24px;
    }
  }

  @media ${device.desktop} {
    width: 449px;
    margin-bottom: 0px;
    padding-left: 0px;

    & .title-header {
      font-size: 45px;

      line-height: 45px;
      margin-bottom: 55px;
    }

    & .title-description {
      font-size: 28px;

      line-height: 33px;
      margin-bottom: 42px;
    }

    & .title-resume {
      font-size: 21px;
      line-height: 24px;
    }
  }
`;
