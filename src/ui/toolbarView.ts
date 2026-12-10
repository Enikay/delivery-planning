import {
  DAY_LABELS,
  type DayIndex,
  type ThemeMode,
  type ViewDefinition,
  type ViewId,
} from "../domain/types.js";

export interface ToolbarCallbacks {
  readonly onSelectView: (viewId: ViewId) => void;
  readonly onStepDay: (delta: -1 | 1) => void;
  readonly onToggleTheme: () => void;
}

export interface ToolbarState {
  readonly activeView: ViewDefinition;
  readonly selectedDay: DayIndex;
  readonly theme: ThemeMode;
}

export class ToolbarView {
  private readonly container: HTMLElement;
  private readonly views: readonly ViewDefinition[];
  private readonly callbacks: ToolbarCallbacks;

  private readonly viewButtons = new Map<ViewId, HTMLButtonElement>();
  private dayNavContainer: HTMLElement | null = null;
  private dayLabelElement: HTMLElement | null = null;
  private themeButton: HTMLButtonElement | null = null;

  public constructor(
    container: HTMLElement,
    views: readonly ViewDefinition[],
    callbacks: ToolbarCallbacks,
  ) {
    this.container = container;
    this.views = views;
    this.callbacks = callbacks;
    this.mount();
  }

  public update(state: ToolbarState): void {
    for (const [viewId, button] of this.viewButtons) {
      button.setAttribute("aria-pressed", String(viewId === state.activeView.id));
    }

    if (this.dayNavContainer !== null && this.dayLabelElement !== null) {
      this.dayNavContainer.hidden = state.activeView.mode !== "single-day";
      this.dayLabelElement.textContent = DAY_LABELS[state.selectedDay] ?? "";
    }

    if (this.themeButton !== null) {
      const isDark = state.theme === "dark";
      this.themeButton.setAttribute("aria-pressed", String(isDark));
      this.themeButton.textContent = isDark ? "Mode clair" : "Mode sombre";
    }
  }

  private mount(): void {
    const viewGroup = document.createElement("div");
    viewGroup.className = "toolbar-group";
    viewGroup.setAttribute("role", "group");
    viewGroup.setAttribute("aria-label", "Vues du planning");

    for (const view of this.views) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "toolbar-button";
      button.textContent = view.label;
      button.addEventListener("click", () => {
        this.callbacks.onSelectView(view.id);
      });
      this.viewButtons.set(view.id, button);
      viewGroup.appendChild(button);
    }

    const dayNav = document.createElement("div");
    dayNav.className = "day-navigator";
    dayNav.setAttribute("role", "group");
    dayNav.setAttribute("aria-label", "Navigation journalière");

    const prevButton = document.createElement("button");
    prevButton.type = "button";
    prevButton.className = "toolbar-button";
    prevButton.textContent = "←";
    prevButton.setAttribute("aria-label", "Jour précédent");
    prevButton.addEventListener("click", () => {
      this.callbacks.onStepDay(-1);
    });

    const dayLabel = document.createElement("span");
    dayLabel.className = "day-navigator-label";
    dayLabel.setAttribute("aria-live", "polite");

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "toolbar-button";
    nextButton.textContent = "→";
    nextButton.setAttribute("aria-label", "Jour suivant");
    nextButton.addEventListener("click", () => {
      this.callbacks.onStepDay(1);
    });

    dayNav.append(prevButton, dayLabel, nextButton);
    this.dayNavContainer = dayNav;
    this.dayLabelElement = dayLabel;

    const themeButton = document.createElement("button");
    themeButton.type = "button";
    themeButton.className = "toolbar-button";
    themeButton.addEventListener("click", () => {
      this.callbacks.onToggleTheme();
    });
    this.themeButton = themeButton;

    this.container.replaceChildren(viewGroup, dayNav, themeButton);
  }
}