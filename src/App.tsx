import React from 'react';
import { ConversionCategoryId, conversionCategories, convertValue, formatValue, getCategory, getUnit } from './conversions';
import { getLandmarksForCategory, projectLandmark } from './landmarks';
import { getDefaultPreferences, loadPreferences, savePreferences } from './preferences';
import { Scale } from './Scale';
import { useScaleGestures } from './useScaleGestures';
import styles from './App.module.scss';

type LandmarkDensity = 'off' | 'sparse' | 'rich';

function App() {
  const initialPreferences = React.useMemo(
    () => typeof window === 'undefined' ? getDefaultPreferences() : loadPreferences(),
    [],
  );
  const [categoryId, setCategoryId] = React.useState<ConversionCategoryId>(initialPreferences.categoryId);
  const category = getCategory(categoryId);
  const [leftUnitId, setLeftUnitId] = React.useState(initialPreferences.leftUnitId);
  const [rightUnitId, setRightUnitId] = React.useState(initialPreferences.rightUnitId);
  const [landmarkDensity, setLandmarkDensity] = React.useState<LandmarkDensity>('sparse');
  const leftUnit = getUnit(category, leftUnitId);
  const rightUnit = getUnit(category, rightUnitId);
  const landmarks = getLandmarksForCategory(category.id)
    .filter((landmark) => landmarkDensity !== 'off' && (
      landmarkDensity === 'rich' || landmark.kind !== 'regional'
    ))
    .map((landmark) => {
      const projected = projectLandmark(landmark, leftUnit.id);

      return {
        value: projected.valueInUnit,
        label: projected.label,
        confidence: projected.confidence,
      };
    });

  const [range,  setRange] = React.useState(category.defaultRange);
  const focusValue = (range.min + range.max) / 2;
  const focusConvertedValue = convertValue(category, focusValue, leftUnit.id, rightUnit.id);

  React.useEffect(() => {
    savePreferences({ categoryId, leftUnitId, rightUnitId });
  }, [categoryId, leftUnitId, rightUnitId]);

  const setCategory = (nextCategoryId: ConversionCategoryId) => {
    const nextCategory = getCategory(nextCategoryId);

    setCategoryId(nextCategoryId);
    setLeftUnitId(nextCategory.defaultLeftUnit);
    setRightUnitId(nextCategory.defaultRightUnit);
    setRange(nextCategory.defaultRange);
  };

  const bind = useScaleGestures({
    onPan: d => setRange(oldRange => {
      return {
        max: oldRange.max + (d.delta / d.elementHeight * (oldRange.max - oldRange.min)),
        min: oldRange.min + (d.delta / d.elementHeight * (oldRange.max - oldRange.min)),
      };
    }),
    onZoom: d => setRange(oldRange => {
      return {
        max: oldRange.max - ((oldRange.max - oldRange.min) * d.delta),
        min: oldRange.min + ((oldRange.max - oldRange.min) * d.delta),
      };
    }),
  })

  return (
    <div {...bind} className={styles.app}>
      <Scale
        left={{
          range,
          format: value => formatValue(value, leftUnit),
        }}
        right={{
          convert: value => convertValue(category, value, leftUnit.id, rightUnit.id),
          invert: value => convertValue(category, value, rightUnit.id, leftUnit.id),
          format: value => formatValue(value, rightUnit),
        }}
        landmarks={landmarks}
      />
      <div className={styles.focusLine} aria-label="Focused conversion">
        <div className={styles.focusValue}>{formatValue(focusValue, leftUnit)}</div>
        <div className={styles.focusRule} />
        <div className={styles.focusValue}>{formatValue(focusConvertedValue, rightUnit)}</div>
      </div>
      <div className={styles.topBar}>
        <div className={styles.title}>
          Transcale Visual Converter · {category.label}
        </div>
        <div className={styles.categoryTabs} aria-label="Conversion categories">
          {conversionCategories.map((item) => (
            <button
              aria-pressed={item.id === category.id}
              className={styles.categoryButton}
              key={item.id}
              onClick={() => setCategory(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className={styles.unitControls}>
          <select
            aria-label="Left unit"
            className={styles.unitSelect}
            onChange={(event) => setLeftUnitId(event.target.value)}
            value={leftUnit.id}
          >
            {category.units.map((unit) => (
              <option key={unit.id} value={unit.id}>{unit.label}</option>
            ))}
          </select>
          <button
            aria-label="Swap units"
            className={styles.iconButton}
            onClick={() => {
              setLeftUnitId(rightUnit.id);
              setRightUnitId(leftUnit.id);
            }}
            type="button"
          >
            ⇄
          </button>
          <select
            aria-label="Right unit"
            className={styles.unitSelect}
            onChange={(event) => setRightUnitId(event.target.value)}
            value={rightUnit.id}
          >
            {category.units.map((unit) => (
              <option key={unit.id} value={unit.id}>{unit.label}</option>
            ))}
          </select>
        </div>
        <div className={styles.landmarkControls} aria-label="Landmark density">
          {(['off', 'sparse', 'rich'] as const).map((density) => (
            <button
              aria-pressed={landmarkDensity === density}
              className={styles.categoryButton}
              key={density}
              onClick={() => setLandmarkDensity(density)}
              type="button"
            >
              {density[0].toUpperCase() + density.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.bottomBar}>
        <span>Drag &amp; pinch to zoom.</span>
        <button className={styles.iconButton} onClick={() => setRange(category.defaultRange)} type="button">
          Reset
        </button>
        <span className={styles.hint}>{leftUnit.symbol} / {rightUnit.symbol}</span>
      </div>
    </div>
  )
}

export default App
