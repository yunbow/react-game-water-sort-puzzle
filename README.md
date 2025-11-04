# ウォーターソートパズル (TypeScript + React + Storybook)

React 18とTypeScriptで構築されたウォーターソートパズルゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-water-sort-puzzle/demo/

## 主要機能

### ゲーム機能
- **試験管クリック**: 水の選択・移動
- **元に戻す**: 前の操作を取り消し
- **新しいゲーム**: 同じ難易度で新しいパズルを生成
- **リセット**: 現在のパズルを初期状態に戻す

### ゲーム仕様
- **タイマー**: 制限時間内にクリア（残り30秒で警告表示）
- **試行回数カウント**: 移動操作を記録
- **勝利条件**: 全ての試験管が空または同色4層で満たされている
- **アニメーション**: 水の移動時の視覚効果
- **難易度**: Easy（4色）、Medium（6色）、Hard（8色）

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── water-sort-puzzle/      # ウォーターソート機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── Tube/           # 試験管コンポーネント
│       │   ├── GameInfo/       # ゲーム情報表示
│       │   ├── DifficultySelector/ # 難易度選択
│       │   ├── TubesContainer/ # 試験管コンテナ
│       │   ├── GameControls/   # ゲーム操作ボタン
│       │   └── VictoryModal/   # 勝利時モーダル
│       ├── WaterSortPuzzleGame/ # 機能ルートコンポーネント
│       ├── useWaterSortGame.ts # ゲーム管理フック
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント
│   └── Button/                 # 汎用ボタン
├── stories/                    # Storybook用ストーリー
├── Config.ts                   # 設定値
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License