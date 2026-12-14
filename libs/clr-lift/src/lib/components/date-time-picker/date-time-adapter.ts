import {Temporal} from '@js-temporal/polyfill';

const wallSyntax = /^(\d{4,})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/;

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
