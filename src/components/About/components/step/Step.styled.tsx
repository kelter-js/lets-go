import styled from "styled-components";
import { device } from "../../../../helpers";

export const StepContainer = styled("div").withConfig({
  shouldForwardProp: (prop) =>
    prop !== "color" && prop !== "number" && prop !== "isLast",
})<{ color: string; isLast: boolean; number: number }>`
  position: relative;
  top: ${(props) =>
    props.number === 1 ? "0px" : (props.number - 1) * -25 + "px"};
  z-index: ${(props) => props.number};
  background-color: ${(props) => props.color};
  border-radius: 15px;
  width: 280px;
  height: ${(props) => (props.isLast ? "80px" : "105px")};
  margin: 0 auto;
  padding: ${(props) =>
    props.isLast ? "22px 21px 24px 24px" : "22px 21px 49px 24px"};
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  & .step-text {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 18px;
    text-align: left;
    width: 143px;

    line-height: 18px;
    color: var(--basic-blue);
  }

  & .step-number {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 18px;

    line-height: 18px;
    color: var(--white);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 0px;
    height: 140px;
    width: ${({ number }) => (number % 2 !== 0 ? "53px" : "50%")};
    min-width: ${({ number }) => (number % 2 !== 0 ? "365px" : "344px")};
    margin: 0px;
    flex-direction: column;
    gap: 9px;
    justify-content: initial;

    left: ${({ number }) => (number % 2 !== 0 ? "0px" : "-25px")};
    border-bottom-left-radius: ${({ number }) =>
      number <= 2 ? "0px" : "15px"};
    border-bottom-right-radius: ${({ number }) =>
      number <= 2 ? "0px" : "15px"};
    border-top-left-radius: ${({ number }) => (number > 2 ? "0px" : "15px")};
    border-top-right-radius: ${({ number }) => (number > 2 ? "0px" : "15px")};

    & .step-text {
      font-family: var(--font-family);
      font-weight: 700;
      font-size: 24px;

      line-height: 24px;
      color: var(--basic-blue);
      width: auto;
    }

    & .step-number {
      font-family: var(--font-family);
      font-weight: 700;
      font-size: 30px;

      line-height: 30px;
    }
  }

  @media ${device.desktop} {
    top: 0px;
    left: ${(props) =>
      props.number === 1 ? "0px" : (props.number - 1) * -30 + "px"};
    height: 107px;
    min-width: ${({ number }) =>
      number === 1 ? "345px" : number === 4 ? "315px" : "375px"};
    margin: 0px;
    padding: 29px 64px 30px 34px;

    & .step-text {
      width: 191px;
      font-size: 24px;

      line-height: 24px;
      color: var(--basic-blue);
    }

    & .step-number {
      font-size: 24px;

      line-height: 24px;
    }
  }
`;
