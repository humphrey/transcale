import { describe, expect, it } from 'vitest';
import { convertValue, getCategory } from './conversions';
import { getLandmarksForCategory, landmarks, projectLandmark } from './landmarks';

describe('landmarks', () => {
  it('reference known categories and units', () => {
    for (const landmark of landmarks) {
      const category = getCategory(landmark.categoryId);
      const unitIds = category.units.map((unit) => unit.id);

      expect(unitIds).toContain(landmark.unitId);
    }
  });

  it('projects landmark values into a target unit', () => {
    const waterBoils = landmarks.find((landmark) => landmark.id === 'water-boils');

    expect(waterBoils).toBeDefined();

    const projected = projectLandmark(waterBoils!, 'fahrenheit');

    expect(projected.valueInUnit).toBeCloseTo(212);
  });

  it('has useful landmarks in the starting categories', () => {
    expect(getLandmarksForCategory('temperature').length).toBeGreaterThanOrEqual(4);
    expect(getLandmarksForCategory('speed').length).toBeGreaterThanOrEqual(4);
    expect(getLandmarksForCategory('length').length).toBeGreaterThanOrEqual(4);
    expect(getLandmarksForCategory('mass').length).toBeGreaterThanOrEqual(2);
    expect(getLandmarksForCategory('volume').length).toBeGreaterThanOrEqual(4);
    expect(getLandmarksForCategory('area').length).toBeGreaterThanOrEqual(4);
    expect(getLandmarksForCategory('data').length).toBeGreaterThanOrEqual(3);
    expect(getLandmarksForCategory('pressure').length).toBeGreaterThanOrEqual(2);
    expect(getLandmarksForCategory('power').length).toBeGreaterThanOrEqual(2);
    expect(getLandmarksForCategory('energy').length).toBeGreaterThanOrEqual(2);
    expect(getLandmarksForCategory('fuel-economy').length).toBeGreaterThanOrEqual(4);
  });

  it('keeps conversion landmarks numerically meaningful', () => {
    const category = getCategory('mass');

    expect(convertValue(category, 1, 'kilograms', 'pounds')).toBeCloseTo(2.204623);
  });
});
