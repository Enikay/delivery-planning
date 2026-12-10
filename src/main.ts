import { MOCK_SCHEDULE_RANGES } from "./data/mockSchedule.js";
import { createDefaultIntensityScale, IntensityScale } from "./domain/intensityScale.js";
import { ScheduleStore } from "./domain/scheduleStore.js";
import {
  normalizeDayIndex,
  type DayIndex,
  type ThemeMode,
  type ViewId,
} from "./domain/types.js";
import { createDefaultViewRegistry, ViewRegistry } from "./domain/viewRegistry.js";
import { OklchPaletteGenerator } from "./palette/oklchPalette.js";
import { LegendView } from "./ui/legendView.js";
import { ScheduleGridView } from "./ui/scheduleGridView.js";
import { ToolbarView } from "./ui/toolbarView.js";

function requireElement(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (element === null) {
    throw new Error(`Conteneur DOM introuvable : #${id}`);
  }
  return element;
}

class AppController {
  private readonly root: HTMLElement;
  private readonly scale: IntensityScale;
  private readonly views: ViewRegistry;
  private readonly palette: OklchPaletteGenerator;
  private readonly toolbar: ToolbarView;
  private readonly legend: LegendView;
  private readonly grid: ScheduleGridView;

  private activeViewId: ViewId = "week";
  private selectedDay: DayIndex = 4;
  private theme: ThemeMode;

  public constructor() {
    this.root = document.documentElement;
    this.scale = createDefaultIntensityScale();
    this.views = createDefaultViewRegistry();
    this.palette = new OklchPaletteGenerator();

    const store = new ScheduleStore(this.scale, MOCK_SCHEDULE_RANGES);

    this.theme = this.detectInitialTheme();

    this.toolbar = new ToolbarView(
      requireElement("toolbar-root"),
      this.views.getAll(),
      {
        onSelectView: (viewId) => this.selectView(viewId),
        onStepDay: (delta) => this.stepDay(delta),
        onToggleTheme: () => this.toggleTheme(),
      },
    );

    this.legend = new LegendView(requireElement("legend-root"), this.scale);
    this.grid = new ScheduleGridView(requireElement("grid-root"), store, this.scale);
  }

  public init(): void {
    this.applyTheme();
    this.legend.render();
    this.renderCurrentView();
    window.addEventListener("keydown", (event) => this.handleKeydown(event));
  }

  private detectInitialTheme(): ThemeMode {
    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  }

  private selectView(viewId: ViewId): void {
    this.activeViewId = viewId;
    this.renderCurrentView();
  }

  private stepDay(delta: -1 | 1): void {
    this.selectedDay = normalizeDayIndex(this.selectedDay + delta);
    this.renderCurrentView();
  }

  private toggleTheme(): void {
    this.theme = this.theme === "dark" ? "light" : "dark";
    this.applyTheme();
    this.toolbar.update({
      activeView: this.views.get(this.activeViewId),
      selectedDay: this.selectedDay,
      theme: this.theme,
    });
  }

  private applyTheme(): void {
    this.root.dataset["theme"] = this.theme;
    this.palette.applyToRoot(this.root, this.scale.count, this.theme);
  }

  private renderCurrentView(): void {
    const view = this.views.get(this.activeViewId);
    this.toolbar.update({
      activeView: view,
      selectedDay: this.selectedDay,
      theme: this.theme,
    });
    this.grid.render(view, this.selectedDay);
  }

  private handleKeydown(event: KeyboardEvent): void {
    const view = this.views.get(this.activeViewId);
    if (view.mode !== "single-day") {
      return;
    }
    if (event.key === "ArrowLeft") {
      this.stepDay(-1);
    } else if (event.key === "ArrowRight") {
      this.stepDay(1);
    }
  }
}

const app = new AppController();
app.init();