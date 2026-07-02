import { useForm, FormProvider } from "react-hook-form";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { ProfileFiltration } from "../../components/ProfileFiltration";
import { MainContainer } from "../Main/Main.styled";

export enum Hobby {
  Music = "music",
  Sport = "sport",
  Travel = "travel",
  Reading = "reading",
}

export enum Music {
  HeavyRock = "heavyRock",
  RussianRap = "russianRap",
  Eurodance = "eurodance",
}

export enum Food {
  Meat = "meat",
  Fish = "fish",
  Vegetables = "vegetables",
  FastFood = "fastFood",
}

export enum Transport {
  Plane = "plane",
  Bus = "bus",
  Bicycle = "bicycle",
  Running = "running",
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

  return (
    <FormProvider {...methods}>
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
    </FormProvider>
  );
};
