import { useFormContext } from "react-hook-form";
import { useCallback, useEffect, useRef, useState } from "react";

import type { FormValues } from "../../../../modules/Catalog/types";

import * as S from "./SliderControls.styled";

export const SliderControls = () => {
  const { watch, setValue } = useFormContext<FormValues>();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const dragging = useRef<"min" | "max" | null>(null);

  const levelMin = watch("level.min") || 0;
  const levelMax = watch("level.max") || 0;

  const valuesRef = useRef({ min: levelMin, max: levelMax });
  valuesRef.current = { min: levelMin, max: levelMax };

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!dragging.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const value = Math.round(
        Math.max(0, Math.min(100, (x / rect.width) * 100)),
      );

      if (dragging.current === "min" && value < valuesRef.current.max) {
        setValue("level.min", value, { shouldDirty: true });
      } else if (dragging.current === "max" && value > valuesRef.current.min) {
        setValue("level.max", value, { shouldDirty: true });
      }
    };

    const handleUp = () => {
      dragging.current = null;
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [setValue]);

  const handlePointerDownMin = useCallback((e: React.PointerEvent) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = "min";
  }, []);

  const handlePointerDownMax = useCallback((e: React.PointerEvent) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = "max";
  }, []);

  const handleKeyDown =
    (handle: "min" | "max") => (e: React.KeyboardEvent) => {
      const { min, max } = valuesRef.current;
      const step = e.key === "PageUp" || e.key === "PageDown" ? 10 : 1;
      let next: number | null = null;

      if (handle === "min") {
        if (
          e.key === "ArrowRight" ||
          e.key === "ArrowUp" ||
          e.key === "PageUp"
        ) {
          next = min + step;
        } else if (
          e.key === "ArrowLeft" ||
          e.key === "ArrowDown" ||
          e.key === "PageDown"
        ) {
          next = min - step;
        } else if (e.key === "Home") {
          next = 0;
        } else if (e.key === "End") {
          next = max - 1;
        }

        if (next !== null && next >= 0 && next < max) {
          e.preventDefault();
          setValue("level.min", Math.min(next, 100), { shouldDirty: true });
        }

        return;
      }

      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "PageUp"
      ) {
        next = max + step;
      } else if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowDown" ||
        e.key === "PageDown"
      ) {
        next = max - step;
      } else if (e.key === "Home") {
        next = min + 1;
      } else if (e.key === "End") {
        next = 100;
      }

      if (next !== null && next > min && next <= 100) {
        e.preventDefault();
        setValue("level.max", Math.max(next, 0), { shouldDirty: true });
      }
    };

  const startCoord = containerWidth
    ? Math.ceil((containerWidth / 100) * levelMin)
    : 0;
  const endCoord = containerWidth
    ? Math.ceil((containerWidth / 100) * levelMax)
    : 0;
  const sliderWidth = Math.ceil((containerWidth / 100) * (levelMax - levelMin));

  return (
    <S.Container ref={containerRef}>
      <S.Slider />
      <S.StartCoord
        coord={startCoord}
        onPointerDown={handlePointerDownMin}
        onKeyDown={handleKeyDown("min")}
        type="button"
        role="slider"
        aria-label="Минимальный уровень"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={levelMin}
        aria-valuetext={`${levelMin}%`}
      />
      <S.EndCoord
        coord={endCoord}
        onPointerDown={handlePointerDownMax}
        onKeyDown={handleKeyDown("max")}
        type="button"
        role="slider"
        aria-label="Максимальный уровень"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={levelMax}
        aria-valuetext={`${levelMax}%`}
      />
      <S.SliderCollider start={startCoord} width={sliderWidth} />
    </S.Container>
  );
};
