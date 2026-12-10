import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import axe from "axe-core";
import { userEvent } from "vitest/browser";
import { Button } from "./Button";
import "../../foundations/styles.css";

afterEach(cleanup);

describe("Button", () => {
  it("uses native button semantics and supports keyboard focus", async () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(ref.current).toBe(button);
    expect(button.getAttribute("type")).toBe("button");
    expect(getComputedStyle(button).backgroundColor).toBe("rgb(38, 38, 38)");
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("uses the dark reference theme from an ancestor", () => {
    render(
      <div data-ui-theme="dark">
        <Button>Save</Button>
      </div>,
    );
    expect(getComputedStyle(screen.getByRole("button")).backgroundColor).toBe(
      "rgb(250, 250, 250)",
    );
  });

  it("does not activate when disabled and has no detectable axe violations", async () => {
    const onClick = vi.fn();
    const { container } = render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", {
      name: "Save",
    }) as HTMLButtonElement;
    button.click();
    expect(onClick).not.toHaveBeenCalled();
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
