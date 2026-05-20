import styled from "styled-components";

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
`;
