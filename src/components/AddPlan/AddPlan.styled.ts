import styled from "styled-components";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;
  height: 2213px;
  top: 80px;
  background-color: var(--special-blue-dark);

  @media ${device.tablet} and ${device.maxTablet} {
    height: 3468px;
  }

  @media ${device.desktop} {
    height: 3468px;
  }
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
    padding: 53px 73px 59px 74px;

    & .title {
      font-size: 36px;
      line-height: 36px;
    }
  }

  @media ${device.desktop} {
    height: 3000px;
    top: -152px;
    padding: 55px 60px 70px 60px;

    & .title {
      margin-left: 69px;
      font-size: 36px;
      line-height: 36px;
    }
  }
`;

export const TitleContainer = styled("div")`
  display: flex;
  gap: 36px;
  align-items: center;
  margin-bottom: 29px;

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 0;
    justify-content: space-between;
    margin-bottom: 56px;
  }

  @media ${device.desktop} {
    margin-bottom: 54px;
  }
`;

export const OrnamentContainer = styled("div")`
  display: flex;
  align-items: center;
  gap: 16px;

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 29px;
  }
`;

export const OrnamentDot = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected: boolean }>`
  height: 5px;
  width: 5px;
  border-radius: 50%;
  background-color: var(--basic-blue-light);
  opacity: ${({ selected }) => (selected ? 1 : 0.3)};

  @media ${device.tablet} and ${device.maxTablet} {
    height: 6px;
    width: 6px;
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    margin-bottom: 27px;
    gap: 22px;

    & .title {
      font-weight: 500;
      font-size: 20px;
      line-height: 20px;
    }
  }

  @media ${device.desktop} {
    & .title {
      margin-left: 10px;
      font-weight: 500;
      font-size: 20px;
      line-height: 20px;
      text-transform: uppercase;
    }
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

  @media ${device.tablet} and ${device.maxTablet} {
    height: 36px;
    width: 36px;
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    height: 36px;
    width: 36px;

    &::before {
      width: 18px;
      height: 17px;
      background-image: url("data:image/svg+xml,%3Csvg width='18' height='17' viewBox='0 0 18 17' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M7.38673 14.1809L3.99994 10.5V10V9C3.99994 8.95907 3.99994 9.04093 3.99994 9C3.99994 8.78516 4.00001 8.5 4.00001 8.5V7.5L7.3773 10.7561C7.49308 10.8776 7.68155 10.8761 7.79732 10.7547L15 3V5.07271V6C15 6.5 15 6.5 15 6.5L8.80833 13.1208L8.80968 13.1222L7.80675 14.1795C7.69097 14.3009 7.5025 14.3009 7.38673 14.1809Z' fill='%23161C35'/%3E%3C/svg%3E%0A");
    }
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

  @media ${device.tablet} and ${device.maxTablet} {
    margin-bottom: 39px;
    padding: 48px 40px 56px 40px;
    border-radius: 30px;

    & .description {
      margin-bottom: 38px;
      font-size: 20px;

      line-height: 24px;
    }

    & .submit-btn {
      position: relative;
      height: 80px;
      width: 284px;
      font-size: 24px;

      line-height: 24px;
      text-transform: inherit;
      text-align: left;
      padding-left: 34px;
      padding-bottom: 27px;
      padding-top: 29px;

      &::before {
        content: "";
        position: absolute;
        top: 36px;
        right: 37px;
        width: 14px;
        height: 14px;
        background-image: url("data:image/svg+xml,%3Csvg width='11' height='13' viewBox='0 0 11 13' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.4266 6.06226L0 12.1244V7.82013e-05L10.4266 6.06226Z' fill='%231D2E5B' /%3E%3C/svg%3E");
        background-position: center;
        background-repeat: no-repeat;
      }
    }
  }

  @media ${device.desktop} {
    margin-bottom: 44px;
    padding: 101px 152px 106px 159px;
    border-radius: 60px;

    & .description {
      max-width: 581px;
      margin-bottom: 55px;
      font-size: 20px;

      line-height: 24px;
    }

    & .submit-btn {
      position: relative;
      height: 80px;
      width: 286px;
      font-size: 24px;

      line-height: 24px;
      text-transform: inherit;
      text-align: left;
      padding-left: 34px;
      padding-bottom: 27px;
      padding-top: 29px;

      &::before {
        content: "";
        position: absolute;
        top: 36px;
        right: 37px;
        width: 14px;
        height: 14px;
        background-image: url("data:image/svg+xml,%3Csvg width='11' height='13' viewBox='0 0 11 13' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.4266 6.06226L0 12.1244V7.82013e-05L10.4266 6.06226Z' fill='%231D2E5B' /%3E%3C/svg%3E");
        background-position: center;
        background-repeat: no-repeat;
      }
    }
  }
`;

export const SecondStepContainer = styled(FirstStepContainer)`
  @media ${device.tablet} and ${device.maxTablet} {
    & .description {
      margin-bottom: 33px;
    }

    & .second-step-divider {
      margin-bottom: 42px;
    }
  }

  @media ${device.desktop} {
    padding-top: 98px;
    padding-bottom: 104px;
    padding-right: 159px;

    & .second-step-divider {
      margin-bottom: 62px;
    }
  }
`;

export const ThirdStepContainer = styled(FirstStepContainer)`
  @media ${device.tablet} and ${device.maxTablet} {
    & .description {
      margin-bottom: 34px;
    }

    & .third-step-divider {
      margin-bottom: 27px;
    }
  }
`;

export const Divider = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "marginBottom",
})<{ marginBottom?: string }>`
  border-top: 1px solid var(--term-border);
  width: 100%;
  height: 1px;

  margin-bottom: ${({ marginBottom }) => marginBottom};
`;

export const FieldsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 24px;

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 25px;
    margin-bottom: 60px;
  }

  @media ${device.desktop} {
    margin-bottom: 33px;
  }
`;

export const FieldSet = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 24px;
  }

  @media ${device.desktop} {
    flex-direction: row;
    align-items: center;
    gap: 0px;
    min-width: 475px;
    max-width: 475px;

    & .field-title {
      font-family: var(--font-family);
      font-weight: 500;
      font-size: 20px;

      line-height: 18px;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--basic-blue-light);
      margin-right: auto;
    }

    & .field-entity {
      width: 30px;
      font-family: var(--font-family);
      font-weight: 500;
      font-size: 20px;

      line-height: 18px;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      text-align: right;
      color: var(--basic-blue-light);
      margin-left: 35px;
    }
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    & .inc {
      top: 25px;
      right: 23px;
      width: 20px;
      height: 20px;
    }

    & .decr {
      top: 34px;
      left: 23px;
      height: 2px;
      width: 20px;
    }
  }

  @media ${device.desktop} {
    & input {
      height: 70px;
      width: 180px;
    }

    & .inc {
      top: 25px;
      right: 20px;
      width: 20px;
      height: 20px;
    }

    & .decr {
      top: 34px;
      left: 23px;
      height: 2px;
      width: 20px;
    }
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

  @media ${device.tablet} and ${device.maxTablet} {
    height: 70px;

    font-size: 20px;

    line-height: 20px;
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    & .field-title {
      font-size: 20px;

      line-height: 18px;
      letter-spacing: 0.1em;
    }

    & .field-entity {
      font-size: 20px;
      line-height: 18px;
      letter-spacing: 0.08em;
    }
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

  @media ${device.tablet} and ${device.maxTablet} {
    margin-bottom: 35px;

    & .step-title {
      font-size: 36px;
      line-height: 36px;
    }
  }

  @media ${device.desktop} {
    flex-direction: row;
    gap: 12px;
    margin-bottom: 33px;

    & .step-title {
      font-size: 36px;
      line-height: 36px;
    }
  }
`;

export const DesktopTitleContainer = styled("div")`
  display: flex;
  justify-content: space-between;
`;

export const DesktopTitleData = styled("div")`
  display: flex;
  flex-direction: column;
`;

export const BulletsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-right: 55px;
`;

export const BulletPoint = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isActive",
})<{ isActive: boolean }>`
  position: relative;

  font-family: "Blogger Sans", sans-serif;
  font-weight: 400;
  font-size: 20px;

  line-height: 24px;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--black);

  opacity: ${({ isActive }) => (isActive ? "1" : "0.6")};

  &::before {
    content: "";
    position: absolute;
    top: 9px;
    left: -36px;
    display: block;
    height: 6px;
    width: 6px;
    border-radius: 50%;
    background-color: var(--basic-blue-light);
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

  @media ${device.tablet} and ${device.maxTablet} {
    flex-direction: row;
    gap: 0px;
    justify-content: space-between;
    align-items: center;
    margin-top: 50px;

    & .route-move-back-btn {
      position: relative;
      width: auto;
      font-size: 24px;

      line-height: 22px;

      &::before {
        content: "";
        position: absolute;
        top: 0px;
        left: -33px;
        width: 16px;
        height: 16px;
        background-image: url("data:image/svg+xml,%3Csvg width='12' height='14' viewBox='0 0 12 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 6.92822L12 1.90735e-05L12 13.8564L0 6.92822Z' fill='%231D2E5B' /%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: center;
      }
    }
  }

  @media ${device.desktop} {
    flex-direction: row;
    gap: 0px;
    justify-content: space-between;
    align-items: center;
    margin-top: 58px;

    & .route-move-back-btn {
      position: relative;
      width: auto;
      font-size: 24px;
      text-transform: initial;

      line-height: 22px;

      &::before {
        content: "";
        position: absolute;
        top: 4px;
        left: -33px;
        width: 16px;
        height: 16px;
        background-image: url("data:image/svg+xml,%3Csvg width='12' height='14' viewBox='0 0 12 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 6.92822L12 1.90735e-05L12 13.8564L0 6.92822Z' fill='%231D2E5B' /%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: center;
      }
    }
  }
`;

export const CountryFieldContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const GuestsAmountContainer = styled("div")`
  display: flex;
  justify-content: space-between;
  align-items: center;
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

  @media ${device.tablet} and ${device.maxTablet} {
    height: 70px;
    width: 70%;
    margin-bottom: 50px;

    &::before {
      top: 26px;
      right: 25px;
      height: 21px;
      width: 21px;
      background-image: url("data:image/svg+xml,%3Csvg width='21' height='21' viewBox='0 0 21 21' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.3'%3E%3Cline y1='10' x2='20' y2='10' stroke='black' stroke-width='2'/%3E%3Cline x1='10' y1='20' x2='10' stroke='black' stroke-width='2'/%3E%3C/g%3E%3C/svg%3E%0A");
    }

    &::after {
      top: 27px;
      right: -35px;
      background-color: var(--second-main-color);
      width: 14px;
      height: 14px;
    }
  }

  @media ${device.desktop} {
    height: 70px;
    min-width: 735px;
    width: 72.5%;
    margin-bottom: 0px;
    font-size: 20px;
    line-height: 20px;

    &::before {
      top: 26px;
      right: 25px;
      height: 21px;
      width: 21px;
      background-image: url("data:image/svg+xml,%3Csvg width='21' height='21' viewBox='0 0 21 21' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.3'%3E%3Cline y1='10' x2='20' y2='10' stroke='black' stroke-width='2'/%3E%3Cline x1='10' y1='20' x2='10' stroke='black' stroke-width='2'/%3E%3C/g%3E%3C/svg%3E%0A");
    }

    &::after {
      top: 27px;
      right: -54px;
      background-color: var(--second-main-color);
      width: 14px;
      height: 14px;
    }
  }
`;

export const CountriesListContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 22px;

  @media ${device.tablet} and ${device.maxTablet} {
    position: relative;
    gap: 16px;

    &::before {
      content: "";
      position: absolute;
      top: -42px;
      right: 134px;

      height: calc(100% + 42px);
      width: 1px;
      background-color: var(--term-border);
    }
  }

  @media ${device.desktop} {
    position: relative;
    gap: 16px;

    &::before {
      content: "";
      position: absolute;
      top: -62px;
      right: 220px;

      height: calc(100% + 212px);
      width: 1px;
      background-color: var(--term-border);
    }
  }
`;

export const CountriesActivitiesContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 27px;
  margin-bottom: 22px;

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 42px;
  }
`;
