import { IntensityScale } from "../domain/intensityScale.js";

export class LegendView {
  private readonly container: HTMLElement;
  private readonly scale: IntensityScale;

  public constructor(container: HTMLElement, scale: IntensityScale) {
    this.container = container;
    this.scale = scale;
  }

  public render(): void {
    const fragment = document.createDocumentFragment();
    fragment.appendChild(this.createItem("Inactif", null));

    for (const definition of this.scale.getAll()) {
      fragment.appendChild(this.createItem(definition.label, definition.index));
    }

    this.container.replaceChildren(fragment);
  }

  private createItem(label: string, levelIndex: number | null): HTMLElement {
    const item = document.createElement("span");
    item.className = "legend-item";

    const swatch = document.createElement("span");
    swatch.className = "legend-swatch";
    swatch.setAttribute("aria-hidden", "true");
    if (levelIndex !== null) {
      swatch.style.setProperty("--swatch-color", `var(--intensity-color-${levelIndex})`);
    }

    const text = document.createElement("span");
    text.textContent = label;

    item.append(swatch, text);
    return item;
  }
}