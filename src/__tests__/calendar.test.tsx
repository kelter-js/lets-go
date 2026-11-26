import { act, fireEvent, screen } from "@testing-library/react";
import { useFormContext } from "react-hook-form";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Calendar } from "../components/AddPlan/components/Calendar";
import { useCalendar } from "../components/AddPlan/components/Calendar/useCalendar";
import { getDaysInMonth } from "../components/AddPlan/components/Calendar/utils";
import { DEFAULT_VALUES } from "../modules/Form/constants";
import type { FormValues } from "../modules/Form/types";
import { renderHookWithForm, renderWithProviders } from "../test/render";

const renderCalendarHook = (overrides: Partial<FormValues> = {}) =>
  renderHookWithForm(
    () => ({
      ...useCalendar(),
      setValue: useFormContext<FormValues>().setValue,
    }),
    { ...DEFAULT_VALUES, ...overrides },
  );

const getMonthDates = (calendarGrid: Array<Date | null>) =>
  calendarGrid.filter((item): item is Date => item !== null);

afterEach(() => {
  vi.useRealTimers();
});

describe("useCalendar", () => {
  it("ограничивает 31 января 2026 года 28 февраля при переходе вперёд", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 31, 12));

    const { result } = renderCalendarHook({ duration: 10 });

    expect(result.current.currentMonth).toBe(0);
    expect(result.current.currentDay).toBe(31);
    expect(result.current.finalDate).toBe(31);

    act(() => {
      result.current.handleIncrementMonth();
    });

    expect(result.current.currentMonth).toBe(1);
    expect(result.current.currentDay).toBe(28);
    expect(result.current.finalDate).toBe(28);

    const februaryDates = getMonthDates(result.current.calendarGrid);
    expect(februaryDates).toHaveLength(28);
    expect(februaryDates[0]).toEqual(new Date(2026, 1, 1));
    expect(februaryDates[februaryDates.length - 1]).toEqual(
      new Date(2026, 1, 28),
    );
  });

  it("переходит из января 2026 в декабрь 2025 и обратно без сброса года", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 31, 12));

    const { result } = renderCalendarHook();

    act(() => {
      result.current.handleDecrementMonth();
    });

    expect(result.current.currentMonth).toBe(11);
    expect(result.current.currentDay).toBe(31);
    const decemberDates = getMonthDates(result.current.calendarGrid);
    expect(decemberDates[0]).toEqual(new Date(2025, 11, 1));
    expect(decemberDates[decemberDates.length - 1]).toEqual(
      new Date(2025, 11, 31),
    );

    act(() => {
      result.current.handleIncrementMonth();
    });

    expect(result.current.currentMonth).toBe(0);
    expect(result.current.currentDay).toBe(31);
    const januaryDates = getMonthDates(result.current.calendarGrid);
    expect(januaryDates[0]).toEqual(new Date(2026, 0, 1));
    expect(januaryDates[januaryDates.length - 1]).toEqual(
      new Date(2026, 0, 31),
    );
  });

  it("берёт finalDate из формы и реагирует на изменение duration", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 10, 12));

    const { result } = renderCalendarHook({ duration: 5 });

    expect(result.current.finalDate).toBe(15);

    act(() => {
      result.current.setValue("duration", 7);
    });
    expect(result.current.finalDate).toBe(17);
  });

  it.each([
    { label: "большое число", duration: 999, expected: 31 },
    { label: "NaN", duration: Number.NaN, expected: 10 },
    { label: "Infinity", duration: Number.POSITIVE_INFINITY, expected: 10 },
    {
      label: "нечисловая строка",
      duration: "abc" as unknown as number,
      expected: 10,
    },
  ])("не выводит finalDate за daysInMonth для $label", ({ duration, expected }) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 10, 12));

    const { result } = renderCalendarHook({ duration });

    expect(result.current.finalDate).toBe(expected);
    expect(result.current.finalDate).toBeLessThanOrEqual(
      getDaysInMonth(2026, 0),
    );
  });
});

describe("getDaysInMonth", () => {
  it("учитывает високосный год", () => {
    expect(getDaysInMonth(2024, 1)).toBe(29);
    expect(getDaysInMonth(2025, 1)).toBe(28);
    expect(getDaysInMonth(2024, 3)).toBe(30);
    expect(getDaysInMonth(2026, 0)).toBe(31);
  });
});

describe("Calendar", () => {
  it("переключает месяцы кнопками и сохраняет день при обратном переходе", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 15, 12));

    renderWithProviders(<Calendar />, {
      withForm: true,
      formValues: { ...DEFAULT_VALUES, duration: 1 },
    });

    expect(screen.getByText("Январь 15")).toBeInTheDocument();

    fireEvent.click(document.querySelector(".next-month-button") as HTMLElement);
    expect(screen.getByText("Февраль 15")).toBeInTheDocument();

    fireEvent.click(
      document.querySelector(".previous-month-button") as HTMLElement,
    );
    expect(screen.getByText("Январь 15")).toBeInTheDocument();
  });
});
