import { type FC, type MouseEventHandler } from "react";

export interface IconProps {
  iconPath?: string;
  iconName?: string;
  className?: string;
  onMouseLeave?: VoidFunction;
  onMouseEnter?: MouseEventHandler;
}

export const Icon: FC<IconProps> = ({
  iconPath,
  iconName,
  className,
  onMouseEnter,
  onMouseLeave,
}) => (
  <img
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    src={iconPath ?? iconName}
    className={className ?? "svg-icon"}
  />
);
