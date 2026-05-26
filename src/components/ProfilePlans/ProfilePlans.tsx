import { Typography } from "../common/Typography";
import { PlanCard } from "./components/PlanCard";
import { PLANS_LIST } from "./constants";

import { Container, Content, PlansContainer } from "./ProfilePlans.styled";

export const ProfilePlans = () => (
  <Container>
    <Content>
      <Typography className="title" variant="h3">
        Мои планы:
      </Typography>

      <PlansContainer>
        {PLANS_LIST.map((plan, index) => (
          <PlanCard key={index} index={index} {...plan} />
        ))}
      </PlansContainer>
    </Content>
  </Container>
);
