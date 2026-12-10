import { IntensityScale } from "../domain/intensityScale.js";
import {
  DAY_LABELS,
  DAY_SHORT_LABELS,
  HOURS_PER_DAY,
  SLOTS_PER_HOUR,
  formatHour,
  formatSlotRange,
  type DayIndex,
  type IScheduleReader,
  type ViewDefinition,
} from "../domain/types.js";

export class ScheduleGridView {
  private readonly container: HTMLElement;
  private readonly reader: IScheduleReader;
  private readonly scale: IntensityScale;

  public constructor(
    container: HTMLElement,
    reader: IScheduleReader,
    scale: IntensityScale,
  ) {
    this.container = container;
    this.reader = reader;
    this.scale = scale;
  }

  public render(view: ViewDefinition, selectedDay: DayIndex): void {
    const visibleDays: readonly DayIndex[] =
      view.mode === "single-day" ? [selectedDay] : view.days;

    const grid = document.createElement("div");
    grid.className = "schedule-grid";
    grid.setAttribute("role", "grid");
    grid.setAttribute("aria-label", `Planning ${view.label}`);
    grid.dataset["mode"] = view.mode;
    grid.style.setProperty("--day-count", String(visibleDays.length));

    grid.appendChild(this.createHeaderRow(visibleDays, view.mode === "single-day"));

    for (let hour = view.startHour; hour < view.endHour; hour += 1) {
      grid.appendChild(this.createHourRow(hour, visibleDays));
    }

    this.container.replaceChildren(grid);
  }

  private createHeaderRow(days: readonly DayIndex[], useFullLabel: boolean): HTMLElement {
    const row = document.createElement("div");
    row.className = "grid-row";
    row.setAttribute("role", "row");

    const corner = document.createElement("div");
    corner.className = "grid-corner";
    corner.setAttribute("role", "columnheader");
    corner.setAttribute("aria-label", "Heure");
    row.appendChild(corner);

    const labelSource = useFullLabel ? DAY_LABELS : DAY_SHORT_LABELS;
    for (const day of days) {
      const header = document.createElement("div");
      header.className = "grid-day-header";
      header.setAttribute("role", "columnheader");
      header.textContent = labelSource[day] ?? "";
      row.appendChild(header);
    }

    return row;
  }

  private createHourRow(hour: number, days: readonly DayIndex[]): HTMLElement {
    const row = document.createElement("div");
    row.className = "grid-row";
    row.setAttribute("role", "row");

    const isMidnightBoundary = hour === HOURS_PER_DAY;

    const timeCell = document.createElement("div");
    timeCell.className = "grid-time-label";
    timeCell.setAttribute("role", "rowheader");
    if (isMidnightBoundary) {
      timeCell.dataset["midnight"] = "true";
    }

    const timeEl = document.createElement("time");
    timeEl.textContent = formatHour(hour);
    timeCell.appendChild(timeEl);
    row.appendChild(timeCell);

    for (const day of days) {
      row.appendChild(this.createHourBlock(day, hour, isMidnightBoundary));
    }

    return row;
  }

  private createHourBlock(
    day: DayIndex,
    hour: number,
    isMidnightBoundary: boolean,
  ): HTMLElement {
    const block = document.createElement("div");
    block.className = "hour-block";
    block.setAttribute("role", "gridcell");
    if (isMidnightBoundary) {
      block.dataset["midnight"] = "true";
    }

    const firstHalf = this.createHalfSlot(day, hour, 0);
    const secondHalf = this.createHalfSlot(day, hour, 1);
    block.append(firstHalf, secondHalf);

    return block;
  }

  private createHalfSlot(day: DayIndex, hour: number, halfIndex: 0 | 1): HTMLElement {
    const slotOffset = hour * SLOTS_PER_HOUR + halfIndex;
    const level = this.reader.getLevel(day, slotOffset);

    const slot = document.createElement("span");
    slot.className = "half-slot";

    const dayLabel = DAY_LABELS[day] ?? "";
    const rangeLabel = formatSlotRange(hour, halfIndex);

    if (level !== null) {
      slot.dataset["level"] = String(level);
      slot.style.setProperty("--slot-color", `var(--intensity-color-${level})`);
      slot.setAttribute("aria-label", `${dayLabel} ${rangeLabel} : ${this.scale.getLabel(level)}`);
    } else {
      slot.setAttribute("aria-label", `${dayLabel} ${rangeLabel} : Inactif`);
    }

    return slot;
  }
}