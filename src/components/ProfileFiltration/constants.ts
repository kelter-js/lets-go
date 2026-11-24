import { v4 } from "uuid";

import { COUNTRIES } from "../AddPlan/constants";
import type { FollowerData } from "./types";
import item1 from "../../../public/image/catalog-item-mobile-1.jpg";
import item2 from "../../../public/image/catalog-item-mobile-2.jpg";
import item3 from "../../../public/image/catalog-item-mobile-3.jpg";
import item4 from "../../../public/image/catalog-item-mobile-4.jpg";
import item1Tablet from "../../../public/image/catalog-item-tablet-1.jpg";
import item2Tablet from "../../../public/image/catalog-item-tablet-2.jpg";
import item3Tablet from "../../../public/image/catalog-item-tablet-3.jpg";
import item4Tablet from "../../../public/image/catalog-item-tablet-4.jpg";
import item1Desktop from "../../../public/image/catalog-item-desktop-1.jpg";
import item2Desktop from "../../../public/image/catalog-item-desktop-2.jpg";
import item3Desktop from "../../../public/image/catalog-item-desktop-3.jpg";
import item4Desktop from "../../../public/image/catalog-item-desktop-4.jpg";

export const TAGS = ["#бургер", "#бар", "#футбол", "#концерт", "#крафт"];
export const TRANSPORT_TYPES = {
  Air: true,
  Bus: true,
  Bicycle: false,
  Run: true,
};

export const FOLLOWERS_LIST: FollowerData[] = [
  {
    isLiked: true,
    amountOfLikes: 1500000,
    tags: ["ЗОЖ", "ПП", "Фитнес", "Пляж", "Авокадо", "Смузи"],
    destinations: [
      {
        countryName: COUNTRIES.SRI_LANKA,
        text: "ШРИ-ЛАНКА",
        id: v4(),
      },
      {
        countryName: COUNTRIES.THAILAND,
        text: "ТАИЛАНД",
        id: v4(),
      },
      {
        countryName: COUNTRIES.SEYCHELLES,
        text: "СЕЙШЕЛЫ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: false,
      Run: false,
    },
    level: 99,
    isOnline: false,
    name: "Таня Фирсова",
    id: v4(),
    imgPath: item1,
  },
  {
    isLiked: false,
    amountOfLikes: 1500,
    tags: ["бургер", "бар", "футбол", "концерт", "крафт"],
    destinations: [
      {
        countryName: COUNTRIES.BELGIUM,
        text: "БЕЛЬГИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.THAILAND,
        text: "ЧЕХИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: true,
      Run: true,
    },
    level: 80,
    isOnline: false,
    name: "Петя Демин",
    id: v4(),
    imgPath: item2,
  },
  {
    isLiked: false,
    amountOfLikes: 170,
    tags: ["бургер", "бар", "футбол", "концерт", "крафт"],
    destinations: [
      {
        countryName: COUNTRIES.USA,
        text: "США",
        id: v4(),
      },
      {
        countryName: COUNTRIES.AUSTRALIA,
        text: "ЧЕХИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.DOMINICA,
        text: "ЧЕХИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: true,
      Bus: false,
      Run: false,
    },
    level: 25,
    isOnline: false,
    name: "Марк Смолов",
    id: v4(),
    imgPath: item3,
  },
  {
    isLiked: false,
    amountOfLikes: 23,
    tags: ["образование", "карьера", "учеба", "линкедин"],
    destinations: [
      {
        countryName: COUNTRIES.UK,
        text: "ВЕЛИКОБРИТАНИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.GERMANY,
        text: "ГЕРМАНИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: true,
      Run: false,
    },
    level: 50,
    isOnline: true,
    name: "Лариса Роговая",
    id: v4(),
    imgPath: item4,
  },
];

export const FOLLOWERS_LIST_TABLET: FollowerData[] = [
  {
    isLiked: true,
    amountOfLikes: "1,5 М",
    tags: ["ЗОЖ", "ПП", "Фитнес", "Пляж", "Авокадо", "Смузи"],
    destinations: [
      {
        countryName: COUNTRIES.SRI_LANKA,
        text: "ШРИ-ЛАНКА",
        id: v4(),
      },
      {
        countryName: COUNTRIES.THAILAND,
        text: "ТАИЛАНД",
        id: v4(),
      },
      {
        countryName: COUNTRIES.SEYCHELLES,
        text: "СЕЙШЕЛЫ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: false,
      Run: false,
    },
    level: 99,
    isOnline: false,
    name: "Таня Фирсова",
    id: v4(),
    imgPath: item1Tablet,
  },
  {
    isLiked: false,
    amountOfLikes: 1500,
    tags: ["бургер", "бар", "футбол", "концерт", "крафт"],
    destinations: [
      {
        countryName: COUNTRIES.BELGIUM,
        text: "БЕЛЬГИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.THAILAND,
        text: "ЧЕХИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: true,
      Run: true,
    },
    level: 80,
    isOnline: false,
    name: "Петя Демин",
    id: v4(),
    imgPath: item2Tablet,
  },
  {
    isLiked: false,
    amountOfLikes: 170,
    tags: ["бургер", "бар", "футбол", "концерт", "крафт"],
    destinations: [
      {
        countryName: COUNTRIES.USA,
        text: "США",
        id: v4(),
      },
      {
        countryName: COUNTRIES.AUSTRALIA,
        text: "ЧЕХИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.DOMINICA,
        text: "ЧЕХИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: true,
      Bus: false,
      Run: false,
    },
    level: 25,
    isOnline: false,
    name: "Марк Смолов",
    id: v4(),
    imgPath: item3Tablet,
  },
  {
    isLiked: false,
    amountOfLikes: 23,
    tags: ["образование", "карьера", "учеба", "линкедин"],
    destinations: [
      {
        countryName: COUNTRIES.UK,
        text: "ВЕЛИКОБРИТАНИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.GERMANY,
        text: "ГЕРМАНИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: true,
      Run: false,
    },
    level: 50,
    isOnline: true,
    name: "Лариса Роговая",
    id: v4(),
    imgPath: item4Tablet,
  },
];

export const FOLLOWERS_LIST_DESKTOP: FollowerData[] = [
  {
    isLiked: true,
    amountOfLikes: "1,5 М",
    tags: ["ЗОЖ", "ПП", "Фитнес", "Пляж", "Авокадо", "Смузи"],
    destinations: [
      {
        countryName: COUNTRIES.SRI_LANKA,
        text: "ШРИ-ЛАНКА",
        id: v4(),
      },
      {
        countryName: COUNTRIES.THAILAND,
        text: "ТАИЛАНД",
        id: v4(),
      },
      {
        countryName: COUNTRIES.SEYCHELLES,
        text: "СЕЙШЕЛЫ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: false,
      Run: false,
    },
    level: 99,
    isOnline: false,
    name: "Таня Фирсова",
    id: v4(),
    imgPath: item1Desktop,
  },
  {
    isLiked: false,
    amountOfLikes: 1500,
    tags: ["бургер", "бар", "футбол", "концерт", "крафт"],
    destinations: [
      {
        countryName: COUNTRIES.BELGIUM,
        text: "БЕЛЬГИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.THAILAND,
        text: "ЧЕХИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: true,
      Run: true,
    },
    level: 80,
    isOnline: false,
    name: "Петя Демин",
    id: v4(),
    imgPath: item2Desktop,
  },
  {
    isLiked: false,
    amountOfLikes: 170,
    tags: ["бургер", "бар", "футбол", "концерт", "крафт"],
    destinations: [
      {
        countryName: COUNTRIES.USA,
        text: "США",
        id: v4(),
      },
      {
        countryName: COUNTRIES.AUSTRALIA,
        text: "ЧЕХИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.DOMINICA,
        text: "ЧЕХИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: true,
      Bus: false,
      Run: false,
    },
    level: 25,
    isOnline: false,
    name: "Марк Смолов",
    id: v4(),
    imgPath: item3Desktop,
  },
  {
    isLiked: false,
    amountOfLikes: 23,
    tags: ["образование", "карьера", "учеба", "линкедин"],
    destinations: [
      {
        countryName: COUNTRIES.UK,
        text: "ВЕЛИКОБРИТАНИЯ",
        id: v4(),
      },
      {
        countryName: COUNTRIES.GERMANY,
        text: "ГЕРМАНИЯ",
        id: v4(),
      },
    ],
    transport: {
      Air: true,
      Bicycle: false,
      Bus: true,
      Run: false,
    },
    level: 50,
    isOnline: true,
    name: "Лариса Роговая",
    id: v4(),
    imgPath: item4Desktop,
  },
];

export const TABLET_PAGINATION_DATA = new Array(4)
  .fill(null)
  .map((_, index) => index + 1);
