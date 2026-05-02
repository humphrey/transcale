import { describe, expect, it } from 'vitest';
import { normalizePreferences } from './preferences';

describe('normalizePreferences', () => {
  it('falls back to the default preference set for missing data', () => {
    expect(normalizePreferences(null)).toEqual({
      categoryId: 'temperature',
      leftUnitId: 'celsius',
      rightUnitId: 'fahrenheit',
    });
  });

  it('keeps valid unit preferences', () => {
    expect(normalizePreferences({
      categoryId: 'speed',
      leftUnitId: 'knots',
      rightUnitId: 'meters-per-second',
    })).toEqual({
      categoryId: 'speed',
      leftUnitId: 'knots',
      rightUnitId: 'meters-per-second',
    });
  });

  it('repairs units that do not belong to the selected category', () => {
    expect(normalizePreferences({
      categoryId: 'length',
      leftUnitId: 'celsius',
      rightUnitId: 'fahrenheit',
    })).toEqual({
      categoryId: 'length',
      leftUnitId: 'miles',
      rightUnitId: 'kilometers',
    });
  });
});
