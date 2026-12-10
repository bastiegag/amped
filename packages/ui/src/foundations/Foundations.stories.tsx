import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "../components/Button/Button";
import "./Foundations.stories.css";

const meta = { title: "Foundations/Visual reference" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const panel: CSSProperties = {
  background: "var(--ui-background)",
  color: "var(--ui-foreground)",
  fontFamily: "var(--ui-font-sans)",
  padding: "calc(var(--ui-spacing) * 6)",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Swatches({ names }: { names: string[] }) {
  return (
    <div className="foundation-grid">
      {names.map((name) => (
        <div key={name}>
          <div
            aria-hidden="true"
            className="foundation-swatch"
            style={{ background: `var(--ui-${name})` }}
          />
          <code>--ui-{name}</code>
        </div>
      ))}
    </div>
  );
}

const semanticColors = [
  "background",
  "foreground",
  "surface",
  "surface-foreground",
  "border",
  "primary",
  "primary-hover",
  "primary-active",
  "primary-foreground",
  "secondary",
  "secondary-hover",
  "secondary-active",
  "secondary-foreground",
  "success",
  "warning",
  "error",
  "info",
  "focus",
];

export const Colors: Story = {
  render: () => (
    <div style={panel}>
      <Section title="Primitive neutral palette">
        <Swatches
          names={[
            "0",
            "50",
            "100",
            "200",
            "300",
            "400",
            "500",
            "550",
            "600",
            "700",
            "800",
            "900",
          ].map((value) => `primitive-neutral-${value}`)}
        />
      </Section>
      {(["light", "dark"] as const).map((theme) => (
        <div key={theme} data-ui-theme={theme} style={panel}>
          <Section title={`Semantic colors: ${theme}`}>
            <Swatches names={semanticColors} />
            <p>
              Status colors are foregrounds on the background or surface, not
              filled button backgrounds.
            </p>
            <Button>Primary</Button>{" "}
            <Button variant="secondary">Secondary</Button>
          </Section>
        </div>
      ))}
    </div>
  ),
};

export const TypographyAndLayout: Story = {
  render: () => (
    <div style={panel}>
      <Section title="Typography">
        {["sm", "base", "lg", "xl"].map((size) => (
          <p key={size} style={{ fontSize: `var(--ui-font-size-${size})` }}>
            --ui-font-size-{size}: The quick brown fox
          </p>
        ))}
        <p style={{ fontFamily: "var(--ui-font-mono)" }}>
          --ui-font-mono: 0123456789
        </p>
        <p>
          Weights:{" "}
          {["regular", "medium", "bold"].map((weight) => (
            <span
              key={weight}
              style={{ fontWeight: `var(--ui-font-weight-${weight})` }}
            >
              {weight}{" "}
            </span>
          ))}
        </p>
      </Section>
      <Section title="Spacing">
        {["1", "2", "3", "4", "6", "8"].map((size) => (
          <div key={size} className="foundation-measure">
            <code>--ui-spacing × {size}</code>
            <span
              aria-hidden="true"
              style={{ width: `calc(var(--ui-spacing) * ${size})` }}
            />
          </div>
        ))}
      </Section>
      <Section title="Border radius">
        <div className="foundation-grid">
          {["sm", "control", "lg", "full"].map((size) => (
            <div key={size}>
              <div
                className="foundation-radius"
                style={{ borderRadius: `var(--ui-radius-${size})` }}
              />
              <code>--ui-radius-{size}</code>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Elevation">
        <div className="foundation-grid">
          {["1", "2"].map((level) => (
            <div
              key={level}
              className="foundation-elevation"
              style={{ boxShadow: `var(--ui-elevation-${level})` }}
            >
              <code>--ui-elevation-{level}</code>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Breakpoints and stacking">
        <p>Breakpoints: sm 40rem, md 48rem, lg 64rem, xl 80rem.</p>
        <p>
          Stacking: dropdown 100, sticky 200, overlay 1000, dialog 1100, tooltip
          1200.
        </p>
      </Section>
    </div>
  ),
};

export const MotionAndFocus: Story = {
  render: () => (
    <div style={panel}>
      <Section title="Motion">
        <p>
          Hover the examples to see the duration tokens. Reduced motion disables
          the transition.
        </p>
        <div className="foundation-motion-row">
          <button className="foundation-motion" type="button">
            150ms
          </button>
          <button
            className="foundation-motion foundation-motion-slow"
            type="button"
          >
            300ms
          </button>
        </div>
      </Section>
      <Section title="Focus indicators">
        <p>Use Tab to see the focus color, width, and offset on each button.</p>
        <Button>Primary focus</Button>{" "}
        <Button variant="secondary">Secondary focus</Button>
      </Section>
    </div>
  ),
};

export const ThemeCustomization: Story = {
  render: () => (
    <div style={panel}>
      <p>
        Independent theme boundaries can be nested and customized without
        changing Button.
      </p>
      <div data-ui-theme="dark" style={panel}>
        <h2>Dark reference</h2>
        <Button>Dark</Button>
        <div
          data-ui-theme="light"
          style={
            {
              ...panel,
              "--ui-primary": "#005a45",
              "--ui-primary-hover": "#004536",
              "--ui-primary-active": "#00372b",
              "--ui-focus": "#005a45",
            } as CSSProperties
          }
        >
          <h2>Nested light with semantic overrides</h2>
          <Button>Custom</Button>
        </div>
      </div>
    </div>
  ),
};
