import type { ReactNode } from "react";

export interface StepProps {
  color: string;
  number: number;
  stepText: string | ReactNode;
  isLast: boolean;
}
