# gacha

Tauri 2 + React + Vite 製のガチャアプリ(1080×1920 縦画面)。対象 OS は Windows、macOS、Linux。

## 必要なもの

- [mise](https://mise.jdx.dev/)(Node.js、pnpm、Rust を `mise.toml` のバージョンで導入する)
- OS ごとの [Tauri の前提パッケージ](https://v2.tauri.app/start/prerequisites/)

Ubuntu / Debian では次のパッケージが必要(GStreamer は効果音の再生に使う)。

```sh
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file \
  libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev \
  gstreamer1.0-plugins-good
```

## コマンド

```sh
mise trust && mise install
pnpm install

pnpm tauri dev      # アプリを開発モードで起動
pnpm tauri build    # 実行中の OS 向けにインストーラーを作成

pnpm dev            # 画面だけをブラウザで確認(カウンターは保存されない)
pnpm build          # 型チェックとフロントのビルド
pnpm lint
pnpm format         # 整形(確認だけなら pnpm format:check)
```

## キー操作

どの画面でも使える操作(macOS では `Ctrl` の代わりに `Command`):

- `Ctrl + +` / `Ctrl + -`: 拡大 / 縮小
- `Ctrl + 0`: 元の大きさに戻す

トップ画面での操作:

- `V`: カウンターの表示 / 非表示
- `Shift + R`: カウンターを 0 に戻す
