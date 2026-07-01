import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileFiltration } from "../../components/ProfileFiltration";
import { MainContainer } from "../Main/Main.styled";

export const Catalog = () => (
  <main>
    <MainContainer>
      <h1 className="visually-hidden">
        Проект "Погнали!" для поиска попутчиков
      </h1>
      <Header />
      <ProfileFiltration />
      <Footer className="form-footer" />
    </MainContainer>
  </main>
);
