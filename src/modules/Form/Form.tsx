import { AddPlan } from "../../components/AddPlan";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileEdit } from "../../components/ProfileEdit";
import { ProfilePlans } from "../../components/ProfilePlans";
import { MainContainer } from "../Main/Main.styled";

export const Form = () => (
  <MainContainer>
    <h1 className="visually-hidden">Проект "Погнали!" для поиска попутчиков</h1>
    <Header />
    <ProfileEdit />
    <ProfilePlans />
    <AddPlan />
    <Footer className="form-footer" />
  </MainContainer>
);
