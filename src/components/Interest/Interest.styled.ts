import styled from "styled-components";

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
`;

export const ContactsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  margin-bottom: 41px;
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
`;

export const IconContainer = styled("div")`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 45px;
  width: 45px;
  border-radius: 50%;
  background-color: var(--icon-bg);
`;
