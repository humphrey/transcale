export type ConversionCategoryId =
  | 'temperature'
  | 'speed'
  | 'length'
  | 'mass'
  | 'volume'
  | 'area'
  | 'data'
  | 'pressure'
  | 'power'
  | 'energy'
  | 'fuel-economy';

export interface UnitDefinition {
  id: string;
  label: string;
  symbol: string;
}

export interface ConversionCategory {
  id: ConversionCategoryId;
  label: string;
  units: UnitDefinition[];
  defaultLeftUnit: string;
  defaultRightUnit: string;
  defaultRange: {
    min: number;
    max: number;
  };
  toBase: (value: number, unitId: string) => number;
  fromBase: (value: number, unitId: string) => number;
}

const linearCategory = (
  options: Omit<ConversionCategory, 'toBase' | 'fromBase'> & {
    factors: Record<string, number>;
  },
): ConversionCategory => ({
  ...options,
  toBase: (value, unitId) => value * options.factors[unitId],
  fromBase: (value, unitId) => value / options.factors[unitId],
});

export const conversionCategories: ConversionCategory[] = [
  {
    id: 'temperature',
    label: 'Temperature',
    units: [
      { id: 'celsius', label: 'Celsius', symbol: '°C' },
      { id: 'fahrenheit', label: 'Fahrenheit', symbol: '°F' },
      { id: 'kelvin', label: 'Kelvin', symbol: 'K' },
    ],
    defaultLeftUnit: 'celsius',
    defaultRightUnit: 'fahrenheit',
    defaultRange: { min: -50, max: 120 },
    toBase: (value, unitId) => {
      if (unitId === 'fahrenheit') return (value - 32) * 5 / 9;
      if (unitId === 'kelvin') return value - 273.15;
      return value;
    },
    fromBase: (value, unitId) => {
      if (unitId === 'fahrenheit') return value * 9 / 5 + 32;
      if (unitId === 'kelvin') return value + 273.15;
      return value;
    },
  },
  linearCategory({
    id: 'speed',
    label: 'Speed',
    units: [
      { id: 'kilometers-per-hour', label: 'Kilometers per hour', symbol: 'km/h' },
      { id: 'miles-per-hour', label: 'Miles per hour', symbol: 'mph' },
      { id: 'meters-per-second', label: 'Meters per second', symbol: 'm/s' },
      { id: 'knots', label: 'Knots', symbol: 'kn' },
    ],
    defaultLeftUnit: 'miles-per-hour',
    defaultRightUnit: 'kilometers-per-hour',
    defaultRange: { min: 0, max: 140 },
    factors: {
      'kilometers-per-hour': 1,
      'miles-per-hour': 1.609344,
      'meters-per-second': 3.6,
      knots: 1.852,
    },
  }),
  linearCategory({
    id: 'length',
    label: 'Length',
    units: [
      { id: 'millimeters', label: 'Millimeters', symbol: 'mm' },
      { id: 'centimeters', label: 'Centimeters', symbol: 'cm' },
      { id: 'meters', label: 'Meters', symbol: 'm' },
      { id: 'kilometers', label: 'Kilometers', symbol: 'km' },
      { id: 'inches', label: 'Inches', symbol: 'in' },
      { id: 'feet', label: 'Feet', symbol: 'ft' },
      { id: 'yards', label: 'Yards', symbol: 'yd' },
      { id: 'miles', label: 'Miles', symbol: 'mi' },
    ],
    defaultLeftUnit: 'miles',
    defaultRightUnit: 'kilometers',
    defaultRange: { min: 0, max: 10 },
    factors: {
      millimeters: 0.001,
      centimeters: 0.01,
      meters: 1,
      kilometers: 1000,
      inches: 0.0254,
      feet: 0.3048,
      yards: 0.9144,
      miles: 1609.344,
    },
  }),
  linearCategory({
    id: 'mass',
    label: 'Mass',
    units: [
      { id: 'grams', label: 'Grams', symbol: 'g' },
      { id: 'kilograms', label: 'Kilograms', symbol: 'kg' },
      { id: 'ounces', label: 'Ounces', symbol: 'oz' },
      { id: 'pounds', label: 'Pounds', symbol: 'lb' },
      { id: 'stone', label: 'Stone', symbol: 'st' },
    ],
    defaultLeftUnit: 'kilograms',
    defaultRightUnit: 'pounds',
    defaultRange: { min: 0, max: 120 },
    factors: {
      grams: 0.001,
      kilograms: 1,
      ounces: 0.028349523125,
      pounds: 0.45359237,
      stone: 6.35029318,
    },
  }),
  linearCategory({
    id: 'volume',
    label: 'Volume',
    units: [
      { id: 'milliliters', label: 'Milliliters', symbol: 'ml' },
      { id: 'liters', label: 'Liters', symbol: 'L' },
      { id: 'teaspoons-us', label: 'US teaspoons', symbol: 'tsp' },
      { id: 'tablespoons-us', label: 'US tablespoons', symbol: 'tbsp' },
      { id: 'fluid-ounces-us', label: 'US fluid ounces', symbol: 'fl oz' },
      { id: 'cups-us', label: 'US cups', symbol: 'cup' },
      { id: 'pints-us', label: 'US pints', symbol: 'pt' },
      { id: 'quarts-us', label: 'US quarts', symbol: 'qt' },
      { id: 'gallons-us', label: 'US gallons', symbol: 'gal' },
    ],
    defaultLeftUnit: 'liters',
    defaultRightUnit: 'gallons-us',
    defaultRange: { min: 0, max: 10 },
    factors: {
      milliliters: 0.001,
      liters: 1,
      'teaspoons-us': 0.00492892159375,
      'tablespoons-us': 0.01478676478125,
      'fluid-ounces-us': 0.0295735295625,
      'cups-us': 0.2365882365,
      'pints-us': 0.473176473,
      'quarts-us': 0.946352946,
      'gallons-us': 3.785411784,
    },
  }),
  linearCategory({
    id: 'area',
    label: 'Area',
    units: [
      { id: 'square-meters', label: 'Square meters', symbol: 'm²' },
      { id: 'square-kilometers', label: 'Square kilometers', symbol: 'km²' },
      { id: 'square-feet', label: 'Square feet', symbol: 'ft²' },
      { id: 'square-yards', label: 'Square yards', symbol: 'yd²' },
      { id: 'acres', label: 'Acres', symbol: 'ac' },
      { id: 'hectares', label: 'Hectares', symbol: 'ha' },
      { id: 'square-miles', label: 'Square miles', symbol: 'mi²' },
    ],
    defaultLeftUnit: 'acres',
    defaultRightUnit: 'hectares',
    defaultRange: { min: 0, max: 10 },
    factors: {
      'square-meters': 1,
      'square-kilometers': 1000000,
      'square-feet': 0.09290304,
      'square-yards': 0.83612736,
      acres: 4046.8564224,
      hectares: 10000,
      'square-miles': 2589988.110336,
    },
  }),
  linearCategory({
    id: 'data',
    label: 'Data',
    units: [
      { id: 'bits', label: 'Bits', symbol: 'bit' },
      { id: 'bytes', label: 'Bytes', symbol: 'B' },
      { id: 'kilobytes', label: 'Kilobytes', symbol: 'KB' },
      { id: 'megabytes', label: 'Megabytes', symbol: 'MB' },
      { id: 'gigabytes', label: 'Gigabytes', symbol: 'GB' },
      { id: 'terabytes', label: 'Terabytes', symbol: 'TB' },
      { id: 'kibibytes', label: 'Kibibytes', symbol: 'KiB' },
      { id: 'mebibytes', label: 'Mebibytes', symbol: 'MiB' },
      { id: 'gibibytes', label: 'Gibibytes', symbol: 'GiB' },
      { id: 'tebibytes', label: 'Tebibytes', symbol: 'TiB' },
    ],
    defaultLeftUnit: 'gigabytes',
    defaultRightUnit: 'gibibytes',
    defaultRange: { min: 0, max: 512 },
    factors: {
      bits: 0.125,
      bytes: 1,
      kilobytes: 1000,
      megabytes: 1000000,
      gigabytes: 1000000000,
      terabytes: 1000000000000,
      kibibytes: 1024,
      mebibytes: 1048576,
      gibibytes: 1073741824,
      tebibytes: 1099511627776,
    },
  }),
  linearCategory({
    id: 'pressure',
    label: 'Pressure',
    units: [
      { id: 'pascals', label: 'Pascals', symbol: 'Pa' },
      { id: 'kilopascals', label: 'Kilopascals', symbol: 'kPa' },
      { id: 'bar', label: 'Bar', symbol: 'bar' },
      { id: 'psi', label: 'Pounds per square inch', symbol: 'psi' },
      { id: 'atmospheres', label: 'Atmospheres', symbol: 'atm' },
      { id: 'millimeters-mercury', label: 'Millimeters of mercury', symbol: 'mmHg' },
    ],
    defaultLeftUnit: 'psi',
    defaultRightUnit: 'bar',
    defaultRange: { min: 0, max: 60 },
    factors: {
      pascals: 1,
      kilopascals: 1000,
      bar: 100000,
      psi: 6894.757293168,
      atmospheres: 101325,
      'millimeters-mercury': 133.322387415,
    },
  }),
  linearCategory({
    id: 'power',
    label: 'Power',
    units: [
      { id: 'watts', label: 'Watts', symbol: 'W' },
      { id: 'kilowatts', label: 'Kilowatts', symbol: 'kW' },
      { id: 'horsepower-mechanical', label: 'Horsepower', symbol: 'hp' },
    ],
    defaultLeftUnit: 'horsepower-mechanical',
    defaultRightUnit: 'kilowatts',
    defaultRange: { min: 0, max: 500 },
    factors: {
      watts: 1,
      kilowatts: 1000,
      'horsepower-mechanical': 745.6998715822702,
    },
  }),
  linearCategory({
    id: 'energy',
    label: 'Energy',
    units: [
      { id: 'joules', label: 'Joules', symbol: 'J' },
      { id: 'kilojoules', label: 'Kilojoules', symbol: 'kJ' },
      { id: 'megajoules', label: 'Megajoules', symbol: 'MJ' },
      { id: 'watt-hours', label: 'Watt hours', symbol: 'Wh' },
      { id: 'kilowatt-hours', label: 'Kilowatt hours', symbol: 'kWh' },
      { id: 'kilocalories', label: 'Kilocalories', symbol: 'kcal' },
    ],
    defaultLeftUnit: 'kilowatt-hours',
    defaultRightUnit: 'megajoules',
    defaultRange: { min: 0, max: 100 },
    factors: {
      joules: 1,
      kilojoules: 1000,
      'watt-hours': 3600,
      'kilowatt-hours': 3600000,
      kilocalories: 4184,
      megajoules: 1000000,
    },
  }),
  {
    id: 'fuel-economy',
    label: 'Fuel',
    units: [
      { id: 'mpg-us', label: 'Miles per US gallon', symbol: 'mpg US' },
      { id: 'mpg-uk', label: 'Miles per UK gallon', symbol: 'mpg UK' },
      { id: 'liters-per-100km', label: 'Liters per 100 km', symbol: 'L/100km' },
      { id: 'kilometers-per-liter', label: 'Kilometers per liter', symbol: 'km/L' },
    ],
    defaultLeftUnit: 'mpg-us',
    defaultRightUnit: 'liters-per-100km',
    defaultRange: { min: 5, max: 80 },
    toBase: (value, unitId) => {
      if (unitId === 'mpg-us') return value * 1.609344 / 3.785411784;
      if (unitId === 'mpg-uk') return value * 1.609344 / 4.54609;
      if (unitId === 'liters-per-100km') return 100 / value;
      return value;
    },
    fromBase: (value, unitId) => {
      if (unitId === 'mpg-us') return value * 3.785411784 / 1.609344;
      if (unitId === 'mpg-uk') return value * 4.54609 / 1.609344;
      if (unitId === 'liters-per-100km') return 100 / value;
      return value;
    },
  },
];

export const getCategory = (categoryId: ConversionCategoryId) => {
  const category = conversionCategories.find((item) => item.id === categoryId);

  if (!category) {
    throw new Error(`Unknown conversion category: ${categoryId}`);
  }

  return category;
};

export const getUnit = (category: ConversionCategory, unitId: string) => {
  const unit = category.units.find((item) => item.id === unitId);

  if (!unit) {
    throw new Error(`Unknown ${category.label} unit: ${unitId}`);
  }

  return unit;
};

export const convertValue = (
  category: ConversionCategory,
  value: number,
  fromUnitId: string,
  toUnitId: string,
) => category.fromBase(category.toBase(value, fromUnitId), toUnitId);

export const formatValue = (value: number, unit: UnitDefinition) => {
  const abs = Math.abs(value);
  const maximumFractionDigits = abs >= 100 ? 0 : abs >= 10 ? 1 : 2;

  return `${value.toLocaleString(undefined, { maximumFractionDigits })}${unit.symbol}`;
};
