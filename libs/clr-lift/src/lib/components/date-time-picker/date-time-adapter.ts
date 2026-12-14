import {Temporal} from '@js-temporal/polyfill';

const wallSyntax = /^(\d{4,})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/;
const firstEditableDay = Date.parse('0001-01-01T00:00:00.000Z');
const dayMilliseconds = 86_400_000;
const lastEpoch = 8_640_000_000_000_000;

export interface DateTimeCandidate {
  epoch: number;
  offset: string;
}

export function canonicalEpoch(instant: unknown): number | undefined {
  if (typeof instant !== 'string') return undefined;
  const epoch = Date.parse(instant);
  return Number.isFinite(epoch) && new Date(epoch).toISOString() === instant ? epoch : undefined;
}

/** Resolve only candidates that round-trip to every part of the native wall time. */
export function resolveWallTime(value: string, zone: string): DateTimeCandidate[] | undefined {
  const fields = wallSyntax.exec(value);
  if (!fields || fields[0] !== value) return undefined;
  const [, year, month, day, hour, minute, second = '0', fraction = ''] = fields;
  if (Number(year) < 1 || Number(second) > 59) return undefined;

  try {
    const wall = Temporal.PlainDateTime.from(
      {
        year: Number(year),
        month: Number(month),
        day: Number(day),
        hour: Number(hour),
        minute: Number(minute),
        second: Number(second),
        millisecond: Number(fraction.padEnd(3, '0')),
      },
      {overflow: 'reject'},
    );
    const candidates = new Map<number, DateTimeCandidate>();
    for (const disambiguation of ['earlier', 'later'] as const) {
      const zoned = wall.toZonedDateTime(zone, {disambiguation});
      if (zoned.toPlainDateTime().equals(wall)) {
        candidates.set(zoned.epochMilliseconds, {epoch: zoned.epochMilliseconds, offset: zoned.offset});
      }
    }
    return [...candidates.values()].sort((first, second) => first.epoch - second.epoch);
  } catch (error) {
    if (error instanceof RangeError) return undefined;
    throw error;
  }
}

export function projectInstant(epoch: number, zone: string): string | undefined {
  const zoned = Temporal.Instant.fromEpochMilliseconds(epoch).toZonedDateTimeISO(zone);
  if (zoned.year < 1) return undefined;

  // Temporal uses a leading + on expanded years. The HTML grammar accepts digits only.
  return zoned.toPlainDateTime().toString({smallestUnit: 'millisecond'}).replace(/^\+0?/, '');
}

/** Coarsest wall-time precision with a selectable instant anywhere in the inclusive interval. */
export function editablePrecision(
  min: number | undefined,
  max: number | undefined,
  zone: string,
): 'minute' | 'second' | undefined {
  // Even the largest possible UTC offset cannot project an earlier instant into year 1.
  const earliest = Math.max(min ?? -Infinity, firstEditableDay - dayMilliseconds);
  const latest = max ?? lastEpoch;
  if (earliest > latest) return undefined;

  let start = Temporal.Instant.fromEpochMilliseconds(earliest).toZonedDateTimeISO(zone);
  let secondFits = false;
  while (start.epochMilliseconds <= latest) {
    const offset = start.offsetNanoseconds / 1_000_000;
    const firstWall = Math.max(firstEditableDay, start.epochMilliseconds + offset);
    const minute = Math.ceil(firstWall / 60_000) * 60_000 - offset;
    if (
      minute <= latest &&
      Temporal.Instant.fromEpochMilliseconds(minute).toZonedDateTimeISO(zone).offsetNanoseconds ===
        start.offsetNanoseconds &&
      canResolveTick(minute, zone)
    )
      return 'minute';

    // At a transition the new offset starts immediately. Check the two offset segments separately.
    const next = start.getTimeZoneTransition('next');
    const segmentEnd = next ? Math.min(latest, next.epochMilliseconds - 1) : latest;
    const second = Math.ceil(firstWall / 1_000) * 1_000 - offset;
    secondFits ||= second <= segmentEnd && canResolveTick(second, zone);
    if (!next) break;
    start = next;
  }
  return secondFits ? 'second' : undefined;
}

function canResolveTick(epoch: number, zone: string): boolean {
  // Near the upper Instant limit, a positive offset can project a wall time the resolver cannot accept.
  const wall = projectInstant(epoch, zone);
  return wall !== undefined && (resolveWallTime(wall, zone)?.some((candidate) => candidate.epoch === epoch) ?? false);
}
