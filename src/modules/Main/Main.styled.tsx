import styled from "styled-components";
import { device } from "../../helpers";

export const ContactsContainer = styled("section")`
  display: flex;
  flex-direction: row;
  width: 100%;
  margin: 0 auto;
  padding-right: 50px;
  padding-left: 113px;
  padding-top: 71px;
  padding-bottom: 105px;
`;

export const MainContainer = styled("main")`
  position: relative;

  & .form-footer {
    position: relative;
    bottom: 0px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    padding: 0 40px;
    padding-top: 40px;
    background-color: var(--brand-color);
  }
`;
