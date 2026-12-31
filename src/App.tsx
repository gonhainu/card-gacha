import { useRef, useState } from 'react';
import { type Config, saveCounter } from './configStore';
import { shuffle } from './shuffle';
import type { Sounds } from './sounds';
import { Effect } from './views/Effect';
import { Home } from './views/Home';

type Props = {
  config: Config;
  sounds: Sounds;
};

export function App({ config, sounds }: Props) {
  const [counter, setCounter] = useState(config.counter);
  // 表示中のカード番号。null ならトップ画面
  const [grade, setGrade] = useState<string | null>(null);
  // まだ出ていないカード。空になったら補充する
  const pod = useRef<string[]>([]);

  const updateCounter = (value: number) => {
    setCounter(value);
    saveCounter(value).catch((error: unknown) => {
      console.error('Failed to save counter:', error);
    });
  };

  const draw = () => {
    updateCounter(counter + 1);
    if (pod.current.length === 0) {
      pod.current = shuffle(config.pod);
    }
    setGrade(pod.current.pop() ?? '02');
  };

  if (grade !== null) {
    return (
      <Effect grade={grade} sounds={sounds} onBack={() => setGrade(null)} />
    );
  }
  return (
    <Home
      counter={counter}
      sounds={sounds}
      onDraw={draw}
      onReset={() => updateCounter(0)}
    />
  );
}
