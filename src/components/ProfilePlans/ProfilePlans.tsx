import { Typography } from "../common/Typography";
import { PlanCard } from "./components/PlanCard";
import { PLANS_LIST } from "./constants";

import * as S from "./ProfilePlans.styled";

export const ProfilePlans = () => (
  <S.Container>
    <S.Content>
      <Typography className="title" variant="h3">
        Мои планы:
      </Typography>

      <S.PlansContainer>
        {PLANS_LIST.map((plan, index) => (
          <PlanCard key={index} index={index} {...plan} />
        ))}
      </S.PlansContainer>
    </S.Content>
  </S.Container>
);
