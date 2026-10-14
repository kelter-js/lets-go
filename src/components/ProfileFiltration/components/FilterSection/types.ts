import type { PropsWithChildren } from "react";

export interface FilterSectionProps extends PropsWithChildren {
  title: string;
  titleClassName?: string;
  containerClassName?: string;
  isInitiallyOpen?: boolean;
}
