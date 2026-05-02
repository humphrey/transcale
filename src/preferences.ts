import { ConversionCategoryId, getCategory } from './conversions';

export interface Preferences {
  categoryId: ConversionCategoryId;
  leftUnitId: string;
  rightUnitId: string;
}

const storageKey = 'transcale.preferences.v1';
const fallbackPreferences: Preferences = {
  categoryId: 'temperature',
  leftUnitId: 'celsius',
  rightUnitId: 'fahrenheit',
};

export const getDefaultPreferences = () => fallbackPreferences;

export const normalizePreferences = (value: Partial<Preferences> | null | undefined): Preferences => {
  if (!value?.categoryId) {
    return fallbackPreferences;
  }

  try {
    const category = getCategory(value.categoryId);
    const unitIds = category.units.map((unit) => unit.id);

    return {
      categoryId: category.id,
      leftUnitId: value.leftUnitId && unitIds.includes(value.leftUnitId)
        ? value.leftUnitId
        : category.defaultLeftUnit,
      rightUnitId: value.rightUnitId && unitIds.includes(value.rightUnitId)
        ? value.rightUnitId
        : category.defaultRightUnit,
    };
  } catch {
    return fallbackPreferences;
  }
};

export const loadPreferences = (): Preferences => {
  const raw = window.localStorage.getItem(storageKey);

  if (!raw) {
    return fallbackPreferences;
  }

  try {
    return normalizePreferences(JSON.parse(raw));
  } catch {
    return fallbackPreferences;
  }
};

export const savePreferences = (preferences: Preferences) => {
  window.localStorage.setItem(storageKey, JSON.stringify(normalizePreferences(preferences)));
};
