import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("combines conditional classes and resolves Tailwind conflicts", () => {
    expect(cn("px-2", false, ["text-sm", "px-4"])).toBe("text-sm px-4");
    expect(cn("ui:px-2", "ui:px-4")).toBe("ui:px-4");
  });
});
