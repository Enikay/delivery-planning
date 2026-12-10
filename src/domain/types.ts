export type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type ThemeMode = "dark" | "light";

export type ViewId = "week" | "weekend" | "day" | (string & {});

export type ViewMode = "multi-day" | "single-day";

export const DAYS_PER_WEEK = 7;
export const SLOTS_PER_HOUR = 2;
export const HOURS_PER_DAY = 24;
export const SLOTS_PER_DAY = HOURS_PER_DAY * SLOTS_PER_HOUR;
export const MINUTES_PER_SLOT = 30;
export const TOTAL_WEEK_SLOTS = DAYS_PER_WEEK * SLOTS_PER_DAY;

export const ALL_DAYS: readonly DayIndex[] = [0, 1, 2, 3, 4, 5, 6];

export const DAY_LABELS: readonly string[] = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche",
];

export const DAY_SHORT_LABELS: readonly string[] = [
  "Lun",
  "Mar",
  "Mer",
  "Jeu",
  "Ven",
  "Sam",
  "Dim",
];

export interface IntensityDefinition {
  readonly index: number;
  readonly label: string;
}

export interface ViewDefinition {
  readonly id: ViewId;
  readonly label: string;
  readonly mode: ViewMode;
  readonly days: readonly DayIndex[];
  readonly startHour: number;
  readonly endHour: number;
}

export interface OklchStop {
  readonly t: number;
  readonly l: number;
  readonly c: number;
  readonly h: number;
}

export interface ScheduleRange {
  readonly day: DayIndex;
  readonly startMinute: number;
  readonly endMinute: number;
  readonly level: number;
}

export interface IScheduleReader {
  getLevel(day: DayIndex, slotOffset: number): number | null;
}

export function normalizeDayIndex(value: number): DayIndex {
  const index = ((value % DAYS_PER_WEEK) + DAYS_PER_WEEK) % DAYS_PER_WEEK;
  const resolved = ALL_DAYS[index];
  if (resolved === undefined) {
    throw new RangeError(`Indice de jour invalide : ${value}`);
  }
  return resolved;
}

export function formatHour(hour: number): string {
  const normalized = ((hour % HOURS_PER_DAY) + HOURS_PER_DAY) % HOURS_PER_DAY;
  return `${String(normalized).padStart(2, "0")}:00`;
}

export function formatSlotRange(hour: number, halfIndex: 0 | 1): string {
  const startTotalMinutes = ((hour % HOURS_PER_DAY) + HOURS_PER_DAY) % HOURS_PER_DAY * 60 + halfIndex * MINUTES_PER_SLOT;
  const endTotalMinutes = (startTotalMinutes + MINUTES_PER_SLOT) % (HOURS_PER_DAY * 60);
  const startH = String(Math.floor(startTotalMinutes / 60)).padStart(2, "0");
  const startM = String(startTotalMinutes % 60).padStart(2, "0");
  const endH = String(Math.floor(endTotalMinutes / 60)).padStart(2, "0");
  const endM = String(endTotalMinutes % 60).padStart(2, "0");
  return `${startH}:${startM}–${endH}:${endM}`;
}