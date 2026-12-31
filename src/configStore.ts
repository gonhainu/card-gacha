import { isTauri } from '@tauri-apps/api/core';
import { load, type Store } from '@tauri-apps/plugin-store';

export type Config = {
  counter: number;
  pod: string[];
};

const defaults: Config = {
  counter: 0,
  pod: ['02', '03', '04', '05', '06', '07', '08'],
};

// ブラウザ単体で開いたときは undefined のままで、値は保存されない
let store: Store | undefined;

export async function loadConfig(): Promise<Config> {
  if (!isTauri()) {
    return defaults;
  }
  store = await load('config.json', { defaults, autoSave: false });
  return {
    counter: (await store.get<number>('counter')) ?? defaults.counter,
    pod: (await store.get<string[]>('pod')) ?? defaults.pod,
  };
}

export async function saveCounter(counter: number): Promise<void> {
  await store?.set('counter', counter);
  await store?.save();
}
