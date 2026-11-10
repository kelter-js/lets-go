import { useMemo, useState } from "react";
import { getDaysInMonth } from "./utils";
import {
  CALENDAR_DATES,
  CALENDAR_TABLET_DATES,
  PREFAB_MONTHS,
} from "./constants";
import {
  Container,
  DateCell,
  DateContainer,
  DatesList,
  WeekDatesContainer,
} from "./Calendar.styled";
import { Typography } from "../../../common/Typography";
import type { FormValues } from "../../../../modules/Form/Form";
import { useFormContext } from "react-hook-form";
import { useGetResolution } from "../../../../hooks/useGetResolutions";

export const Calendar = () => {
  const { watch } = useFormContext<FormValues>();
  const [currentDate, setNewDate] = useState(new Date());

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

  const { mobile, desktop } = useGetResolution();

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

  return (
    <Container>
      <DateContainer>
        <button className="backward" onClick={handleDecrementMonth}></button>

        <Typography className="date">
          {PREFAB_MONTHS[currentMonth]} {currentDay}
        </Typography>

        <button className="forward" onClick={handleIncrementMonth}></button>
      </DateContainer>

      <WeekDatesContainer>
        {(mobile ? CALENDAR_DATES : CALENDAR_TABLET_DATES).map(
          (item, index) => (
            <Typography
              key={index}
              className={`weekday ${index > 4 ? "dayoff" : ""}`}
            >
              {item}
            </Typography>
          ),
        )}
      </WeekDatesContainer>

      <DatesList>
        {calendarGrid.map((item, index) => {
          const itemDate = item ? item.getDate() : "";

          const monthName =
            desktop && item && itemDate === 1
              ? item.toLocaleString("ru-RU", { month: "long" }).slice(0, 3)
              : null;
          const isToday = itemDate === currentDay;

          return (
            <DateCell key={index}>
              <Typography
                className={`date ${itemDate >= finalDate ? "future" : ""} ${itemDate < currentDay ? "disabled" : ""} ${isToday ? "today" : ""} ${itemDate >= currentDay && itemDate < finalDate ? "available" : ""} `}
              >
                {itemDate} {monthName}{" "}
              </Typography>

              {isToday && (
                <Typography className="date date-description">Заезд</Typography>
              )}
              {itemDate >= currentDay && itemDate === finalDate - 1 && (
                <Typography className="date date-description">Выезд</Typography>
              )}
            </DateCell>
          );
        })}
      </DatesList>
    </Container>
  );
};
