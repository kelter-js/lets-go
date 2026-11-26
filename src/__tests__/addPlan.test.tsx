import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AddPlan } from "../components/AddPlan";
import { COUNTRIES } from "../components/AddPlan/constants";
import { DEFAULT_VALUES } from "../modules/Form/constants";
import type { FormValues } from "../modules/Form/types";
import { renderWithProviders } from "../test/render";
import { setViewport } from "../test/viewport";

const renderAddPlan = (overrides: Partial<FormValues> = {}) =>
  renderWithProviders(<AddPlan />, {
    withForm: true,
    formValues: { ...DEFAULT_VALUES, ...overrides },
  });

const getQuantityControls = (index: number) => {
  const input = screen.getAllByRole("spinbutton")[index] as HTMLInputElement;
  const field = input.parentElement as HTMLElement;

  return {
    input,
    decrease: within(field).getByRole("button", { name: "—" }),
    increase: within(field).getByRole("button", { name: "+" }),
  };
};

const openFirstCountryPicker = (container: HTMLElement) => {
  const selector = container.querySelector(".country-selector-title");

  expect(selector).toBeInTheDocument();
  fireEvent.click(selector as HTMLElement);
};

const getFieldSelectorMediaBackground = (
  fieldSelector: HTMLElement,
  breakpoint: string,
) => {
  const generatedClass = Array.from(fieldSelector.classList).find((className) =>
    Array.from(document.styleSheets).some((sheet) =>
      Array.from(sheet.cssRules ?? []).some((rule) =>
        rule.cssText.includes(`.${className}`),
      ),
    ),
  );

  for (const sheet of Array.from(document.styleSheets)) {
    for (const rule of Array.from(sheet.cssRules ?? [])) {
      if (
        rule.type === CSSRule.MEDIA_RULE &&
        (rule as CSSMediaRule).conditionText.includes(breakpoint)
      ) {
        for (const nested of Array.from((rule as CSSMediaRule).cssRules)) {
          if (
            nested.type === CSSRule.STYLE_RULE &&
            (nested as CSSStyleRule).selectorText.includes(`.${generatedClass}`)
          ) {
            return (nested as CSSStyleRule).style.backgroundColor;
          }
        }
      }
    }
  }

  return undefined;
};

describe("AddPlan", () => {
  describe("подписи календаря", () => {
    it("показывает Заезд и Выезд на desktop", () => {
      setViewport("desktop");
      renderAddPlan();

      expect(screen.getByText("Заезд")).toBeInTheDocument();
      expect(screen.getByText("Выезд")).toBeInTheDocument();
    });

    it("не показывает Заезд и Выезд на mobile", () => {
      setViewport("mobile");
      renderAddPlan();

      expect(screen.queryByText("Заезд")).not.toBeInTheDocument();
      expect(screen.queryByText("Выезд")).not.toBeInTheDocument();
    });
  });

  describe("шаг 3 на mobile", () => {
    it("сохраняет размер шрифта заголовка страны для линии-коннектора", () => {
      setViewport("mobile");
      const { container } = renderAddPlan();

      const countryTitle = Array.from(
        container.querySelectorAll<HTMLElement>("span.title"),
      ).find((item) => item.textContent === "Босния и Герцеговина");

      expect(countryTitle).toBeInTheDocument();
      expect(window.getComputedStyle(countryTitle as HTMLElement)).toMatchObject({
        fontSize: "18px",
        lineHeight: "18px",
        fontWeight: "500",
      });
    });

    it("высота контейнера закрывает смещённый контент до футера", () => {
      setViewport("mobile");
      const { container } = renderAddPlan();

      const section = container.firstElementChild as HTMLElement;
      const content = Array.from(container.querySelectorAll<HTMLElement>("div")).find(
        (item) => window.getComputedStyle(item).height === "2283px",
      );

      expect(content).toBeInTheDocument();

      const sectionStyle = window.getComputedStyle(section);
      const contentStyle = window.getComputedStyle(content as HTMLElement);
      const contentBottomInsideSection =
        parseFloat(contentStyle.height) +
        parseFloat(contentStyle.top) +
        parseFloat(sectionStyle.top);

      expect(parseFloat(sectionStyle.height)).toBeGreaterThanOrEqual(
        contentBottomInsideSection,
      );
    });
  });

  describe("счётчики попутчиков и длительности", () => {
    it("берёт начальные значения из DEFAULT_VALUES и меняет их кнопками", () => {
      renderAddPlan();

      const followers = getQuantityControls(0);
      const duration = getQuantityControls(1);

      expect(followers.input).toHaveValue(DEFAULT_VALUES.followers);
      expect(duration.input).toHaveValue(DEFAULT_VALUES.duration);

      fireEvent.click(followers.increase);
      expect(followers.input).toHaveValue(3);
      fireEvent.click(followers.decrease);
      expect(followers.input).toHaveValue(2);

      fireEvent.click(duration.increase);
      expect(duration.input).toHaveValue(4);
      fireEvent.click(duration.decrease);
      expect(duration.input).toHaveValue(3);
    });

    it("не опускается ниже минимума 1 попутчик и 2 дней", () => {
      renderAddPlan({ followers: 1, duration: 2 });

      const followers = getQuantityControls(0);
      const duration = getQuantityControls(1);

      fireEvent.click(followers.decrease);
      fireEvent.click(followers.decrease);
      expect(followers.input).toHaveValue(1);

      fireEvent.click(duration.decrease);
      fireEvent.click(duration.decrease);
      expect(duration.input).toHaveValue(2);
    });

    it("после пустого или нечислового значения '+' даёт минимум + 1 без NaN", () => {
      renderAddPlan();

      const followers = getQuantityControls(0);
      const duration = getQuantityControls(1);

      for (const invalidValue of ["", "abc"]) {
        fireEvent.change(followers.input, { target: { value: invalidValue } });
        fireEvent.click(followers.increase);
        expect(followers.input).toHaveValue(2);
        expect(followers.input.value).toBe("2");

        fireEvent.change(duration.input, { target: { value: invalidValue } });
        fireEvent.click(duration.increase);
        expect(duration.input).toHaveValue(3);
        expect(duration.input.value).toBe("3");
      }
    });
  });

  it("сохраняет исходные индексы полей для разреженного списка стран", () => {
    const countriesToVisitList: FormValues["countriesToVisitList"] = [
      { id: "first", countryName: COUNTRIES.BOSNIA, text: "" },
      { id: "empty", countryName: null, text: "" },
      { id: "third", countryName: COUNTRIES.CZECH, text: "" },
    ];

    const { container } = renderAddPlan({ countriesToVisitList });

    expect(container.querySelectorAll("textarea")).toHaveLength(2);
    expect(
      container.querySelector('textarea[name="countriesToVisitList.0.text"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('textarea[name="countriesToVisitList.2.text"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('textarea[name="countriesToVisitList.1.text"]'),
    ).not.toBeInTheDocument();
  });

  it("показывает статус после отправки плана", async () => {
    renderAddPlan();

    expect(screen.queryByText("План отправлен")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));

    await waitFor(() => {
      expect(screen.getByText("План отправлен")).toBeInTheDocument();
    });
  });

  describe("выбор страны", () => {
    it.each(["desktop", "tablet"] as const)(
      "в %s показывает только грид букв и список стран",
      (resolution) => {
        setViewport(resolution);
        const { container } = renderAddPlan();

        openFirstCountryPicker(container);

        expect(container.querySelector(".alphabet-container")).toBeInTheDocument();
        expect(container.querySelector(".countries-list")).toBeInTheDocument();
        expect(container.querySelector(".region-picker-container")).toBeNull();
        expect(screen.queryByRole("button", { name: "Европа" })).toBeNull();
        expect(screen.queryByRole("button", { name: "Азия" })).toBeNull();
        expect(screen.queryByText("Фильтрация по странам:")).toBeNull();
      },
    );

    it("выделяет поле синим только на desktop", () => {
      setViewport("tablet");
      const { container } = renderAddPlan();

      openFirstCountryPicker(container);

      const fieldSelector = container.querySelector(
        ".country-selector-title",
      )?.parentElement as HTMLElement;

      expect(
        getFieldSelectorMediaBackground(fieldSelector, "768px"),
      ).toBeFalsy();
      expect(getFieldSelectorMediaBackground(fieldSelector, "1150px")).toBe(
        "var(--basic-blue-light)",
      );
    });

    it("не создаёт вложенных button в пикере AddPlan", () => {
      const { container } = renderAddPlan();

      openFirstCountryPicker(container);

      expect(container.querySelector(".picker-container")).toBeInTheDocument();
      expect(document.querySelectorAll("button button")).toHaveLength(0);
    });
  });
});
