import styled from "styled-components";

export const CardContainer = styled("div")`
  position: relative;
  height: 188px;
  width: 100%;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;

  & img {
    display: block;
  }
`;

export const CardInfo = styled("div")`
  position: absolute;
  left: 0;
  top: 99px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  height: 89px;
  width: 100%;
  padding: 26px 24px 24px 24px;
  background: var(--white);
  border-radius: 10px;

  & > img {
    position: absolute;
    top: -13px;
    left: 25px;
    height: 24px;
    width: 35px;
  }
`;

export const TitleContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 2px;

  & .direction-title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 21px;

    line-height: 21px;
    color: #000;
  }

  & .direction-description {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;

    line-height: 18px;
    color: var(--special-grey);
    opacity: 0.3;
  }
`;

export const ViewsCounter = styled("div")`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 5px;

  & .counter {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;

    line-height: 20px;
    color: var(--basic-blue);
    opacity: 0.3;
  }

  & img {
    width: 14px;
    height: 14px;
  }
`;
