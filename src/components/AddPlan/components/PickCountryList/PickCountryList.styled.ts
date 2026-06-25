import styled from "styled-components";

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  width: 100%;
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

export const FullCountriesList = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 20px;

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
