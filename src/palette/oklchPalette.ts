import type { OklchStop, ThemeMode } from "../domain/types.js";

export type ThemeStopMap = Readonly<Record<ThemeMode, readonly OklchStop[]>>;

const DEFAULT_THEME_STOPS: ThemeStopMap = {
  dark: [
    { t: 0.0, l: 0.33, c: 0.032, h: 250 },
    { t: 0.4, l: 0.49, c: 0.068, h: 215 },
    { t: 0.6, l: 0.82, c: 0.155, h: 92 },
    { t: 0.8, l: 0.70, c: 0.185, h: 52 },
    { t: 1.0, l: 0.58, c: 0.220, h: 26 },
  ],
  light: [
    { t: 0.0, l: 0.84, c: 0.030, h: 248 },
    { t: 0.4, l: 0.68, c: 0.072, h: 215 },
    { t: 0.6, l: 0.84, c: 0.165, h: 90 },
    { t: 0.8, l: 0.69, c: 0.190, h: 48 },
    { t: 1.0, l: 0.54, c: 0.215, h: 25 },
  ],
};

export class OklchPaletteGenerator {
  private readonly themeStops: ThemeStopMap;

  public constructor(themeStops: ThemeStopMap = DEFAULT_THEME_STOPS) {
    this.validateStops(themeStops.dark, "dark");
    this.validateStops(themeStops.light, "light");
    this.themeStops = themeStops;
  }

  public generate(levelCount: number, theme: ThemeMode): readonly string[] {
    if (!Number.isInteger(levelCount) || levelCount < 1) {
      throw new RangeError(`Nombre de niveaux invalide : ${levelCount}`);
    }
    const stops = this.themeStops[theme];
    const colors: string[] = [];
    for (let k = 0; k < levelCount; k += 1) {
      const t = levelCount === 1 ? 0 : k / (levelCount - 1);
      colors.push(this.sample(t, stops));
    }
    return colors;
  }

  public applyToRoot(root: HTMLElement, levelCount: number, theme: ThemeMode): void {
    const colors = this.generate(levelCount, theme);
    for (let k = 0; k < colors.length; k += 1) {
      const color = colors[k];
      if (color !== undefined) {
        root.style.setProperty(`--intensity-color-${k}`, color);
      }
    }
  }

  private sample(t: number, stops: readonly OklchStop[]): string {
    const clamped = Math.min(1, Math.max(0, t));
    let segmentIndex = 0;
    while (
      segmentIndex < stops.length - 2 &&
      (stops[segmentIndex + 1]?.t ?? 1) < clamped
    ) {
      segmentIndex += 1;
    }

    const start = stops[segmentIndex];
    const end = stops[segmentIndex + 1];
    if (start === undefined || end === undefined) {
      throw new RangeError("Points de contrôle OKLCH insuffisants.");
    }

    const span = end.t - start.t;
    const ratio = span > 0 ? (clamped - start.t) / span : 0;

    const l = start.l + (end.l - start.l) * ratio;
    const c = start.c + (end.c - start.c) * ratio;
    const deltaH = ((end.h - start.h + 540) % 360) - 180;
    const h = (start.h + deltaH * ratio + 360) % 360;

    return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
  }

  private validateStops(stops: readonly OklchStop[], theme: ThemeMode): void {
    if (stops.length < 2) {
      throw new RangeError(`La rampe OKLCH "${theme}" exige au moins 2 points de contrôle.`);
    }
    for (let i = 1; i < stops.length; i += 1) {
      const prev = stops[i - 1];
      const curr = stops[i];
      if (prev !== undefined && curr !== undefined && curr.t < prev.t) {
        throw new RangeError(`Les points de contrôle OKLCH "${theme}" doivent être triés par t croissant.`);
      }
    }
  }
}