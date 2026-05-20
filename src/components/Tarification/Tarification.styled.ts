import styled from "styled-components";

export const Container = styled("div")`
  position: relative;
  top: -196px;
  left: 0px;
  display: flex;
  flex-direction: column;
  height: 503px;
  padding: 90px 25px 38px 49px;
  background-color: var(--sub-grey-bg);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 2;

  & .show-tariffs {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 16px;
    color: var(--darkest-blue);
  }

  & .show-tariffs-btn {
    position: relative;
    cursor: pointer;
    text-align: left;
    z-index: 9999999;
  }
`;

export const ProfileData = styled("div")`
  display: flex;
  align-items: center;
  gap: 38px;
  margin-bottom: 31px;

  & .profile-data {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--special-orange);
  }
`;

export const TarificationTermsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 100%;
  margin-bottom: 31px;
`;
