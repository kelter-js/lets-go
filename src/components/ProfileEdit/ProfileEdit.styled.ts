import styled from "styled-components";

export const Container = styled("div")`
  position: relative;

  & .header-text {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 36px;
    line-height: 100%;
    color: var(--white);
  }
`;

export const PatternContainer = styled("div")`
  position: relative;
  min-height: 49px;
`;

export const ProfilePattern = styled("div")`
  position: absolute;
  width: 100%;
  height: 49px;
  padding-left: 25px;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  background-color: var(--brand-color);
  z-index: 1;

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    display: block;
    background-color: var(--special-orange);
    border-radius: 4px;
    height: 5px;
    width: 67%;
  }
`;

export const YellowPattern = styled("div")`
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 20px;
  background-color: var(--basic-yellow);
  z-index: 0;
`;

export const ProfileContainer = styled("div")`
  display: flex;
  padding: 0 25px;
  flex-direction: column;
  margin-top: 24px;

  & .change-photo-btn {
    background-color: var(--special-blue-light);
    border-radius: 20px;
    height: 40px;
    width: 100%;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;

    line-height: 90%;
    text-transform: uppercase;
    text-align: center;
    color: var(--basic-blue);
  }
`;

export const ProfileStatus = styled("div")`
  display: flex;
  gap: 35px;
  margin: 0 auto;
  margin-bottom: 18px;
`;
