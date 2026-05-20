import { type FC } from "react";
import type { StepProps } from "./types";
import { StepContainer } from "./Step.styled";
import { Typography } from "../../../common/Typography";

export const Step: FC<StepProps> = ({ color, number, stepText, isLast }) => {
  return (
    <StepContainer number={number} isLast={isLast} color={color}>
      <Typography className="step-text">{stepText}</Typography>
      <Typography className="step-number">{number}</Typography>
    </StepContainer>
  );
};
