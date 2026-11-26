import { CALENDAR_DATES, CALENDAR_TABLET_DATES, PREFAB_MONTHS } from "./constants";
import { Typography } from "../../../common/Typography";

import { useCalendar } from "./useCalendar";

import * as S from "./Calendar.styled";

export const Calendar = () => {
  const {
    mobile,
    desktop,
    calendarGrid,
    currentMonth,
    currentDay,
    finalDate,
    handleIncrementMonth,
    handleDecrementMonth,
  } = useCalendar();

  return (
    <S.Container>
      <S.DateContainer>
        <button
          className="previous-month-button"
          onClick={handleDecrementMonth}
        ></button>

        <Typography className="date">
          {PREFAB_MONTHS[currentMonth]} {currentDay}
        </Typography>

        <button className="next-month-button" onClick={handleIncrementMonth}></button>
      </S.DateContainer>

      <S.WeekDatesContainer>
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
      </S.WeekDatesContainer>

      <S.DatesList>
        {calendarGrid.map((item, index) => {
          const itemDate = item ? item.getDate() : "";

          const monthName =
            desktop && item && itemDate === 1
              ? item.toLocaleString("ru-RU", { month: "long" }).slice(0, 3)
              : null;
          const isToday = itemDate === currentDay;

          return (
            <S.DateCell key={index}>
              <Typography
                className={`date ${itemDate >= finalDate ? "future" : ""} ${itemDate < currentDay ? "disabled" : ""} ${isToday ? "today" : ""} ${itemDate >= currentDay && itemDate < finalDate ? "available" : ""} `}
              >
                {itemDate} {monthName}{" "}
              </Typography>

              {desktop && isToday && (
                <Typography className="date date-description">Заезд</Typography>
              )}
              {desktop &&
                itemDate >= currentDay &&
                itemDate === finalDate - 1 && (
                  <Typography className="date date-description">Выезд</Typography>
                )}
            </S.DateCell>
          );
        })}
      </S.DatesList>
    </S.Container>
  );
};
