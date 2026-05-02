import { describe, expect, it } from 'vitest';
import { convertValue, getCategory } from './conversions';

const expectClose = (actual: number, expected: number) => {
  expect(actual).toBeCloseTo(expected, 6);
};

describe('convertValue', () => {
  it('converts temperature across offset scales', () => {
    const temperature = getCategory('temperature');

    expectClose(convertValue(temperature, 0, 'celsius', 'fahrenheit'), 32);
    expectClose(convertValue(temperature, 100, 'celsius', 'fahrenheit'), 212);
    expectClose(convertValue(temperature, 273.15, 'kelvin', 'celsius'), 0);
  });

  it('converts common speed units', () => {
    const speed = getCategory('speed');

    expectClose(convertValue(speed, 70, 'miles-per-hour', 'kilometers-per-hour'), 112.65408);
    expectClose(convertValue(speed, 100, 'kilometers-per-hour', 'miles-per-hour'), 62.137119);
    expectClose(convertValue(speed, 1, 'knots', 'kilometers-per-hour'), 1.852);
  });

  it('converts common length units', () => {
    const length = getCategory('length');

    expectClose(convertValue(length, 1, 'inches', 'centimeters'), 2.54);
    expectClose(convertValue(length, 1, 'miles', 'kilometers'), 1.609344);
  });

  it('converts common mass units', () => {
    const mass = getCategory('mass');

    expectClose(convertValue(mass, 1, 'kilograms', 'pounds'), 2.204623);
    expectClose(convertValue(mass, 1, 'stone', 'pounds'), 14);
  });

  it('converts common US volume units', () => {
    const volume = getCategory('volume');

    expectClose(convertValue(volume, 1, 'gallons-us', 'liters'), 3.785412);
    expectClose(convertValue(volume, 1, 'cups-us', 'milliliters'), 236.588237);
  });
});
