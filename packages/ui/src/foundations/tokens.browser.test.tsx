import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { Button } from "../components/Button/Button";
import "./styles.css";

afterEach(cleanup);

function contrast(first: string, second: string) {
  const luminance = (color: string) => {
    const channels = color.match(/\d+/g)?.slice(0, 3).map(Number);
    if (!channels || channels.length !== 3) throw new Error(`Invalid ${color}`);
    const linear = channels.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function color(scope: HTMLElement, token: string) {
  const sample = document.createElement("span");
  sample.style.color = `var(--ui-${token})`;
  scope.append(sample);
  const result = getComputedStyle(sample).color;
  sample.remove();
  return result;
}

describe("foundations", () => {
  it("supports nested themes and local semantic and primitive overrides", () => {
    render(
      <div data-ui-theme="dark">
        <Button>Dark</Button>
        <div data-ui-theme="light">
          <Button>Light</Button>
          <div data-ui-theme="dark">
            <Button>Nested dark</Button>
          </div>
        </div>
        <div data-testid="custom" data-ui-theme="light">
          <Button>Custom</Button>
        </div>
      </div>,
    );
    const custom = screen.getByTestId("custom");
    custom.style.setProperty("--ui-motion-duration", "0ms");
    custom.style.setProperty("--ui-primitive-neutral-800", "#123456");
    expect(getComputedStyle(screen.getByText("Dark")).backgroundColor).toBe(
      "rgb(250, 250, 250)",
    );
    expect(getComputedStyle(screen.getByText("Light")).backgroundColor).toBe(
      "rgb(38, 38, 38)",
    );
    expect(
      getComputedStyle(screen.getByText("Nested dark")).backgroundColor,
    ).toBe("rgb(250, 250, 250)");
    expect(getComputedStyle(screen.getByText("Custom")).backgroundColor).toBe(
      "rgb(18, 52, 86)",
    );
    custom.style.setProperty("--ui-primary", "#345678");
    expect(getComputedStyle(screen.getByText("Custom")).backgroundColor).toBe(
      "rgb(52, 86, 120)",
    );
    expect(getComputedStyle(screen.getByText("Light")).backgroundColor).toBe(
      "rgb(38, 38, 38)",
    );
  });

  it.each(["light", "dark"])(
    "meets reference contrast targets in the %s theme",
    async (theme) => {
      const { container } = render(
        <div data-ui-theme={theme} data-testid="theme">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
        </div>,
      );
      const scope = screen.getByTestId("theme");
      for (const [foreground, background, minimum] of [
        ["foreground", "background", 4.5],
        ["surface-foreground", "surface", 4.5],
        ...["primary", "secondary"].flatMap((name) =>
          [name, `${name}-hover`, `${name}-active`].map((state) => [
            `${name}-foreground`,
            state,
            4.5,
          ]),
        ),
        ...["success", "warning", "error", "info"].flatMap((name) =>
          ["background", "surface"].map((background) => [
            name,
            background,
            4.5,
          ]),
        ),
        ["border", "background", 3],
        ["border", "surface", 3],
        ["focus", "background", 3],
        ["focus", "surface", 3],
      ] as [string, string, number][]) {
        expect(
          contrast(color(scope, foreground), color(scope, background)),
          `${foreground} on ${background}`,
        ).toBeGreaterThanOrEqual(minimum);
      }
      expect((await axe.run(container)).violations).toEqual([]);
    },
  );

  it("exposes a visible, customizable keyboard focus indicator", () => {
    const { container } = render(<Button>Focus</Button>);
    const button = screen.getByRole("button");
    container.style.setProperty("--ui-focus", "#a00000");
    container.style.setProperty("--ui-focus-width", "3px");
    container.style.setProperty("--ui-focus-offset", "4px");
    button.focus();
    expect(button.matches(":focus-visible")).toBe(true);
    const style = getComputedStyle(button);
    expect(style.outlineStyle).toBe("solid");
    expect(style.outlineColor).toBe("rgb(160, 0, 0)");
    expect(style.outlineWidth).toBe("3px");
    expect(style.outlineOffset).toBe("4px");
  });
});
