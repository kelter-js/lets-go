import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { TRANSLATED_COUNTRIES } from "../components/AddPlan/constants";
import { ButtonExpand } from "../components/common/ButtonExpand";
import { FieldsetHeader } from "../components/common/FieldsetHeader";
import { DEFAULT_FOLLOWERS_LIST } from "../components/Followers/constants";
import { FollowerCard } from "../components/FollowerCard";
import { TRANSPORT_TYPES, ARROW_HALF, GAP, MARGIN } from "../components/FollowerCard/constants";
import { TooltipItem } from "../components/FollowerCard/TooltipItem";
import { Header } from "../components/Header";
import { Menu } from "../components/Menu";
import { renderMenu } from "../components/Menu/utils";
import { CandidateCard } from "../components/ProfileFiltration/components/CandidateCard/CandidateCard";
import { FOLLOWERS_LIST_DESKTOP } from "../components/ProfileFiltration/components/CardsList/constants";
import { Tarification } from "../components/Tarification";
import { SERVICES, TARIFFICATION_TERMS_LIST } from "../components/Tarification/constants";
import { renderWithProviders } from "../test/render";
import { setViewport } from "../test/viewport";

const portalRoot = document.createElement("div");
portalRoot.id = "root";
document.body.appendChild(portalRoot);

const LocationProbe = () => {
  const { pathname } = useLocation();

  return <output data-testid="location">{pathname}</output>;
};

const rect = (left: number, top: number, width: number, height: number): DOMRect => ({
  left,
  top,
  width,
  height,
  right: left + width,
  bottom: top + height,
  x: left,
  y: top,
  toJSON: () => ({}),
});

const getTransportIcon = (container: HTMLElement, name: string) =>
  container.querySelector(`img.transport-${name}`) as HTMLImageElement;

describe("FollowerCard", () => {
  it("показывает имя, уровень, аватар и теги из DEFAULT_FOLLOWERS_LIST", () => {
    const follower = DEFAULT_FOLLOWERS_LIST[0];

    const { container } = renderWithProviders(<FollowerCard {...follower} />);

    expect(screen.getByText(follower.name)).toBeInTheDocument();
    expect(screen.getByText(String(follower.level))).toBeInTheDocument();
    expect(screen.getByText("level")).toBeInTheDocument();
    expect(screen.getByText(follower.tags.join(" "))).toBeInTheDocument();
    expect(screen.getByAltText("follower-avatar")).toHaveAttribute(
      "src",
      follower.avatar,
    );
    expect(container.querySelector(".user-badge")).not.toBeNull();
  });

  it.each(DEFAULT_FOLLOWERS_LIST)(
    "отображает флаги карточки $name и их иконки",
    (follower) => {
      const { container } = renderWithProviders(<FollowerCard {...follower} />);
      const flagIcons = Array.from(
        container.querySelectorAll<HTMLImageElement>("img[src^='/icons/']"),
      ).filter((image) =>
        follower.flags.some((flag) => flag.src === image.getAttribute("src")),
      );

      expect(flagIcons).toHaveLength(follower.flags.length);
      follower.flags.forEach((flag) => {
        expect(flagIcons.some((image) => image.src.endsWith(flag.src))).toBe(true);
      });
    },
  );

  it("отображает все четыре транспорта с корректными классами и src", () => {
    const { container } = renderWithProviders(
      <FollowerCard {...DEFAULT_FOLLOWERS_LIST[0]} />,
    );

    const expected = [
      ["air", "/icons/air.svg"],
      ["bus", "/icons/bus.svg"],
      ["bicycle", "/icons/bicycle.svg"],
      ["run", "/icons/run.svg"],
    ] as const;

    expected.forEach(([name, src]) => {
      const icon = getTransportIcon(container, name);

      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute("src", src);
    });

    expect(getComputedStyle(getTransportIcon(container, "air")).opacity).toBe("1");
    expect(getComputedStyle(getTransportIcon(container, "bus")).opacity).toBe(
      "0.15",
    );
  });

  it("показывает тултип с названием флага при наведении и убирает его при уходе", async () => {
    const user = userEvent.setup();
    const follower = DEFAULT_FOLLOWERS_LIST[0];
    const { container } = renderWithProviders(<FollowerCard {...follower} />);
    const flagContainer = container.querySelector(
      `img[src='${follower.flags[0].src}']`,
    )?.parentElement as HTMLElement;

    expect(screen.queryByText(follower.flags[0].name)).not.toBeInTheDocument();

    await user.hover(flagContainer);
    expect(screen.getByText(follower.flags[0].name)).toBeInTheDocument();

    await user.unhover(flagContainer);
    expect(screen.queryByText(follower.flags[0].name)).not.toBeInTheDocument();
  });

  it.each([
    ["air", TRANSPORT_TYPES.AIR],
    ["bus", TRANSPORT_TYPES.BUS],
    ["bicycle", TRANSPORT_TYPES.BICYCLE],
    ["run", TRANSPORT_TYPES.RUN],
  ] as const)("показывает тултип '%s' при наведении на транспорт", async (className, text) => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(
      <FollowerCard {...DEFAULT_FOLLOWERS_LIST[0]} />,
    );
    const transport = getTransportIcon(container, className).parentElement as HTMLElement;

    await user.hover(transport);

    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it("ограничивает позицию тултипа краями вьюпорта и двигает стрелку", () => {
    const { container } = renderWithProviders(
      <FollowerCard {...DEFAULT_FOLLOWERS_LIST[0]} />,
    );
    const flagContainer = container.querySelector(
      `img[src='${DEFAULT_FOLLOWERS_LIST[0].flags[0].src}']`,
    )?.parentElement as HTMLElement;

    fireEvent.mouseEnter(flagContainer);

    const tooltip = screen.getByText(DEFAULT_FOLLOWERS_LIST[0].flags[0].name)
      .parentElement as HTMLElement;

    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 1280,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 800,
    });
    Object.defineProperty(flagContainer, "getBoundingClientRect", {
      configurable: true,
      value: () => rect(1270, 580, 20, 20),
    });
    Object.defineProperty(tooltip, "getBoundingClientRect", {
      configurable: true,
      value: () => rect(0, 0, 100, 40),
    });

    fireEvent(window, new Event("resize"));

    expect(tooltip).toHaveStyle({
      top: `${580 + 20 + GAP}px`,
      left: `${1280 - 100 - MARGIN}px`,
      visibility: "visible",
    });

    const styles = Array.from(document.querySelectorAll("style"))
      .map((style) => style.textContent ?? "")
      .join("");
    expect(styles).toContain(`left:${100 - ARROW_HALF - 4}px`);

    Object.defineProperty(flagContainer, "getBoundingClientRect", {
      configurable: true,
      value: () => rect(100, 900, 20, 20),
    });

    fireEvent(window, new Event("resize"));

    expect(tooltip).toHaveStyle({ top: `${800 - 40 - MARGIN}px` });
  });

  it("меняет оформление имени в зависимости от isOnline", () => {
    const follower = DEFAULT_FOLLOWERS_LIST[1];
    const online = renderWithProviders(
      <FollowerCard {...follower} isOnline />,
    );
    const onlineStatus = screen.getByText(follower.name).parentElement;

    online.unmount();

    renderWithProviders(<FollowerCard {...follower} isOnline={false} />);
    const offlineStatus = screen.getByText(follower.name).parentElement;

    expect(onlineStatus?.className).not.toBe(offlineStatus?.className);
  });
});

describe("TooltipItem", () => {
  it("не рендерит тултип без элемента-якоря", () => {
    const { container } = render(
      <TooltipItem domElement={null as unknown as HTMLElement} text="Подсказка" />,
    );

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByText("Подсказка")).not.toBeInTheDocument();
  });

  it("снимает слушатели при размонтировании", () => {
    const removeEventListener = vi.spyOn(window, "removeEventListener");
    const anchor = document.createElement("div");
    const { unmount } = render(<TooltipItem domElement={anchor} text="Подсказка" />);

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith("resize", expect.any(Function));
    expect(removeEventListener).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function),
      true,
    );
    removeEventListener.mockRestore();
  });
});

describe("CandidateCard: лайки, цели и транспорт", () => {
  it.each(FOLLOWERS_LIST_DESKTOP)(
    "показывает данные карточки $name из FOLLOWERS_LIST_DESKTOP",
    (follower) => {
      const { container } = renderWithProviders(<CandidateCard {...follower} />);

      expect(screen.getByText(follower.name)).toBeInTheDocument();
      expect(screen.getByText(String(follower.level))).toBeInTheDocument();
      expect(screen.getByText(String(follower.amountOfLikes))).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Позвать!" })).toBeInTheDocument();
      expect(container.querySelector("img.avatar")).toHaveAttribute(
        "src",
        follower.imgPath,
      );

      follower.tags.forEach((tag) => {
        expect(screen.getByText(`#${tag}`)).toBeInTheDocument();
      });

      const transportIcons = container.querySelectorAll<HTMLImageElement>(
        "img.Air, img.Bus, img.Bicycle, img.Run",
      );
      expect(Array.from(transportIcons, (icon) => icon.getAttribute("src"))).toEqual([
        "/icons/air.svg",
        "/icons/bus.svg",
        "/icons/bicycle.svg",
        "/icons/run.svg",
      ]);

      follower.destinations.forEach(({ countryName }) => {
        if (countryName) {
          expect(screen.getByText(TRANSLATED_COUNTRIES[countryName])).toBeInTheDocument();
        }
      });
    },
  );

  it("сохраняет текстовый формат '1,5 М' для лайков", () => {
    const follower = FOLLOWERS_LIST_DESKTOP[0];

    renderWithProviders(<CandidateCard {...follower} />);

    expect(follower.amountOfLikes).toBe("1,5 М");
    expect(screen.getByText("1,5 М")).toHaveClass("amount-of-likes");
  });

  it("лайк переключается по клику на сердечко и обновляет счётчик", async () => {
    const user = userEvent.setup();
    const follower = FOLLOWERS_LIST_DESKTOP[1];

    const { container } = renderWithProviders(
      <CandidateCard {...follower} />,
    );
    const likeButton = screen.getByRole("button", { name: "Поставить лайк" });
    const avatar = container.querySelector(".avatar-container")
      ?.parentElement as HTMLElement;
    const initialClassName = avatar.className;

    expect(likeButton).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("1500")).toBeInTheDocument();

    await user.click(likeButton);

    expect(
      screen.getByRole("button", { name: "Убрать лайк" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(avatar.className).not.toBe(initialClassName);
    expect(screen.getByText("1501")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Убрать лайк" }));

    expect(
      screen.getByRole("button", { name: "Поставить лайк" }),
    ).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("1500")).toBeInTheDocument();
  });

  it("кнопка «Позвать!» подтверждает отправку приглашения", async () => {
    const user = userEvent.setup();

    renderWithProviders(<CandidateCard {...FOLLOWERS_LIST_DESKTOP[1]} />);

    await user.click(screen.getByRole("button", { name: "Позвать!" }));

    expect(
      screen.getByRole("button", { name: "Приглашение отправлено" }),
    ).toBeDisabled();
  });

  it("на mobile показывает лайки в заголовке, теги и кнопку", () => {
    setViewport("mobile");

    const { container } = renderWithProviders(
      <CandidateCard {...FOLLOWERS_LIST_DESKTOP[0]} />,
    );

    expect(screen.getByText("1,5 М")).toHaveClass("amount-of-likes");
    expect(screen.getByText("хочет посетить:")).toBeInTheDocument();
    expect(screen.getByText("транспорт:")).toBeInTheDocument();
    expect(screen.getByText("левел:")).toBeInTheDocument();
    expect(container.querySelectorAll(".candidate-card-submit-btn")).toHaveLength(1);
  });
});

describe("Menu / renderMenu", () => {
  it("закрытое меню не показывает пункты и кнопку авторизации", () => {
    setViewport("mobile");

    const { container } = renderWithProviders(<Menu />);

    expect(container.querySelector(".menu-toggle-button")).toBeInTheDocument();
    expect(screen.queryByText("направления")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "авторизация" }),
    ).not.toBeInTheDocument();
  });

  it("открытое мобильное меню показывает пункты, контакты, соцсети и авторизацию", async () => {
    const user = userEvent.setup();
    setViewport("mobile");

    const { container } = renderWithProviders(<Menu />);

    await user.click(container.querySelector(".menu-toggle-button") as HTMLElement);

    expect(screen.getByText("о сервисе")).toBeInTheDocument();
    expect(screen.getByText("направления")).toBeInTheDocument();
    expect(screen.getByText("попутчики")).toBeInTheDocument();
    expect(screen.getByText("8 800 555-86-28")).toBeInTheDocument();
    expect(screen.getByText("mail@htmlacademy.ru")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "авторизация" }),
    ).toBeInTheDocument();
    expect(container.querySelector("img.phone-icon")).toHaveAttribute(
      "src",
      "/icons/phone.svg",
    );
    expect(container.querySelector("img.email-icon")).toHaveAttribute(
      "src",
      "/icons/email.svg",
    );
    expect(container.querySelector("img.fb")).toHaveAttribute("src", "/icons/fb.svg");
    expect(container.querySelector("img.vk")).toHaveAttribute("src", "/icons/vk.svg");
    expect(container.querySelector("img.insta")).toHaveAttribute(
      "src",
      "/icons/insta.svg",
    );
  });

  it("первый пункт на главной прокручивает блок #about-service", async () => {
    const user = userEvent.setup();
    setViewport("mobile");
    const target = document.createElement("div");
    target.id = "about-service";
    document.body.appendChild(target);

    try {
      const { container } = renderWithProviders(
        <>
          <Menu />
          <LocationProbe />
        </>,
      );

      await user.click(container.querySelector(".menu-toggle-button") as HTMLElement);
      await user.click(screen.getByText("о сервисе"));

      expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });
      expect(screen.getByTestId("location")).toHaveTextContent("/");
    } finally {
      target.remove();
    }
  });

  it("на странице /form первый пункт называется 'главная' и ведёт на /", async () => {
    const user = userEvent.setup();
    setViewport("mobile");

    const { container } = renderWithProviders(
      <>
        <Menu />
        <LocationProbe />
      </>,
      { route: "/form" },
    );

    await user.click(container.querySelector(".menu-toggle-button") as HTMLElement);
    expect(screen.getByText("главная")).toBeInTheDocument();
    await user.click(screen.getByText("главная"));

    expect(screen.getByTestId("location")).toHaveTextContent("/");
  });

  it.each([
    ["направления", "/form"],
    ["попутчики", "/catalog"],
  ])("пункт '%s' переводит на '%s' и закрывает меню", async (label, path) => {
    const user = userEvent.setup();
    setViewport("mobile");

    const { container } = renderWithProviders(
      <>
        <Menu />
        <LocationProbe />
      </>,
    );

    await user.click(container.querySelector(".menu-toggle-button") as HTMLElement);
    await user.click(screen.getByText(label));

    expect(screen.getByTestId("location")).toHaveTextContent(path);
    expect(screen.queryByText("направления")).not.toBeInTheDocument();
  });

  it("на desktop не показывает кнопку открытия меню", () => {
    setViewport("desktop");

    const { container } = renderWithProviders(<Menu />);

    expect(container.querySelector(".menu-toggle-button")).not.toBeInTheDocument();
    expect(container.querySelector("nav")).not.toBeInTheDocument();
  });

  it("renderMenu не возвращает контент при закрытом меню", () => {
    expect(renderMenu(false, false, vi.fn(), true)).toBeUndefined();
  });

  it.each([
    [true, "о сервисе", "#about-service"],
    [false, "главная", "/"],
  ])("renderMenu вызывает navigate с правильным путём (isMainPage=%s)", (isMainPage, label, path) => {
    const navigate = vi.fn();

    render(<>{renderMenu(true, false, navigate, isMainPage)}</>);

    fireEvent.click(screen.getByText(label));
    expect(navigate).toHaveBeenCalledWith(path);
  });

  it("renderMenu на tablet порталит навигацию в div#root", () => {
    const navigate = vi.fn();

    const { container } = render(<>{renderMenu(true, true, navigate, true)}</>);

    expect(container.querySelector("nav")).toBeNull();
    expect(portalRoot.querySelector("nav")).not.toBeNull();
    expect(portalRoot.querySelector("ul")).toHaveTextContent("о сервисе");
    expect(portalRoot.querySelector(".authorization-button")).toBeNull();

    fireEvent.click(screen.getByText("направления"));
    expect(navigate).toHaveBeenCalledWith("/form");
  });

  it("renderMenu на tablet без div#root показывает меню на месте", () => {
    portalRoot.remove();

    try {
      const { container } = render(
        <>{renderMenu(true, true, vi.fn(), true)}</>,
      );

      expect(container.querySelector("nav")).not.toBeNull();
      expect(screen.getByText("направления")).toBeInTheDocument();
    } finally {
      document.body.appendChild(portalRoot);
    }
  });

  it("renderMenu на desktop и mobile не порталит навигацию в div#root", () => {
    const before = portalRoot.childElementCount;

    render(<>{renderMenu(true, false, vi.fn(), true)}</>);

    expect(portalRoot.childElementCount).toBe(before);
    expect(screen.getByText("направления")).toBeInTheDocument();
  });
});

describe("Header", () => {
  it("desktop: показывает логотип, навигацию, контакты и авторизацию", () => {
    setViewport("desktop");

    const { container } = renderWithProviders(<Header />);

    expect(container.querySelector("img.main-logo")).toHaveAttribute(
      "src",
      "/icons/logo_desktop.svg",
    );
    expect(screen.getByText("о сервисе")).toBeInTheDocument();
    expect(screen.getByText("направления")).toBeInTheDocument();
    expect(screen.getByText("попутчики")).toBeInTheDocument();
    expect(container.querySelector("img.phone-icon")).toHaveAttribute(
      "src",
      "/icons/phone_desktop.svg",
    );
    expect(container.querySelector("img.email-icon")).toHaveAttribute(
      "src",
      "/icons/email_desktop.svg",
    );
    expect(
      container.querySelectorAll("button.authorization-btn"),
    ).toHaveLength(1);
    expect(container.querySelector(".menu-toggle-button")).not.toBeInTheDocument();
  });

  it.each([
    ["/", "о сервисе", null],
    ["/form", "главная", "/"],
    ["/", "направления", "/form"],
    ["/", "попутчики", "/catalog"],
  ])("desktop: клик по '%s' → '%s' меняет маршрут или прокручивает", (route, label, path) => {
    setViewport("desktop");
    const target = document.createElement("div");
    target.id = "about-service";
    document.body.appendChild(target);

    try {
      renderWithProviders(
        <>
          <Header />
          <LocationProbe />
        </>,
        { route },
      );

      fireEvent.click(screen.getByText(label));

      if (path) {
        expect(screen.getByTestId("location")).toHaveTextContent(path);
      } else {
        expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });
        expect(screen.getByTestId("location")).toHaveTextContent("/");
      }
    } finally {
      target.remove();
    }
  });

  it("mobile: кнопка меню открывает и закрывает меню и меняет логотип", async () => {
    const user = userEvent.setup();
    setViewport("mobile");

    const { container } = renderWithProviders(<Header />);
    const toggle = container.querySelector(".menu-toggle-button") as HTMLElement;

    expect(container.querySelector("img.main-logo")).toHaveAttribute(
      "src",
      "/icons/logo_mobile_white.png",
    );
    expect(screen.queryByText("направления")).not.toBeInTheDocument();

    await user.click(toggle);

    expect(screen.getByText("направления")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "авторизация" }),
    ).toBeInTheDocument();
    expect(container.querySelector("img.main-logo")).toHaveAttribute(
      "src",
      "/icons/logo_mobile_black.png",
    );

    await user.click(toggle);

    expect(screen.queryByText("направления")).not.toBeInTheDocument();
    expect(container.querySelector("img.main-logo")).toHaveAttribute(
      "src",
      "/icons/logo_mobile_white.png",
    );
  });

  it("tablet: меню шапки порталится в div#root, авторизация остаётся в шапке", async () => {
    const user = userEvent.setup();
    setViewport("tablet");

    const { container } = renderWithProviders(<Header />);
    const toggle = container.querySelector(".menu-toggle-button") as HTMLElement;

    expect(container.querySelectorAll(".header-logo-spacer")).toHaveLength(2);
    expect(container.querySelectorAll("button.authorization-btn")).toHaveLength(1);
    expect(container.querySelector("img.main-logo")).toHaveAttribute(
      "src",
      "/icons/logo_tablet_black.png",
    );

    await user.click(toggle);

    expect(container.querySelector("nav")).toBeNull();
    expect(portalRoot.querySelector("nav")).not.toBeNull();
    expect(portalRoot.querySelector(".authorization-button")).toBeNull();
    expect(container.querySelector("img.main-logo")).toHaveAttribute(
      "src",
      "/icons/logo_tablet_white.png",
    );
  });
});

describe("ButtonExpand / FieldsetHeader", () => {
  it("ButtonExpand рендерит children, className и type", () => {
    const { container } = render(
      <ButtonExpand className="expand-button" type="button">
        Показать еще
      </ButtonExpand>,
    );
    const button = screen.getByRole("button", { name: "Показать еще" });

    expect(button).toHaveClass("expand-button");
    expect(button).toHaveAttribute("type", "button");
    expect(container.querySelector("button")).toBe(button);
  });

  it("ButtonExpand по умолчанию не задаёт type", () => {
    render(<ButtonExpand>Еще</ButtonExpand>);

    expect(screen.getByRole("button", { name: "Еще" })).not.toHaveAttribute("type");
  });

  it("ButtonExpand вызывает onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<ButtonExpand onClick={onClick}>Показать еще</ButtonExpand>);

    await user.click(screen.getByRole("button", { name: "Показать еще" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("FieldsetHeader показывает заголовок и линию, customPosition влияет только на стиль", () => {
    const { container, rerender } = render(<FieldsetHeader title="Теги" />);
    const title = screen.getByText("Теги");
    const wrapper = title.parentElement as HTMLElement;
    const defaultClassName = wrapper.className;

    expect(title).toHaveClass("fieldset-header");
    expect(wrapper.lastElementChild).not.toBe(title);
    expect(wrapper).not.toHaveAttribute("customPosition");

    rerender(<FieldsetHeader title="Теги" customPosition={40} />);

    expect(screen.getByText("Теги").parentElement?.className).not.toBe(
      defaultClassName,
    );
    expect(container.querySelectorAll(".fieldset-header")).toHaveLength(1);
  });
});

describe("Tarification", () => {
  it("desktop: показывает условия, иконки и открывает/закрывает модалку", async () => {
    const user = userEvent.setup();
    setViewport("desktop");

    const { container } = renderWithProviders(<Tarification />);

    expect(screen.getByText("Добавьте свой профиль")).toBeInTheDocument();
    expect(container.querySelectorAll("img.rates")).toHaveLength(1);
    expect(container.querySelector("img.business-rates-icon")).toBeInTheDocument();

    TARIFFICATION_TERMS_LIST.forEach((term, index) => {
      expect(screen.getByText(term.description)).toBeInTheDocument();
      expect(screen.getByText(term.price)).toBeInTheDocument();
      expect(screen.getByText(String(index + 1))).toBeInTheDocument();
    });
    expect(screen.queryByText("Бизнес-тарифы")).not.toBeInTheDocument();

    await user.click(screen.getByText("Показать тарифы для бизнеса"));

    expect(screen.getByText("Бизнес-тарифы")).toBeInTheDocument();
    SERVICES.forEach((service) => {
      expect(screen.getByText(service.title)).toBeInTheDocument();
      expect(screen.getByText(service.price)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Закрыть окно" }));

    expect(screen.queryByText("Бизнес-тарифы")).not.toBeInTheDocument();
  });

  it.each(["mobile", "tablet"] as const)(
    "%s: модалка не открывается по клику, но условия видны",
    async (viewport) => {
      const user = userEvent.setup();
      setViewport(viewport);

      const { container } = renderWithProviders(<Tarification />);

      TARIFFICATION_TERMS_LIST.forEach((term) => {
        expect(screen.getByText(term.description)).toBeInTheDocument();
        expect(screen.getByText(term.price)).toBeInTheDocument();
      });
      expect(container.querySelectorAll("img.rates")).toHaveLength(1);

      if (viewport === "mobile") {
        expect(container.querySelector("img.business-rates-icon")).toBeNull();
      }

      await user.click(screen.getByText("Показать тарифы для бизнеса"));

      expect(screen.queryByText("Бизнес-тарифы")).not.toBeInTheDocument();
    },
  );

  it("открытая на desktop модалка остаётся открытой после смены вьюпорта", () => {
    setViewport("desktop");

    renderWithProviders(<Tarification />);

    fireEvent.click(screen.getByText("Показать тарифы для бизнеса"));
    expect(screen.getByText("Бизнес-тарифы")).toBeInTheDocument();

    setViewport("mobile");
    fireEvent.click(screen.getByText("Показать тарифы для бизнеса"));

    expect(screen.getByText("Бизнес-тарифы")).toBeInTheDocument();
  });
});
