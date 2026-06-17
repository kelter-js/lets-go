import styled from "styled-components";

export const DateContainer = styled("div")`
  display: flex;
  padding-top: 12px;
  padding-bottom: 12px;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--bright-grey);
  border-bottom: 1px solid var(--bright-grey);
  width: 100%;

  & .date {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 20px;

    line-height: 20px;
    color: var(--basic-blue-light);
    white-space: pre;
  }

  & .backward {
    width: 15px;
    height: 21px;
    background-image: url("data:image/svg+xml,%3Csvg width='15' height='21' viewBox='0 0 15 21' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.3'%3E%3Cpath d='M11.8116 1.40061C11.713 1.28894 11.5958 1.20035 11.4668 1.1399C11.3378 1.07945 11.1994 1.04834 11.0598 1.04834C10.9201 1.04834 10.7818 1.07945 10.6528 1.1399C10.5238 1.20035 10.4066 1.28894 10.3079 1.40061L3.24844 9.37194C3.16968 9.46069 3.1072 9.5661 3.06457 9.68214C3.02194 9.79818 3 9.92258 3 10.0482C3 10.1738 3.02194 10.2982 3.06457 10.4143C3.1072 10.5303 3.16968 10.6357 3.24844 10.7245L10.3079 18.6958C10.7242 19.1658 11.3953 19.1658 11.8116 18.6958C12.2279 18.2258 11.883 17.7322 11.4668 17.2622L7.74854 13.0836L5.12914 10.0172L11.8207 2.30298C11.8207 2.30298 12.2279 1.86105 11.8116 1.40061Z' fill='black'/%3E%3C/g%3E%3C/svg%3E%0A");
  }

  & .forward {
    width: 15px;
    height: 21px;
    background-image: url("data:image/svg+xml,%3Csvg width='15' height='21' viewBox='0 0 15 21' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.3'%3E%3Cpath d='M11.8116 1.40061C11.713 1.28894 11.5958 1.20035 11.4668 1.1399C11.3378 1.07945 11.1994 1.04834 11.0598 1.04834C10.9201 1.04834 10.7818 1.07945 10.6528 1.1399C10.5238 1.20035 10.4066 1.28894 10.3079 1.40061L3.24844 9.37194C3.16968 9.46069 3.1072 9.5661 3.06457 9.68214C3.02194 9.79818 3 9.92258 3 10.0482C3 10.1738 3.02194 10.2982 3.06457 10.4143C3.1072 10.5303 3.16968 10.6357 3.24844 10.7245L10.3079 18.6958C10.7242 19.1658 11.3953 19.1658 11.8116 18.6958C12.2279 18.2258 11.883 17.7322 11.4668 17.2622L7.74854 13.0836L5.12914 10.0172L11.8207 2.30298C11.8207 2.30298 12.2279 1.86105 11.8116 1.40061Z' fill='black'/%3E%3C/g%3E%3C/svg%3E%0A");
    transform: rotate(180deg);
  }
`;

export const WeekDatesContainer = styled("div")`
  display: flex;
  justify-content: center;
  gap: 22px;
  margin-bottom: 10px;

  & .weekday {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 14px;

    line-height: 18px;
    color: var(--special-grey);
  }

  & .dayoff {
    color: var(--special-bright-orange);
  }
`;
export const DatesList = styled("div")`
  display: grid;
  grid-template-columns: repeat(7, 31px);
  grid-auto-rows: 31px;
  gap: 1px;
  background: #d6d9e6;
  box-shadow: 0 0 0 1px #d6d9e6; /* вместо border */
  width: fit-content;
`;

export const DateCell = styled("div")`
  display: flex;
  justify-content: center;
  align-items: center;
  background: white;
  position: relative;
  z-index: 1;

  & .date {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 14px;

    line-height: 18px;
    color: var(--special-grey);
    z-index: 1;
  }

  & .disabled {
    opacity: 0.3;
  }

  & .available {
    color: var(--white);
    font-weight: 500;

    &::before {
      content: "";
      left: 0px;
      top: 0px;
      position: absolute;
      width: 31px;
      height: 31px;
      background-color: var(--basic-blue-light);
      z-index: -1;
    }
  }

  & .future {
    color: var(--basic-blue-light);
    font-weight: 500;

    &::before {
      content: "";
      left: 0px;
      top: 0px;
      position: absolute;
      width: 31px;
      height: 31px;
      background-color: var(--second-main-color);
      z-index: -1;
    }
  }

  & .today {
    &::before {
      content: "";
      left: 1px;
      top: 1px;
      position: absolute;
      width: 29px;
      height: 29px;
      outline: 2px solid var(--special-bright-orange);
      z-index: -1;
    }
  }
`;

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin-bottom: 22px;
`;
