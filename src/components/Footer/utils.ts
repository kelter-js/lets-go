import { SOCIAL_TYPES } from "./entities";

export const getIconBySocialType = (type: SOCIAL_TYPES) => {
  switch (type) {
    case SOCIAL_TYPES.FB: {
      return "/icons/fb.svg";
    }
    case SOCIAL_TYPES.VK: {
      return "/icons/vk.svg";
    }
    case SOCIAL_TYPES.INSTA: {
      return "/icons/insta.svg";
    }
    default: {
      return "/icons/insta.svg";
    }
  }
};
