# Discord 通知 Bot

Discord のボイスチャンネルで通話が始まったとき、途中で人が参加したとき、通話が終わったときに、指定したテキストチャンネルへ通知します。通話時間や参加履歴を記録し、サーバーごとの利用状況を Web ダッシュボードで確認できます。

## Discord で通知を設定する

Bot を導入済みのサーバーで、**通知を受け取りたいテキストチャンネル**を開きます。Bot がそのチャンネルを閲覧し、メッセージと埋め込みを送信できることを確認してください。

1. `/notify configure` を実行し、通知対象のボイスチャンネルを選びます（最大 20 個）。
2. `/notify status` で、このテキストチャンネルの通知対象を確認します。
3. 誰もいない対象チャンネルに 1 人で入室し、退室します。開始と終了の通知がそれぞれ 1 件届けば設定完了です。

| コマンド | 操作 |
| --- | --- |
| `/notify configure` | 現在のテキストチャンネルの通知対象を設定・変更 |
| `/notify status` | 現在のテキストチャンネルの通知対象を確認 |
| `/notify list` | サーバー全体の通知設定を一覧表示 |
| `/notify delete` | 現在のテキストチャンネルの通知設定を削除 |

通話の開始・終了は人間の参加者数で判定します。音楽 Bot だけが残った場合も、最後の人が退出した時点で終了通知を送ります。

## 通話統計と定期通知

- **Web ダッシュボード** — Discord でログインし、Bot が参加していて自分が管理権限を持つサーバーを選びます。今週・先週・今月・先月・過去 7 日・過去 30 日の期間別に、サマリーとランキングを確認できます。
- **定期通知** — バックエンドは通知スケジュールを毎分確認し、設定に応じて日次・週次・月次のサマリーを Discord に送信します。
- **開発中** — タイムライン、チャンネル管理、メンバー管理、ボイス通知設定、メッセージ管理の各画面。通話通知の設定には Discord の `/notify` を使います。

## 構成

| ディレクトリ | 主な役割 | 技術・実行環境 |
| --- | --- | --- |
| [backend](backend/) | Bot、API、Discord OAuth2 認証、定期処理 | TypeScript、Fastify、discord.js、node-cron、Turso（libSQL）、Koyeb |
| [frontend](frontend/) | 統計ダッシュボード | TypeScript、React、Vite、Jotai、Tailwind CSS、Vercel |
| [docs](docs/) | 開発・運用手順、設計資料 | Markdown |

## 開発と運用

[ドキュメント一覧](docs/README.md) から設計資料と運用手順を参照できます。

| 目的 | リンク |
| --- | --- |
| 開発を始める | [環境構築](docs/development/setup.md) · [動作確認](docs/development/testing.md) |
| 仕組みを調べる | [全体図](docs/design/architecture.md) · [API](docs/design/api.md) · [DB](docs/design/database.md) |
| 本番を運用する | [Koyeb デプロイ](docs/operations/deployment-koyeb.md) · [障害対応](docs/operations/troubleshooting.md) |
| 課題や計画を確認する | [GitHub Issues](https://github.com/atnuhs-1/voice-notify-bot/issues) |

Koyeb の自動デプロイはオフです。二重通知を避けるため、本番更新時は旧 Bot の停止と稼働数 0 台を確認してから新版を起動してください。
