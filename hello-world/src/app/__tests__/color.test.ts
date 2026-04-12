import { readFileSync } from "fs";
import { resolve } from "path";
import { describe, it, expect } from "vitest";

const cssPath = resolve(__dirname, "../../app/globals.css");
const css = readFileSync(cssPath, "utf-8");

describe("globals.css --primary color values", () => {
  it("sets --primary to #2563eb in the light :root block", () => {
    // Capture the first :root block (light mode, before any @media)
    const lightRootMatch = css.match(/:root\s*\{([^}]*)\}/);
    expect(lightRootMatch).not.toBeNull();
    const lightRoot = lightRootMatch![1];
    expect(lightRoot).toMatch(/--primary\s*:\s*#2563eb\s*;/);
  });

  it("sets --primary to #3b82f6 in the dark media query :root block", () => {
    // Capture the block inside @media (prefers-color-scheme: dark)
    const darkMediaMatch = css.match(
      /@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*\{[^}]*:root\s*\{([^}]*)\}/
    );
    expect(darkMediaMatch).not.toBeNull();
    const darkRoot = darkMediaMatch![1];
    expect(darkRoot).toMatch(/--primary\s*:\s*#3b82f6\s*;/);
  });
});
