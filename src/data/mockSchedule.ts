import type { DayIndex, ScheduleRange } from "../domain/types.js";

function hm(hours: number, minutes = 0): number {
  return hours * 60 + minutes;
}

function range(day: DayIndex, startMinute: number, endMinute: number, level: number): ScheduleRange {
  return { day, startMinute, endMinute, level };
}

export const MOCK_SCHEDULE_RANGES: readonly ScheduleRange[] = [
  range(0, hm(8, 0), hm(10, 30), 0),
  range(0, hm(11, 30), hm(12, 0), 1),
  range(0, hm(12, 0), hm(13, 30), 3),
  range(0, hm(13, 30), hm(14, 30), 2),
  range(0, hm(14, 30), hm(17, 30), 0),
  range(0, hm(18, 0), hm(19, 0), 2),
  range(0, hm(19, 0), hm(21, 30), 3),
  range(0, hm(21, 30), hm(23, 0), 1),

  range(1, hm(8, 30), hm(11, 0), 0),
  range(1, hm(11, 30), hm(12, 0), 2),
  range(1, hm(12, 0), hm(13, 30), 3),
  range(1, hm(13, 30), hm(14, 30), 1),
  range(1, hm(15, 0), hm(17, 30), 0),
  range(1, hm(18, 30), hm(19, 30), 2),
  range(1, hm(19, 30), hm(21, 30), 4),
  range(1, hm(21, 30), hm(23, 0), 2),

  range(2, hm(8, 0), hm(11, 0), 0),
  range(2, hm(11, 30), hm(12, 0), 2),
  range(2, hm(12, 0), hm(14, 0), 4),
  range(2, hm(14, 0), hm(15, 0), 1),
  range(2, hm(15, 0), hm(17, 30), 0),
  range(2, hm(18, 0), hm(19, 0), 2),
  range(2, hm(19, 0), hm(22, 0), 4),
  range(2, hm(22, 0), hm(23, 30), 2),

  range(3, hm(8, 30), hm(11, 0), 0),
  range(3, hm(11, 30), hm(12, 0), 2),
  range(3, hm(12, 0), hm(14, 0), 3),
  range(3, hm(14, 0), hm(15, 0), 1),
  range(3, hm(15, 0), hm(17, 30), 0),
  range(3, hm(18, 0), hm(19, 0), 3),
  range(3, hm(19, 0), hm(22, 0), 4),
  range(3, hm(22, 0), hm(23, 30), 3),
  range(3, hm(23, 30), hm(25, 0), 1),

  range(4, hm(9, 0), hm(11, 0), 0),
  range(4, hm(11, 0), hm(11, 30), 1),
  range(4, hm(11, 30), hm(12, 0), 3),
  range(4, hm(12, 0), hm(14, 0), 4),
  range(4, hm(14, 0), hm(15, 0), 2),
  range(4, hm(15, 0), hm(17, 30), 1),
  range(4, hm(17, 30), hm(18, 30), 3),
  range(4, hm(18, 30), hm(19, 30), 4),
  range(4, hm(19, 30), hm(22, 30), 5),
  range(4, hm(22, 30), hm(24, 0), 4),
  range(4, hm(24, 0), hm(25, 30), 3),
  range(4, hm(25, 30), hm(26, 30), 1),

  range(5, hm(10, 0), hm(11, 30), 1),
  range(5, hm(11, 30), hm(12, 30), 3),
  range(5, hm(12, 30), hm(14, 30), 5),
  range(5, hm(14, 30), hm(15, 30), 3),
  range(5, hm(15, 30), hm(17, 30), 2),
  range(5, hm(17, 30), hm(18, 30), 3),
  range(5, hm(18, 30), hm(19, 30), 4),
  range(5, hm(19, 30), hm(22, 30), 5),
  range(5, hm(22, 30), hm(24, 30), 4),
  range(5, hm(24, 30), hm(26, 0), 3),
  range(5, hm(26, 0), hm(27, 0), 1),

  range(6, hm(10, 30), hm(11, 30), 1),
  range(6, hm(11, 30), hm(12, 30), 3),
  range(6, hm(12, 30), hm(14, 30), 4),
  range(6, hm(14, 30), hm(16, 0), 2),
  range(6, hm(16, 0), hm(17, 30), 1),
  range(6, hm(17, 30), hm(18, 30), 3),
  range(6, hm(18, 30), hm(21, 30), 5),
  range(6, hm(21, 30), hm(22, 30), 4),
  range(6, hm(22, 30), hm(23, 30), 3),
  range(6, hm(23, 30), hm(25, 0), 2),
];