import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AddPlan } from "../components/AddPlan";
import { COUNTRIES } from "../components/AddPlan/constants";
import { DEFAULT_VALUES } from "../modules/Form/constants";
import type { FormValues } from "../modules/Form/types";
import { renderWithProviders } from "../test/render";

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

describe("AddPlan", () => {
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
    it("показывает регионы и фильтрует страны по выбранному региону", () => {
      const { container } = renderAddPlan();

      openFirstCountryPicker(container);

      expect(screen.getByRole("button", { name: "Азия" })).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Острова" }),
      ).toBeInTheDocument();

      const countriesList = () =>
        within(container.querySelector(".countries-list") as HTMLElement)
          .getAllByRole("button")
          .map((button) => button.textContent);

      expect(countriesList()).not.toContain("Афганистан");

      fireEvent.click(screen.getByRole("button", { name: "Азия" }));

      expect(countriesList()).toEqual(["Афганистан"]);

      fireEvent.click(screen.getByRole("button", { name: "Острова" }));

      expect(countriesList()).toEqual(["Австралия"]);
    });

    it("не создаёт вложенных button в пикере AddPlan", () => {
      const { container } = renderAddPlan();

      openFirstCountryPicker(container);

      expect(container.querySelector(".picker-container")).toBeInTheDocument();
      expect(document.querySelectorAll("button button")).toHaveLength(0);
    });
  });
});
