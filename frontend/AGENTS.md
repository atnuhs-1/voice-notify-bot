# フロントエンド

[共通方針](../AGENTS.md) に従い、以下のパスは frontend/ 基準で読む。

- React Router のルートと未認証時の遷移は [App.tsx](src/App.tsx) を確認する。画面は `src/pages/`、共通 UI は `src/components/`、Jotai の状態と更新処理は `src/atoms/` を起点に追う。
- API 変更時は [通信処理](src/utils/api.ts)、`src/types/`、[BE ルート](../backend/routes/api/) を照合する。認証は [認証用 atom](src/atoms/auth.ts) の直接通信も確認する。Bearer トークンをログに出さず、ブラウザーに公開される `VITE_*` に秘密値を入れない。
- 画面確認前に `VITE_API_BASE_URL` が開発用を指すことを確認する。統計変更ではサーバー・期間切替後のサマリーとランキング、読み込み中・空・エラー時の表示を確認する。
- [#63](https://github.com/atnuhs-1/voice-notify-bot/issues/63) は [ESLint 設定](eslint.config.js) で react-hooks の推奨設定と明示登録が重複する問題。lint が設定読み込みで停止してもビルドを実行する。自動テストは未定義のため、画面で確認できた範囲を明記する。
