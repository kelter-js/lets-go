import { useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";

import { getDaysInMonth } from "./utils";
import { useGetResolution } from "../../../../hooks/useGetResolutions";
import type { FormValues } from "../../../../modules/Form/types";

export const useCalendar = () => {
  const { watch } = useFormContext<FormValues>();
  const [currentDate, setNewDate] = useState(new Date());
  const { mobile, desktop } = useGetResolution();

  const changeMonth = (delta: number) =>
    setNewDate((state) => {
      const firstDayOfNewMonth = new Date(
        state.getFullYear(),
        state.getMonth() + delta,
        1,
      );
      const daysInNewMonth = getDaysInMonth(
        firstDayOfNewMonth.getFullYear(),
        firstDayOfNewMonth.getMonth(),
      );
      const day = Math.min(state.getDate(), daysInNewMonth);

      return new Date(
        firstDayOfNewMonth.getFullYear(),
        firstDayOfNewMonth.getMonth(),
        day,
      );
    });

  const handleIncrementMonth = () => changeMonth(1);
  const handleDecrementMonth = () => changeMonth(-1);

  const durationWatcher = watch("duration");

  const { calendarGrid, currentMonth, currentDay, daysInMonth } = useMemo(() => {
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    const currentDay = currentDate.getDate();

    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const currentMonthDates = new Array(daysInMonth)
      .fill(null)
      .map((_, index) => new Date(currentYear, currentMonth, index + 1));
    const startDate = currentMonthDates[0];
    const endDate = currentMonthDates[currentMonthDates.length - 1];

    const startOffset = startDate.getDay() === 0 ? 6 : startDate.getDay() - 1;

    const endOffset = endDate.getDay() === 0 ? 0 : 7 - endDate.getDay();

    // Создаём полный массив для рендера
    const calendarGrid = [
      ...Array(startOffset).fill(null),
      ...currentMonthDates,
      ...Array(endOffset).fill(null),
    ];

    return { calendarGrid, currentMonth, currentDay, daysInMonth };
  }, [currentDate]);

  const duration = Number(durationWatcher);
  const finalDate = Math.min(
    currentDay + (Number.isFinite(duration) ? duration : 0),
    daysInMonth,
  );

  return {
    mobile,
    desktop,
    calendarGrid,
    currentMonth,
    currentDay,
    finalDate,
    handleIncrementMonth,
    handleDecrementMonth,
  };
};
