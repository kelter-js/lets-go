import styled from "styled-components";

export const Container = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isLastOne",
})<{ isLastOne: boolean }>`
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

  &::before {
    content: "";
    display: ${({ isLastOne }) => (isLastOne ? "none" : "display")};
    position: absolute;
    top: 8px;
    left: -14px;
    width: 2px;
    height: 287px;
    background-color: var(--basic-blue-light);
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
`;
