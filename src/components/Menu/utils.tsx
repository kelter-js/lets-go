import { createPortal } from "react-dom";
import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import { Button } from "../common/index.styled";
import { Typography } from "../common/Typography";
import { Icon } from "../Icon";
import * as S from "./Menu.styled";

export const renderMenu = (
  isMenuOpen: boolean,
  tablet: boolean,
  navigate: (path: string) => void,
  isMainPage: boolean,
) => {
  if (isMenuOpen) {
    const content = (
      <S.NavContainer>
        <ul>
          <li>
            <a onClick={() => navigate(isMainPage ? "#about-service" : "/")}>
              {isMainPage ? "о сервисе" : "главная"}
            </a>
          </li>
          <li>
            <a onClick={() => navigate("/form")}>направления</a>
          </li>
          <li>
            <a onClick={() => navigate("/catalog")}>попутчики</a>
          </li>
        </ul>

        <AdaptiveWrapper isMobile>
          <Button className="authorization-button">авторизация</Button>
        </AdaptiveWrapper>

        <S.ContactsContainer>
          <S.ContactItem>
            <S.IconContainer>
              <Icon iconName="/icons/phone.svg" className="phone-icon" />
            </S.IconContainer>

            <Typography className="contact-info">8 800 555-86-28</Typography>
          </S.ContactItem>

          <S.ContactItem>
            <S.IconContainer>
              <Icon iconName="/icons/email.svg" className="email-icon" />
            </S.IconContainer>

            <Typography className="contact-info">
              mail@htmlacademy.ru
            </Typography>
          </S.ContactItem>
        </S.ContactsContainer>

        <S.Socials>
          <Icon className="fb" iconName="/icons/fb.svg" />
          <Icon className="vk" iconName="/icons/vk.svg" />
          <Icon className="insta" iconName="/icons/insta.svg" />
        </S.Socials>
      </S.NavContainer>
    );

    if (tablet) {
      return createPortal(content, document.querySelector("div#root")!);
    }

    return content;
  }
};
