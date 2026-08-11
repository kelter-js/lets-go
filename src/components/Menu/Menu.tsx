import { AdaptiveWrapper } from "../common/AdaptiveWrapper";
import { useApp } from "../../Context/AppContext";

import { Typography } from "../common/Typography";
import * as S from "./Menu.styled";
import { useGetResolution } from "../../hooks/useGetResolutions";
import { Button } from "../common/Button";
import { Icon } from "../Icon";
import { createPortal } from "react-dom";

export const Menu = () => {
  const { isMenuOpen, toggleMenu } = useApp();

  const { tablet } = useGetResolution();

  const getBackgroundSource = () => {
    if (tablet) {
      return "/image/globe-back-tablet.png";
    }

    return "/image/globe-back-desktop.png";
  };

  const renderMenu = () => {
    if (isMenuOpen) {
      const content = (
        <S.NavContainer>
          <ul>
            <li>о сервисе</li>
            <li>направления</li>
            <li>попутчики</li>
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

  return (
    <>
      <AdaptiveWrapper isMobile isTablet>
        <S.Menu isOpen={isMenuOpen}>
          <button
            className="toggle-button 123"
            onClick={() => {
              toggleMenu();
              console.log("123");
            }}
          />
        </S.Menu>

        {renderMenu()}
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet isDesktop>
        <></>
      </AdaptiveWrapper>
    </>
  );
};
