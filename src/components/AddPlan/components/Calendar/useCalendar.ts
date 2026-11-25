import { useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";

import { getDaysInMonth } from "./utils";
import { useGetResolution } from "../../../../hooks/useGetResolutions";
import type { FormValues } from "../../../../modules/Form/types";

export const useCalendar = () => {
  const { watch } = useFormContext<FormValues>();
  const [currentDate, setNewDate] = useState(new Date());
  const { mobile, desktop } = useGetResolution();

  const handleIncrementMonth = () =>
    setNewDate((state) => {
      const newDate = new Date();
      newDate.setMonth(state.getMonth() + 1);
      return newDate;
    });

  const handleDecrementMonth = () =>
    setNewDate((state) => {
      const newDate = new Date();
      newDate.setMonth(state.getMonth() - 1);
      return newDate;
    });

  const durationWatcher = watch("duration");

  const { calendarGrid, currentMonth, currentDay } = useMemo(() => {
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

    return { calendarGrid, currentMonth, currentDay };
  }, [currentDate]);

  const finalDate = currentDay + (durationWatcher || 0);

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
