import styled from "styled-components";
import { device } from "../../helpers";

export const Container = styled("div")`
  position: relative;
  top: -228px;
  left: 0px;
  display: flex;
  flex-direction: column;
  height: 536px;
  padding: 105px 25px 29px 25px;
  background-color: var(--sub-brand-color);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 1;

  & .interest-title {
    margin-bottom: 19px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--special-orange);
    text-align: center;
  }

  & .interest-description {
    margin-bottom: 29px;
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 22px;
    text-align: center;
    color: var(--white);
  }

  & .interest-link {
    text-decoration: underline;
    text-decoration-skip-ink: none;
    color: var(--basic-yellow);
    cursor: pointer;
  }

  & .interest-help {
    margin-bottom: 17px;
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 22px;
    letter-spacing: 0.01em;
    text-align: center;
    color: var(--white);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    top: 105px;
    height: 743px;
    padding-bottom: 60px;
    padding-top: 0px;

    & .interest-title {
      margin-bottom: 59px;
      font-size: 45px;

      line-height: 45px;
    }

    & .interest-description {
      margin-bottom: 65px;
      font-size: 28px;

      line-height: 32px;
    }

    & .interest-help {
      margin-bottom: 40px;
      font-size: 28px;

      line-height: 30px;
    }
  }

  @media ${device.desktop} {
    top: -93px;
    height: 762px;
    padding: 140px 133px 103px 133px;

    & .interest-title {
      margin-bottom: 57px;
      font-family: "Blogger Sans", sans-serif;
      font-weight: 700;
      font-size: 45px;

      line-height: 45px;
      color: var(--special-orange);
    }

    & .interest-description {
      margin-bottom: 60px;
      font-family: "Blogger Sans", sans-serif;
      font-weight: 300;
      font-size: 28px;

      line-height: 31px;
      text-align: center;
    }

    & .interest-help {
      margin-bottom: 43px;
      font-family: "Blogger Sans", sans-serif;
      font-weight: 300;
      font-size: 28px;

      line-height: 30px;
      letter-spacing: 0.01em;
      text-align: center;
    }
  }
`;

export const InputContainer = styled("div")`
  position: relative;
  margin-bottom: 29px;

  & .interest-send {
    position: absolute;
    top: 0;
    right: 2px;
    width: 60px;
  }

  & input {
    width: 96%;
    padding: 22px 56px 22px 25px;
    height: 62px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 18px;

    line-height: 18px;
    color: var(--special-grey);

    &:focus {
      outline: none;
    }

    &::placeholder {
      font-family: var(--font-family);
      font-weight: 700;
      font-size: 18px;

      line-height: 18px;
      color: var(--special-grey);
      opacity: 0.3;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-bottom: 60px;

    & input {
      width: 75%;
      margin-left: 51px;

      border: none;
      height: 80px;
      border-top-left-radius: 20px;
      border-bottom-left-radius: 20px;
    }

    & .interest-send {
      border-radius: 0px;
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
      position: absolute;
      top: 0;
      left: unset;
      right: 8px;
      width: 80px;
    }

    &::placeholder {
      font-size: 24px;

      line-height: 24px;
    }
  }

  @media ${device.desktop} {
    margin-bottom: 70px;

    & input {
      width: 72.5%;
      border: none;
      height: 80px;
      border-top-left-radius: 20px;
      border-bottom-left-radius: 20px;
    }

    & .interest-send {
      border-radius: 0px;
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
      position: absolute;
      top: 0;
      left: unset;
      right: 0px;
      width: 330px;
    }

    & .registration-btn {
      font-family: "Blogger Sans", sans-serif;
      font-weight: 700;
      font-size: 24px;

      line-height: 24px;
      color: var(--basic-blue-light);
    }
  }
`;

export const ContactsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  margin-bottom: 41px;

  @media ${device.tablet} and ${device.maxTablet} {
    margin-left: 50px;
  }

  @media ${device.desktop} {
    flex-direction: row;
    gap: 110px;
    justify-content: center;
    margin-bottom: 0px;
  }
`;

export const ContactItem = styled("div")`
  display: flex;
  gap: 16px;
  align-items: center;

  & .contact-info {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 16px;

    line-height: 18px;
    text-transform: uppercase;
    color: var(--basic-yellow);
  }

  @media ${device.tablet} and ${device.maxTablet} {
    & .contact-info {
      font-size: 28px;

      line-height: 28px;
    }
  }

  @media ${device.desktop} {
    & .contact-info {
      font-size: 28px;

      line-height: 28px;
    }
  }
`;

export const IconContainer = styled("div")`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 45px;
  width: 45px;
  border-radius: 50%;
  background-color: var(--icon-bg);

  @media ${device.tablet} and ${device.maxTablet} {
    height: 68px;
    width: 68px;

    & > img {
      width: 27px;
      height: 23px;
    }
  }

  @media ${device.desktop} {
    height: 90px;
    width: 90px;

    & > img {
      width: 36.5px;
      height: 30px;
    }
  }
`;
