import anime from 'animejs';
import { useEffect, useRef, useState } from 'react';
import type { Sounds } from '../sounds';
import styles from './Effect.module.scss';

type Props = {
  grade: string;
  sounds: Sounds;
  onBack: () => void;
};

function play(audio: HTMLAudioElement) {
  audio.play().catch((error: unknown) => {
    // 画面を離れて pause された場合の中断は正常
    if (!(error instanceof DOMException && error.name === 'AbortError')) {
      console.error('Failed to play sound:', error);
    }
  });
}

export function Effect({ grade, sounds, onBack }: Props) {
  const [isFinished, setIsFinished] = useState(false);
  const smooth = useRef<HTMLDivElement>(null);
  const rough = useRef<HTMLDivElement>(null);
  const whiteout = useRef<HTMLDivElement>(null);
  const drumroll = useRef<HTMLAudioElement>(null);
  const fanfare = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const drumrollAudio = drumroll.current!;
    const fanfareAudio = fanfare.current!;
    const targets = [smooth.current!, rough.current!, whiteout.current!];
    const [smoothElement, roughElement, whiteoutElement] = targets;
    let isFanfareStarted = false;

    play(drumrollAudio);

    anime({
      targets: smoothElement,
      keyframes: [
        { rotateY: -180 },
        { rotateY: -90, duration: 1000, easing: 'linear' },
        { rotateY: 1080, duration: 3000, delay: 800 },
      ],
      update: (animation) => {
        if (animation.currentTime > 3000 && !isFanfareStarted) {
          isFanfareStarted = true;
          play(fanfareAudio);
        }
        if (animation.currentTime > 4000) {
          drumrollAudio.pause();
        }
      },
      complete: () => setIsFinished(true),
    });
    anime({
      targets: roughElement,
      keyframes: [
        { rotateY: 0 },
        { rotateY: 90, duration: 1000, easing: 'linear' },
        { rotateY: 1260, duration: 3000, delay: 800 },
      ],
    });
    anime({
      targets: whiteoutElement,
      keyframes: [
        { opacity: 1, duration: 1000, delay: 900, easing: 'linear' },
        { opacity: 0, duration: 400, easing: 'linear' },
      ],
    });

    return () => {
      anime.remove(targets);
      for (const element of targets) {
        element.removeAttribute('style');
      }
      for (const audio of [drumrollAudio, fanfareAudio]) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  return (
    <div className={styles.page}>
      <button
        type="button"
        className={styles.back}
        disabled={!isFinished}
        onClick={onBack}
      >
        <img src="/img/back_button.png" alt="戻る" />
      </button>
      <div className={styles.container}>
        <div className={styles.card}>
          <div ref={smooth} className={styles.smooth}>
            <img src={`/img/card/RS_card_${grade}.png`} alt="" />
          </div>
          <div ref={rough} className={styles.rough}>
            <img src="/img/card/RS_card_00.png" alt="" />
          </div>
        </div>
        <div ref={whiteout} className={styles.whiteout} />
        <audio src={sounds.drumroll} ref={drumroll} />
        <audio src={sounds.fanfare} ref={fanfare} />
      </div>
    </div>
  );
}
