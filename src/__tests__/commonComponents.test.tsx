import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useFormContext } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

import { AdaptiveWrapper } from "../components/common/AdaptiveWrapper";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { Checkbox } from "../components/common/Checkbox";
import { Icon } from "../components/Icon";
import { ProgressCircle } from "../components/common/ProgressCircle";
import { RadioButton } from "../components/common/RadioButton";
import { TextArea } from "../components/common/TextArea";
import { TextField } from "../components/common/TextField";
import { Typography } from "../components/common/Typography";
import { useAdaptiveVisibility } from "../components/common/useAdaptiveVisibility";
import { HeaderLogo } from "../components/HeaderLogo";
import { DEFAULT_VALUES } from "../modules/Form/constants";
import type { FormValues } from "../modules/Form/types";
import { renderHookWithForm, renderWithProviders } from "../test/render";
import { setViewport } from "../test/viewport";

const FormValue = ({ name }: { name: keyof FormValues }) => {
  const { watch } = useFormContext<FormValues>();

  return <output data-testid="form-value">{String(watch(name))}</output>;
};

const SetTagsButton = () => {
  const { setValue } = useFormContext<FormValues>();

  return (
    <button type="button" onClick={() => setValue("tags", "из формы")}>
      обновить из формы
    </button>
  );
};

describe("Typography", () => {
  it.each([
    ["h1", 1],
    ["h2", 2],
    ["h3", 3],
    ["h4", 4],
    ["h5", 5],
    ["h6", 6],
  ] as const)("создаёт элемент %s с классом", (variant, level) => {
    render(
      <Typography variant={variant} className="heading">
        Заголовок
      </Typography>,
    );

    const heading = screen.getByRole("heading", { level, name: "Заголовок" });

    expect(heading.tagName.toLowerCase()).toBe(variant);
    expect(heading).toHaveClass("heading");
  });

  it("без варианта рендерит span и обрабатывает клик", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Typography className="caption" onClick={onClick}>
        Подпись
      </Typography>,
    );

    const text = screen.getByText("Подпись");

    expect(text.tagName.toLowerCase()).toBe("span");
    expect(text).toHaveClass("caption");

    await user.click(text);

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("Button", () => {
  it("вызывает onClick и применяет className и type", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button className="custom-button" type="button" onClick={onClick}>
        Продолжить
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Продолжить" });

    expect(button).toHaveClass("custom-button");
    expect(button).toHaveAttribute("type", "button");

    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("TextField", () => {
  it("показывает заголовок, плейсхолдер и синхронизирует ввод с формой", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <TextField name="tags" title="Теги" placeholder="Введите теги" required />
        <FormValue name="tags" />
      </>,
      { withForm: true, formValues: { ...DEFAULT_VALUES, tags: "" } },
    );

    const input = screen.getByPlaceholderText("Введите теги");

    expect(input).toHaveAttribute("type", "text");
    expect(input).toBeRequired();
    expect(screen.getByText("Теги")).toBeInTheDocument();
    expect(screen.getByTestId("form-value")).toHaveTextContent("");

    await user.type(input, "travel");

    expect(input).toHaveValue("travel");
    expect(screen.getByTestId("form-value")).toHaveTextContent("travel");
  });

  it("отражает изменение значения формы в input (controlled)", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <TextField name="tags" placeholder="Теги" />
        <SetTagsButton />
      </>,
      { withForm: true, formValues: { ...DEFAULT_VALUES, tags: "" } },
    );

    await user.click(screen.getByRole("button", { name: "обновить из формы" }));

    expect(screen.getByPlaceholderText("Теги")).toHaveValue("из формы");
  });

  it("поддерживает кастомный тип и иконку", () => {
    renderWithProviders(
      <TextField
        name="followers"
        placeholder="Количество"
        type="number"
        icon={<img alt="иконка" src="/icons/user.svg" />}
      />,
      { withForm: true },
    );

    expect(screen.getByPlaceholderText("Количество")).toHaveAttribute(
      "type",
      "number",
    );
    expect(screen.getByAltText("иконка")).toHaveAttribute(
      "src",
      "/icons/user.svg",
    );
  });
});

describe("TextArea", () => {
  it("сохраняет введённый текст после re-render и обновляет форму", async () => {
    const user = userEvent.setup();

    const textArea = (
      <TextArea
        name="tags"
        placeholder="О себе"
        required
        className="about-area"
      />
    );

    const { rerender } = renderWithProviders(
      <>
        {textArea}
        <FormValue name="tags" />
      </>,
      {
        withForm: true,
        formValues: { ...DEFAULT_VALUES, tags: "начало" },
      },
    );

    const input = screen.getByPlaceholderText("О себе");

    expect(input).toHaveValue("начало");
    expect(input).toBeRequired();
    expect(input.closest(".about-area")).not.toBeNull();

    await user.clear(input);
    await user.type(input, "Новый текст");

    rerender(
      <>
        {textArea}
        <FormValue name="tags" />
      </>,
    );

    expect(input).toHaveValue("Новый текст");
    expect(screen.getByTestId("form-value")).toHaveTextContent("Новый текст");
  });

  it("отражает изменение значения формы в textarea (controlled)", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <TextArea name="tags" placeholder="О себе" />
        <SetTagsButton />
      </>,
      { withForm: true, formValues: { ...DEFAULT_VALUES, tags: "" } },
    );

    await user.click(screen.getByRole("button", { name: "обновить из формы" }));

    expect(screen.getByPlaceholderText("О себе")).toHaveValue("из формы");
  });
});

describe("Checkbox", () => {
  it("показывает заголовок, обновляет форму и передаёт checked в onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    renderWithProviders(
      <>
        <Checkbox
          name="childrensAllowed"
          title="Можно с детьми"
          onChange={onChange}
        />
        <FormValue name="childrensAllowed" />
      </>,
      {
        withForm: true,
        formValues: { ...DEFAULT_VALUES, childrensAllowed: false },
      },
    );

    const checkbox = screen.getByRole("checkbox", { name: "Можно с детьми" });

    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByTestId("form-value")).toHaveTextContent("true");

    await user.click(checkbox);

    expect(checkbox).not.toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith(false);
    expect(screen.getByTestId("form-value")).toHaveTextContent("false");
  });

  it("синхронизирует native checked с isChecked при изменении props", () => {
    const { rerender } = renderWithProviders(
      <Checkbox
        name="childrensAllowed"
        title="Можно с детьми"
        isChecked={false}
      />,
      {
        withForm: true,
        formValues: { ...DEFAULT_VALUES, childrensAllowed: false },
      },
    );
    const checkbox = screen.getByRole("checkbox", { name: "Можно с детьми" });

    expect(checkbox).not.toBeChecked();

    rerender(
      <Checkbox name="childrensAllowed" title="Можно с детьми" isChecked />,
    );

    expect(checkbox).toBeChecked();

    rerender(
      <Checkbox
        name="childrensAllowed"
        title="Можно с детьми"
        isChecked={false}
      />,
    );

    expect(checkbox).not.toBeChecked();
  });
});

describe("RadioButton", () => {
  it("переключает значение в форме при выборе радиокнопки", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <>
        <RadioButton name="tags" title="Первый" value="first" />
        <RadioButton name="tags" title="Второй" value="second" />
        <FormValue name="tags" />
      </>,
      { withForm: true, formValues: { ...DEFAULT_VALUES, tags: "first" } },
    );

    const first = screen.getByRole("radio", { name: "Первый" });
    const second = screen.getByRole("radio", { name: "Второй" });

    await user.click(second);

    expect(second).toBeChecked();
    expect(first).not.toBeChecked();
    expect(screen.getByTestId("form-value")).toHaveTextContent("second");
  });
});

describe("Badge", () => {
  it("показывает уровень, описание и прогресс", () => {
    const { container } = render(<Badge level={80} className="profile-badge" />);

    expect(screen.getByText("80")).toBeInTheDocument();
    expect(screen.getByText("level")).toBeInTheDocument();
    expect(container.querySelector(".profile-badge")).not.toBeNull();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("в минималистичном режиме скрывает описание уровня", () => {
    render(<Badge level={100} minimalistic />);

    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.queryByText("level")).not.toBeInTheDocument();
  });
});

describe("ProgressCircle", () => {
  const getArc = (container: HTMLElement) =>
    container.querySelectorAll("circle")[1];

  it("рисует дугу с заданными размером, цветом и прогрессом", () => {
    const { container } = render(
      <ProgressCircle progress={50} size={80} strokeWidth={4} color="#123456" />,
    );

    const svg = container.querySelector("svg");
    const circles = container.querySelectorAll("circle");

    expect(svg).toHaveAttribute("width", "80");
    expect(svg).toHaveAttribute("height", "80");
    expect(circles).toHaveLength(2);
    expect(getArc(container)).toHaveAttribute("stroke", "#123456");
    expect(getArc(container)).toHaveAttribute("stroke-width", "4");
    expect(Number(getArc(container).getAttribute("stroke-dashoffset"))).toBeCloseTo(
      Math.PI * 28,
      5,
    );
  });

  it("полностью заполняет дугу на 100% и не уходит ниже нуля", () => {
    const { container, rerender } = render(<ProgressCircle progress={100} />);

    expect(Number(getArc(container).getAttribute("stroke-dashoffset"))).toBe(0);

    rerender(<ProgressCircle progress={-10} />);

    expect(
      Number(getArc(container).getAttribute("stroke-dashoffset")),
    ).toBeCloseTo(2 * Math.PI * 28, 5);
  });

  it("полностью заполняет дугу для прогресса больше 100%", () => {
    const { container, rerender } = render(<ProgressCircle progress={101} />);

    expect(Number(getArc(container).getAttribute("stroke-dashoffset"))).toBe(0);

    rerender(<ProgressCircle progress={250} />);

    expect(Number(getArc(container).getAttribute("stroke-dashoffset"))).toBe(0);
  });

  it("не рисует фон в пустом состоянии", () => {
    const { container } = render(<ProgressCircle progress={20} isEmpty />);

    expect(container.querySelectorAll("circle")).toHaveLength(1);
  });
});

describe("AdaptiveWrapper / useAdaptiveVisibility", () => {
  it("показывает контент только для активного разрешения", () => {
    setViewport("mobile");

    const { rerender } = render(
      <AdaptiveWrapper isMobile>мобильный контент</AdaptiveWrapper>,
    );

    expect(screen.getByText("мобильный контент")).toBeInTheDocument();

    setViewport("tablet");
    rerender(<AdaptiveWrapper key="tablet" isTablet>планшетный контент</AdaptiveWrapper>);

    expect(screen.queryByText("мобильный контент")).not.toBeInTheDocument();
    expect(screen.getByText("планшетный контент")).toBeInTheDocument();

    setViewport("desktop");
    rerender(<AdaptiveWrapper key="desktop" isDesktop>десктопный контент</AdaptiveWrapper>);

    expect(screen.queryByText("планшетный контент")).not.toBeInTheDocument();
    expect(screen.getByText("десктопный контент")).toBeInTheDocument();
  });

  it("скрывает контент, если для разрешения нет флага", () => {
    setViewport("desktop");

    const { container } = render(
      <AdaptiveWrapper isMobile>скрытый контент</AdaptiveWrapper>,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("показывает контент с несколькими флагами", () => {
    setViewport("desktop");

    render(
      <AdaptiveWrapper isTablet isDesktop>
        общий контент
      </AdaptiveWrapper>,
    );

    expect(screen.getByText("общий контент")).toBeInTheDocument();
  });

  it("useAdaptiveVisibility возвращает true для desktop", () => {
    setViewport("desktop");

    const { result } = renderHookWithForm(() =>
      useAdaptiveVisibility({ isDesktop: true }),
    );

    expect(result.current).toBe(true);
  });

  it("useAdaptiveVisibility возвращает false для неподходящего разрешения", () => {
    setViewport("mobile");

    const { result } = renderHookWithForm(() =>
      useAdaptiveVisibility({ isDesktop: true }),
    );

    expect(result.current).toBe(false);
  });
});

describe("Icon", () => {
  it("использует iconPath вместо iconName и класс по умолчанию", () => {
    const { container } = render(
      <Icon iconPath="/icons/custom.svg" iconName="/icons/ignored.svg" />,
    );

    const image = container.querySelector("img");

    expect(image).toHaveAttribute("src", "/icons/custom.svg");
    expect(image).toHaveAttribute("class", "svg-icon");
  });

  it("использует iconName и вызывает обработчики мыши", async () => {
    const user = userEvent.setup();
    const onMouseEnter = vi.fn();
    const onMouseLeave = vi.fn();

    const { container } = render(
      <Icon
        iconName="/icons/phone.svg"
        className="phone-icon"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      />,
    );

    const image = container.querySelector("img");

    expect(image).toHaveAttribute("src", "/icons/phone.svg");
    expect(image).toHaveAttribute("class", "phone-icon");

    await user.hover(image!);
    expect(onMouseEnter).toHaveBeenCalledTimes(1);

    await user.unhover(image!);
    expect(onMouseLeave).toHaveBeenCalledTimes(1);
  });
});

describe("HeaderLogo", () => {
  it("на desktop показывает desktop-логотип", () => {
    setViewport("desktop");

    const { container } = render(<HeaderLogo isOpen={false} />);
    const images = container.querySelectorAll("img");

    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("src", "/icons/logo_desktop.svg");
    expect(images[0]).toHaveClass("main-logo");
  });

  it("на mobile показывает логотип в зависимости от состояния меню", () => {
    setViewport("mobile");

    const { container, rerender } = render(<HeaderLogo isOpen={false} />);

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/logo_mobile_white.png",
    );

    rerender(<HeaderLogo key="open" isOpen />);

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/logo_mobile_black.png",
    );
  });

  it("на tablet показывает чёрный логотип при закрытом меню", () => {
    setViewport("tablet");

    const { container } = render(<HeaderLogo isOpen={false} />);

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/logo_tablet_black.png",
    );
  });
});
