import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { CardsList } from "../components/ProfileFiltration/components/CardsList/CardsList";
import { ProfileFiltration } from "../components/ProfileFiltration/ProfileFiltration";
import { Catalog } from "../modules/Catalog/Catalog";
import { renderWithProviders } from "../test/render";
import { setViewport } from "../test/viewport";

const CARD_NAMES = [
  "Таня Фирсова",
  "Петя Демин",
  "Марк Смолов",
  "Лариса Роговая",
] as const;

const CARDS_PER_PAGE_CASES = CARD_NAMES.map((name, index) => ({
  page: index + 1,
  name,
}));

const expectOnlyCard = (name: (typeof CARD_NAMES)[number]) => {
  expect(screen.getByText(name)).toBeInTheDocument();

  CARD_NAMES.filter((otherName) => otherName !== name).forEach((otherName) => {
    expect(screen.queryByText(otherName)).not.toBeInTheDocument();
  });
};

describe("CardsList", () => {
  it.each(CARDS_PER_PAGE_CASES)(
    "страница $page показывает карточку $name",
    ({ page, name }) => {
      const { container } = renderWithProviders(<CardsList page={page} />, {
        withForm: true,
      });

      expectOnlyCard(name);
      expect(container.querySelectorAll("img.avatar")).toHaveLength(1);
    },
  );

  it("не показывает больше одной карточки одновременно", () => {
    const { container } = renderWithProviders(<CardsList page={1} />, {
      withForm: true,
    });

    expect(container.querySelectorAll("img.avatar")).toHaveLength(1);
    expect(container.querySelectorAll(".candidate-card-submit-btn")).toHaveLength(1);
  });
});

describe("ProfileFiltration", () => {
  it("desktop: клик next меняет карточку с Тани на Петю", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<ProfileFiltration />, {
      withForm: true,
    });

    expectOnlyCard("Таня Фирсова");
    expect(container.querySelectorAll(".pagination-button--next")).toHaveLength(1);

    await user.click(
      container.querySelector(".pagination-button--next") as Element,
    );

    expectOnlyCard("Петя Демин");
  });

  it("desktop: клик по номеру страницы меняет карточку", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ProfileFiltration />, { withForm: true });

    await user.click(screen.getByText("4"));

    expectOnlyCard("Лариса Роговая");
  });

  it("mobile: prev/next тоже меняют карточку", async () => {
    setViewport("mobile");
    const user = userEvent.setup();
    const { container } = renderWithProviders(<ProfileFiltration />, {
      withForm: true,
    });

    expectOnlyCard("Таня Фирсова");
    expect(container.querySelectorAll(".pagination-button")).toHaveLength(2);

    await user.click(
      container.querySelector(".pagination-button--next") as Element,
    );
    expectOnlyCard("Петя Демин");

    await user.click(
      container.querySelector(
        ".pagination-button:not(.pagination-button--next)",
      ) as Element,
    );
    expectOnlyCard("Таня Фирсова");
  });

  it("mobile: prev с первой страницы переход на последнюю", async () => {
    setViewport("mobile");
    const user = userEvent.setup();
    const { container } = renderWithProviders(<ProfileFiltration />, {
      withForm: true,
    });

    await user.click(
      container.querySelector(
        ".pagination-button:not(.pagination-button--next)",
      ) as Element,
    );

    expectOnlyCard("Лариса Роговая");
  });
});

describe("Catalog", () => {
  it("показывает ровно одну карточку из списка попутчиков", () => {
    const { container } = renderWithProviders(<Catalog />, {
      route: "/catalog",
    });

    expectOnlyCard("Таня Фирсова");
    expect(container.querySelectorAll("img.avatar")).toHaveLength(1);
  });

  it("пагинация каталога переключает карточку по клику next", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<Catalog />, {
      route: "/catalog",
    });

    await user.click(
      container.querySelector(".pagination-button--next") as Element,
    );

    expectOnlyCard("Петя Демин");
    expect(container.querySelectorAll("img.avatar")).toHaveLength(1);
  });
});
