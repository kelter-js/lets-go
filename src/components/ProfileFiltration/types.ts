import type { Country } from "../../modules/Form/types";
import type { TransportTypes } from "../FollowerCard/types";

export interface FollowerData {
  isLiked: boolean;
  amountOfLikes: number | string;
  tags: string[];
  destinations: Country[];
  transport: TransportTypes;
  level: number;
  isOnline: boolean;
  name: string;
  id: string;
  imgPath: string;
}
