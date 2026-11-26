import styled from "styled-components";

import type { TransportTypes } from "../FollowerCard/types";
import { device } from "../../helpers";
import { Typography } from "../common/Typography";

export const Container = styled("div")`
  position: relative;
  padding-bottom: 46px;

  & .header-text {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 36px;
    line-height: 100%;
    color: var(--white);
  }

  @media ${device.tablet} {
    & .header-text {
      font-size: 60px;
      line-height: 20px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    padding-top: 50px;
    padding-bottom: 62px;
  }

  @media ${device.desktop} {
    padding-top: 144px;
    padding-bottom: 77px;
  }
`;

export const PatternContainer = styled("div")`
  position: relative;
  min-height: 49px;
  background-color: var(--second-main-color);

  @media ${device.tablet} and ${device.maxTablet} {
    min-height: 100px;
  }
`;

export const ProfilePattern = styled("div")`
  position: absolute;
  width: 100%;
  height: 49px;
  padding-left: 25px;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  background-color: var(--brand-color);
  z-index: 2;

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    display: block;
    background-color: var(--special-orange);
    border-radius: 4px;
    height: 5px;
    width: 55%;
  }

  @media ${device.tablet} {
    display: flex;
    justify-content: space-between;

    &::after {
      bottom: -4px;
      height: 8px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    height: 100px;
    padding: 0 74px;

    &::after {
      width: 37.5%;
    }
  }

  @media ${device.desktop} {
    height: 74px;
    padding: 0 126px;

    @media ${device.desktop} {
      background-color: var(--sub-brand-color);
    }

    &::after {
      width: 20%;
    }
  }
`;

export const MoveBackContainer = styled("div")`
  display: flex;
  gap: 28px;
  padding-top: 5px;
  cursor: pointer;

  &:hover {
    opacity: 0.6;
  }

  &:active {
    opacity: 0.3;
  }

  & .move-back-text {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 20px;

    line-height: 20px;
    text-transform: uppercase;
    color: var(--white);
  }
`;

export const MoveBackArrow = styled("div")`
  display: block;
  width: 32px;
  height: 16px;
  background-image: url("data:image/svg+xml,%3Csvg width='32' height='16' viewBox='0 0 32 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M4 16H28C30.2091 16 32 14.2091 32 12V7C32 4.79086 30.2091 3 28 3H4V5H28C29.1046 5 30 5.89543 30 7V12C30 13.1046 29.1046 14 28 14H4V16Z' fill='white'/%3E%3Cpath d='M0 4L9 0.535898V7.4641L0 4Z' fill='white'/%3E%3C/svg%3E%0A");
  background-repeat: no-repeat;
  background-position: center;

  @media ${device.desktop} {
    margin-top: 2px;
  }
`;

export const FiltrationContainer = styled("button").withConfig({
  shouldForwardProp: (prop) => prop !== "isCountryPickerOpen",
})<{ isCountryPickerOpen: boolean }>`
  display: flex;
  align-items: center;

  height: 55px;
  margin-bottom: 21px;
  border-bottom-left-radius: ${({ isCountryPickerOpen }) =>
    isCountryPickerOpen ? "0" : "20px"};
  background-color: ${({ isCountryPickerOpen }) =>
    isCountryPickerOpen
      ? "var(--special-light-grey)"
      : "var(--second-main-color)"};
  border-bottom-right-radius: ${({ isCountryPickerOpen }) =>
    isCountryPickerOpen ? "0" : "20px"};

  padding: 22px 29px 17px 25px;

  & .title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 18px;
    text-transform: uppercase;
    color: var(--sub-brand-color);
    margin-right: 23px;
    white-space: pre;
  }

  @media ${device.tablet} {
    position: relative;
    justify-content: space-between;
    padding-left: 72px;
    padding-right: 73px;
    border-bottom-right-radius: 45px;
    border-bottom-left-radius: 45px;
    background-color: var(--special-light-grey);

    & .title {
      font-size: 20px;
      line-height: 20px;
      margin-right: 0px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: -15px;
    height: 154px;
    padding-top: 37px;
    margin-bottom: 0px;
  }

  @media ${device.desktop} {
    padding-top: 92px;
    padding-bottom: 57px;
    margin-bottom: 43px;
  }
`;

export const RegionName = styled(Typography).withConfig({
  shouldForwardProp: (prop) => prop !== "isSelected",
})<{ isSelected: boolean }>`
  opacity: ${({ isSelected }) => (isSelected ? 1 : 0.3)};
  font-family: var(--font-family);
  font-weight: 700;
  font-size: 20px;

  line-height: 20px;
  text-transform: uppercase;
  color: var(--sub-brand-color);

  &:hover {
    opacity: 0.6;
  }

  &:active {
    opacity: 1;
  }
`;

export const FiltrationIcon = styled("div")`
  width: 16px;
  height: 10px;
  margin-right: 11.5px;
  background-image: url("data:image/svg+xml,%3Csvg width='16' height='10' viewBox='0 0 16 10' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='7.17395' width='7.82609' height='2' fill='%23192144'/%3E%3Crect x='7.17383' y='8' width='7.82609' height='2' fill='%23192144'/%3E%3Crect y='4' width='7.82609' height='2' fill='%23192144'/%3E%3Crect x='3.91309' width='1.95652' height='2' fill='%23192144'/%3E%3Crect x='3.91309' y='8' width='1.95652' height='2' fill='%23192144'/%3E%3Crect x='9.13037' y='4' width='1.95652' height='2' fill='%23192144'/%3E%3Crect width='2.6087' height='2' fill='%23192144'/%3E%3Crect y='8' width='2.6087' height='2' fill='%23192144'/%3E%3Crect x='12.3914' y='4' width='2.6087' height='2' fill='%23192144'/%3E%3C/svg%3E%0A");
`;

export const ShowMoreButton = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isCountryPickerOpen",
})<{ isCountryPickerOpen: boolean }>`
  width: ${({ isCountryPickerOpen }) =>
    isCountryPickerOpen ? "16px" : "17px"};
  height: ${({ isCountryPickerOpen }) =>
    isCountryPickerOpen ? "16px" : "3px"};

  background-image: ${({ isCountryPickerOpen }) =>
    isCountryPickerOpen
      ? `url(
          "data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 2L2 14' stroke='%23192144' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M2 2L14 14' stroke='%23192144' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E%0A"
        );`
      : `url(
          "data:image/svg+xml,%3Csvg width='17' height='3' viewBox='0 0 17 3' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1.5' cy='1.5' r='1.5' fill='%23192144'/%3E%3Ccircle cx='8.5' cy='1.5' r='1.5' fill='%23192144'/%3E%3Ccircle cx='15.5' cy='1.5' r='1.5' fill='%23192144'/%3E%3C/svg%3E%0A"
        );`};
`;

export const ShowMoreContainer = styled("div")`
  display: flex;
  gap: 20px;
  align-items: center;

  &:hover {
    opacity: 0.6;
  }

  &:active {
    opacity: 0.3;
  }
`;

export const FiltersContainer = styled("div")`
  height: 100%;
  width: 270px;
  margin: 0 auto;
  background-color: var(--basic-yellow);
  border-radius: 20px;
  padding: 26px 20px 22px 20px;
  margin-bottom: 28px;

  & .title {
    display: block;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 22px;

    line-height: 22px;
    letter-spacing: 0.02em;
    color: var(--basic-blue-light);

    margin-bottom: 23px;
  }

  & .submit-filter {
    border-radius: 25px;
    width: 100%;
    max-width: 230px;
    height: 41px;
    margin-top: 7px;
    background-color: var(--white);
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 17px;

    line-height: 17px;
    text-transform: uppercase;
    text-align: center;
    color: var(--basic-blue);
  }

  & .submit-filter:hover {
    box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.14);
  }

  & .submit-filter:active {
    color: var(--basic-blue-active);
    background-color: var(--secondary-orange);
    box-shadow: none;
  }

  @media ${device.tablet} {
    & .title {
      font-size: 30px;
      line-height: 30px;
    }

    & .submit-filter {
      margin: 0px;
      max-width: unset;
      font-size: 20px;

      line-height: 20px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    min-height: 550px;
    max-width: 688px;
    width: 100%;
    margin-top: 28px;
    margin-bottom: 40px;
    padding: 37px 36px 37px 34px;

    & .title {
      margin-bottom: 38px;
    }

    & .title-divider {
      margin-bottom: 35px;
    }

    & .submit-divider {
      margin-top: 37px;
      margin-bottom: 36px;
    }

    & .submit-filter {
      height: 50px;
    }

    & .level-container {
      margin-bottom: 0px;
    }

    & .transport-container {
      margin-bottom: 14px;
    }
  }

  @media ${device.desktop} {
    margin: 0;
    padding: 46px 45px 48px 48px;

    & .title {
      margin-bottom: 34px;
    }

    & .submit-filter {
      margin-top: 29px;
      height: 49px;
    }
  }
`;

export const Divider = styled("div")`
  height: 1px;
  width: 100%;
  background-color: var(--secondary-orange);
`;

export const CheckboxContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;

  @media ${device.tablet} and ${device.maxTablet} {
    min-width: 491px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 0px;
  }

  @media ${device.desktop} {
    & label {
      line-height: 20px;
      font-size: 20px;
    }
  }
`;

export const RangeContainer = styled(CheckboxContainer)`
  @media ${device.tablet} and ${device.maxTablet} {
    min-width: auto;
    width: 100%;

    display: flex;
    align-items: center;
    flex-direction: row-reverse;
    gap: 61px;
  }

  @media ${device.desktop} {
    gap: 36px;
  }
`;

export const EntityContainer = styled("div")`
  position: relative;
`;

export const EntityList = styled("div")`
  position: relative;
  z-index: 1;
  width: 100%;

  border-radius: 10px;

  & .tags {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;

    line-height: 18px;
    color: var(--special-grey);
    opacity: 0.6;
  }
`;

export const TransportContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "transportTypes",
})<{ transportTypes: TransportTypes }>`
  display: flex;
  justify-content: flex-start;
  & .Air {
    opacity: ${({ transportTypes }) => (transportTypes.Air ? "1" : "0.15")};
  }

  & .Bus {
    opacity: ${({ transportTypes }) => (transportTypes.Bus ? "1" : "0.15")};
  }

  & .Bicycle {
    opacity: ${({ transportTypes }) => (transportTypes.Bicycle ? "1" : "0.15")};
  }

  & .Run {
    opacity: ${({ transportTypes }) => (transportTypes.Run ? "1" : "0.15")};
  }

  & img {
    width: 23px;
    height: 22px;
  }
`;

export const TransportType = styled("button")`
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background-color: var(--white);
  width: 32px;
  height: 32px;

  @media ${device.tablet} {
    height: 43px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 43px;
  }

  @media ${device.desktop} {
    width: 44px;

    &:hover img {
      opacity: 0.7;
    }

    &:active {
      background-color: var(--white-active);
    }

    &:active img {
      opacity: 0.3;
    }
  }
`;

export const RangeInputContainer = styled("div")`
  position: relative;
  display: flex;
  justify-content: space-between;
  border: 1px solid var(--grey-border);
  border-radius: 4px;
  width: 100%;
  height: 35px;
  padding: 13px 44px 9px 44px;
  background-color: var(--white);
  margin-bottom: 20px;

  &:hover {
    border-color: var(--field-border-hover);
  }

  &:active,
  &:focus-within {
    border-color: var(--basic-blue);
  }

  &::after {
    position: absolute;
    content: "";
    background-color: var(--grey-border);
    width: 1px;
    height: 100%;
    left: 50%;
    top: 0px;
    transform: translate(-50%, 0);
  }

  @media ${device.tablet} {
    height: 46px;
    margin-bottom: 0px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 148px;
    padding: 15px 21px 11px 27px;
  }

  @media ${device.desktop} {
    width: 192px;
    padding: 14px 29px 13px 26px;
  }
`;

export const RangeInputOrnament = styled("div")`
  position: absolute;
  height: 11px;
  z-index: 9;
  background-color: var(--white);
  width: 16px;

  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);

  &::before {
    position: absolute;
    content: "";
    background-color: var(--grey-border);
    width: 16px;
    height: 1px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
`;

export const FieldInput = styled("input")`
  display: block;
  width: 27px;

  text-align: center;
  -moz-appearance: textfield;

  font-family: var(--font-family);
  font-weight: 500;
  font-size: 14px;

  line-height: 14px;
  text-transform: uppercase;
  color: var(--basic-blue-light);

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &:focus {
    outline: none;
    box-shadow: none;
    border-color: inherit;
  }

  border: none;
  height: 13px;

  @media ${device.tablet} {
    height: 16px;
    line-height: 20px;
    font-size: 20px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 36px;
  }

  @media ${device.desktop} {
    width: 35px;
  }
`;

export const RegionsContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isCountryPickerOpen",
})<{
  isCountryPickerOpen?: boolean;
}>`
  display: flex;
  visibility: ${({ isCountryPickerOpen }) =>
    isCountryPickerOpen ? "hidden" : "visible"};
  gap: 28px;

  & .filter-title-name {
    position: relative;
    padding-left: 45px;

    font-family: "Blogger Sans", sans-serif;
    font-weight: 700;
    font-size: 20px;

    line-height: 20px;
    text-transform: uppercase;
    color: var(--sub-brand-color);

    &::before {
      content: "";
      position: absolute;
      top: 2px;
      left: 0px;
      display: block;
      width: 23px;
      height: 15px;

      background-image: url("data:image/svg+xml,%3Csvg width='23' height='15' viewBox='0 0 23 15' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='11' width='12' height='3' fill='%23192144' /%3E%3Crect x='11' y='12' width='12' height='3' fill='%23192144' /%3E%3Crect y='6' width='12' height='3' fill='%23192144' /%3E%3Crect x='6' width='3' height='3' fill='%23192144' /%3E%3Crect x='6' y='12' width='3' height='3' fill='%23192144' /%3E%3Crect x='14' y='6' width='3' height='3' fill='%23192144' /%3E%3Crect width='4' height='3' fill='%23192144' /%3E%3Crect y='12' width='4' height='3' fill='%23192144' /%3E%3Crect x='19' y='6' width='4' height='3' fill='%23192144' /%3E%3C/svg%3E");
    }
  }
`;

export const CountryPickerContainer = styled("div")`
  position: absolute;
  top: 104px;
  left: 0px;
  height: 584px;
  display: block;
  z-index: 999;
  width: 100%;
  padding: 15px 25px 28px 25px;

  background-color: var(--special-light-grey);

  & .selector-btn {
    background-color: var(--white);
  }

  & .selected-btn {
    background-color: var(--basic-blue-light);
    color: var(--white);
  }

  & .picker-container {
    width: 220px;
    margin: 0 auto;
  }

  & .countries-list {
    padding-left: 0;
  }

  & span.country-title {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;

    line-height: 22px;
    color: var(--special-grey);
  }

  @media ${device.tablet} {
    padding: 0px;
    z-index: 1000;

    & .picker-container {
      justify-content: space-between;
      margin: 0 auto;
      box-shadow: none;

      & .country-title {
        text-transform: capitalize;
      }
    }

    & .alphabet-container {
      border-right: none;
      padding: 0px;
    }

    & .region-picker-container {
      position: absolute;
      left: 72px;
      flex-direction: row;
      margin: 0px;
      gap: 28px;
    }

    & .selector-btn {
      background: none;
      border: none;

      font-size: 60px;

      line-height: 60px;
      color: var(--sub-brand-color);
    }

    & .countries-list {
      padding: 0;
      width: 122px;

      & .country-title {
        font-size: 20px;

        line-height: 30px;
      }
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 123px;
    height: 608px;
    border-bottom-right-radius: 45px;
    border-bottom-left-radius: 45px;

    & .picker-container {
      width: 615px;
    }

    & .alphabet-container {
      padding-right: 100px;
    }

    & .region-picker-container {
      top: -46px;
    }

    & .selector-btn {
      opacity: 0.3;
    }

    & .selected-btn {
      opacity: 1;
    }

    & .countries-list {
      gap: 15px;
    }
  }

  @media ${device.desktop} {
    height: auto;
    top: 149px;
    background-color: var(--second-main-color);

    & .picker-container {
      width: 1171px;
    }

    & .region-picker-container {
      top: -66px;
    }

    & .selector-btn {
      display: flex;
      flex-direction: column;
      gap: 30px;
      text-align: start;
      opacity: 1;
    }

    & .countries-list {
      gap: 14px;
    }
  }
`;

export const CloseButton = styled("button")`
  position: relative;
  background-color: var(--special-dark-grey);
  border-radius: 20px;
  width: 270px;
  height: 39px;
  display: flex;
  justify-content: center;

  & > div {
    display: flex;
    align-items: center;
    gap: 11px;
  }

  & .collapse-filter-label {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 20px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--sub-brand-color);
  }

  &:hover {
    background-color: var(--special-dark-grey-hover);
  }

  &:active {
    background-color: var(--special-dark-grey-hover);

    .collapse-filter-label {
      opacity: 0.3;
    }

    & div {
      opacity: 0.3;
    }
  }

  @media ${device.tablet} {
    height: 100px;
    margin: 0 auto;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: 615px;
    margin-top: 78px;
  }

  @media ${device.desktop} {
    width: calc(100% - 120px);
    margin-top: 49px;
    margin-bottom: 30px;
  }
`;

export const MainContentContainer = styled("div")`
  @media ${device.desktop} {
    display: flex;
    flex-direction: row-reverse;
    justify-content: space-between;
    padding: 0 60px;
  }
`;

export const CloseElement = styled("div")`
  display: block;

  height: 14px;
  width: 14px;

  background-image: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 2L2 14' stroke='%23192144' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M2 2L14 14' stroke='%23192144' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E%0A");
`;

export const FollowerContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 25px;
  margin-bottom: 20px;

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 39px;
    padding: 0 40px;
    margin-bottom: 46px;
  }

  @media ${device.desktop} {
    gap: 30px;
    padding: 0px;
    margin-bottom: 62px;
  }
`;

export const ShowMoreCardsButton = styled("button")`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-bottom: 18px;

  font-family: var(--font-family);
  font-weight: 700;
  font-size: 17px;

  line-height: 30px;
  text-transform: uppercase;
  color: var(--basic-blue-light);

  &::before {
    content: "";
    display: block;
    height: 18px;
    width: 18px;
    background-image: url("data:image/svg+xml,%3Csvg width='18' height='18' viewBox='0 0 18 18' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect y='8.30762' width='18' height='1.38462' rx='0.692308' fill='%231D2E5B' /%3E%3Crect x='8.30774' y='18' width='18' height='1.38462' rx='0.692308' transform='rotate(-90 8.30774 18)' fill='%231D2E5B' /%3E%3C/svg%3E");
  }

  &:hover::before {
    opacity: 0.6;
  }

  &:active::before {
    opacity: 0.3;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 25px;
    margin-bottom: 51px;
    font-size: 20px;
    line-height: 20px;

    &::before {
      height: 26px;
      width: 26px;
      background-image: url("data:image/svg+xml,%3Csvg width='26' height='26' viewBox='0 0 26 26' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect y='12' width='26' height='2' rx='1' fill='%231D2E5B'/%3E%3Crect x='12' y='26' width='26' height='2' rx='1' transform='rotate(-90 12 26)' fill='%231D2E5B'/%3E%3C/svg%3E%0A");
    }
  }

  @media ${device.desktop} {
    gap: 24px;
    width: 185px;
    margin-left: 28.2%;
    margin-bottom: 71px;
  }
`;

export const PaginationContainer = styled("div")`
  display: flex;
  gap: 38px;
`;

export const PaginationControlsContainer = styled("div")`
  display: flex;
  gap: 27px;
`;

export const PaginationItem = styled(Typography).withConfig({
  shouldForwardProp: (prop) => prop !== "isSelected",
})<{
  isSelected?: boolean;
}>`
  position: relative;
  font-family: var(--font-family);
  font-weight: 700;
  font-size: 20px;

  line-height: 20px;
  text-transform: uppercase;
  color: var(--basic-blue-light);
  z-index: 3;
  cursor: pointer;

  &:hover {
    opacity: 0.6;
  }

  &::before {
    content: "";
    position: absolute;
    top: -15px;
    left: -20px;
    display: ${({ isSelected }) => (isSelected ? "block" : "none")};
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: var(--basic-yellow);
    z-index: -1;
  }

  &:active::before {
    display: block;
  }

  &:active {
    opacity: 1;
  }
`;

export const ControlsContainer = styled("div")`
  position: relative;
  display: flex;
  justify-content: space-between;
  border-radius: 20px;
  width: 270px;
  height: 51px;
  background-color: var(--white);
  margin: 0 auto;

  &::before {
    content: "";
    display: block;
    position: absolute;
    top: 0px;
    left: 50%;
    transform: translate(-50%, 0);
    height: 100%;
    width: 1px;
    background-color: var(--second-main-color);
  }

  & .pagination-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;

    &:hover {
      opacity: 0.6;
    }

    &:active {
      opacity: 0.3;
    }

    &::before {
      content: "";
      display: block;
      height: 17px;
      width: 20px;
      background-repeat: no-repeat;
      background-image: url("data:image/svg+xml,%3Csvg width='10' height='18' viewBox='0 0 10 18' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 8.66016L9.75 -9.91821e-05L9.75 17.3204L0 8.66016Z' fill='%231D2E5B'/%3E%3C/svg%3E%0A");
    }
  }

  & .pagination-button--next {
    transform: rotate(180deg);
  }

  @media ${device.tablet} {
    height: 100px;

    &::before {
      display: none;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    width: calc(100% - 80px);
    padding: 40px 35px 40px 48px;
  }

  @media ${device.desktop} {
    align-items: center;
    width: 65.9%;
    margin-left: 60px;
    padding: 25px 41px 25px 49px;
  }
`;
