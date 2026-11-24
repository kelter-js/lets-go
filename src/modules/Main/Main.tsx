import { About } from "../../components/About";
import { Directions } from "../../components/Directions";
import { Followers } from "../../components/Followers";
import { Header } from "../../components/Header";
import { Interest } from "../../components/Interest";
import { Route } from "../../components/Route";
import { Tarification } from "../../components/Tarification";
import { Map } from "../../components/Map";
import { Footer } from "../../components/Footer";

import { useApp } from "../../Context/AppContext";
import { usePreventScroll } from "../../hooks/usePreventScroll";

import * as S from "./Main.styled";

export const Main = () => {
  const { isMenuOpen } = useApp();
  usePreventScroll(isMenuOpen);

  return (
    <S.MainContainer isMenuOpen={isMenuOpen}>
      <h1 className="visually-hidden">
        Проект "Погнали!" для поиска попутчиков
      </h1>
      <Header />
      <About />
      <Directions />
      <Followers />
      <Tarification />
      <Interest />
      <Route />
      <Map />

      <Footer className="main-footer" />
    </S.MainContainer>
  );
};
