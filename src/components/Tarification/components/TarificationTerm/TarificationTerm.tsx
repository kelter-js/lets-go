import type { FC } from "react";
import type { TarificationTermProps } from "./types";
import { Counter, DescriptionContainer, Term } from "./TarificationTerm.styled";
import { Typography } from "../../../common/Typography";

export const TarificationTerm: FC<TarificationTermProps> = ({
  color,
  description,
  index,
  price,
  isLast,
}) => {
  return (
    <Term isLast={isLast}>
      <DescriptionContainer>
        <Typography className="term-text">{description}</Typography>
        <Typography className="term-text">{price}</Typography>
      </DescriptionContainer>

      <Counter color={color}>{index}</Counter>
    </Term>
  );
};
