const paths = {
  lever: '/sounds/SE/cupsle_toy01.mp3',
  drumroll: '/sounds/SE/drum-roll1.mp3',
  fanfare: '/sounds/SE/e1-001_fanfare_01.mp3',
};

export type Sounds = typeof paths;

// Linux の WebKitGTK は、本番ビルドの配信元である tauri:// の音声を
// <audio> で直接再生できないため、blob: URL に変換して渡す
async function toBlobUrl(path: string): Promise<string> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status}`);
  }
  return URL.createObjectURL(await response.blob());
}

export async function loadSounds(): Promise<Sounds> {
  const [lever, drumroll, fanfare] = await Promise.all([
    toBlobUrl(paths.lever),
    toBlobUrl(paths.drumroll),
    toBlobUrl(paths.fanfare),
  ]);
  return { lever, drumroll, fanfare };
}
