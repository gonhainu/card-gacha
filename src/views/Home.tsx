import { useEffect, useRef, useState } from 'react';
import { Lever } from '../components/Lever';
import type { Sounds } from '../sounds';
import styles from './Home.module.scss';

const BACKGROUNDS = [
  '/img/top/rs_gacha_top_01.png',
  '/img/top/rs_gacha_top_02.png',
  '/img/top/rs_gacha_top_03.png',
];
// 次の背景に進むレバーの角度
const THRESHOLDS = [50, 110];

type Props = {
  counter: number;
  sounds: Sounds;
  onDraw: () => void;
  onReset: () => void;
};

export function Home({ counter, sounds, onDraw, onReset }: Props) {
  const [stage, setStage] = useState(0);
  const [isCounterVisible, setIsCounterVisible] = useState(false);
  const leverSound = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'KeyR' && event.shiftKey) {
        onReset();
      }
      if (event.code === 'KeyV') {
        setIsCounterVisible((visible) => !visible);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onReset]);

  const changeBackground = (angle: number) => {
    if (
      stage < THRESHOLDS.length &&
      Math.abs(angle) % 180 > THRESHOLDS[stage]
    ) {
      setStage(stage + 1);
      leverSound.current?.play().catch(() => {
        // 再生中に画面が切り替わると中断されるが、問題ない
      });
    }
  };

  return (
    <div className={styles.home}>
      {isCounterVisible && <div className={styles.counter}>{counter}</div>}
      <Lever onAngle={changeBackground} onRotated={onDraw} />
      {BACKGROUNDS.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          style={{ display: index === stage ? undefined : 'none' }}
        />
      ))}
      <audio src={sounds.lever} ref={leverSound} />
    </div>
  );
}
