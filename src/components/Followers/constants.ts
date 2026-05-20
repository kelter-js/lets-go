import type { FollowerCardProps } from "../FollowerCard/types";

export const DEFAULT_FOLLOWERS_LIST: FollowerCardProps[] = [
  {
    level: 99,
    avatar: "/image/feedback-mobile-1.jpg",
    flags: [
      "/icons/sri_lanka.svg",
      "/icons/thailand.svg",
      "/icons/seychelles.svg",
    ],
    name: "Таня Фирсова",
    tags: ["#ЗОЖ", "#ПП", "#Фитнес", "#пляж", "#авокадо", "#смузи"],
    transportTypes: { air: true, bus: false, run: false, bicycle: false },
  },
  {
    level: 80,
    avatar: "/image/feedback-mobile-2.jpg",
    flags: ["/icons/belgium.svg", "/icons/czech.svg"],
    name: "Петя Демин",
    tags: ["#бургер", "#бар", "#футбол", "#концерт", "#крафт"],
    transportTypes: { air: true, bus: true, run: true, bicycle: false },
  },
];
