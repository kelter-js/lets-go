import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileEdit } from "../../components/ProfileEdit";
import { MainContainer } from "../Main/Main.styled";

export const Form = () => (
  <MainContainer>
    <h1 className="visually-hidden">Проект "Погнали!" для поиска попутчиков</h1>
    <Header />
    <ProfileEdit />
    <Footer />
  </MainContainer>
);
