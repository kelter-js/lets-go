import { useGetResolution } from "../../hooks/useGetResolutions";

import * as S from "./About.styled";
import { Typography } from "../common/Typography";

import { Icon } from "../Icon";
import { Button } from "../common/Button";
import { Step } from "./components/step";
import { AdaptiveWrapper } from "../common/AdaptiveWrapper";

const STEPS = [
  {
    color: "var(--special-orange)",
    text: "Выберите направление",
  },
  {
    color: "var(--darker-yellow)",
    text: "Изучите идеи путешественников",
  },
  {
    color: "var(--special-yellow-dark)",
    text: "Находите тех, кто похож на вас",
  },
  {
    color: "var(--basic-yellow)",
    text: "Путешествуйте вместе!",
  },
];

export const About = () => {
  const { tablet } = useGetResolution();

  const getBackgroundSource = () => {
    if (tablet) {
      return "/image/globe-back-tablet.png";
    }

    return "/image/globe-back-desktop.png";
  };

  return (
    <S.Container>
      <Typography className="title">
        В путешествие{tablet && <br />} с крутыми{tablet && <br />} попутчиками!
      </Typography>

      <AdaptiveWrapper isMobile>
        <img src="/image/traveller_mobile.png" className="promo-image" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet>
        <img src="/image/traveller_tablet.png" className="promo-image" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isDesktop>
        <img src="/image/traveller_desktop.png" className="promo-image" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isMobile>
        <S.StaticBackground src="/image/globe-back-mobile.png" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isTablet>
        <S.StaticBackground src="/image/globe-back-tablet.png" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isDesktop>
        <S.StaticBackground src="/image/globe-back-desktop.png" />
      </AdaptiveWrapper>

      <AdaptiveWrapper isMobile>
        <S.ContactSection>
          <S.IconContainer color="var(--special-orange)">
            <Icon iconName="/icons/call.svg" className="call" />
          </S.IconContainer>
          <S.IconContainer color="var(--special-yellow-dark)">
            <Icon iconName="/icons/message.svg" className="message" />
          </S.IconContainer>
          <Button className="authorization-button">авторизация</Button>
        </S.ContactSection>
      </AdaptiveWrapper>

      <S.Promo>
        <S.AboutText>
          <Typography className="annotation">
            «Лучшее приложение, что я видел в жизни!»
          </Typography>
          <Typography className="author">
            Мурат Эльтазин главный редактор газеты «гаджетлайф»
          </Typography>
        </S.AboutText>
      </S.Promo>

      <S.Guide>
        <S.StepsContainer>
          {STEPS.map((step, index, self) => (
            <Step
              key={index}
              color={step.color}
              number={index + 1}
              isLast={self.length === index + 1}
              stepText={step.text}
            />
          ))}
        </S.StepsContainer>
        <S.ServiceDetails>
          <Typography className="promo-title">О сервисе</Typography>
          <Typography className="promo-description">
            Любое путешествие веселее с попутчиками, которые на одной волне с
            тобой! Делитесь своими идеями путешествий и черпайте вдохновение в
            чужих.
          </Typography>
          <Typography className="promo-annotation">
            А если найдете кого-то близкого по духу — скорее зовите в совместный
            трип!
          </Typography>
          <img src="/image/promo-mobile.jpg" className="sub-promo" />
        </S.ServiceDetails>
      </S.Guide>
    </S.Container>
  );
};
