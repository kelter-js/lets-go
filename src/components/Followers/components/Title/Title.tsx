import { Container } from "./Title.styled";
import { Typography } from "../../../common/Typography";

export const Title = () => (
  <Container>
    <Typography className="title-header">Попутчики</Typography>
    <Typography className="title-description">
      Все мы индивидуальны и у каждого свой взгляд на идеальный отдых. Одному
      нужен пляж и коктейль, а другому маршрут для хайкинга.
    </Typography>
    <Typography className="title-resume">
      Теперь можно легко найти единомышленников!
    </Typography>
  </Container>
);
