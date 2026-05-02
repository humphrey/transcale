import { Markers } from './Markers';
import { LandmarkConfidence } from './landmarks';
import styles from './Scale.module.scss';

interface ScaleLandmark {
  value: number
  label: string
  confidence: LandmarkConfidence
}

interface Props {
  left: {
    range: {
      min: number
      max: number
    }
    format: (value: number) => string
  }
  right: {
    convert: (leftValue: number) => number
    invert: (rightValue: number) => number
    format: (value: number) => string
  }
  landmarks?: ScaleLandmark[]
  children?: React.ReactNode
}

export const Scale = ({left, right, ...props}: Props) => {

  const convertedRange = {
    min: right.convert(left.range.min),
    max: right.convert(left.range.max),
  };
  const range2 = {
    min: Math.min(convertedRange.min, convertedRange.max),
    max: Math.max(convertedRange.min, convertedRange.max),
  };


  if (props.children) {
    return props.children;
  }
  return (
    <>
      <div className={styles.scale}>
      <div className={styles.verticalLine}/>
        <Markers 
          align='left'
          targetCount={10}
          {...left}
        />
        <Markers 
          align='right'
          range={range2}
          targetCount={10}
          getTop={(value) => (left.range.max - right.invert(value)) / (left.range.max - left.range.min)}
          {...right}
        />
        {props.landmarks?.map((landmark) => {
          const top = (left.range.max - landmark.value) / (left.range.max - left.range.min);

          if (top < 0 || top > 1) {
            return null;
          }

          return (
            <div
              className={styles.landmark}
              data-confidence={landmark.confidence}
              key={landmark.label}
              style={{top: `${top * 100}%`}}
              title={landmark.confidence}
            >
              <span className={styles.landmarkLine} />
              <span className={styles.landmarkLabel}>{landmark.label}</span>
            </div>
          );
        })}
      </div>
    </>
  );
};
