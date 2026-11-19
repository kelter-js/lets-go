import { type FC } from "react";
import type { StepProps } from "./types";
import * as S from "./Step.styled";
import { Typography } from "../../../common/Typography";

export const Step: FC<StepProps> = ({ color, number, stepText, isLast }) => (
  <S.StepContainer number={number} isLast={isLast} color={color}>
    <Typography className="step-text">{stepText}</Typography>
    <Typography className="step-number">{number}</Typography>
  </S.StepContainer>
);
