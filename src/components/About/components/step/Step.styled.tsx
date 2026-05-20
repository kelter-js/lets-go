import styled from "styled-components";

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
`;
