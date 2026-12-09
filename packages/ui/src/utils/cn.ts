import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge, twMerge } from "tailwind-merge";

const mergeUi = extendTailwindMerge({ prefix: "ui" });

export function cn(...inputs: ClassValue[]) {
  return mergeUi(twMerge(clsx(inputs)));
}
