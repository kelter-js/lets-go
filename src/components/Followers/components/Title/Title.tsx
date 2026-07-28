import { Container } from "./Title.styled";
import { Typography } from "../../../common/Typography";
import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const Title = () => {
  const { tablet } = useGetResolution();
  return (
    <Container>
      <Typography className="title-header">Попутчики</Typography>
      <Typography className="title-description">
        Все мы индивидуальны и у каждого свой взгляд на идеальный отдых. Одному
        нужен пляж и коктейль, {tablet && <br />}а другому маршрут для хайкинга.
      </Typography>
      <Typography className="title-resume">
        Теперь можно легко{tablet && <br />} найти единомышленников!
      </Typography>
    </Container>
  );
};
