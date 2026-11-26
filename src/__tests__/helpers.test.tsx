import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getNoun, getTextComponent, resolutions } from "../helpers";

describe("helpers", () => {
  it("выбирает правильную форму слова", () => {
    const declensions = ["попутчик", "попутчика", "попутчиков"];

    expect(getNoun(1, declensions)).toBe("попутчик");
    expect(getNoun(2, declensions)).toBe("попутчика");
    expect(getNoun(5, declensions)).toBe("попутчиков");
    expect(getNoun(11, declensions)).toBe("попутчиков");
    expect(getNoun(21, declensions)).toBe("попутчик");
  });

  it("возвращает тег для заданного варианта типографики", () => {
    const Heading = getTextComponent("h2");

    render(<Heading className="heading">Попутчики</Heading>);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Попутчики",
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveClass("heading");
  });

  it("содержит медиазапросы для всех поддерживаемых разрешений", () => {
    expect(resolutions.mobile).toContain("min-width: 320px");
    expect(resolutions.mobile).toContain("max-width: 767px");
    expect(resolutions.tablet).toContain("min-width: 768px");
    expect(resolutions.tablet).toContain("max-width: 1149px");
    expect(resolutions.desktop).toContain("min-width: 1150px");
  });
});
