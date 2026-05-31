# W.O.L WebSite

W.O.L の架空公式ホームページとして制作した React/Vite 製シングルページアプリケーションです。
旧「自由のつばさ党」から 2080 年代に改名した自由意志主義系政治団体 W.O.L が、民主自由改革党の専制政治、軍備増強、バイオネコミミ徴兵計画に反対して公開しているWebサイトという設定です。

## サイト設定の概要

- 団体名: W.O.L / Wings of Liberty
- 旧団体名: 自由のつばさ党
- 主張: 人間およびバイオネコミミの自由権拡大、非常権限の撤廃、秘密徴兵計画への反対
- 敵対構造: 与党「民主自由改革党」による専制政治、検閲、軍備増強
- バイオネコミミ: 2084年にサイト・バイオテクノロジーにより発売された政府後援の非人間種族
- サイト・バイオテクノロジー: サイトホールディングス傘下のバイオテクノロジー製薬企業。政府の依頼を受け、バイオネコミミの製造育成とタンパク質製剤の量産管理を担う
- W.O.L の現在: 合法的な議員を政府に一掃された後も、公開通信・記録保全・救援網の入口としてサイトを維持している

## 技術構成

- React
- Vite
- lucide-react
- CSS Modules ではなく単一の `src/styles.css` によるカスタムデザイン
- ヒーロー画像: `src/assets/wol-hero.png`

## ディレクトリ構成

```text
WOL_WebSite/
  index.html
  package.json
  package-lock.json
  vite.config.js
  src/
    App.jsx
    main.jsx
    styles.css
    assets/
      wol-hero.png
```

## ローカル起動

```bash
npm install
npm run dev
```

標準では以下で起動します。

```text
http://127.0.0.1:5173/
```

## ビルド

```bash
npm run build
```

成果物は `dist/` に出力されます。
GitHub Pages の公開URLは以下です。

```text
https://felinebabies.github.io/WOL_WebSite/
```

公開先リポジトリ名に合わせて、Vite の `base` は以下に設定しています。

```js
export default defineConfig({
  base: "/WOL_WebSite/",
  plugins: [react()],
});
```

## 備考

このディレクトリは `playground` から分離したW.O.Lホームページ専用プロジェクトです。
`node_modules/`、`dist/`、スクリーンショット、作業用画像、検証用一時ファイルは含めていません。
