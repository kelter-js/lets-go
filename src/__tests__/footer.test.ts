import { screen } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";

import { Footer } from "../components/Footer/Footer";
import { SOCIALS_LIST } from "../components/Footer/constants";
import { SOCIAL_TYPES } from "../components/Footer/entities";
import { getIconBySocialType } from "../components/Footer/utils";
import { renderWithProviders } from "../test/render";
import { setViewport } from "../test/viewport";

describe("Footer utils", () => {
  it.each([
    [SOCIAL_TYPES.FB, "/icons/fb.svg"],
    [SOCIAL_TYPES.VK, "/icons/vk.svg"],
    [SOCIAL_TYPES.INSTA, "/icons/insta.svg"],
  ])("возвращает иконку для соцсети %s", (type, expectedPath) => {
    expect(getIconBySocialType(type)).toBe(expectedPath);
  });

  it("возвращает иконку по умолчанию для неизвестного типа", () => {
    expect(getIconBySocialType("UNKNOWN" as SOCIAL_TYPES)).toBe(
      "/icons/insta.svg",
    );
  });

  it("константы SOCIALS_LIST задают все поддерживаемые иконки", () => {
    expect(SOCIALS_LIST.map(({ type }) => type)).toEqual([
      SOCIAL_TYPES.FB,
      SOCIAL_TYPES.VK,
      SOCIAL_TYPES.INSTA,
    ]);
    expect(
      SOCIALS_LIST.map(({ type }) => getIconBySocialType(type)),
    ).toEqual(["/icons/fb.svg", "/icons/vk.svg", "/icons/insta.svg"]);
  });
});

describe("Footer", () => {
  it("на desktop показывает логотип, иконки соцсетей и текст", () => {
    setViewport("desktop");

    const { container } = renderWithProviders(
      createElement(Footer, { className: "main-footer" }),
    );

    expect(container.querySelector(".main-footer")).not.toBeNull();
    expect(screen.getByText("Разработано")).toBeInTheDocument();
    expect(screen.getByAltText("footer-logo")).toHaveAttribute(
      "src",
      "/icons/logo_tablet_white.png",
    );
    expect(screen.getByAltText("FB")).toHaveAttribute("src", "/icons/fb.svg");
    expect(screen.getByAltText("VK")).toHaveAttribute("src", "/icons/vk.svg");
    expect(screen.getByAltText("INSTA")).toHaveAttribute(
      "src",
      "/icons/insta.svg",
    );
    expect(screen.getByAltText("developer-logo")).toHaveAttribute(
      "src",
      "/icons/academy.svg",
    );
  });

  it("на mobile показывает мобильный логотип и все иконки соцсетей", () => {
    setViewport("mobile");

    renderWithProviders(createElement(Footer));

    expect(screen.getByAltText("footer-logo")).toHaveAttribute(
      "src",
      "/icons/logo_mobile_black.png",
    );
    expect(screen.getAllByAltText("footer-logo")).toHaveLength(1);
    expect(screen.getByAltText("FB")).toBeInTheDocument();
    expect(screen.getByAltText("VK")).toBeInTheDocument();
    expect(screen.getByAltText("INSTA")).toBeInTheDocument();
    expect(screen.getByText("Разработано")).toBeInTheDocument();
  });
});
