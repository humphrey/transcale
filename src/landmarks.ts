import { ConversionCategoryId, convertValue, getCategory, getUnit } from './conversions';

export type LandmarkConfidence = 'exact' | 'approximate' | 'variable';
export type LandmarkKind = 'conversion' | 'real-world' | 'regional';
export type LandmarkRegion = 'global' | 'US' | 'UK' | 'AU' | 'EU';

export interface Landmark {
  id: string;
  categoryId: ConversionCategoryId;
  unitId: string;
  value: number;
  label: string;
  description?: string;
  confidence: LandmarkConfidence;
  kind: LandmarkKind;
  region: LandmarkRegion;
}

export interface ProjectedLandmark extends Landmark {
  valueInUnit: number;
}

export const landmarks: Landmark[] = [
  {
    id: 'water-freezes',
    categoryId: 'temperature',
    unitId: 'celsius',
    value: 0,
    label: 'Water freezes',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'room-temperature',
    categoryId: 'temperature',
    unitId: 'celsius',
    value: 21,
    label: 'Comfortable room',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'body-temperature',
    categoryId: 'temperature',
    unitId: 'celsius',
    value: 37,
    label: 'Body temperature',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'water-boils',
    categoryId: 'temperature',
    unitId: 'celsius',
    value: 100,
    label: 'Water boils',
    description: 'At standard atmospheric pressure',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'walking-speed',
    categoryId: 'speed',
    unitId: 'kilometers-per-hour',
    value: 5,
    label: 'Walking speed',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'us-highway-speed',
    categoryId: 'speed',
    unitId: 'miles-per-hour',
    value: 70,
    label: 'Common US highway speed',
    confidence: 'variable',
    kind: 'regional',
    region: 'US',
  },
  {
    id: 'au-motorway-speed',
    categoryId: 'speed',
    unitId: 'kilometers-per-hour',
    value: 110,
    label: 'Common AU motorway limit',
    confidence: 'variable',
    kind: 'regional',
    region: 'AU',
  },
  {
    id: 'speed-of-sound',
    categoryId: 'speed',
    unitId: 'meters-per-second',
    value: 343,
    label: 'Speed of sound',
    description: 'At about 20°C in dry air',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'inch',
    categoryId: 'length',
    unitId: 'inches',
    value: 1,
    label: 'One inch',
    confidence: 'exact',
    kind: 'conversion',
    region: 'global',
  },
  {
    id: 'five-k-run',
    categoryId: 'length',
    unitId: 'kilometers',
    value: 5,
    label: '5K run',
    confidence: 'exact',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'marathon',
    categoryId: 'length',
    unitId: 'kilometers',
    value: 42.195,
    label: 'Marathon',
    confidence: 'exact',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'sydney-to-melbourne',
    categoryId: 'length',
    unitId: 'kilometers',
    value: 714,
    label: 'Sydney to Melbourne',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'AU',
  },
  {
    id: 'kilogram-to-pounds',
    categoryId: 'mass',
    unitId: 'kilograms',
    value: 1,
    label: '1 kg is about 2.2 lb',
    confidence: 'exact',
    kind: 'conversion',
    region: 'global',
  },
  {
    id: 'carry-on-bag',
    categoryId: 'mass',
    unitId: 'kilograms',
    value: 7,
    label: 'Carry-on bag limit',
    confidence: 'variable',
    kind: 'regional',
    region: 'global',
  },
  {
    id: 'soda-can',
    categoryId: 'volume',
    unitId: 'milliliters',
    value: 355,
    label: 'US soda can',
    confidence: 'variable',
    kind: 'regional',
    region: 'US',
  },
  {
    id: 'wine-bottle',
    categoryId: 'volume',
    unitId: 'milliliters',
    value: 750,
    label: 'Wine bottle',
    confidence: 'exact',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'olympic-pool',
    categoryId: 'volume',
    unitId: 'liters',
    value: 2500000,
    label: 'Olympic pool',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'global',
  },
  {
    id: 'sydney-harbour',
    categoryId: 'volume',
    unitId: 'liters',
    value: 500000000000,
    label: 'Sydney Harbour',
    confidence: 'approximate',
    kind: 'real-world',
    region: 'AU',
  },
];

export const getLandmarksForCategory = (categoryId: ConversionCategoryId) =>
  landmarks.filter((landmark) => landmark.categoryId === categoryId);

export const projectLandmark = (landmark: Landmark, targetUnitId: string): ProjectedLandmark => {
  const category = getCategory(landmark.categoryId);
  getUnit(category, landmark.unitId);
  getUnit(category, targetUnitId);

  return {
    ...landmark,
    valueInUnit: convertValue(category, landmark.value, landmark.unitId, targetUnitId),
  };
};
