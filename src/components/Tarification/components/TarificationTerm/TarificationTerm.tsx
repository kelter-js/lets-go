import type { FC } from "react";

import type { TarificationTermProps } from "./types";
import { Typography } from "../../../common/Typography";

import * as S from "./TarificationTerm.styled";

export const TarificationTerm: FC<TarificationTermProps> = ({
  color,
  description,
  index,
  price,
  isLast,
}) => {
  return (
    <S.Term isLast={isLast}>
      <S.DescriptionContainer>
        <Typography className="term-text">{description}</Typography>
        <Typography className="term-text">{price}</Typography>
      </S.DescriptionContainer>

      <S.Counter color={color}>{index}</S.Counter>
    </S.Term>
  );
};
