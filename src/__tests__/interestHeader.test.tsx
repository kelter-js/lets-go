import { fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Header } from "../components/Header";
import { Interest } from "../components/Interest";
import { renderWithProviders } from "../test/render";
import { setViewport } from "../test/viewport";

type MediaStyleRule = {
  selectorText: string;
  style: CSSStyleDeclaration;
};

const getMediaStyleRules = (breakpoint: string): MediaStyleRule[] => {
  const rules: MediaStyleRule[] = [];

  for (const sheet of Array.from(document.styleSheets)) {
    for (const rule of Array.from(sheet.cssRules ?? [])) {
      if (
        rule.type === CSSRule.MEDIA_RULE &&
        (rule as CSSMediaRule).conditionText.includes(breakpoint)
      ) {
        for (const nested of Array.from((rule as CSSMediaRule).cssRules)) {
          if (nested.type === CSSRule.STYLE_RULE) {
            const styleRule = nested as CSSStyleRule;
            rules.push({
              selectorText: styleRule.selectorText,
              style: styleRule.style,
            });
          }
        }
      }
    }
  }

  return rules;
};

const getInterestHelpStyles = (breakpoint: string) =>
  getMediaStyleRules(breakpoint)
    .filter(({ selectorText }) => selectorText.includes(".interest-help"))
    .map(({ style }) => style);

const getScrolledDesktopHeaderWidth = (header: HTMLElement) => {
  const generatedClass = Array.from(header.classList).find((className) =>
    getMediaStyleRules("1150px").some(({ selectorText }) =>
      selectorText.includes(`.${className}`),
    ),
  );

  const fixedRule = getMediaStyleRules("1150px").find(
    ({ selectorText, style }) =>
      selectorText.includes(`.${generatedClass}`) && style.position === "fixed",
  );

  return fixedRule?.style.width;
};

describe("Interest и Header", () => {
  describe("блок «Остались вопросы?»", () => {
    it("сохраняет базовые стили текста", () => {
      setViewport("desktop");
      const { container } = renderWithProviders(<Interest />);

      const help = container.querySelector(".interest-help") as HTMLElement;

      expect(help).toBeInTheDocument();
      expect(window.getComputedStyle(help)).toMatchObject({
        marginBottom: "17px",
        fontSize: "16px",
        lineHeight: "22px",
        textAlign: "center",
      });
    });

    it("сохраняет стили для tablet", () => {
      setViewport("tablet");
      renderWithProviders(<Interest />);

      const styles = getInterestHelpStyles("768px");

      expect(
        styles.some((style) => style.fontSize === "28px" && style.lineHeight === "30px"),
      ).toBe(true);
      expect(styles.some((style) => style.marginBottom === "40px")).toBe(true);
    });

    it("сохраняет стили для desktop", () => {
      setViewport("desktop");
      renderWithProviders(<Interest />);

      const styles = getInterestHelpStyles("1150px");

      expect(
        styles.some(
          (style) =>
            style.marginBottom === "43px" &&
            style.color === "var(--white)" &&
            style.textAlign === "center",
        ),
      ).toBe(true);
    });
  });

  it("липкий хдер на desktop занимает полную ширину экрана", () => {
    setViewport("desktop");
    Object.defineProperty(window, "pageYOffset", {
      configurable: true,
      writable: true,
      value: window.innerHeight,
    });

    const { container } = renderWithProviders(<Header />);
    fireEvent.scroll(window);

    const header = container.firstElementChild as HTMLElement;

    expect(getScrolledDesktopHeaderWidth(header)).toBe("100%");
  });
});
