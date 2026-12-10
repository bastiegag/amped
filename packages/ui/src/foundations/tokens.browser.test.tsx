import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { cdp, userEvent } from "vitest/browser";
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
  it("does not change the application's color scheme or generic dark scopes", () => {
    render(
      <>
        <input aria-label="Outside" />
        <div className="dark">
          <input aria-label="Application dark" />
          <Button>Default theme</Button>
        </div>
        <div data-ui-theme="dark">
          <input aria-label="Amped dark" />
          <div data-ui-theme="light">
            <input aria-label="Amped light" />
          </div>
        </div>
      </>,
    );
    const rootScheme = getComputedStyle(document.documentElement).colorScheme;
    expect(rootScheme).toBe("normal");
    expect(getComputedStyle(screen.getByLabelText("Outside")).colorScheme).toBe(
      rootScheme,
    );
    expect(
      getComputedStyle(screen.getByLabelText("Application dark")).colorScheme,
    ).toBe(rootScheme);
    expect(
      getComputedStyle(screen.getByText("Default theme")).backgroundColor,
    ).toBe("rgb(38, 38, 38)");
    expect(
      getComputedStyle(screen.getByLabelText("Amped dark")).colorScheme,
    ).toBe("dark");
    expect(
      getComputedStyle(screen.getByLabelText("Amped light")).colorScheme,
    ).toBe("light");
  });

  it("uses scoped typography and spacing tokens in both button sizes", () => {
    render(
      <>
        <Button size="sm">Default small</Button>
        <div data-testid="custom">
          <Button size="sm">Custom small</Button>
          <Button>Custom medium</Button>
          <div data-testid="nested">
            <Button>Nested</Button>
          </div>
          <span
            data-testid="measure"
            style={{ width: "calc(var(--ui-spacing) * 4)", display: "block" }}
          />
        </div>
      </>,
    );
    const scope = screen.getByTestId("custom");
    scope.style.setProperty("--ui-font-sans", "serif");
    scope.style.setProperty("--ui-font-size-sm", "18px");
    scope.style.setProperty("--ui-font-size-base", "20px");
    scope.style.setProperty("--ui-font-weight-medium", "700");
    scope.style.setProperty("--ui-line-height-normal", "2");
    scope.style.setProperty("--ui-spacing", "5px");
    screen.getByTestId("nested").style.setProperty("--ui-spacing", "6px");
    const small = getComputedStyle(screen.getByText("Custom small"));
    const medium = getComputedStyle(screen.getByText("Custom medium"));
    expect(small.fontFamily).toBe("serif");
    expect(small.fontSize).toBe("18px");
    expect(small.fontWeight).toBe("700");
    expect(small.lineHeight).toBe("36px");
    expect(small.paddingLeft).toBe("15px");
    expect(small.minHeight).toBe("45px");
    expect(medium.fontSize).toBe("20px");
    expect(medium.lineHeight).toBe("40px");
    expect(medium.paddingLeft).toBe("20px");
    expect(medium.minHeight).toBe("55px");
    expect(getComputedStyle(screen.getByTestId("measure")).width).toBe("20px");
    expect(getComputedStyle(screen.getByText("Nested")).paddingLeft).toBe(
      "24px",
    );
    expect(
      getComputedStyle(screen.getByText("Default small")).paddingLeft,
    ).toBe("12px");
  });

  it("respects reduced motion while retaining customizable normal transitions", async () => {
    const session = cdp();
    try {
      await session.send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: "no-preference" }],
      });
      const { container } = render(<Button>Motion</Button>);
      container.style.setProperty("--ui-motion-duration", "420ms");
      container.style.setProperty("--ui-motion-easing", "linear");
      const button = screen.getByRole("button");
      expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(
        false,
      );
      expect(getComputedStyle(button).transitionDuration).toBe("0.42s");
      expect(getComputedStyle(button).transitionTimingFunction).toBe("linear");
      await session.send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-motion", value: "reduce" }],
      });
      expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
      expect(getComputedStyle(button).transitionProperty).toBe("none");
    } finally {
      await session.send("Emulation.setEmulatedMedia", { features: [] });
    }
  });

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
    custom.style.setProperty("--ui-motion-duration", "0ms");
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

  it("exposes a visible, customizable keyboard focus indicator", async () => {
    const { container } = render(<Button>Focus</Button>);
    const button = screen.getByRole("button");
    container.style.setProperty("--ui-motion-duration", "0ms");
    container.style.setProperty("--ui-focus", "#a00000");
    container.style.setProperty("--ui-focus-width", "3px");
    container.style.setProperty("--ui-focus-offset", "4px");
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    expect(button.matches(":focus-visible")).toBe(true);
    const style = getComputedStyle(button);
    expect(style.outlineStyle).toBe("solid");
    expect(style.outlineColor).toBe("rgb(160, 0, 0)");
    expect(style.outlineWidth).toBe("3px");
    expect(style.outlineOffset).toBe("4px");
  });
});
