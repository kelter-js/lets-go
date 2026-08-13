import styled from "styled-components";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;
  height: 2213px;
  top: 80px;
  background-color: var(--special-blue-dark);
`;

export const Content = styled("div")`
  position: absolute;
  top: -134px;
  left: 0px;
  height: 2283px;
  width: 100%;

  padding: 28px 25px 59px 25px;
  border-top-left-radius: 35px;
  border-top-right-radius: 35px;
  background-color: var(--special-blue-dark);

  & .title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--basic-blue-light);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: -34px;
  }
`;

export const TitleContainer = styled("div")`
  display: flex;
  gap: 36px;
  align-items: center;
  margin-bottom: 29px;
`;

export const OrnamentContainer = styled("div")`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const OrnamentDot = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: boolean }>`
  height: 5px;
  width: 5px;
  border-radius: 50%;
  background-color: var(--basic-blue-light);
  opacity: ${({ selected }) => (selected ? 1 : 0.3)};
`;

export const CheckboxContainer = styled("div")`
  display: flex;
  align-items: center;
  gap: 13px;

  & .title {
    cursor: pointer;
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 15px;

    line-height: 15px;
    color: var(--basic-blue-light);
  }
`;

export const Checkbox = styled("input")`
  border: 1px solid var(--grey-border);
  border-radius: 4px;
  width: 26px;
  height: 26px;
  cursor: pointer;
  margin: 0px;

  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
`;

export const CheckboxWrapper = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: boolean }>`
  position: relative;
  height: 26px;
  width: 26px;

  &::before {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    content: "";
    display: ${({ selected }) => (selected ? "block" : "none")};
    width: 8px;
    height: 9px;
    background-image: url("data:image/svg+xml,%3Csvg width='8' height='9' viewBox='0 0 8 9' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2.44601 8.07513L0 5.41667V5.05556V4.33333C0 4.3629 0 4.30377 0 4.33333C0 4.17817 5.02475e-05 3.97222 5.02475e-05 3.97222V3.25L2.43921 5.60166C2.52282 5.68935 2.65894 5.68833 2.74256 5.60064L7.94449 0V1.49696V2.16667C7.94449 2.52778 7.94449 2.52778 7.94449 2.52778L3.47273 7.30943L3.4737 7.31045L2.74936 8.07411C2.66575 8.16179 2.52963 8.16179 2.44601 8.07513Z' fill='%23161C35'/%3E%3C/svg%3E%0A");
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
  }
`;

export const FirstStepContainer = styled("div")`
  padding: 24px 25px 23px 25px;
  margin-bottom: 10px;
  background-color: var(--white);
  border-radius: 10px;

  & .submit-btn {
    height: 40px;
    border-radius: 20px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 17px;

    line-height: 30px;
    text-transform: uppercase;
    color: var(--basic-blue-light);
  }

  & .description {
    display: block;
    margin-bottom: 20px;
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;

    line-height: 22px;
    color: var(--special-grey);
  }
`;

export const FieldsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 24px;
`;

export const FieldSet = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FieldValueContainer = styled("div")`
  position: relative;

  & .inc {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    color: var(--light-grey);
    font-size: 22px;
    top: 15px;
    right: 14px;
    width: 14px;
    height: 14px;
  }

  & .decr {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 21px;
    left: 14px;
    color: var(--light-grey);
    font-size: 16px;
    height: 2px;
    width: 14px;
  }
`;

export const FieldInput = styled("input")`
  display: block;
  width: 100%;

  text-align: center;
  /* Firefox */
  -moz-appearance: textfield;

  font-family: var(--font-family);
  font-weight: 500;
  font-size: 14px;

  line-height: 14px;
  text-transform: uppercase;
  color: var(--basic-blue-light);

  /* Chrome, Safari, Edge */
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

  padding: 16px 14px 13px 14px;
  border: 1px solid var(--grey-border);
  border-radius: 4px;

  height: 43px;
`;

export const FieldTitle = styled("div")`
  display: flex;
  justify-content: space-between;

  & .field-title {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;

    line-height: 16px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--basic-blue-light);
  }

  & .field-entity {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;

    line-height: 16px;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    text-align: right;
    color: var(--basic-blue-light);
    opacity: 0.3;
  }
`;

export const StepTitle = styled("div")`
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;

  & .step-title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 20px;

    line-height: 20px;
    color: var(--basic-blue-light);
  }
`;

export const ControlsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 13px;

  & .route-move-back-btn {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 17px;

    line-height: 30px;
    letter-spacing: 0.01em;
    text-transform: uppercase;
    color: var(--basic-blue-light);
  }
`;

export const CountryFieldContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const AddCountryButton = styled("button")`
  position: relative;
  background-color: var(--second-main-color);
  height: 42px;
  width: 100%;
  border-radius: 4px;
  padding-left: 11px;
  text-align: start;
  font-family: var(--font-family);
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 25px;

  line-height: 18px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--basic-blue-light);

  &::after {
    content: "";
    position: absolute;
    display: block;
    border-radius: 50%;
    width: 8px;
    height: 8px;
    top: 17px;
    right: 49px;
    box-sizing: border-box;
    border: 1px solid var(--special-grey-border);
  }

  &::before {
    content: "";
    display: block;
    position: absolute;
    top: 14px;
    right: 15px;
    height: 14px;
    width: 14px;
    background-image: url("data:image/svg+xml,%3Csvg width='14' height='14' viewBox='0 0 14 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='7' x2='7' y2='14' stroke='%23C2C4C9' stroke-width='2'/%3E%3Cline y1='7' x2='14' y2='7' stroke='%23C2C4C9' stroke-width='2'/%3E%3C/svg%3E%0A");
  }
`;

export const CountriesListContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const CountriesActivitiesContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 27px;
  margin-bottom: 22px;
`;
