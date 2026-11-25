import { v4 } from "uuid";

import { TAGS } from "../../components/ProfileEdit/constants";
import { COUNTRIES } from "../../components/AddPlan/constants";

export const DEFAULT_VALUES = {
  tags: TAGS.join(" "),
  followers: 2,
  duration: 3,
  childrensAllowed: true,
  countriesToVisitList: [
    { countryName: COUNTRIES.BOSNIA, id: v4(), text: "" },
    { countryName: COUNTRIES.CZECH, id: v4(), text: "" },
  ],
};
