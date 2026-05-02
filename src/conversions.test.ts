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

  it('converts area units', () => {
    const area = getCategory('area');

    expectClose(convertValue(area, 1, 'acres', 'hectares'), 0.404686);
    expectClose(convertValue(area, 100, 'square-meters', 'square-feet'), 1076.391042);
  });

  it('distinguishes decimal and binary data units', () => {
    const data = getCategory('data');

    expectClose(convertValue(data, 1, 'bytes', 'bits'), 8);
    expectClose(convertValue(data, 1, 'gigabytes', 'gibibytes'), 0.931323);
  });

  it('converts pressure units', () => {
    const pressure = getCategory('pressure');

    expectClose(convertValue(pressure, 1, 'atmospheres', 'kilopascals'), 101.325);
    expectClose(convertValue(pressure, 32, 'psi', 'bar'), 2.206322);
  });

  it('converts power and energy units', () => {
    const power = getCategory('power');
    const energy = getCategory('energy');

    expectClose(convertValue(power, 1, 'horsepower-mechanical', 'watts'), 745.699872);
    expectClose(convertValue(energy, 1, 'kilowatt-hours', 'megajoules'), 3.6);
    expectClose(convertValue(energy, 1, 'kilocalories', 'kilojoules'), 4.184);
  });

  it('converts inverse fuel economy units', () => {
    const fuel = getCategory('fuel-economy');

    expectClose(convertValue(fuel, 30, 'mpg-us', 'liters-per-100km'), 7.840486);
    expectClose(convertValue(fuel, 40, 'mpg-us', 'kilometers-per-liter'), 17.005748);
  });
});
