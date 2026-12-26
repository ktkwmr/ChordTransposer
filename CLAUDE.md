# Chord Transposer

コード譜を転調する Web アプリ。公開 URL: https://ktkwmr.com/chordtransposer/ （日本語: /chordtransposer/ja/）
構成・開発・デプロイの詳細は README.md を参照。

## 共通ベースライン
- 今後の Web アプリ全部で共通にやることのチェックリストは、非公開リポジトリ `ktkwmr/webapp-baseline` の `WEBAPP_BASELINE.md`（雛形は `templates/`）。ChordTransposer はその参照実装。セッションに無ければ `add_repo`（読むだけなら read、更新するなら push）で追加する。
- どのアプリにも当てはまる新しい作業・設定・人間の手順・落とし穴が出てきたら、作業の最後に「ベースラインへの追記案」（どの節に何を足すか）をユーザーに示す。了承されたら `ktkwmr/webapp-baseline` に PR を出す（更新ルールは `WEBAPP_BASELINE.md` の §U）。ChordTransposer 側の PR とは別になる。
- 共通部分のファイル（`wrangler.jsonc`、`public/_headers`、`sw.js`、workflows など）を直したら、`webapp-baseline/templates/` の同じファイルも直す案を出す。
- 独自機能（転調・OCR・プレビューなど）の変更だけなら追記は不要。

## このアプリの値
- スラッグ: `chordtransposer` / ドメイン: `ktkwmr.com` / 言語: en（既定）+ ja（`/ja/`）
- 運営者: ktkwmr / 問い合わせ: GitHub Issues
- ホスティング: Cloudflare Workers 静的アセット（`main` への push で自動デプロイ、PR ブランチはプレビュービルド）。ルートは `ktkwmr.com/chordtransposer*` だけ。
- ドメイン直下（トップページ・`robots.txt`・`sitemap.xml`・ルートの 404）は別リポジトリ `ktkwmr/ktkwmr.com`。ガイド記事の追加・改名・削除、アプリ名・説明・アイコンの変更をしたら、そちらの `scripts/pages/home.mjs` を直す PR を別に出す。

## ルール
- 手で編集するのはアプリ本体 `public/chordtransposer/index.html` と `scripts/`。生成ファイル（`public/chordtransposer/ja/index.html`、記事ページ、`public/chordtransposer/sitemap.xml`）は編集せず、`node scripts/build-ja.mjs` と `node scripts/build-pages.mjs` で作り直す（`--check` で確認）。
- 利用状況の計測（Cloudflare Zaraz → GA4、同意バナーで同意した人だけ。ベースライン §17）: `usage-events.js`（ベースラインの雛形のコピー。タップ `ct_tap`・設定の変更 `ct_change`・滞在時間 `ct_engaged`）と、主な機能の `track()`（`index.html` の `ingestFile()`・`saveText()`・`printPreview()`・`openPreview()` と貼り付け）。コード譜の内容（開いた・貼り付けた・入力したもの）とファイル名は送らない。イベントを足したら `docs/analytics.md` の表と GA4 のカスタム定義、送る内容を変えたらプライバシーの説明も直す。
- 外部ホストを足したら `public/_headers` の CSP と、プライバシーの説明（アプリ内の `privacy.body`、README）を同じ PR で直し、`ktkwmr/ktkwmr.com` の `scripts/pages/app-notes.mjs`（ポリシーの元データ）を直す PR も出す。
- 例に使うコード譜はオリジナルか著作権切れの曲だけ。
- 作業はブランチ → PR → Cloudflare のプレビュービルド確認 → squash マージ。
- 本番サイト・Cloudflare 管理画面・外部 CDN にはこの環境から届かないことが多い。確かめられなかったことは「未確認」と書き、ユーザーに確認手順を伝える。
- 運営者情報とプライバシーポリシーは全アプリ共通の 1 ページ（`ktkwmr/ktkwmr.com` の `/about/`・`/privacy/`。2026-12-26 に統合）。このアプリの分は `/privacy/#chordtransposer` に出る。`/chordtransposer/about/`・`/chordtransposer/privacy/` は `public/_redirects` で転送する。
- 記事の内容を変えたら、そのページの `modified`（`scripts/pages/<slug>.mjs`）も直す。見出しの下の更新日、JSON-LD、sitemap の `lastmod` に出る。
