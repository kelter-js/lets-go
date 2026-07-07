import { useFormContext } from "react-hook-form";
import type { FormValues } from "../../../../modules/Catalog/Catalog";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Container,
  Slider,
  SliderCollider,
  StartCoord,
  EndCoord,
} from "./SliderControls.styled";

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

  const startCoord = containerWidth
    ? Math.ceil((containerWidth / 100) * levelMin)
    : 0;
  const endCoord = containerWidth
    ? Math.ceil((containerWidth / 100) * levelMax)
    : 0;
  const sliderWidth = Math.ceil((containerWidth / 100) * (levelMax - levelMin));

  return (
    <Container ref={containerRef}>
      <Slider />
      <StartCoord
        coord={startCoord}
        onPointerDown={handlePointerDownMin}
        type="button"
      />
      <EndCoord
        coord={endCoord}
        onPointerDown={handlePointerDownMax}
        type="button"
      />
      <SliderCollider start={startCoord} width={sliderWidth} />
    </Container>
  );
};
