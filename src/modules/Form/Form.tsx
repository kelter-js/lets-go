import { FormProvider, useForm } from "react-hook-form";

import { AddPlan } from "../../components/AddPlan";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileEdit } from "../../components/ProfileEdit";
import { ProfilePlans } from "../../components/ProfilePlans";

import { usePageShell } from "../../hooks/usePageShell";

import * as S from "../Main/Main.styled";

import { DEFAULT_VALUES } from "./constants";
import type { FormValues } from "./types";

export const Form = () => {
  const methods = useForm<FormValues>({ defaultValues: DEFAULT_VALUES });
  const { isMenuOpen, backgroundColor } = usePageShell();

  return (
    <FormProvider {...methods}>
      <S.MainContainer
        isMenuOpen={isMenuOpen}
        backgroundColor={backgroundColor}
      >
        <h1 className="visually-hidden">
          Проект "Погнали!" для поиска попутчиков
        </h1>
        <Header backgroundColor={backgroundColor} />
        <ProfileEdit />
        <ProfilePlans />
        <AddPlan />
        <Footer className="form-footer" />
      </S.MainContainer>
    </FormProvider>
  );
};
