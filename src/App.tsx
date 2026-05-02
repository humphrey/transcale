import React from 'react';
import { convertValue, formatValue, getCategory, getUnit } from './conversions';
import { getLandmarksForCategory, projectLandmark } from './landmarks';
import { Scale } from './Scale';
import { useScaleGestures } from './useScaleGestures';

function App() {
  const [categoryId] = React.useState('temperature' as const);
  const category = getCategory(categoryId);
  const leftUnit = getUnit(category, category.defaultLeftUnit);
  const rightUnit = getUnit(category, category.defaultRightUnit);
  const landmarks = getLandmarksForCategory(category.id).map((landmark) => {
    const projected = projectLandmark(landmark, leftUnit.id);

    return {
      value: projected.valueInUnit,
      label: projected.label,
      confidence: projected.confidence,
    };
  });

  const [range,  setRange] = React.useState(category.defaultRange)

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
    <div {...bind} style={{touchAction: 'none', userSelect: 'none'}}>
      <Scale
        left={{
          range,
          format: value => formatValue(value, leftUnit),
        }}
        right={{
          convert: value => convertValue(category, value, leftUnit.id, rightUnit.id),
          format: value => formatValue(value, rightUnit),
        }}
        landmarks={landmarks}
      />
      <div style={{position: 'fixed', top: 0, left: 0, right: 0, padding: '3px', background: '#035', textAlign: 'center', fontSize: '85%'}}>
        Transcale Visual Converter · {category.label}: {leftUnit.symbol} / {rightUnit.symbol}
      </div>
      <div style={{position: 'fixed', bottom: 0, left: 0, right: 0, padding: '3px', background: '#222', borderTop: '1px solid #444', color: '#777', textAlign: 'center', fontSize: '85%'}}>
        Drag &amp; pinch to zoom. <span onClick={() => setRange(category.defaultRange)}>[RESET]</span>
      </div>
    </div>
  )
}

export default App
