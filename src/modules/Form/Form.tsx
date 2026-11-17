import { FormProvider, useForm } from "react-hook-form";
import { AddPlan } from "../../components/AddPlan";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileEdit } from "../../components/ProfileEdit";
import { TAGS } from "../../components/ProfileEdit/constants";
import { ProfilePlans } from "../../components/ProfilePlans";
import { MainContainer } from "../Main/Main.styled";
import { COUNTRIES } from "../../components/AddPlan/constants";
import { v4 } from "uuid";
import { useApp } from "../../Context/AppContext";
import { usePreventScroll } from "../../hooks/usePreventScroll";
import { useGetResolution } from "../../hooks/useGetResolutions";

const DEFAULT_VALUES = {
  tags: TAGS.join(" "),
  followers: 2,
  duration: 3,
  childrensAllowed: true,
  countriesToVisitList: [
    { countryName: COUNTRIES.BOSNIA, id: v4(), text: "" },
    { countryName: COUNTRIES.CZECH, id: v4(), text: "" },
  ],
};

export interface Country {
  countryName: COUNTRIES | null;
  text: string;
  id: string;
}

export interface FormValues {
  tags: string;
  followers: number;
  duration: number;
  childrensAllowed: boolean;
  countriesToVisitList: Country[];
}

export const Form = () => {
  const methods = useForm<FormValues>({ defaultValues: DEFAULT_VALUES });
  const { isMenuOpen } = useApp();
  usePreventScroll(isMenuOpen);

  const { desktop } = useGetResolution();

  const formBackgroundColor = desktop
    ? "var(--sub-brand-color)"
    : "var(--brand-color)";

  return (
    <FormProvider {...methods}>
      <MainContainer
        isMenuOpen={isMenuOpen}
        backgroundColor={formBackgroundColor}
      >
        <h1 className="visually-hidden">
          Проект "Погнали!" для поиска попутчиков
        </h1>
        <Header backgroundColor={formBackgroundColor} />
        <ProfileEdit />
        <ProfilePlans />
        <AddPlan />
        <Footer className="form-footer" />
      </MainContainer>
    </FormProvider>
  );
};
