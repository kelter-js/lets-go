import styled from "styled-components";

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const RegionsList = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  margin-bottom: 21px;
  gap: 9px;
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
`;

export const AlphabetContainer = styled("div")`
  display: grid;
  grid-template-columns: repeat(5, minmax(41px, 1fr));
  grid-template-rows: repeat(5, minmax(43px, 1fr));
`;

export const SelectDateButton = styled("button").withConfig({
  shouldForwardProp: (prop) => prop !== "isSelected",
})<{ isSelected: boolean }>`
  border: 1px solid var(--grey-border);
  background-color: ${({ isSelected }) =>
    isSelected ? "var(--second-main-color)" : "transparent"};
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

  & .title {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;

    line-height: 22px;
    color: var(--special-grey);
  }
`;
