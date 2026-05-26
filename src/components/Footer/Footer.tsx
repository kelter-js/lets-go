import type { FC } from "react";
import { Typography } from "../common/Typography";
import { getIconBySocialType } from "./utils";
import { SOCIALS_LIST } from "./constants";
import type { FooterProps } from "./types";
import * as S from "./Footer.styled";

export const Footer: FC<FooterProps> = ({ className }) => (
  <S.Container className={className}>
    <S.SocialsContainer>
      <img alt="footer-logo" src="/icons/logo_mobile_black.png" />

      <S.SocialItemsContainer>
        {SOCIALS_LIST.map(({ type }) => (
          <S.SocialItem key={type}>
            <img alt={type} src={getIconBySocialType(type)} />
          </S.SocialItem>
        ))}
      </S.SocialItemsContainer>
    </S.SocialsContainer>

    <S.Divider />

    <S.CopyrightSection>
      <Typography className="developed-by">Разработано</Typography>
      <img alt="developer-logo" src="/icons/academy.svg" />
    </S.CopyrightSection>
  </S.Container>
);
