/* eslint-disable react-refresh/only-export-components */
import { useForm, FormProvider } from "react-hook-form";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileFiltration } from "../../components/ProfileFiltration";
import { MainContainer } from "./Catalog.styled";
import { useApp } from "../../Context/AppContext";
import { usePreventScroll } from "../../hooks/usePreventScroll";
import { useGetResolution } from "../../hooks/useGetResolutions";

export enum Hobby {
  Music = "Music",
  Sport = "Sport",
  Travel = "Travel",
  Reading = "Reading",
}

export enum HobbyTablet {
  Sport = "Sport",
  Smoking = "Smoking",
  Bed = "Bed",
}

export enum HobbyTranslated {
  Music = "Музыка",
  Sport = "Спорт",
  Travel = "Путешествия",
  Reading = "Чтение",
}

export enum HobbyTabletTranslated {
  Sport = "Спортзал",
  Smoking = "Кальян",
  Bed = "Диван",
}

export enum Music {
  HeavyRock = "HeavyRock",
  RussianRap = "RussianRap",
  Eurodance = "Eurodance",
}

export enum MusicTranslated {
  HeavyRock = "Тяжелый рок",
  RussianRap = "Русский рэп",
  Eurodance = "Евроденс",
}

export enum Food {
  Meat = "Meat",
  Fish = "Fish",
  Vegetables = "Vegetables",
  FastFood = "FastFood",
}

export enum FoodTablet {
  Meat = "Meat",
  PP = "PP",
  Vegan = "Vegan",
}

export enum FoodTranslated {
  Meat = "Мясо",
  Fish = "Рыба",
  Vegetables = "Овощи",
  FastFood = "Фастфуд",
}

export enum FoodTabletTranslated {
  Meat = "Мясоед",
  PP = "Сидит на ПП",
  Vegan = "Веган-сыроед",
}

export enum Transport {
  Air = "Air",
  Bus = "Bus",
  Bicycle = "Bicycle",
  Run = "Run",
}

export const DEFAULT_VALUES: FormValues = {
  hobbies: [Hobby.Music],

  music: [Music.HeavyRock, Music.RussianRap],

  food: [],

  transport: [Transport.Bus],

  level: {
    min: 30,
    max: 100,
  },
};

export interface FormValues {
  hobbies: Hobby[];
  music: Music[];
  food: Food[];
  transport: Transport[];
  level: {
    min: number;
    max: number;
  };
}

export const Catalog = () => {
  const methods = useForm<FormValues>({ defaultValues: DEFAULT_VALUES });
  const { isMenuOpen } = useApp();
  usePreventScroll(isMenuOpen);

  const { desktop } = useGetResolution();

  const formBackgroundColor = desktop
    ? "var(--sub-brand-color)"
    : "var(--brand-color)";

  return (
    <FormProvider {...methods}>
      <main>
        <MainContainer
          isMenuOpen={isMenuOpen}
          backgroundColor={
            "linear-gradient(to bottom, var(--brand-color) 350px, var(--second-main-color) 350px);"
          }
        >
          <h1 className="visually-hidden">
            Проект "Погнали!" для поиска попутчиков
          </h1>
          <Header backgroundColor={formBackgroundColor} />
          <ProfileFiltration />
          <Footer className="catalog-footer" />
        </MainContainer>
      </main>
    </FormProvider>
  );
};
