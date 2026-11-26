import styled from "styled-components";

import { device } from "../../../../helpers";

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

  & .previous-month-button {
    width: 15px;
    height: 21px;
    background-image: url("data:image/svg+xml,%3Csvg width='15' height='21' viewBox='0 0 15 21' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg %3E%3Cpath d='M11.8116 1.40061C11.713 1.28894 11.5958 1.20035 11.4668 1.1399C11.3378 1.07945 11.1994 1.04834 11.0598 1.04834C10.9201 1.04834 10.7818 1.07945 10.6528 1.1399C10.5238 1.20035 10.4066 1.28894 10.3079 1.40061L3.24844 9.37194C3.16968 9.46069 3.1072 9.5661 3.06457 9.68214C3.02194 9.79818 3 9.92258 3 10.0482C3 10.1738 3.02194 10.2982 3.06457 10.4143C3.1072 10.5303 3.16968 10.6357 3.24844 10.7245L10.3079 18.6958C10.7242 19.1658 11.3953 19.1658 11.8116 18.6958C12.2279 18.2258 11.883 17.7322 11.4668 17.2622L7.74854 13.0836L5.12914 10.0172L11.8207 2.30298C11.8207 2.30298 12.2279 1.86105 11.8116 1.40061Z' fill='black'/%3E%3C/g%3E%3C/svg%3E%0A");
  }

  & .previous-month-button,
  & .next-month-button {
    opacity: 0.3;
  }

  & .previous-month-button:hover,
  & .next-month-button:hover {
    opacity: 0.5;
  }

  & .previous-month-button:active,
  & .next-month-button:active {
    opacity: 0.1;
  }

  & .next-month-button {
    width: 15px;
    height: 21px;
    background-image: url("data:image/svg+xml,%3Csvg width='15' height='21' viewBox='0 0 15 21' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg %3E%3Cpath d='M11.8116 1.40061C11.713 1.28894 11.5958 1.20035 11.4668 1.1399C11.3378 1.07945 11.1994 1.04834 11.0598 1.04834C10.9201 1.04834 10.7818 1.07945 10.6528 1.1399C10.5238 1.20035 10.4066 1.28894 10.3079 1.40061L3.24844 9.37194C3.16968 9.46069 3.1072 9.5661 3.06457 9.68214C3.02194 9.79818 3 9.92258 3 10.0482C3 10.1738 3.02194 10.2982 3.06457 10.4143C3.1072 10.5303 3.16968 10.6357 3.24844 10.7245L10.3079 18.6958C10.7242 19.1658 11.3953 19.1658 11.8116 18.6958C12.2279 18.2258 11.883 17.7322 11.4668 17.2622L7.74854 13.0836L5.12914 10.0172L11.8207 2.30298C11.8207 2.30298 12.2279 1.86105 11.8116 1.40061Z' fill='black'/%3E%3C/g%3E%3C/svg%3E%0A");
    transform: rotate(180deg);
  }

  @media ${device.tablet} {
    & .date {
      font-size: 36px;

      line-height: 36px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-bottom: 39px;
    padding-top: 26px;
    padding-bottom: 26px;

    & .previous-month-button,
    & .next-month-button {
      background-image: url("data:image/svg+xml,%3Csvg width='30' height='36' viewBox='0 0 30 36' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg %3E%3Cpath d='M21.781 1.90905C21.5747 1.69813 21.3296 1.53078 21.0597 1.4166C20.7898 1.30243 20.5005 1.24365 20.2083 1.24365C19.9162 1.24365 19.6269 1.30243 19.357 1.4166C19.0871 1.53078 18.842 1.69813 18.6357 1.90905L3.86869 16.966C3.70396 17.1336 3.57326 17.3328 3.48409 17.5519C3.39491 17.7711 3.34901 18.0061 3.34901 18.2434C3.34901 18.4807 3.39491 18.7157 3.48409 18.9349C3.57326 19.1541 3.70396 19.3532 3.86869 19.5208L18.6357 34.5778C19.5064 35.4656 20.9103 35.4656 21.781 34.5778C22.6517 33.6899 22.1075 32.7144 21.2367 31.8266L8.177 18.2434L21.2367 4.59045C21.739 4.07657 22.6517 2.77876 21.781 1.90905Z' fill='black'/%3E%3C/g%3E%3C/svg%3E%0A");
    }

    & .previous-month-button {
      width: 19px;
      height: 34px;
    }

    & .next-month-button {
      width: 19px;
      height: 34px;
    }
  }

  @media ${device.desktop} {
    margin-bottom: 18px;
    padding-top: 28px;
    padding-bottom: 22px;

    & .previous-month-button,
    & .next-month-button {
      background-image: url("data:image/svg+xml,%3Csvg width='35' height='30' viewBox='0 0 35 30' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg %3E%3Cpath d='M23.5494 1.59631C23.3796 1.42261 23.1778 1.2848 22.9557 1.19077C22.7336 1.09674 22.4955 1.04834 22.255 1.04834C22.0145 1.04834 21.7764 1.09674 21.5543 1.19077C21.3322 1.2848 21.1304 1.42261 20.9606 1.59631L8.80639 13.9962C8.6708 14.1342 8.56323 14.2982 8.48984 14.4787C8.41644 14.6592 8.37866 14.8527 8.37866 15.0481C8.37866 15.2436 8.41644 15.4371 8.48984 15.6176C8.56323 15.7981 8.6708 15.9621 8.80639 16.1001L20.9606 28.5C21.6773 29.2311 22.8327 29.2311 23.5494 28.5C24.2661 27.7688 23.6724 27.0011 22.9557 26.2699L16.5541 19.7699L12.0444 15L23.5651 3C23.5651 3 24.2661 2.31255 23.5494 1.59631Z' fill='black' /%3E%3C/g%3E%3C/svg%3E");
    }

    & .previous-month-button {
      width: 35px;
      height: 30px;
    }

    & .next-month-button {
      width: 35px;
      height: 30px;
    }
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

  @media ${device.tablet} {
    & .weekday {
      font-size: 18px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    display: grid;
    grid-template-columns: repeat(7, var(--calendar-cell-width));
    gap: 1px;
    justify-content: start;
    width: fit-content;
    margin-bottom: 9px;

    & .weekday {
      text-align: center;
    }
  }

  @media ${device.desktop} {
    display: grid;
    grid-template-columns: repeat(7, var(--calendar-cell-width));
    gap: 1px;
    justify-content: start;
    width: fit-content;
    margin-bottom: 20px;

    & .weekday {
      text-align: center;
    }
  }
`;
export const DatesList = styled("div")`
  display: grid;
  grid-template-columns: repeat(7, 31px);
  grid-auto-rows: 31px;
  gap: 1px;
  background: #d6d9e6;
  box-shadow: 0 0 0 1px #d6d9e6;
  width: fit-content;

  @media ${device.tablet} and ${device.maxTablet} {
    grid-template-columns: repeat(7, var(--calendar-cell-width));
    grid-auto-rows: 69px;
  }

  @media ${device.desktop} {
    grid-template-columns: repeat(7, var(--calendar-cell-width));
    grid-auto-rows: 72px;
  }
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

  @media ${device.tablet} {
    & .date {
      font-size: 18px;
    }

    & .today {
      &::before {
        outline: 4px solid var(--special-bright-orange);
      }
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    & .available {
      &::before {
        width: calc(var(--calendar-cell-width) + 1px);
        height: 69px;
      }
    }

    & .future {
      &::before {
        width: var(--calendar-cell-width);
        height: 69px;
      }
    }

    & .today {
      &::before {
        left: 4px;
        top: 3px;
        width: calc(var(--calendar-cell-width) - 7px);
        height: 62px;
      }
    }
  }

  @media ${device.desktop} {
    align-items: flex-start;
    justify-content: flex-start;
    padding-top: 15px;
    padding-left: 15px;
    gap: 9px;
    flex-direction: column;

    & .date-description {
      color: var(--white);
    }

    & .available {
      &::before {
        width: var(--calendar-cell-width);
        height: 72px;
      }
    }

    & .future {
      &::before {
        width: var(--calendar-cell-width);
        height: 72px;
      }
    }

    & .today {
      &::before {
        top: 2px;
        width: calc(var(--calendar-cell-width) - 2px);
        height: 67px;
      }
    }

    &:hover::before {
      content: "";
      position: absolute;
      left: 1px;
      top: 2px;
      width: calc(var(--calendar-cell-width) - 4px);
      height: 67px;
      outline: 4px solid var(--special-bright-orange);
      z-index: 2;
    }

    &:active::before {
      content: "";
      position: absolute;
      left: 2px;
      top: 2px;
      width: calc(var(--calendar-cell-width) - 4px);
      height: 67px;
      outline: 2px solid var(--grey-border);
      z-index: 2;
    }
  }
`;

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin-bottom: 22px;

  @media ${device.tablet} {
    gap: 0px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    --calendar-cell-width: max(77px, 10vw);

    margin-bottom: 47px;
  }

  @media ${device.desktop} {
    --calendar-cell-width: max(142px, 9.86vw);

    margin-bottom: 57px;
  }
`;
