import { CardsContainer, Container, Label } from "./Directions.styled";
import { Typography } from "../common/Typography";
import { DirectionCard } from "./components/DirectionCard";
import { DIRECTIONS_LIST } from "./constants";
import { ButtonExpand } from "../common/index.styled";

export const Directions = () => {
  return (
    <Container>
      <Label>
        <Typography className="directions-title">Направления</Typography>

        <Typography className="directions-text">
          Мы не продаем туры и ничего не рекламируем. Люди сами пишут о странах,
          куда хотели бы отправиться и чем можно там заняться.
        </Typography>
      </Label>

      <CardsContainer>
        {DIRECTIONS_LIST.map((direction, index) => (
          <DirectionCard key={index} {...direction} />
        ))}
      </CardsContainer>

      <ButtonExpand>
        <Typography className="expand-btn-directions">Показать все</Typography>
      </ButtonExpand>
    </Container>
  );
};
