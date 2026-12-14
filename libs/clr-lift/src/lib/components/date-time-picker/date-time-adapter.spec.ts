import {canonicalEpoch, editablePrecision, projectInstant, resolveWallTime} from './date-time-adapter';

describe('date-time conversion', () => {
  it.each([
    '2026-02-29T14:30',
    '2026-04-31T14:30',
    '2026-12-15T24:00',
    '2026-12-15T23:59:60',
    '2026-12-15T14:30.12',
    '2026-12-15T14:30:00.1234',
    '2026-12-15T14:30Z',
    '2026-12-15T14:30\n',
    '0000-01-01T00:00',
    '9000000-01-01T00:00',
    '2026-12-15T14:',
  ])('rejects %j', (wall) => {
    expect(resolveWallTime(wall, 'UTC')).toBeUndefined();
  });

  it.each([
    ['2024-02-29T14:30', '2024-02-29T14:30:00.000Z'],
    ['0099-12-15T14:30:59.9', '0099-12-15T14:30:59.900Z'],
    ['10000-12-15T14:30:42.123', '+010000-12-15T14:30:42.123Z'],
  ])('round-trips %s as %s', (wall, instant) => {
    const epoch = Date.parse(instant);
    expect(canonicalEpoch(instant)).toBe(epoch);
    expect(resolveWallTime(wall, 'UTC')).toEqual([{epoch, offset: '+00:00'}]);
    expect(projectInstant(epoch, 'UTC')).toBe(instant.replace(/^\+0?/, '').slice(0, -1));
  });

  it('rejects a noncanonical instant and a projection before 1 CE', () => {
    expect(canonicalEpoch('2026-12-15T14:30Z')).toBeUndefined();
    expect(canonicalEpoch('2026-02-30T14:30:00.000Z')).toBeUndefined();
    expect(projectInstant(Date.parse('0001-01-01T00:00:00.000Z'), 'America/New_York')).toBeUndefined();
  });

  it('distinguishes a gap, a half-hour overlap and a skipped day', () => {
    expect(resolveWallTime('2026-03-08T02:30', 'America/New_York')).toEqual([]);
    expect(resolveWallTime('2011-12-30T12:00', 'Pacific/Apia')).toEqual([]);
    expect(resolveWallTime('2026-04-05T01:45', 'Australia/Lord_Howe')).toEqual([
      {epoch: Date.parse('2026-04-04T14:45:00.000Z'), offset: '+11:00'},
      {epoch: Date.parse('2026-04-04T15:15:00.000Z'), offset: '+10:30'},
    ]);
  });

  it.each([
    ['Asia/Shanghai', '2026-11-01T05:30:20.100Z', '2026-11-01T05:30:20.900Z', undefined],
    ['Asia/Shanghai', '2026-11-01T05:30:20.100Z', '2026-11-01T05:30:21.000Z', 'second'],
    ['Asia/Shanghai', '2026-11-01T05:30:20.100Z', '2026-11-01T05:31:00.000Z', 'minute'],
    ['America/New_York', '2026-11-01T05:30:00.000Z', '2026-11-01T05:30:00.000Z', 'minute'],
    ['America/New_York', '2026-11-01T06:30:00.000Z', '2026-11-01T06:30:00.000Z', 'minute'],
    ['America/New_York', '2026-03-08T06:59:59.100Z', '2026-03-08T06:59:59.999Z', undefined],
    ['America/New_York', '2026-03-08T06:59:59.100Z', '2026-03-08T07:00:00.000Z', 'minute'],
    ['Europe/Paris', '1900-01-01T00:00:00.000Z', '1900-01-01T00:00:38.999Z', 'second'],
    ['Europe/Paris', '1900-01-01T00:00:00.000Z', '1900-01-01T00:00:39.000Z', 'minute'],
  ] as const)('finds the editable precision in %s from %s through %s', (zone, min, max, precision) => {
    expect(editablePrecision(Date.parse(min), Date.parse(max), zone)).toBe(precision);
  });

  it('respects the native year range with a one-sided bound', () => {
    expect(editablePrecision(undefined, Date.parse('0000-12-31T23:59:59.999Z'), 'UTC')).toBeUndefined();
    expect(editablePrecision(undefined, Date.parse('0001-01-01T00:00:00.000Z'), 'UTC')).toBe('minute');
    expect(editablePrecision(Date.parse('+275760-09-13T00:00:00.000Z'), undefined, 'UTC')).toBe('minute');
  });

  it('checks round-trip editability at the upper Instant limit in a positive-offset zone', () => {
    const zone = 'Asia/Shanghai';
    const latest = Date.parse('+275760-09-13T00:00:00.000Z');
    expect(projectInstant(latest, zone)).toBe('275760-09-13T08:00:00.000');
    expect(resolveWallTime('275760-09-13T08:00', zone)).toBeUndefined();
    expect(editablePrecision(latest, latest, zone)).toBeUndefined();

    const lastLocalMinute = Date.parse('+275760-09-12T16:00:00.000Z');
    expect(editablePrecision(lastLocalMinute, lastLocalMinute, zone)).toBe('minute');
    expect(editablePrecision(lastLocalMinute + 1_000, latest, zone)).toBeUndefined();
    expect(editablePrecision(lastLocalMinute - 1_000, lastLocalMinute - 1, zone)).toBe('second');
  });
});
