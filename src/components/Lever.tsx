import { type PointerEvent, useRef, useState } from 'react';
import styles from './Lever.module.scss';

const TRIGGER_ANGLE = 170;

type Drag = {
  pointerId: number;
  centerX: number;
  centerY: number;
  startAngle: number;
  baseAngle: number;
};

type Props = {
  onAngle: (angle: number) => void;
  /** 規定の角度まで回されたときに一度だけ呼ばれる */
  onRotated: () => void;
};

const toDegrees = (y: number, x: number) => (Math.atan2(y, x) * 180) / Math.PI;

export function Lever({ onAngle, onRotated }: Props) {
  const [angle, setAngle] = useState(0);
  const drag = useRef<Drag | null>(null);
  const isRotated = useRef(false);

  const start = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    drag.current = {
      pointerId: event.pointerId,
      centerX,
      centerY,
      startAngle: toDegrees(event.clientY - centerY, event.clientX - centerX),
      baseAngle: angle,
    };
  };

  const rotate = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) {
      return;
    }
    const pointerAngle = toDegrees(
      event.clientY - current.centerY,
      event.clientX - current.centerX,
    );
    const next = current.baseAngle + pointerAngle - current.startAngle;
    setAngle(next);
    onAngle(next);
    if (Math.abs(next) % 180 > TRIGGER_ANGLE && !isRotated.current) {
      isRotated.current = true;
      onRotated();
    }
  };

  const stop = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId === event.pointerId) {
      drag.current = null;
    }
  };

  return (
    <div
      className={styles.lever}
      style={{ transform: `rotateZ(${angle}deg)` }}
      onPointerDown={start}
      onPointerMove={rotate}
      onPointerUp={stop}
      onPointerCancel={stop}
    />
  );
}
