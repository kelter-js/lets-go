import type { TarificationTermProps } from "./components/TarificationTerm/types";

export const TARIFFICATION_TERMS_LIST: Omit<
  TarificationTermProps,
  "index" | "isLast"
>[] = [
  {
    description: "Базовое размещение",
    price: "Бесплатно",
    color: "var(--special-orange)",
  },
  {
    description: "Вывод на первых позициях",
    price: "99 руб./мес",
    color: "var(--special-yellow-dark)",
  },
  {
    description: "Кастомный цвет карточки",
    price: "59 руб./мес",
    color: "var(--basic-yellow)",
  },
];

export const SERVICES = [
  {
    title: "Реклама у блоггера",
    price: "300 000 руб./пост",
  },
  {
    title: "Накрутка подписчиков",
    price: "от 1 руб./шт.",
  },
  {
    title: "Лайки от ботов",
    price: "от 20 коп./лайк",
  },
  {
    title: "Ваш продакт-плейсмент",
    price: "Индивидуально",
  },
];
