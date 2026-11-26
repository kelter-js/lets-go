import { act, fireEvent, renderHook, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type {
  ChangeEvent,
  PropsWithChildren,
  ReactNode,
} from "react";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { PickCountryList } from "../components/AddPlan/components/PickCountryList";
import {
  COUNTRIES,
  REGIONS,
  REGIONS_TRANSLATED,
} from "../components/AddPlan/constants";
import { Catalog } from "../modules/Catalog/Catalog";
import {
  DEFAULT_VALUES as CATALOG_DEFAULT_VALUES,
  Food,
  Hobby,
  Music,
  Transport,
} from "../modules/Catalog/constants";
import type { FormValues as CatalogFormValues } from "../modules/Catalog/types";
import { FilterSection } from "../components/ProfileFiltration/components/FilterSection";
import { FilterSidebar } from "../components/ProfileFiltration/components/FilterSidebar";
import { useFilterForm } from "../components/ProfileFiltration/components/FilterSidebar/useFilterForm";
import { useFilterSection } from "../components/ProfileFiltration/components/FilterSection/useFilterSection";
import { SliderControls } from "../components/ProfileFiltration/components/SliderControls";
import { useCountryPicker } from "../components/ProfileFiltration/useCountryPicker";
import { renderWithProviders } from "../test/render";
import { setViewport } from "../test/viewport";

const CatalogFormWrapper = ({
  children,
  values,
}: PropsWithChildren<{ values?: Partial<CatalogFormValues> }>) => {
  const methods = useForm<CatalogFormValues>({
    defaultValues: { ...CATALOG_DEFAULT_VALUES, ...values },
  });

  return <FormProvider {...methods}>{children}</FormProvider>;
};

const FormProbe = () => {
  const { watch, setValue } = useFormContext<CatalogFormValues>();

  return (
    <>
      <output data-testid="form-values">{JSON.stringify(watch())}</output>
      <button
        type="button"
        data-testid="set-level"
        onClick={() => {
          setValue("level.min", 10);
          setValue("level.max", 50);
        }}
      >
        set level
      </button>
    </>
  );
};

const readForm = (): CatalogFormValues =>
  JSON.parse(screen.getByTestId("form-values").textContent ?? "{}");

const renderCatalogForm = (
  ui: ReactNode,
  values?: Partial<CatalogFormValues>,
) =>
  renderWithProviders(
    <CatalogFormWrapper values={values}>
      {ui}
      <FormProbe />
    </CatalogFormWrapper>,
  );

const getCheckbox = (name: string) =>
  screen.getByRole("checkbox", { name });

const getSectionToggle = (container: HTMLElement, titleClassName: string) => {
  const title = container.querySelector(`.filter-section-title.${titleClassName}`);
  const button = title?.parentElement?.querySelector("button.open-filter-field-btn");

  if (!button) {
    throw new Error(`Не найдена кнопка секции ${titleClassName}`);
  }

  return button as HTMLButtonElement;
};

const getTransportButton = (type: Transport) => {
  const icon = document.querySelector(`img.${type}`);
  const button = icon?.closest("button");

  if (!button) {
    throw new Error(`Не найдена кнопка транспорта ${type}`);
  }

  return button as HTMLButtonElement;
};

describe("FilterSidebar", () => {
  it("desktop: берёт начальные значения из DEFAULT_VALUES каталога", async () => {
    const user = userEvent.setup();
    const { container } = renderCatalogForm(<FilterSidebar />);

    await user.click(getSectionToggle(container, "hobby"));
    expect(getCheckbox("Музыка")).toBeInTheDocument();
    expect(getCheckbox("Тяжелый рок")).toBeInTheDocument();
    expect(getCheckbox("Русский рэп")).toBeInTheDocument();
    expect(getCheckbox("Евроденс")).toBeInTheDocument();
    expect(getCheckbox("Путешествия")).toBeInTheDocument();
    expect(screen.queryByRole("checkbox", { name: "Рыба" })).toBeNull();

    const levelInputs = Array.from(
      container.querySelectorAll<HTMLInputElement>('input[type="text"]'),
    );
    expect(levelInputs.map((input) => input.value)).toEqual(["30", "100"]);
    expect(readForm()).toEqual(CATALOG_DEFAULT_VALUES);
  });

  it("desktop: кнопка секции открывает и закрывает её содержимое", async () => {
    const user = userEvent.setup();
    const { container } = renderCatalogForm(<FilterSidebar />);

    expect(
      screen.queryByRole("checkbox", { name: "Путешествия" }),
    ).not.toBeInTheDocument();

    await user.click(getSectionToggle(container, "hobby"));
    expect(getCheckbox("Путешествия")).toBeInTheDocument();

    await user.click(getSectionToggle(container, "hobby"));
    expect(
      screen.queryByRole("checkbox", { name: "Путешествия" }),
    ).not.toBeInTheDocument();
  });

  it("tablet: все секции раскрыты, заголовки с двоеточием и кнопок нет", () => {
    setViewport("tablet");
    const { container } = renderCatalogForm(<FilterSidebar />);

    expect(screen.getByText("хобби:")).toBeInTheDocument();
    expect(screen.getByText("музыка:")).toBeInTheDocument();
    expect(screen.getByText("еда:")).toBeInTheDocument();
    expect(screen.getByText("транспорт:")).toBeInTheDocument();
    expect(screen.getByText("Левел:")).toBeInTheDocument();
    expect(getCheckbox("Спортзал")).toBeInTheDocument();
    expect(getCheckbox("Мясоед")).toBeInTheDocument();
    expect(container.querySelectorAll(".open-filter-field-btn")).toHaveLength(0);
    expect(container.querySelectorAll(".title-divider")).toHaveLength(1);
    expect(container.querySelectorAll(".submit-divider")).toHaveLength(1);
  });

  it("mobile: секции закрыты, заголовки без двоеточия и есть кнопки раскрытия", () => {
    setViewport("mobile");
    const { container } = renderCatalogForm(<FilterSidebar />);

    expect(screen.getByText("хобби")).toBeInTheDocument();
    expect(screen.queryByText("хобби:")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("checkbox", { name: "Тяжелый рок" }),
    ).not.toBeInTheDocument();
    expect(container.querySelectorAll(".open-filter-field-btn")).toHaveLength(5);
    expect(container.querySelectorAll(".title-divider")).toHaveLength(0);
  });

  it("desktop: чекбокси хобби, музыки и еды меняют значения формы", async () => {
    const user = userEvent.setup();
    const { container } = renderCatalogForm(<FilterSidebar />);

    await user.click(getSectionToggle(container, "hobby"));
    const travel = getCheckbox("Путешествия");
    await user.click(travel);
    expect(travel).toBeChecked();
    expect(readForm().hobbies).toEqual([Hobby.Music, Hobby.Travel]);

    await user.click(travel);
    expect(readForm().hobbies).toEqual([Hobby.Music]);

    const eurodance = getCheckbox("Евроденс");
    await user.click(eurodance);
    expect(readForm().music).toEqual([
      Music.HeavyRock,
      Music.RussianRap,
      Music.Eurodance,
    ]);
    await user.click(eurodance);
    expect(readForm().music).toEqual([Music.HeavyRock, Music.RussianRap]);

    await user.click(getSectionToggle(container, "food"));
    await user.click(getCheckbox("Рыба"));
    expect(readForm().food).toEqual([Food.Fish]);
  });

  it("desktop: переключение transport добавляет и удаляет тип из формы", async () => {
    const user = userEvent.setup();
    renderCatalogForm(<FilterSidebar />);

    expect(readForm().transport).toEqual([Transport.Bus]);

    await user.click(getTransportButton(Transport.Air));
    expect(readForm().transport).toEqual([Transport.Bus, Transport.Air]);

    await user.click(getTransportButton(Transport.Air));
    expect(readForm().transport).toEqual([Transport.Bus]);
  });

  it("поля уровня принимают значения 0..100 и игнорируют некорректный ввод", () => {
    const { container } = renderCatalogForm(<FilterSidebar />);
    const [minInput, maxInput] = Array.from(
      container.querySelectorAll<HTMLInputElement>('input[type="text"]'),
    );

    fireEvent.change(minInput, { target: { value: "50" } });
    expect(readForm().level.min).toBe(50);

    for (const invalid of ["101", "-1", "abc"]) {
      fireEvent.change(minInput, { target: { value: invalid } });
      expect(readForm().level.min).toBe(50);
    }

    fireEvent.change(minInput, { target: { value: "0" } });
    expect(readForm().level.min).toBe(0);
    fireEvent.change(maxInput, { target: { value: "100" } });
    expect(readForm().level.max).toBe(100);

    fireEvent.change(maxInput, { target: { value: "" } });
    expect(readForm().level.max).toBe("");
    expect(maxInput).toHaveValue("");
  });

  it("desktop: чекбоксы используют имена своих групп формы", async () => {
    const user = userEvent.setup();
    const { container } = renderCatalogForm(<FilterSidebar />);

    await user.click(getSectionToggle(container, "hobby"));

    expect(getCheckbox("Путешествия")).toHaveAttribute("name", "hobbies");
    expect(getCheckbox("Евроденс")).toHaveAttribute("name", "music");

    await user.click(getSectionToggle(container, "food"));

    expect(getCheckbox("Рыба")).toHaveAttribute("name", "food");
  });

  it("кнопка «Показать» не сбрасывает изменения формы", async () => {
    const user = userEvent.setup();
    const { container } = renderCatalogForm(<FilterSidebar />);
    const [minInput] = Array.from(
      container.querySelectorAll<HTMLInputElement>('input[type="text"]'),
    );

    fireEvent.change(minInput, { target: { value: "42" } });
    await user.click(screen.getByRole("button", { name: "Показать" }));

    expect(readForm().level.min).toBe(42);
  });
});

describe("useFilterForm", () => {
  it("возвращает списки каталога и переводы для desktop", () => {
    const { result } = renderHook(() => useFilterForm(), {
      wrapper: ({ children }) => (
        <CatalogFormWrapper>{children}</CatalogFormWrapper>
      ),
    });

    expect(result.current.tablet).toBe(false);
    expect(result.current.desktop).toBe(true);
    expect(result.current.hobbiesList).toEqual(Object.keys(Hobby));
    expect(result.current.musicList).toEqual(Object.keys(Music));
    expect(result.current.foodList).toEqual(Object.keys(Food));
    expect(result.current.transportList).toEqual(Object.keys(Transport));
    expect(result.current.hobbiesWatcher).toEqual(CATALOG_DEFAULT_VALUES.hobbies);
    expect(result.current.transportMap).toEqual({
      Air: false,
      Bus: true,
      Bicycle: false,
      Run: false,
    });
    expect(Object.values(result.current.hobbySource)).toContain("Музыка");
  });

  it("на tablet использует укороченные списки хобби и еды", () => {
    setViewport("tablet");

    const { result } = renderHook(() => useFilterForm(), {
      wrapper: ({ children }) => (
        <CatalogFormWrapper>{children}</CatalogFormWrapper>
      ),
    });

    expect(result.current.tablet).toBe(true);
    expect(result.current.hobbiesList).not.toContain(Hobby.Music);
    expect(result.current.foodList).not.toContain(Food.Fish);
    expect(Object.values(result.current.hobbySource)).toContain("Спортзал");
    expect(Object.values(result.current.foodSource)).toContain("Веган-сыроед");
  });

  it("работа с пустыми массивами формы не ломает обработчики", () => {
    const { result } = renderHook(() => useFilterForm(), {
      wrapper: ({ children }) => (
        <CatalogFormWrapper
          values={{
            hobbies: undefined,
            music: undefined,
            food: undefined,
            transport: undefined,
          }}
        >
          {children}
        </CatalogFormWrapper>
      ),
    });

    expect(result.current.hobbiesWatcher).toEqual([]);
    expect(result.current.transportMap).toEqual({
      Air: false,
      Bus: false,
      Bicycle: false,
      Run: false,
    });

    act(() => result.current.handleHobbyChange("Travel", true));
    expect(result.current.hobbiesWatcher).toEqual([Hobby.Travel]);

    act(() => result.current.handleMusicChange("Eurodance", true));
    expect(result.current.musicWatcher).toEqual([Music.Eurodance]);

    act(() => result.current.handleFoodChange("Fish", true));
    expect(result.current.foodWatcher).toEqual([Food.Fish]);

    act(() => result.current.handleTransportToggle(Transport.Air));
    expect(result.current.transportMap.Air).toBe(true);
  });

  it("getLevelChangeHandler пропускает только числа от 0 до 100 и пустую строку", () => {
    const { result } = renderHook(() => useFilterForm(), {
      wrapper: ({ children }) => (
        <CatalogFormWrapper>{children}</CatalogFormWrapper>
      ),
    });
    const onChange = vi.fn();
    const handler = result.current.getLevelChangeHandler(onChange);
    const changeEvent = (value: string) =>
      ({ target: { value } }) as ChangeEvent<HTMLInputElement>;

    handler(changeEvent(""));
    handler(changeEvent("75"));
    handler(changeEvent("101"));
    handler(changeEvent("-1"));
    handler(changeEvent("abc"));

    expect(onChange.mock.calls).toEqual([[""], [75]]);
  });
});

describe("FilterSection и useFilterSection", () => {
  it("по умолчанию скрывает детей и показывает кнопку раскрытия", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(
      <FilterSection title="хобби" titleClassName="hobby">
        <span>контент секции</span>
      </FilterSection>,
    );

    expect(screen.getByText("хобби")).toBeInTheDocument();
    expect(screen.queryByText("контент секции")).not.toBeInTheDocument();

    const toggle = getSectionToggle(container, "hobby");
    await user.click(toggle);
    expect(screen.getByText("контент секции")).toBeInTheDocument();

    await user.click(toggle);
    expect(screen.queryByText("контент секции")).not.toBeInTheDocument();
  });

  it("isInitiallyOpen показывает детей сразу и позволяет их скрыть", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(
      <FilterSection title="музыка" titleClassName="music" isInitiallyOpen>
        <span>список музыки</span>
      </FilterSection>,
    );

    expect(screen.getByText("список музыки")).toBeInTheDocument();
    await user.click(getSectionToggle(container, "music"));
    expect(screen.queryByText("список музыки")).not.toBeInTheDocument();
  });

  it("на tablet всегда показывает детей и не рендерит кнопку", () => {
    setViewport("tablet");
    const { container } = renderWithProviders(
      <FilterSection title="еда:" isInitiallyOpen={false}>
        <span>список еды</span>
      </FilterSection>,
    );

    expect(screen.getByText("список еды")).toBeInTheDocument();
    expect(container.querySelector(".open-filter-field-btn")).toBeNull();
  });

  it("useFilterSection переключает состояние и не закрывается на tablet", () => {
    const { result, rerender } = renderHook(
      ({ initiallyOpen }: { initiallyOpen?: boolean }) =>
        useFilterSection(initiallyOpen),
      { initialProps: { initiallyOpen: false } },
    );

    expect(result.current.isCurrentStateOpen).toBe(false);
    act(() => result.current.toggle());
    expect(result.current.isCurrentStateOpen).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.isCurrentStateOpen).toBe(false);

    rerender({ initiallyOpen: true });
    expect(result.current.isCurrentStateOpen).toBe(true);
    rerender({ initiallyOpen: false });
    expect(result.current.isCurrentStateOpen).toBe(true);

    setViewport("tablet");
    expect(result.current.tablet).toBe(true);
    act(() => result.current.toggle());
    act(() => result.current.toggle());
    expect(result.current.isCurrentStateOpen).toBe(true);
  });
});

describe("SliderControls", () => {
  const renderSlider = (values?: Partial<CatalogFormValues>) => {
    const result = renderCatalogForm(<SliderControls />, values);
    const slider = screen.getByTestId("form-values").previousElementSibling as HTMLElement;
    const rect = {
      left: 0,
      top: 0,
      width: 200,
      height: 10,
      right: 200,
      bottom: 10,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect;

    Object.defineProperty(slider, "getBoundingClientRect", {
      configurable: true,
      value: () => rect,
    });
    act(() => window.dispatchEvent(new Event("resize")));

    return { ...result, slider, handles: slider.querySelectorAll("button") };
  };

  it("отображает позиции handle из формы и реагирует на её обновление", () => {
    const { slider } = renderSlider();
    const handles = slider.querySelectorAll("button");

    expect(handles).toHaveLength(2);
    expect(handles[0]).toHaveStyle({ left: "60px" });
    expect(handles[1]).toHaveStyle({ left: "200px" });

    fireEvent.click(screen.getByTestId("set-level"));

    const updated = slider.querySelectorAll("button");
    expect(updated[0]).toHaveStyle({ left: "20px" });
    expect(updated[1]).toHaveStyle({ left: "100px" });
    expect(readForm().level).toEqual({ min: 10, max: 50 });
  });

  it("перетаскивание меняет level, ограничивает значения 0..100 и останавливается на pointerup", () => {
    const { handles } = renderSlider();
    const [minHandle, maxHandle] = Array.from(handles);

    for (const handle of [minHandle, maxHandle]) {
      Object.defineProperty(handle, "setPointerCapture", {
        configurable: true,
        value: vi.fn(),
      });
    }

    fireEvent.pointerDown(minHandle, { pointerId: 1 });
    fireEvent.pointerMove(window, { clientX: 50 });
    expect(readForm().level.min).toBe(25);

    fireEvent.pointerMove(window, { clientX: -100 });
    expect(readForm().level.min).toBe(0);

    fireEvent.pointerMove(window, { clientX: 300 });
    expect(readForm().level.min).toBe(0);

    fireEvent.pointerUp(window);
    fireEvent.pointerMove(window, { clientX: 80 });
    expect(readForm().level.min).toBe(0);

    fireEvent.pointerDown(maxHandle, { pointerId: 2 });
    fireEvent.pointerMove(window, { clientX: 120 });
    expect(readForm().level.max).toBe(60);
    fireEvent.pointerMove(window, { clientX: 1000 });
    expect(readForm().level.max).toBe(100);
  });

  it("не позволяет handle пересечь противоположную границу диапазона", () => {
    const { handles } = renderSlider({ level: { min: 30, max: 40 } });
    const [minHandle, maxHandle] = Array.from(handles);

    for (const handle of [minHandle, maxHandle]) {
      Object.defineProperty(handle, "setPointerCapture", {
        configurable: true,
        value: vi.fn(),
      });
    }

    fireEvent.pointerDown(minHandle, { pointerId: 1 });
    fireEvent.pointerMove(window, { clientX: 150 });
    expect(readForm().level.min).toBe(30);

    fireEvent.pointerUp(window);
    fireEvent.pointerDown(maxHandle, { pointerId: 2 });
    fireEvent.pointerMove(window, { clientX: 20 });
    expect(readForm().level.max).toBe(40);
  });

  it("управляется с клавиатуры и открывает диапазон через ARIA slider", () => {
    const { slider } = renderSlider();
    const minHandle = screen.getByRole("slider", { name: "Минимальный уровень" });
    const maxHandle = screen.getByRole("slider", { name: "Максимальный уровень" });

    expect(slider.contains(minHandle)).toBe(true);
    expect(minHandle).toHaveAttribute("aria-valuemin", "0");
    expect(minHandle).toHaveAttribute("aria-valuemax", "100");
    expect(minHandle).toHaveAttribute("aria-valuenow", "30");
    expect(maxHandle).toHaveAttribute("aria-valuenow", "100");

    fireEvent.keyDown(minHandle, { key: "ArrowRight" });
    expect(readForm().level.min).toBe(31);

    fireEvent.keyDown(minHandle, { key: "PageUp" });
    expect(readForm().level.min).toBe(41);

    fireEvent.keyDown(maxHandle, { key: "ArrowLeft" });
    expect(readForm().level.max).toBe(99);

    fireEvent.keyDown(maxHandle, { key: "Home" });
    expect(readForm().level.max).toBe(42);

    fireEvent.keyDown(minHandle, { key: "End" });
    expect(readForm().level.min).toBe(41);
    expect(minHandle).toHaveAttribute("aria-valuenow", "41");
    expect(maxHandle).toHaveAttribute("aria-valuenow", "42");
  });
});

describe("useCountryPicker", () => {
  const CountryPickerProbe = () => {
    const {
      mobile,
      desktop,
      isCountryPickerOpen,
      regionsList,
      handleToggleList,
      handleNavigateToMain,
    } = useCountryPicker();
    const { pathname } = useLocation();

    return (
      <div data-testid="country-picker-probe">
        <output data-testid="picker-state">
          {JSON.stringify({
            mobile,
            desktop,
            isCountryPickerOpen,
            regionsList,
            pathname,
          })}
        </output>
        <button type="button" onClick={handleToggleList}>
          toggle
        </button>
        <button type="button" onClick={handleNavigateToMain}>
          home
        </button>
      </div>
    );
  };

  const readPicker = () =>
    JSON.parse(screen.getByTestId("picker-state").textContent ?? "{}");

  it("на desktop показывает регионы, переключает список и уходит на главную", async () => {
    const user = userEvent.setup();
    renderWithProviders(<CountryPickerProbe />, { route: "/catalog" });

    expect(readPicker()).toMatchObject({
      mobile: false,
      desktop: true,
      isCountryPickerOpen: false,
      regionsList: Object.keys(REGIONS),
      pathname: "/catalog",
    });

    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(readPicker().isCountryPickerOpen).toBe(true);
    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(readPicker().isCountryPickerOpen).toBe(false);

    await user.click(screen.getByRole("button", { name: "home" }));
    expect(readPicker().pathname).toBe("/");
  });

  it("на mobile прячет список регионов хука", () => {
    setViewport("mobile");
    renderWithProviders(<CountryPickerProbe />);

    expect(readPicker()).toMatchObject({
      mobile: true,
      desktop: false,
      isCountryPickerOpen: false,
      regionsList: [],
    });
  });
});

describe("PickCountryList variant withList", () => {
  const getLetterButton = (container: HTMLElement, letter: string) => {
    const button = Array.from(
      container.querySelectorAll<HTMLButtonElement>("button.selector-btn"),
    ).find(
      (item) => item.firstElementChild?.textContent?.trim().toUpperCase() === letter,
    );

    if (!button) {
      throw new Error(`Не найдена буква ${letter}`);
    }

    return button;
  };

  it("показывает вложенные button стран и передаёт выбранную страну в onApplyCountry", () => {
    const onApplyCountry = vi.fn();
    const { container } = renderWithProviders(
      <PickCountryList withList onApplyCountry={onApplyCountry} />,
    );

    const nestedLists = container.querySelectorAll(".countries-list");
    expect(nestedLists.length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".countries-list button").length).toBeGreaterThan(0);
    expect(container.querySelectorAll("button button").length).toBeGreaterThan(0);

    const letterB = getLetterButton(container, "Б");
    fireEvent.click(within(letterB).getByRole("button", { name: "Бельгия" }));
    expect(onApplyCountry).toHaveBeenCalledWith(COUNTRIES.BELGIUM);

    fireEvent.click(screen.getByRole("button", { name: REGIONS_TRANSLATED.Asia }));
    const letterT = getLetterButton(container, "Т");
    fireEvent.click(within(letterT).getByRole("button", { name: "Таиланд" }));
    expect(onApplyCountry).toHaveBeenCalledWith(COUNTRIES.THAILAND);
  });

  it("на mobile не показывает заголовок фильтрации на desktop", () => {
    setViewport("mobile");
    const { container } = renderWithProviders(
      <PickCountryList withList onApplyCountry={vi.fn()} />,
    );

    expect(container.querySelector(".filter-title-name")).toBeNull();
    expect(container.querySelectorAll("button.selector-btn")).toHaveLength(25);
  });

  it("mobile: страны рендерятся отдельным списком под гридом алфавита", () => {
    setViewport("mobile");
    const onApplyCountry = vi.fn();
    const { container } = renderWithProviders(
      <PickCountryList withList onApplyCountry={onApplyCountry} />,
    );

    const alphabet = container.querySelector(
      ".alphabet-container",
    ) as HTMLElement;
    expect(alphabet.querySelectorAll(".countries-list")).toHaveLength(0);

    const lists = container.querySelectorAll(".countries-list");
    expect(lists).toHaveLength(1);
    expect(lists[0].previousElementSibling).toBe(alphabet);
    expect(lists[0].querySelectorAll("button").length).toBeGreaterThan(0);

    fireEvent.click(lists[0].querySelector("button") as HTMLButtonElement);
    expect(onApplyCountry).toHaveBeenCalledTimes(1);
  });

  it("tablet: в сетке букв только буквы, список стран остаётся отдельным", () => {
    setViewport("tablet");
    const { container } = renderWithProviders(
      <PickCountryList withList onApplyCountry={vi.fn()} />,
    );

    const alphabet = container.querySelector(
      ".alphabet-container",
    ) as HTMLElement;
    expect(alphabet.querySelectorAll(".countries-list")).toHaveLength(0);
    expect(alphabet.querySelectorAll("button button")).toHaveLength(0);

    const lists = container.querySelectorAll(".countries-list");
    expect(lists).toHaveLength(1);
    expect(lists[0].previousElementSibling).toBe(alphabet);
  });

  it("desktop: страны под буквами сохраняют исходные стили шрифта", () => {
    setViewport("desktop");
    const { container } = renderWithProviders(
      <PickCountryList withList onApplyCountry={vi.fn()} />,
    );

    const nestedTitle = container.querySelector(
      ".alphabet-container .countries-list .title",
    ) as HTMLElement;

    expect(nestedTitle).toBeInTheDocument();
    expect(nestedTitle).toHaveClass("country-title", "title");
    expect(window.getComputedStyle(nestedTitle)).toMatchObject({
      fontSize: "16px",
      lineHeight: "22px",
      fontWeight: "400",
    });
  });
});

describe("ProfileFiltration: country picker и no-op кнопки", () => {
  const LocationProbe = () => {
    const { pathname } = useLocation();

    return <output data-testid="catalog-path">{pathname}</output>;
  };

  const renderFiltration = (route = "/catalog") =>
    renderWithProviders(
      <>
        <LocationProbe />
        <Catalog />
      </>,
      { route },
    );

  it("desktop: «Показать всё» открывает список, выбор страны и «Свернуть» закрывают его", async () => {
    const user = userEvent.setup();
    const { container } = renderFiltration();

    expect(container.querySelector(".picker-container")).toBeNull();
    expect(screen.getByText(REGIONS_TRANSLATED.Europe)).toBeInTheDocument();

    await user.click(screen.getByText("Показать всё"));
    expect(container.querySelector(".picker-container")).toBeInTheDocument();

    const picker = container.querySelector(".picker-container") as HTMLElement;
    const letterB = Array.from(
      picker.querySelectorAll<HTMLButtonElement>("button.selector-btn"),
    ).find(
      (button) => button.firstElementChild?.textContent?.trim().toUpperCase() === "Б",
    ) as HTMLButtonElement;
    await user.click(within(letterB).getByRole("button", { name: "Бельгия" }));
    expect(container.querySelector(".picker-container")).toBeNull();

    await user.click(screen.getByText("Показать всё"));
    const closeButton = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Свернуть",
    ) as HTMLButtonElement;
    await user.click(closeButton);
    expect(container.querySelector(".picker-container")).toBeNull();
  }, 30000);

  it("desktop: «на главную» меняет маршрут, на mobile ссылки нет", async () => {
    const user = userEvent.setup();
    const { unmount } = renderFiltration();

    expect(screen.getByTestId("catalog-path")).toHaveTextContent("/catalog");
    await user.click(screen.getByText("на главную"));
    expect(screen.getByTestId("catalog-path")).toHaveTextContent("/");
    unmount();

    setViewport("mobile");
    renderFiltration();
    expect(screen.queryByText("на главную")).not.toBeInTheDocument();
  });

  it("mobile: открывает пикер по заголовку фильтрации", async () => {
    setViewport("mobile");
    const user = userEvent.setup();
    const { container } = renderFiltration();

    expect(screen.queryByText("Показать всё")).not.toBeInTheDocument();
    expect(container.querySelector(".picker-container")).toBeNull();

    await user.click(screen.getByText("Фильтрация по странам:"));
    expect(container.querySelector(".picker-container")).toBeInTheDocument();
  });

  it("mobile: заголовок фильтрации по странам не переносится", () => {
    setViewport("mobile");
    renderFiltration();

    expect(screen.getByText("Фильтрация по странам:")).toHaveStyle({
      whiteSpace: "pre",
    });
  });

  it("«Показать еще» не меняет текущую карточку", async () => {
    const user = userEvent.setup();
    renderFiltration();

    expect(screen.getByText("Таня Фирсова")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Показать еще" }));
    expect(screen.getByText("Таня Фирсова")).toBeInTheDocument();
  });
});
