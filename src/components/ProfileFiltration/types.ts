import type { Country } from "../../modules/Form/Form";
import type { TransportTypes } from "../FollowerCard/types";

export interface FollowerData {
  isLiked: boolean;
  amountOfLikes: number;
  tags: string[];
  destinations: Country[];
  transport: TransportTypes;
  level: number;
  isOnline: boolean;
  name: string;
  id: string;
  imgPath: string;
}
