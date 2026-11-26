import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { useRef, type PropsWithChildren } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AppContextProvider, useApp } from "../Context/AppContext";
import { useMenuState } from "../Context/useMenuState";
import { resolutions } from "../helpers/constants";
import { STEPS, STEPS_TABLET } from "../components/About/constants";
import { useAboutSteps } from "../components/About/useAboutSteps";
import { REGIONS } from "../components/AddPlan/constants";
import {
  CYRILLIC_ALPHABET,
  COUNTRIES_BY_LETTER,
  COUNTRIES_BY_REGION,
} from "../components/AddPlan/constants";
import { useCalendar } from "../components/AddPlan/components/Calendar/useCalendar";
import { usePickCountryList } from "../components/AddPlan/components/PickCountryList/usePickCountryList";
import { useAdaptiveVisibility } from "../components/common/useAdaptiveVisibility";
import { DIRECTIONS_LIST, DIRECTIONS_LIST_TABLET } from "../components/Directions/constants";
import { useDirectionsList } from "../components/Directions/useDirectionsList";
import { useScrollRenderHeader } from "../components/Header/hooks/useScrollRenderHeader";
import { useMapState } from "../components/Map/useMapState";
import { useCountryPicker } from "../components/ProfileFiltration/useCountryPicker";
import {
  FOLLOWERS_LIST,
  FOLLOWERS_LIST_DESKTOP,
  FOLLOWERS_LIST_TABLET,
} from "../components/ProfileFiltration/components/CardsList/constants";
import { useFollowersList } from "../components/ProfileFiltration/components/CardsList/useFollowersList";
import { useFilterSection } from "../components/ProfileFiltration/components/FilterSection/useFilterSection";
import {
  TABLET_PAGINATION_DATA,
} from "../components/ProfileFiltration/components/Pagination/constants";
import { usePagination } from "../components/ProfileFiltration/components/Pagination/usePagination";
import { useTarificationModal } from "../components/Tarification/useTarificationModal";
import { useHandleClickOutside } from "../hooks/useHandleClickOutside";
import { useHandleNavitaion } from "../hooks/useHandleNavigation";
import { useGetResolution } from "../hooks/useGetResolutions";
import useMediaQuery from "../hooks/useMediaQuery";
import { usePageShell } from "../hooks/usePageShell";
import { usePreventScroll } from "../hooks/usePreventScroll";
import { useScrollbarWidth } from "../hooks/useScrollbarWidth";
import { DEFAULT_VALUES } from "../modules/Form/constants";
import { renderWithProviders, renderHookWithForm } from "../test/render";

type Viewport = "mobile" | "tablet" | "desktop";

const VIEWPORT_WIDTHS: Record<Viewport, number> = {
  mobile: 375,
  tablet: 900,
  desktop: 1280,
};

// Общий мок из src/test/viewport.ts возвращает MediaQueryList со статическим
// matches. В браузере это свойство живое, поэтому для проверки реактивности
// хуков локально эмулируется живой matchMedia, читающий актуальный innerWidth.
const installLiveMatchMedia = () => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn((query: string) => {
      const minWidth = /min-width:\s*(\d+)px/.exec(query);
      const maxWidth = /max-width:\s*(\d+)px/.exec(query);
      const list = {
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      } as unknown as MediaQueryList;

      Object.defineProperty(list, "matches", {
        configurable: true,
        get: () =>
          (!minWidth || window.innerWidth >= Number(minWidth[1])) &&
          (!maxWidth || window.innerWidth <= Number(maxWidth[1])),
      });

      return list;
    }),
  });
};

const setViewport = (viewport: Viewport) => {
  act(() => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: VIEWPORT_WIDTHS[viewport],
    });
    window.dispatchEvent(new Event("resize"));
  });
};

const renderHookWithProviders = <TResult,>(hook: () => TResult) =>
  renderHook(hook, {
    wrapper: ({ children }: PropsWithChildren) => (
      <AppContextProvider>
        <MemoryRouter>{children}</MemoryRouter>
      </AppContextProvider>
    ),
  });

beforeEach(() => {
  installLiveMatchMedia();
  setViewport("desktop");
  document.body.style.overflow = "";
  document.documentElement.style.overflow = "";
  document.documentElement.style.removeProperty("--scrollbar-width");
  vi.mocked(Element.prototype.scrollIntoView).mockClear();
});

describe("useMediaQuery", () => {
  it("на первом рендере возвращает false и обновляется из matchMedia в эффекте", () => {
    const values: boolean[] = [];

    const { result } = renderHook(() => {
      const matches = useMediaQuery(resolutions.desktop);
      values.push(matches);

      return matches;
    });

    expect(values[0]).toBe(false);
    expect(result.current).toBe(true);
  });

  it("реагирует на смену вьюпорта для desktop-запроса", () => {
    const { result } = renderHook(() => useMediaQuery(resolutions.desktop));

    expect(result.current).toBe(true);

    setViewport("mobile");
    expect(result.current).toBe(false);

    setViewport("tablet");
    expect(result.current).toBe(false);

    setViewport("desktop");
    expect(result.current).toBe(true);
  });

  it("реагирует на смену вьюпорта для mobile-запроса", () => {
    const { result } = renderHook(() => useMediaQuery(resolutions.mobile));

    expect(result.current).toBe(false);

    setViewport("mobile");
    expect(result.current).toBe(true);

    setViewport("tablet");
    expect(result.current).toBe(false);
  });

  it("реагирует на смену вьюпорта для tablet-запроса", () => {
    const { result } = renderHook(() => useMediaQuery(resolutions.tablet));

    expect(result.current).toBe(false);

    setViewport("tablet");
    expect(result.current).toBe(true);

    setViewport("mobile");
    expect(result.current).toBe(false);

    setViewport("desktop");
    expect(result.current).toBe(false);
  });

  it("переподписывается при изменении запроса", () => {
    const { result, rerender } = renderHook(
      ({ query }: { query: string }) => useMediaQuery(query),
      { initialProps: { query: resolutions.desktop } },
    );

    expect(result.current).toBe(true);

    rerender({ query: resolutions.mobile });
    expect(result.current).toBe(false);

    rerender({ query: resolutions.desktop });
    expect(result.current).toBe(true);
  });
});

describe("useGetResolution", () => {
  it("возвращает только desktop на desktop-ширине", () => {
    const { result } = renderHook(() => useGetResolution());

    expect(result.current).toEqual({ desktop: true, tablet: false, mobile: false });
  });

  it("возвращает только tablet на tablet-ширине", () => {
    const { result } = renderHook(() => useGetResolution());

    setViewport("tablet");

    expect(result.current).toEqual({ desktop: false, tablet: true, mobile: false });
  });

  it("возвращает только mobile на mobile-ширине", () => {
    const { result } = renderHook(() => useGetResolution());

    setViewport("mobile");

    expect(result.current).toEqual({ desktop: false, tablet: false, mobile: true });
  });
});

describe("usePageShell", () => {
  it("выбирает sub-brand цвет на desktop и brand цвет на mobile/tablet", () => {
    const Probe = () => {
      const { backgroundColor } = usePageShell();

      return <div data-testid="shell" data-background={backgroundColor} />;
    };

    renderWithProviders(<Probe />);

    expect(screen.getByTestId("shell")).toHaveAttribute(
      "data-background",
      "var(--sub-brand-color)",
    );

    setViewport("tablet");
    expect(screen.getByTestId("shell")).toHaveAttribute(
      "data-background",
      "var(--brand-color)",
    );

    setViewport("mobile");
    expect(screen.getByTestId("shell")).toHaveAttribute(
      "data-background",
      "var(--brand-color)",
    );
  });

  it("читает isMenuOpen из AppContext и блокирует скролл вместе с ним", () => {
    const Probe = () => {
      const { isMenuOpen } = usePageShell();
      const { toggleMenu } = useApp();

      return (
        <button type="button" onClick={toggleMenu} data-open={String(isMenuOpen)}>
          menu
        </button>
      );
    };

    renderWithProviders(<Probe />);
    const button = screen.getByRole("button", { name: "menu" });

    expect(button).toHaveAttribute("data-open", "false");
    expect(document.body.style.overflow).toBe("");

    fireEvent.click(button);

    expect(button).toHaveAttribute("data-open", "true");
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.click(button);

    expect(button).toHaveAttribute("data-open", "false");
    expect(document.body.style.overflow).toBe("");
  });
});

describe("usePreventScroll", () => {
  it("не трогает overflow, когда блокировка не нужна", () => {
    document.body.style.overflow = "scroll";

    const { unmount } = renderHook(() => usePreventScroll(false));

    expect(document.body.style.overflow).toBe("scroll");

    unmount();

    expect(document.body.style.overflow).toBe("scroll");
  });

  it("ставит hidden и возвращает исходное значение при выключении", () => {
    document.body.style.overflow = "auto";

    const { rerender } = renderHook(({ shouldPrevent }) => usePreventScroll(shouldPrevent), {
      initialProps: { shouldPrevent: false },
    });

    expect(document.body.style.overflow).toBe("auto");

    rerender({ shouldPrevent: true });
    expect(document.body.style.overflow).toBe("hidden");

    rerender({ shouldPrevent: false });
    expect(document.body.style.overflow).toBe("auto");
  });

  it("восстанавливает непустое исходное значение при размонтировании", () => {
    document.body.style.overflow = "scroll";

    const { unmount } = renderHook(() => usePreventScroll(true));

    expect(document.body.style.overflow).toBe("hidden");

    unmount();

    expect(document.body.style.overflow).toBe("scroll");
  });

  it("очищает overflow при размонтировании, если он изначально был пустым", () => {
    const { unmount } = renderHook(() => usePreventScroll(true));

    expect(document.body.style.overflow).toBe("hidden");

    unmount();

    expect(document.body.style.overflow).toBe("");
  });

  it("не перезаписывает внешнее изменение overflow при размонтировании", () => {
    const { unmount } = renderHook(() => usePreventScroll(true));

    expect(document.body.style.overflow).toBe("hidden");

    document.body.style.overflow = "auto";
    unmount();

    expect(document.body.style.overflow).toBe("auto");
  });

  it("меняет только overflow body, не затрагивая documentElement", () => {
    document.documentElement.style.overflow = "scroll";

    const { unmount } = renderHook(() => usePreventScroll(true));

    expect(document.body.style.overflow).toBe("hidden");
    expect(document.documentElement.style.overflow).toBe("scroll");

    unmount();

    expect(document.documentElement.style.overflow).toBe("scroll");
  });
});

describe("useScrollbarWidth", () => {
  afterEach(() => {
    Reflect.deleteProperty(document.documentElement, "clientWidth");
  });

  it("устанавливает --scrollbar-width как разницу innerWidth и clientWidth", () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 1024,
    });
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      get: () => 1009,
    });

    renderHook(() => useScrollbarWidth());

    expect(
      document.documentElement.style.getPropertyValue("--scrollbar-width"),
    ).toBe("15px");
  });

  it("учитывает нулевой clientWidth jsdom при расчёте", () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 800,
    });

    renderHook(() => useScrollbarWidth());

    const expected = `${800 - document.documentElement.clientWidth}px`;

    expect(
      document.documentElement.style.getPropertyValue("--scrollbar-width"),
    ).toBe(expected);
  });

  it("устанавливает ширину один раз и не пересчитывает её на resize", () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 1024,
    });
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      get: () => 1000,
    });

    renderHook(() => useScrollbarWidth());

    expect(
      document.documentElement.style.getPropertyValue("--scrollbar-width"),
    ).toBe("24px");

    act(() => {
      Object.defineProperty(window, "innerWidth", {
        configurable: true,
        writable: true,
        value: 700,
      });
      Object.defineProperty(document.documentElement, "clientWidth", {
        configurable: true,
        get: () => 690,
      });
      window.dispatchEvent(new Event("resize"));
    });

    expect(
      document.documentElement.style.getPropertyValue("--scrollbar-width"),
    ).toBe("24px");
  });
});

describe("useHandleClickOutside", () => {
  type OutsideProbeProps = {
    callback: () => void;
    isActive?: boolean;
    attachRef?: boolean;
  };

  const OutsideProbe = ({
    callback,
    isActive = true,
    attachRef = true,
  }: OutsideProbeProps) => {
    const ref = useRef<HTMLDivElement>(null);

    useHandleClickOutside(ref, callback, isActive);

    return (
      <div ref={attachRef ? ref : null} data-testid="outside-probe">
        <button type="button" data-testid="inner-button">
          внутри
        </button>
      </div>
    );
  };

  it("не вызывает callback при клике внутри ref", () => {
    const callback = vi.fn();

    render(<OutsideProbe callback={callback} />);

    fireEvent.mouseDown(screen.getByTestId("inner-button"));
    fireEvent.mouseDown(screen.getByTestId("outside-probe"));

    expect(callback).not.toHaveBeenCalled();
  });

  it("вызывает callback при каждом клике вне ref", () => {
    const callback = vi.fn();

    render(<OutsideProbe callback={callback} />);

    fireEvent.mouseDown(document.body);
    fireEvent.mouseDown(document.body);

    expect(callback).toHaveBeenCalledTimes(2);
  });

  it("не вызывает callback при неактивном хуке", () => {
    const callback = vi.fn();

    const { rerender } = render(<OutsideProbe callback={callback} isActive={false} />);

    fireEvent.mouseDown(document.body);
    expect(callback).not.toHaveBeenCalled();

    rerender(<OutsideProbe callback={callback} isActive />);
    fireEvent.mouseDown(document.body);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("снимает обработчик при размонтировании", () => {
    const callback = vi.fn();

    const { unmount } = render(<OutsideProbe callback={callback} />);

    unmount();
    fireEvent.mouseDown(document.body);

    expect(callback).not.toHaveBeenCalled();
  });

  it("не вызывает callback, если ref не прикреплён к элементу", () => {
    const callback = vi.fn();

    render(<OutsideProbe callback={callback} attachRef={false} />);

    fireEvent.mouseDown(screen.getByTestId("inner-button"));
    fireEvent.mouseDown(document.body);

    expect(callback).not.toHaveBeenCalled();
  });
});

describe("useHandleNavigation", () => {
  const createNavigationProbe = () => {
    let navigateTo!: (path: string) => void;

    const Probe = () => {
      navigateTo = useHandleNavitaion();
      const { isMenuOpen } = useApp();
      const { pathname } = useLocation();

      return (
        <div data-testid="navigation-state">
          {String(isMenuOpen)}|{pathname}
        </div>
      );
    };

    return {
      Probe,
      navigateTo: (path: string) => act(() => navigateTo(path)),
    };
  };

  it("прокручивает найденный элемент при переходе на якорь", () => {
    const target = document.createElement("div");
    target.id = "target";
    document.body.appendChild(target);

    try {
      const { Probe, navigateTo } = createNavigationProbe();

      renderWithProviders(<Probe />);

      navigateTo("#target");

      expect(vi.mocked(target.scrollIntoView)).toHaveBeenCalledWith({
        behavior: "smooth",
      });
      expect(screen.getByTestId("navigation-state")).toHaveTextContent("false|/");
    } finally {
      target.remove();
    }
  });

  it("не прокручивает, если элемент с якорем не найден", () => {
    const { Probe, navigateTo } = createNavigationProbe();

    renderWithProviders(<Probe />);

    navigateTo("#missing");

    expect(vi.mocked(Element.prototype.scrollIntoView)).not.toHaveBeenCalled();
    expect(screen.getByTestId("navigation-state")).toHaveTextContent("false|/");
  });

  it("переходит по обычному пути без прокрутки", () => {
    const { Probe, navigateTo } = createNavigationProbe();

    renderWithProviders(<Probe />);

    navigateTo("/about");

    expect(vi.mocked(Element.prototype.scrollIntoView)).not.toHaveBeenCalled();
    expect(screen.getByTestId("navigation-state")).toHaveTextContent("false|/about");
  });

  it.each(["mobile", "tablet"] as const)(
    "закрывает меню через toggleMenu на %s при переходе",
    (viewport) => {
      setViewport(viewport);

      const { Probe, navigateTo } = createNavigationProbe();

      renderWithProviders(<Probe />);

      expect(screen.getByTestId("navigation-state")).toHaveTextContent("false|/");

      navigateTo("/about");

      expect(screen.getByTestId("navigation-state")).toHaveTextContent("true|/about");
    },
  );

  it("не трогает меню на desktop при переходе", () => {
    const { Probe, navigateTo } = createNavigationProbe();

    renderWithProviders(<Probe />);

    navigateTo("/about");

    expect(screen.getByTestId("navigation-state")).toHaveTextContent("false|/about");
  });
});

describe("useMenuState и AppContext", () => {
  it("переключает isMenuOpen через toggleMenu", () => {
    const { result } = renderHook(() => useMenuState());

    expect(result.current.isMenuOpen).toBe(false);

    act(() => result.current.toggleMenu());
    expect(result.current.isMenuOpen).toBe(true);

    act(() => result.current.toggleMenu());
    expect(result.current.isMenuOpen).toBe(false);
  });

  it("предоставляет то же состояние через AppContextProvider", () => {
    const Probe = () => {
      const { isMenuOpen, toggleMenu } = useApp();

      return (
        <button type="button" onClick={toggleMenu} data-open={String(isMenuOpen)}>
          context menu
        </button>
      );
    };

    renderWithProviders(<Probe />);
    const button = screen.getByRole("button", { name: "context menu" });

    expect(button).toHaveAttribute("data-open", "false");

    fireEvent.click(button);

    expect(button).toHaveAttribute("data-open", "true");

    fireEvent.click(button);

    expect(button).toHaveAttribute("data-open", "false");
  });
});

describe("useTarificationModal", () => {
  it("открывает и закрывает модалку на desktop", () => {
    const { result } = renderHook(() => useTarificationModal());

    expect(result.current).toMatchObject({
      mobile: false,
      tablet: false,
      desktop: true,
      isModalOpen: false,
    });

    act(() => result.current.toggleModal());
    expect(result.current.isModalOpen).toBe(true);

    act(() => result.current.toggleModal());
    expect(result.current.isModalOpen).toBe(false);
  });

  it("не открывает модалку на mobile и tablet", () => {
    const { result } = renderHook(() => useTarificationModal());

    setViewport("mobile");
    expect(result.current.mobile).toBe(true);

    act(() => result.current.toggleModal());
    expect(result.current.isModalOpen).toBe(false);

    setViewport("tablet");
    expect(result.current.tablet).toBe(true);

    act(() => result.current.toggleModal());
    expect(result.current.isModalOpen).toBe(false);
  });

  it("не закрывает открытую модалку при переходе на mobile", () => {
    const { result } = renderHook(() => useTarificationModal());

    act(() => result.current.toggleModal());
    expect(result.current.isModalOpen).toBe(true);

    setViewport("mobile");
    act(() => result.current.toggleModal());

    expect(result.current.isModalOpen).toBe(true);
  });
});

describe("data-хуки, зависящие от разрешения", () => {
  it("useAboutSteps выбирает мобильные шаги на mobile и desktop, планшетные на tablet", () => {
    const { result } = renderHook(() => useAboutSteps());

    expect(result.current.steps).toBe(STEPS);

    setViewport("tablet");
    expect(result.current.steps).toBe(STEPS_TABLET);

    setViewport("mobile");
    expect(result.current.steps).toBe(STEPS);

    setViewport("desktop");
    expect(result.current.steps).toBe(STEPS);
  });

  it("useDirectionsList выбирает мобильный список только на mobile", () => {
    const { result } = renderHook(() => useDirectionsList());

    expect(result.current.directionsList).toBe(DIRECTIONS_LIST_TABLET);

    setViewport("mobile");
    expect(result.current.directionsList).toBe(DIRECTIONS_LIST);

    setViewport("tablet");
    expect(result.current.directionsList).toBe(DIRECTIONS_LIST_TABLET);

    setViewport("desktop");
    expect(result.current.directionsList).toBe(DIRECTIONS_LIST_TABLET);
  });

  it("useFollowersList выбирает отдельный список для каждого разрешения", () => {
    const { result } = renderHook(() => useFollowersList());

    expect(result.current).toBe(FOLLOWERS_LIST_DESKTOP);

    setViewport("mobile");
    expect(result.current).toBe(FOLLOWERS_LIST);

    setViewport("tablet");
    expect(result.current).toBe(FOLLOWERS_LIST_TABLET);
  });

  it("useMapState выбирает источник карты и переключает загрузку", () => {
    const { result } = renderHook(() => useMapState());

    expect(result.current).toMatchObject({
      isLoading: true,
      mobile: false,
      mapSrc: "/image/map-desktop.png",
    });

    act(() => result.current.handleFrameLoading());
    expect(result.current.isLoading).toBe(false);

    setViewport("mobile");
    expect(result.current.mapSrc).toBe("/image/map-mobile.png");

    setViewport("tablet");
    expect(result.current.mapSrc).toBe("/image/map-tablet.png");
  });

  it("useAdaptiveVisibility показывает контент только для текущего разрешения", () => {
    const desktopHook = renderHook(() =>
      useAdaptiveVisibility({ isDesktop: true, isTablet: true, isMobile: true }),
    );

    expect(desktopHook.result.current).toBe(true);
    expect(
      renderHook(() => useAdaptiveVisibility({ isTablet: true })).result.current,
    ).toBe(false);

    setViewport("tablet");
    expect(
      renderHook(() => useAdaptiveVisibility({ isTablet: true })).result.current,
    ).toBe(true);
    expect(
      renderHook(() => useAdaptiveVisibility({ isDesktop: true })).result.current,
    ).toBe(false);

    setViewport("mobile");
    expect(
      renderHook(() => useAdaptiveVisibility({ isMobile: true })).result.current,
    ).toBe(true);
    expect(
      renderHook(() => useAdaptiveVisibility({ isTablet: true })).result.current,
    ).toBe(false);
  });
});

describe("остальные близкие хуки", () => {
  it("usePagination переключает страницы и циклически переходит с границ", () => {
    const { result } = renderHook(() => usePagination());

    expect(result.current.page).toBe(1);

    act(() => result.current.handlePrevPage());
    expect(result.current.page).toBe(TABLET_PAGINATION_DATA.length);

    act(() => result.current.handleNextPage());
    expect(result.current.page).toBe(1);

    act(() => result.current.setPage(3));
    expect(result.current.page).toBe(3);

    act(() => result.current.handleNextPage());
    expect(result.current.page).toBe(4);

    act(() => result.current.handleNextPage());
    expect(result.current.page).toBe(1);
  });

  it("useFilterSection учитывает начальное состояние и принудительно открыт на tablet", () => {
    const opened = renderHook(({ initially }: { initially?: boolean }) =>
      useFilterSection(initially),
    { initialProps: { initially: true } });

    expect(opened.result.current.isCurrentStateOpen).toBe(true);

    setViewport("tablet");
    const closed = renderHook(() => useFilterSection());

    expect(closed.result.current.tablet).toBe(true);
    expect(closed.result.current.isCurrentStateOpen).toBe(true);

    act(() => closed.result.current.toggle());
    act(() => closed.result.current.toggle());

    expect(closed.result.current.isCurrentStateOpen).toBe(true);
  });

  it("useCountryPicker скрывает регионы на mobile и позволяет открыть список", () => {
    setViewport("mobile");

    const { result } = renderHookWithProviders(() => useCountryPicker());

    expect(result.current.mobile).toBe(true);
    expect(result.current.regionsList).toEqual([]);
    expect(result.current.isCountryPickerOpen).toBe(false);

    act(() => result.current.handleToggleList());
    expect(result.current.isCountryPickerOpen).toBe(true);

    act(() => result.current.handleToggleList());
    expect(result.current.isCountryPickerOpen).toBe(false);

    setViewport("desktop");
    expect(result.current.regionsList).toEqual(Object.keys(REGIONS));
  });

  it("usePickCountryList фильтрует страны по выбранной букве и региону", () => {
    const { result } = renderHook(() => usePickCountryList());

    expect(result.current.selectedRegion).toBe(REGIONS.Europe);
    expect(result.current.selectedCountry).toBe(CYRILLIC_ALPHABET[0]);
    expect(result.current.regionsList).toEqual(Object.keys(REGIONS));
    expect(result.current.selectedCountriesList).toEqual(
      COUNTRIES_BY_LETTER[CYRILLIC_ALPHABET[0]].filter((country) =>
        COUNTRIES_BY_REGION[REGIONS.Europe].includes(country.variant),
      ),
    );

    act(() => result.current.setSelectedRegion(REGIONS.Asia));

    expect(result.current.selectedCountriesList).toEqual(
      COUNTRIES_BY_LETTER[CYRILLIC_ALPHABET[0]].filter((country) =>
        COUNTRIES_BY_REGION[REGIONS.Asia].includes(country.variant),
      ),
    );

    act(() => result.current.setSelectedCountry("я"));
    expect(result.current.selectedCountry).toBe("я");
  });

  it("useCalendar ограничит дату окончания числом дней в месяце и меняет месяцы", () => {
    const { result } = renderHookWithForm(
      () => useCalendar(),
      { ...DEFAULT_VALUES, duration: 100 },
    );

    const today = new Date();
    const daysInMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0,
    ).getDate();

    expect(
      result.current.calendarGrid.filter((date): date is Date => date !== null),
    ).toHaveLength(daysInMonth);
    expect(result.current.finalDate).toBe(daysInMonth);

    const initialMonth = result.current.currentMonth;

    act(() => result.current.handleIncrementMonth());
    expect(result.current.currentMonth).toBe((initialMonth + 1) % 12);

    act(() => result.current.handleDecrementMonth());
    expect(result.current.currentMonth).toBe(initialMonth);
  });

  it("useScrollRenderHeader реагирует на скролл и снимает обработчик", () => {
    const originalPageYOffset = window.pageYOffset;
    const originalInnerHeight = window.innerHeight;

    Object.defineProperty(window, "pageYOffset", {
      configurable: true,
      writable: true,
      value: 0,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 800,
    });

    const { result, unmount } = renderHook(() => useScrollRenderHeader());

    expect(result.current).toBe(false);

    act(() => {
      Object.defineProperty(window, "pageYOffset", {
        configurable: true,
        writable: true,
        value: 800,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(result.current).toBe(true);

    act(() => {
      Object.defineProperty(window, "pageYOffset", {
        configurable: true,
        writable: true,
        value: 0,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(result.current).toBe(false);

    unmount();

    act(() => {
      Object.defineProperty(window, "pageYOffset", {
        configurable: true,
        writable: true,
        value: 800,
      });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(result.current).toBe(false);

    Object.defineProperty(window, "pageYOffset", {
      configurable: true,
      writable: true,
      value: originalPageYOffset,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: originalInnerHeight,
    });
  });
});
