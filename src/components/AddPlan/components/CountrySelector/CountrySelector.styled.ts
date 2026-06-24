import styled from "styled-components";

export const FieldContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "hasSelectedCountry",
})<{ hasSelectedCountry: boolean }>`
  position: relative;
  display: flex;

  &::before {
    position: absolute;
    content: "";
    display: block;
    height: 8px;
    width: 8px;
    top: 17px;
    right: 49px;
    border-radius: 50%;
    background-color: ${({ hasSelectedCountry }) =>
      hasSelectedCountry ? "var(--basic-blue-light)" : "transparent"};
    border: ${({ hasSelectedCountry }) =>
      hasSelectedCountry ? "none" : "1px solid var(--grey-border)"};
    box-sizing: border-box;
    z-index: 10;
  }

  & .close-btn {
    position: absolute;
    top: -10px;
    right: -10px;
    width: 21px;
    height: 21px;
    background-image: url("data:image/svg+xml,%3Csvg width='21' height='21' viewBox='0 0 21 21' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='10.5' cy='10.5' r='10.5' fill='%23EDEFF6'/%3E%3Cg clip-path='url(%23clip0_72_2289)'%3E%3Cpath d='M13.875 7.125L7.125 13.875' stroke='%23AFB0B5' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M7.125 7.125L13.875 13.875' stroke='%23AFB0B5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_72_2289'%3E%3Crect width='9' height='9' fill='white' transform='matrix(0 -1 1 0 6 15)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A");
  }

  &::after {
    content: ${({ hasSelectedCountry }) => (hasSelectedCountry ? "" : "none")};
    display: block;
    position: absolute;
    top: 13px;
    right: 15px;
    width: 12px;
    height: 16px;

    background-image: url("data:image/svg+xml,%3Csvg width='12' height='16' viewBox='0 0 12 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.3'%3E%3Cpath d='M0.63847 5.09805C0.56899 5.17667 0.513866 5.27007 0.476254 5.37289C0.438641 5.47571 0.419281 5.58595 0.419281 5.69727C0.419281 5.8086 0.438641 5.91883 0.476254 6.02165C0.513866 6.12448 0.56899 6.21787 0.63847 6.29649L5.59841 11.9231C5.65363 11.9859 5.71922 12.0357 5.79142 12.0696C5.86363 12.1036 5.94103 12.1211 6.0192 12.1211C6.09737 12.1211 6.17478 12.1036 6.24698 12.0696C6.31918 12.0357 6.38477 11.9859 6.43999 11.9231L11.3999 6.29649C11.6924 5.96472 11.6924 5.42982 11.3999 5.09805C11.1075 4.76628 10.8004 5.04112 10.5079 5.37289L7.9079 8.3364L5.99993 10.4241L1.19995 5.09079C1.19995 5.09079 0.924965 4.76628 0.63847 5.09805Z' fill='black'/%3E%3C/g%3E%3C/svg%3E%0A");
  }
`;

export const FlagContainer = styled("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid var(--grey-border);
  border-radius: 4px;
  min-width: 53px;
  height: 42px;

  & .flag-icon {
    width: 35px;
    height: 24px;
  }
`;

export const FieldSelector = styled("div")`
  position: relative;
  padding-right: 34px;
  border: 1px solid var(--grey-border);
  border-radius: 4px;
  padding-left: 11px;
  text-aling: start;
  display: flex;
  align-items: center;
  width: 100%;

  height: 42px;

  & .title {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 14px;

    line-height: 18px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--basic-blue-light);
  }

  &::before {
    content: "";
    display: block;
    position: absolute;
    top: 13px;
    right: 15px;
    width: 12px;
    height: 16px;

    background-image: url("data:image/svg+xml,%3Csvg width='12' height='16' viewBox='0 0 12 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.3'%3E%3Cpath d='M0.63847 5.09805C0.56899 5.17667 0.513866 5.27007 0.476254 5.37289C0.438641 5.47571 0.419281 5.58595 0.419281 5.69727C0.419281 5.8086 0.438641 5.91883 0.476254 6.02165C0.513866 6.12448 0.56899 6.21787 0.63847 6.29649L5.59841 11.9231C5.65363 11.9859 5.71922 12.0357 5.79142 12.0696C5.86363 12.1036 5.94103 12.1211 6.0192 12.1211C6.09737 12.1211 6.17478 12.1036 6.24698 12.0696C6.31918 12.0357 6.38477 11.9859 6.43999 11.9231L11.3999 6.29649C11.6924 5.96472 11.6924 5.42982 11.3999 5.09805C11.1075 4.76628 10.8004 5.04112 10.5079 5.37289L7.9079 8.3364L5.99993 10.4241L1.19995 5.09079C1.19995 5.09079 0.924965 4.76628 0.63847 5.09805Z' fill='black'/%3E%3C/g%3E%3C/svg%3E%0A");
  }
`;
