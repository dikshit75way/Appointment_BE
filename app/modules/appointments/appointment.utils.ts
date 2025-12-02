import { DateTime } from "luxon";

/**
 * Parse "HH:mm" and return a DateTime at given date (YYYY-MM-DD) in timezone
 */
export function timeToDateTime(date: string, time: string, timezone = "Asia/Kolkata") {
  const [hh, mm] = time.split(":").map((s) => parseInt(s, 10));
  return DateTime.fromISO(date, { zone: timezone }).set({ hour: hh, minute: mm, second: 0, millisecond: 0 });
}

/**
 * Add minutes to an HH:mm string and return HH:mm string
 */
export function addMinutesToTimeStr(time: string, minutes: number) {
  const [hh, mm] = time.split(":").map((s) => parseInt(s, 10));
  const dt = DateTime.fromObject({ hour: hh, minute: mm }).plus({ minutes });
  return dt.toFormat("HH:mm");
}

/**
 * Generate slots between startTime and endTime on a date
 * returns array of slot start times as "HH:mm"
 */
export function generateSlotsForSegment(
  date: string,
  startTime: string,
  endTime: string,
  consultationMins: number,
  timezone = "Asia/Kolkata"
): string[] {
  const slots: string[] = [];
  let current = timeToDateTime(date, startTime, timezone);
  const end = timeToDateTime(date, endTime, timezone);

  while (current.plus({ minutes: consultationMins }) <= end) {
    slots.push(current.toFormat("HH:mm"));
    current = current.plus({ minutes: consultationMins });
  }

  return slots;
}

/**
 * Check whether a slot startTime (HH:mm) falls inside a closed range (start..end) on that date
 */
export function isSlotInsideRange(date: string, slotTime: string, rangeStart: string, rangeEnd: string, timezone = "Asia/Kolkata") {
  const slot = timeToDateTime(date, slotTime, timezone);
  const start = timeToDateTime(date, rangeStart, timezone);
  const end = timeToDateTime(date, rangeEnd, timezone);
  // slot should be >= start and slot < end (because slot denotes start of a consultation)
  return slot >= start && slot < end;
}
