# 共通の作業方針

- 日本語で報告する。着手時に `git status -sb` と対象 SHA を確認し、既存の作業を残す。変更先の [BE](backend/AGENTS.md)・[FE](frontend/AGENTS.md) の指針も読む。
- [設計・開発・運用](docs/README.md) を実装と照合する。仕様や手順を変えたら同じ PR で該当資料も更新する。無関係な整形や依存更新は含めない。

## クラウドでの準備と検証

[環境構築](docs/development/setup.md) に従い、`node -v`（22.12 以上）と `npm -v` を確認する。BE・FE は別パッケージ。対象ディレクトリごとに `npm ls --depth=0` を確認し、依存が不足・不一致なら各 `package-lock.json` に従って `npm ci` を実行する。

| 変更範囲 | 実行場所と確認内容 |
| --- | --- |
| BE | `backend/` で `npm run typecheck`、`npm run build`、`npm test` |
| FE | `frontend/` で `npm run lint`、`npm run build`。test スクリプトは未定義 |
| API・認証など両層に影響 | 上記両方に加え、[API](docs/design/api.md) と送受信の型・権限を照合 |
| 文書 | リンク先・コマンド・記述を実物と照合。検証手順を記載した場合は対象の検証も実行 |

各コマンドは独立に実行し、既知の失敗でも残りを続ける。終了コード、テスト件数、既知事象との差を記録する。最後に差分、`git diff --check`、`git status -sb` を確認し、生成物をコミットしない。

## 安全とレビュー

- 秘密値・個人情報を表示、記録、コミットしない。通常の検証では本番 DB・実 Discord に接続せず、Bot 起動、コマンド登録、デプロイを行わない。[手動確認](docs/development/testing.md) は許可された開発用 Bot・テストサーバー・開発用 DB に限定する。
- [Issues](https://github.com/atnuhs-1/voice-notify-bot/issues) で既存課題と完了条件を確認し、計画や進捗の二重管理を避ける。PR に関連 Issue、変更目的、影響範囲、検証結果と未確認事項を書く。手動確認には SHA、日時・タイムゾーン、期待値と実測値を添える。Issue 更新やマージは依頼された場合のみ行う。
