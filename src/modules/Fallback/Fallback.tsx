import { useNavigate } from "react-router-dom";

import { PAGES } from "../../constants/enums";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { Typography } from "../../components/common/Typography";

import { useApp } from "../../Context/AppContext";
import { usePreventScroll } from "../../hooks/usePreventScroll";
import { useGetResolution } from "../../hooks/useGetResolutions";

import * as S from "./Fallback.styled";

export const Fallback = () => {
  const { isMenuOpen } = useApp();
  usePreventScroll(isMenuOpen);

  const { desktop } = useGetResolution();
  const navigate = useNavigate();

  const fallbackBackgroundColor = desktop
    ? "var(--sub-brand-color)"
    : "var(--brand-color)";

  const handleGoHome = () => navigate(PAGES.HOME);

  return (
    <S.MainContainer
      isMenuOpen={isMenuOpen}
      backgroundColor={fallbackBackgroundColor}
    >
      <h1 className="visually-hidden">
        Проект "Погнали!" для поиска попутчиков
      </h1>
      <Header backgroundColor={fallbackBackgroundColor} />
      <S.Container>
        <Typography variant="h2" className="error-code">
          404
        </Typography>
        <Typography variant="h3" className="fallback-title">
          Страница не найдена
        </Typography>
        <Typography className="fallback-text">
          Такой страницы не существует, но это не повод отменять путешествие!
        </Typography>
        <S.HomeButton onClick={handleGoHome}>
          Вернуться на главную
        </S.HomeButton>
      </S.Container>
      <Footer className="fallback-footer" />
    </S.MainContainer>
  );
};
