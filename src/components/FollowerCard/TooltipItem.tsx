import { useLayoutEffect, useRef, useState, type FC } from "react";
import type { HoveredItemData } from "./types";
import { TooltipContainer } from "./FollowerCard.styled";
import { Typography } from "../common/Typography";
import { createPortal } from "react-dom";

const GAP = 10;
const MARGIN = 8;
const ARROW_HALF = 8;

export const TooltipItem: FC<HoveredItemData> = ({ domElement, text }) => {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{
    top: number;
    left: number;
    arrowLeft: number;
  } | null>(null);

  useLayoutEffect(() => {
    if (!domElement) return;

    const update = () => {
      const anchor = domElement.getBoundingClientRect();
      const tip = tooltipRef.current?.getBoundingClientRect();
      if (!tip) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let top = anchor.bottom + GAP;

      let left = anchor.left + anchor.width / 2 - tip.width / 2;

      left = Math.max(MARGIN, Math.min(left, vw - tip.width - MARGIN));
      top = Math.max(MARGIN, Math.min(top, vh - tip.height - MARGIN));

      const anchorCenterX = anchor.left + anchor.width / 2;
      const arrowLeft = Math.max(
        ARROW_HALF + 4,
        Math.min(anchorCenterX - left, tip.width - ARROW_HALF - 4),
      );

      setPos({ top, left, arrowLeft });
    };

    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [domElement]);

  if (!domElement) return null;

  return createPortal(
    <TooltipContainer
      ref={tooltipRef}
      $arrowLeft={pos?.arrowLeft ?? 0}
      style={{
        top: pos?.top ?? 0,
        left: pos?.left ?? 0,
        visibility: pos ? "visible" : "hidden",
      }}
    >
      <Typography>{text}</Typography>
    </TooltipContainer>,
    document.body,
  );
};
