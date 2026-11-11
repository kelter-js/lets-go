import styled from "styled-components";
import { device } from "../../../../helpers";

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  width: 100%;

  @media ${device.tablet} and ${device.maxTablet} {
    flex-direction: row;

    box-shadow: 0 8px 16px 0 rgba(54, 80, 148, 0.18);
  }

  @media ${device.desktop} {
    min-width: 742px;
    width: 72.5%;
    flex-direction: row;

    box-shadow: 0 8px 16px 0 rgba(54, 80, 148, 0.18);
  }
`;

export const RegionsList = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  margin-bottom: 21px;
  gap: 9px;

  & .filter-title-name {
    position: relative;
    padding-left: 45px;
    min-width: 295px;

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

export const Region = styled("button").withConfig({
  shouldForwardProp: (prop) => prop !== "isSelected",
})<{ isSelected: boolean }>`
  font-family: var(--font-family);
  font-weight: 700;
  font-size: 16px;
  text-align: start;
  line-height: 18px;
  text-transform: uppercase;
  color: var(--sub-brand-color);
  opacity: ${({ isSelected }) => (isSelected ? "1" : "0.3")};

  @media ${device.tablet} and ${device.maxTablet} {
    font-size: 20px;

    line-height: 20px;
  }

  @media ${device.desktop} {
    font-size: 20px;

    line-height: 20px;
  }
`;

export const AlphabetContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "withList",
})<{ withList: boolean }>`
  display: grid;
  grid-template-columns: repeat(5, minmax(41px, 1fr));
  grid-template-rows: repeat(5, minmax(43px, 1fr));

  @media ${device.tablet} and ${device.maxTablet} {
    padding: 35px 80px 33px 27px;
    border-right: 1px solid var(--bright-grey);

    grid-template-columns: repeat(5, minmax(55px, 1fr));
    grid-template-rows: repeat(5, minmax(70px, 1fr));
  }

  @media ${device.desktop} {
    margin-top: ${({ withList }) => (withList ? "17px" : "34px")};
    margin-left: ${({ withList }) => (withList ? "0px" : "26px")};
    margin-bottom: ${({ withList }) => (withList ? "0px" : "36px")};
    gap: ${({ withList }) => (withList ? "51px 70px" : "14px 15px")};
    grid-template-columns: ${({ withList }) =>
      withList ? "repeat(5, 212px)" : "repeat(5, 60px)"};
    grid-template-rows: ${({ withList }) =>
      withList ? "repeat(5, minmax(auto, 1fr))" : "repeat(5, 70px)"};
  }
`;

export const SelectDateButton = styled("button").withConfig({
  shouldForwardProp: (prop) => prop !== "isSelected" && prop !== "withList",
})<{ isSelected: boolean; withList: boolean }>`
  border: 1px solid var(--grey-border);
  background-color: ${({ isSelected }) =>
    isSelected ? "var(--second-main-color)" : "transparent"};

  @media ${device.tablet} and ${device.maxTablet} {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;

    line-height: 20px;
    text-align: center;
    text-transform: uppercase;
    color: var(--basic-blue-light);

    background-color: ${({ isSelected }) =>
      isSelected ? "var(--basic-blue-light)" : "transparent"};
    color: ${({ isSelected }) =>
      isSelected ? "var(--white)" : "var(--basic-blue-light)"};
  }

  @media ${device.desktop} {
    border-radius: ${({ withList }) => (withList ? "0px" : "4px")};

    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;

    line-height: 20px;
    text-align: center;
    text-transform: uppercase;
    color: var(--basic-blue-light);

    background-color: ${({ isSelected }) =>
      isSelected ? "var(--basic-blue-light)" : "transparent"};
    color: ${({ isSelected }) =>
      isSelected ? "var(--white)" : "var(--basic-blue-light)"};
  }
`;

export const FullCountriesList = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isSelected",
})<{ isSelected: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 20px;
  border: 1px solid var(--grey-border);

  border-bottom-left-radius: ${({ isSelected }) => (isSelected ? "0" : "20px")};
  border: ${({ isSelected }) =>
    isSelected ? "none" : "1px solid var(--grey-border)"};

  border-bottom-right-radius: ${({ isSelected }) =>
    isSelected ? "0" : "20px"};

  & button {
    text-align: start;
  }

  & .full-countries-list-title {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;

    line-height: 22px;
    color: var(--special-grey);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    padding: 37.5px 23px 37.5px 25.5px;
    border-radius: 0px;
    border: none;
    gap: 10px;

    & button {
      height: 20px;
    }

    & .full-countries-list-title {
      font-size: 20px;

      line-height: 20px;
    }
  }

  @media ${device.desktop} {
    padding: ${({ isSelected }) =>
      isSelected ? "37.5px 23px 37.5px 25.5px" : "35px 26px 35px 26px"};
    width: ${({ isSelected }) => (isSelected ? "auto" : "100%")};
    border-radius: 0px;

    border: none;

    border-left: ${({ isSelected }) =>
      isSelected ? "none" : "1px solid var(--grey-border)"};
    margin-left: ${({ isSelected }) => (isSelected ? "0px" : "102px")};
    gap: 10px;

    & button {
      height: 20px;
    }

    & .full-countries-list-title {
      font-size: 20px;

      line-height: 20px;
    }
  }
`;
