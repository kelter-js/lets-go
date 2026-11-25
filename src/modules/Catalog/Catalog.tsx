import { useForm, FormProvider } from "react-hook-form";

import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileFiltration } from "../../components/ProfileFiltration";

import { usePageShell } from "../../hooks/usePageShell";

import * as S from "./Catalog.styled";

import { DEFAULT_VALUES } from "./constants";
import type { FormValues } from "./types";

export const Catalog = () => {
  const methods = useForm<FormValues>({ defaultValues: DEFAULT_VALUES });
  const { isMenuOpen, backgroundColor } = usePageShell();

  return (
    <FormProvider {...methods}>
      <main>
        <S.MainContainer
          isMenuOpen={isMenuOpen}
          backgroundColor={`linear-gradient(to bottom, ${backgroundColor} 350px, var(--second-main-color) 350px);`}
        >
          <h1 className="visually-hidden">
            Проект "Погнали!" для поиска попутчиков
          </h1>
          <Header backgroundColor={backgroundColor} />
          <ProfileFiltration />
          <Footer className="catalog-footer" />
        </S.MainContainer>
      </main>
    </FormProvider>
  );
};
