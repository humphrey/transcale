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
    format: (value: number) => string
  }
  landmarks?: ScaleLandmark[]
  children?: React.ReactNode
}

export const Scale = ({left, right, ...props}: Props) => {

  const range2 = {
    min: right.convert(left.range.min),
    max: right.convert(left.range.max),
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
