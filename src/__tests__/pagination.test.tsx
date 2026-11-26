import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";

import { Pagination } from "../components/ProfileFiltration/components/Pagination/Pagination";
import { TABLET_PAGINATION_DATA } from "../components/ProfileFiltration/components/Pagination/constants";
import { usePagination } from "../components/ProfileFiltration/components/Pagination/usePagination";
import { setViewport } from "../test/viewport";

type PaginationProps = ComponentProps<typeof Pagination>;

const createProps = (
  overrides: Partial<PaginationProps> = {},
): PaginationProps => ({
  mobile: false,
  page: 1,
  setPage: vi.fn<PaginationProps["setPage"]>(),
  handlePrevPage: vi.fn<PaginationProps["handlePrevPage"]>(),
  handleNextPage: vi.fn<PaginationProps["handleNextPage"]>(),
  ...overrides,
});

const renderPagination = (props: PaginationProps) =>
  render(<Pagination {...props} />);

describe("usePagination", () => {
  it("стартует с первой страницы и не считает десктоп мобильным", () => {
    const { result } = renderHook(() => usePagination());

    expect(result.current.page).toBe(1);
    expect(result.current.mobile).toBe(false);
  });

  it("распознаёт мобильное разрешение", () => {
    setViewport("mobile");

    const { result } = renderHook(() => usePagination());

    expect(result.current.mobile).toBe(true);
  });

  it("setPage переключает на указанную страницу", () => {
    const { result } = renderHook(() => usePagination());

    act(() => result.current.setPage(3));

    expect(result.current.page).toBe(3);
  });

  it("prev с первой страницы переходит на последнюю (4)", () => {
    expect(TABLET_PAGINATION_DATA).toEqual([1, 2, 3, 4]);

    const { result } = renderHook(() => usePagination());

    act(() => result.current.handlePrevPage());

    expect(result.current.page).toBe(4);
  });

  it("next с последней страницы переходит на первую", () => {
    const { result } = renderHook(() => usePagination());

    act(() => result.current.setPage(TABLET_PAGINATION_DATA.length));
    act(() => result.current.handleNextPage());

    expect(result.current.page).toBe(1);
  });

  it("prev и next обычно сдвигают страницу на одну", () => {
    const { result } = renderHook(() => usePagination());

    act(() => result.current.setPage(2));
    act(() => result.current.handlePrevPage());
    expect(result.current.page).toBe(1);

    act(() => result.current.setPage(3));
    act(() => result.current.handleNextPage());
    expect(result.current.page).toBe(4);
  });
});

describe("Pagination", () => {
  it("на десктопе показывает 4 номера и кнопки prev/next", () => {
    const { container } = renderPagination(createProps({ page: 2 }));

    TABLET_PAGINATION_DATA.forEach((number) => {
      expect(screen.getByText(String(number))).toBeInTheDocument();
    });
    expect(container.querySelectorAll(".pagination-button")).toHaveLength(2);
    expect(
      container.querySelectorAll(".pagination-button--next"),
    ).toHaveLength(1);
  });

  it("на десктопе номер страницы кликабелен и вызывает setPage", async () => {
    const user = userEvent.setup();
    const props = createProps({ page: 2 });

    renderPagination(props);

    await user.click(screen.getByText("3"));

    expect(props.setPage).toHaveBeenCalledWith(3);
    expect(props.setPage).toHaveBeenCalledTimes(1);
  });

  it("на мобильном показывает только кнопки prev/next", () => {
    setViewport("mobile");

    const { container } = renderPagination(createProps({ mobile: true }));

    TABLET_PAGINATION_DATA.forEach((number) => {
      expect(screen.queryByText(String(number))).not.toBeInTheDocument();
    });
    expect(container.querySelectorAll(".pagination-button")).toHaveLength(2);
    expect(
      container.querySelectorAll(".pagination-button--next"),
    ).toHaveLength(1);
  });

  it("кнопки prev/next вызывают переданные обработчики", async () => {
    const user = userEvent.setup();
    const props = createProps();
    const { container } = renderPagination(props);

    await user.click(
      container.querySelector(
        ".pagination-button:not(.pagination-button--next)",
      ) as Element,
    );
    expect(props.handlePrevPage).toHaveBeenCalledTimes(1);
    expect(props.handleNextPage).not.toHaveBeenCalled();

    await user.click(
      container.querySelector(".pagination-button--next") as Element,
    );
    expect(props.handleNextPage).toHaveBeenCalledTimes(1);
    expect(props.handlePrevPage).toHaveBeenCalledTimes(1);
  });
});
