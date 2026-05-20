import styled from "styled-components";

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
`;
