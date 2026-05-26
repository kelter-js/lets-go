import styled from "styled-components";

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
    color: #000;
    opacity: 0.3;
  }

  & button {
    width: min-content;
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
`;
