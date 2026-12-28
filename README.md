# Webで公開する本

mainにプッシュすると、GitHub Actionsが本を作り、https://masahirotoba.github.io/ に公開します。

| 本 | 原稿 | 公開先 |
|---|---|---|
| PADのセレクター入門 | `pad-selector-book/` | https://masahirotoba.github.io/pad-selector-book/ |
| はじめてのSQL | `src/`、`book.toml`、`plan/` | 公開停止中 |

- 本文は `src/` のマークダウン、目次は `src/SUMMARY.md`、デザインは `theme/book.css`（本ごとに別のファイル）
- 手元で見るとき：`mdbook serve pad-selector-book`
- セレクターの本の練習用ページは `pad-selector-book/src/practice/`（開くたびにidが変わるログイン画面）
- トップページ（`site/index.html`）は、セレクターの本へ移動するだけのページ
