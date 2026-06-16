import { FormProvider, useForm } from "react-hook-form";
import { AddPlan } from "../../components/AddPlan";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileEdit } from "../../components/ProfileEdit";
import { ProfilePlans } from "../../components/ProfilePlans";
import { MainContainer } from "../Main/Main.styled";

const DEFAULT_VALUES = {
  followers: 2,
  duration: 3,
  childrensAllowed: true,
};

export interface FormValues {
  followers: number;
  duration: number;
  childrensAllowed: boolean;
}

export const Form = () => {
  const methods = useForm<FormValues>({ defaultValues: DEFAULT_VALUES });

  return (
    <FormProvider {...methods}>
      <MainContainer>
        <h1 className="visually-hidden">
          Проект "Погнали!" для поиска попутчиков
        </h1>
        <Header />
        <ProfileEdit />
        <ProfilePlans />
        <AddPlan />
        <Footer className="form-footer" />
      </MainContainer>
    </FormProvider>
  );
};
