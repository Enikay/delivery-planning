import { IntensityScale } from "./intensityScale.js";
import {
  ALL_DAYS,
  MINUTES_PER_SLOT,
  SLOTS_PER_DAY,
  TOTAL_WEEK_SLOTS,
  type DayIndex,
  type IScheduleReader,
  type ScheduleRange,
} from "./types.js";

const EMPTY_CELL_VALUE = 0;

export class ScheduleStore implements IScheduleReader {
  private readonly slots = new Uint8Array(TOTAL_WEEK_SLOTS);
  private readonly scale: IntensityScale;

  public constructor(scale: IntensityScale, initialRanges: readonly ScheduleRange[] = []) {
    this.scale = scale;
    this.hydrate(initialRanges);
  }

  public getLevel(day: DayIndex, slotOffset: number): number | null {
    const encoded = this.slots[this.toLinearIndex(day, slotOffset)] ?? EMPTY_CELL_VALUE;
    if (encoded === EMPTY_CELL_VALUE) {
      return null;
    }
    return encoded - 1;
  }

  public setLevel(day: DayIndex, slotOffset: number, level: number | null): void {
    const index = this.toLinearIndex(day, slotOffset);
    if (level === null) {
      this.slots[index] = EMPTY_CELL_VALUE;
      return;
    }
    if (!this.scale.isValidLevel(level)) {
      throw new RangeError(`Niveau d'intensité invalide : ${level}`);
    }
    this.slots[index] = level + 1;
  }

  public hydrate(ranges: readonly ScheduleRange[]): void {
    this.slots.fill(EMPTY_CELL_VALUE);
    for (const range of ranges) {
      if (!this.scale.isValidLevel(range.level)) {
        throw new RangeError(`Niveau d'intensité invalide dans la plage : ${range.level}`);
      }
      if (range.endMinute <= range.startMinute) {
        throw new RangeError(`Plage horaire invalide : ${range.startMinute}–${range.endMinute}`);
      }
      const startSlot = Math.floor(range.startMinute / MINUTES_PER_SLOT);
      const endSlot = Math.ceil(range.endMinute / MINUTES_PER_SLOT);
      const encoded = range.level + 1;
      for (let offset = startSlot; offset < endSlot; offset += 1) {
        this.slots[this.toLinearIndex(range.day, offset)] = encoded;
      }
    }
  }

  public toRanges(): readonly ScheduleRange[] {
    const ranges: ScheduleRange[] = [];
    for (const day of ALL_DAYS) {
      let slot = 0;
      while (slot < SLOTS_PER_DAY) {
        const encoded = this.slots[day * SLOTS_PER_DAY + slot] ?? EMPTY_CELL_VALUE;
        if (encoded === EMPTY_CELL_VALUE) {
          slot += 1;
        } else {
          const runStart = slot;
          while (
            slot < SLOTS_PER_DAY &&
            (this.slots[day * SLOTS_PER_DAY + slot] ?? EMPTY_CELL_VALUE) === encoded
          ) {
            slot += 1;
          }
          ranges.push({
            day,
            startMinute: runStart * MINUTES_PER_SLOT,
            endMinute: slot * MINUTES_PER_SLOT,
            level: encoded - 1,
          });
        }
      }
    }
    return ranges;
  }

  private toLinearIndex(day: DayIndex, slotOffset: number): number {
    const raw = day * SLOTS_PER_DAY + slotOffset;
    return ((raw % TOTAL_WEEK_SLOTS) + TOTAL_WEEK_SLOTS) % TOTAL_WEEK_SLOTS;
  }
}