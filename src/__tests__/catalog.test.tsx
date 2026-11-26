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

const expectAllCards = () => {
  CARD_NAMES.forEach((name) => {
    expect(screen.getByText(name)).toBeInTheDocument();
  });
};

describe("CardsList", () => {
  it.each(["desktop", "tablet", "mobile"] as const)(
    "%s: показывает все карточки массива на любой странице",
    (viewport) => {
      for (const page of [1, 2, 3, 4]) {
        setViewport(viewport);
        const { container, unmount } = renderWithProviders(
          <CardsList page={page} />,
          { withForm: true },
        );

        expectAllCards();
        expect(container.querySelectorAll("img.avatar")).toHaveLength(4);
        unmount();
      }
    },
  );
});

describe("ProfileFiltration", () => {
  it.each(["desktop", "tablet", "mobile"] as const)(
    "%s: показывает всех попутчиков и сохраняет пагинацию",
    (viewport) => {
      setViewport(viewport);
      const { container } = renderWithProviders(<ProfileFiltration />, {
        withForm: true,
      });

      expectAllCards();
      expect(container.querySelectorAll("img.avatar")).toHaveLength(4);

      if (viewport === "mobile") {
        expect(container.querySelectorAll(".pagination-button")).toHaveLength(2);
        expect(screen.queryByText("3")).not.toBeInTheDocument();
        expect(screen.queryByText("4")).not.toBeInTheDocument();
      } else {
        expect(container.querySelectorAll(".pagination-button")).toHaveLength(2);
        expect(screen.getByText("3")).toBeInTheDocument();
        expect(screen.getByText("4")).toBeInTheDocument();
      }
    },
  );

  it("desktop: клик по несуществующей странице не прячет карточки", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProfileFiltration />, { withForm: true });

    await user.click(screen.getByText("4"));

    expectAllCards();
    expect(document.querySelectorAll("img.avatar")).toHaveLength(4);
  });

  it("mobile: prev/next есть, но список остаётся полным", async () => {
    setViewport("mobile");
    const user = userEvent.setup();
    const { container } = renderWithProviders(<ProfileFiltration />, {
      withForm: true,
    });

    await user.click(
      container.querySelector(".pagination-button--next") as Element,
    );

    expectAllCards();
    expect(container.querySelectorAll("img.avatar")).toHaveLength(4);
  });
});

describe("Catalog", () => {
  it.each(["desktop", "tablet", "mobile"] as const)(
    "%s: показывает всех попутчиков",
    (viewport) => {
      setViewport(viewport);
      const { container } = renderWithProviders(<Catalog />, {
        route: "/catalog",
      });

      expectAllCards();
      expect(container.querySelectorAll("img.avatar")).toHaveLength(4);
    },
  );
});
