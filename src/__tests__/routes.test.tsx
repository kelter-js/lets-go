import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import App from "../App";
import { Catalog } from "../modules/Catalog";
import { Fallback } from "../modules/Fallback";
import { Form } from "../modules/Form";
import { Main } from "../modules/Main";
import { renderWithProviders } from "../test/render";

const HIDDEN_TITLE = 'Проект "Погнали!" для поиска попутчиков';

const renderAppAt = (path: string) => {
  window.history.pushState({}, "", path);

  return render(<App />);
};

// Первый рендер каждой страницы генерирует большой объём CSS styled-components в jsdom.
const APP_RENDER_TIMEOUT = 60_000;

const expectHiddenTitle = () => {
  expect(
    screen.getByRole("heading", { level: 1, name: HIDDEN_TITLE }),
  ).toBeInTheDocument();
};

describe("App: маршрутизация", () => {
  it("на главном маршруте показывает скрытый заголовок и контент главной", () => {
    renderAppAt("/");

    expectHiddenTitle();
    expect(screen.getByText("Направления")).toBeInTheDocument();
    expect(screen.getByText("Попутчики")).toBeInTheDocument();
    expect(
      screen.getByText("В путешествие", { exact: false }),
    ).toBeInTheDocument();
  }, APP_RENDER_TIMEOUT);

  it("на маршруте /form показывает форму добавления плана", () => {
    renderAppAt("/form");

    expectHiddenTitle();
    expect(screen.getByText("Добавить план:")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "сменить фото" }),
    ).toBeInTheDocument();
  }, APP_RENDER_TIMEOUT);

  it("на маршруте /catalog показывает каталог попутчиков", () => {
    renderAppAt("/catalog");

    expectHiddenTitle();
    expect(screen.getByText("Попутчики")).toBeInTheDocument();
    expect(screen.getByText("Показать еще")).toBeInTheDocument();
  }, APP_RENDER_TIMEOUT);

  it("на неизвестном маршруте показывает страницу 404", () => {
    renderAppAt("/unknown");

    expectHiddenTitle();
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Страница не найдена")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Вернуться на главную" }),
    ).toBeInTheDocument();
  }, APP_RENDER_TIMEOUT);

  it("кнопка Fallback переводит на главную и рендерит Main", async () => {
    const user = userEvent.setup();

    renderAppAt("/unknown");

    await user.click(
      screen.getByRole("button", { name: "Вернуться на главную" }),
    );

    expect(window.location.pathname).toBe("/");
    expectHiddenTitle();
    expect(screen.getByText("Направления")).toBeInTheDocument();
    expect(screen.queryByText("404")).not.toBeInTheDocument();
  }, APP_RENDER_TIMEOUT);
});

describe("отдельные модули", () => {
  it("Main рендерится и содержит ключевые блоки", () => {
    renderWithProviders(<Main />);

    expectHiddenTitle();
    expect(screen.getByText("О сервисе")).toBeInTheDocument();
    expect(screen.getByText("Направления")).toBeInTheDocument();
    expect(screen.getByText("Попутчики")).toBeInTheDocument();
  });

  it("Form рендерится и содержит форму плана", () => {
    renderWithProviders(<Form />);

    expectHiddenTitle();
    expect(screen.getByText("Добавить план:")).toBeInTheDocument();
    expect(screen.getByText("ТЭГИ")).toBeInTheDocument();
  });

  it("Catalog рендерится и содержит каталог", () => {
    renderWithProviders(<Catalog />);

    expectHiddenTitle();
    expect(screen.getByText("Попутчики")).toBeInTheDocument();
    expect(screen.getByText("Показать еще")).toBeInTheDocument();
  });

  it("Fallback рендерится и содержит сообщение об ошибке", () => {
    renderWithProviders(<Fallback />);

    expectHiddenTitle();
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Страница не найдена")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Вернуться на главную" }),
    ).toBeInTheDocument();
  });
});
