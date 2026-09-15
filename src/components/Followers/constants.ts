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
    transportTypes: { Air: true, Bus: false, Run: false, Bicycle: false },
    isOnline: false,
  },
  {
    level: 80,
    avatar: "/image/feedback-mobile-2.jpg",
    flags: ["/icons/belgium.svg", "/icons/czech.svg"],
    name: "Петя Демин",
    tags: ["#бургер", "#бар", "#футбол", "#концерт", "#крафт"],
    transportTypes: { Air: true, Bus: true, Run: true, Bicycle: false },
    isOnline: true,
  },
];
