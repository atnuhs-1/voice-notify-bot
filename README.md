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

今後の構想として、参加アンケートと合成音声があります。

## 構成

| ディレクトリ | 主な役割 | 技術・実行環境 |
| --- | --- | --- |
| [backend](backend/) | Bot、API、Discord OAuth2 認証、定期処理 | TypeScript、Fastify、discord.js、node-cron、Turso（libSQL）、Koyeb |
| [frontend](frontend/) | 統計ダッシュボード | TypeScript、React、Vite、Jotai、Tailwind CSS、Vercel |
| [docs](docs/) | 開発・運用手順、設計資料 | Markdown |

## ローカル開発

Node.js 22.12 以降と npm を用意します。以下はリポジトリのルートから実行する例です。**本番の Bot トークンをローカルで使うと、同じイベントを二重に処理する恐れがあります。** 開発用の Discord アプリ、テストサーバー、開発用 DB を使ってください。

### 1. バックエンドの設定

[backend/.env.example](backend/.env.example) を `backend/.env` にコピーし、次の値を設定します。サンプルにない項目は追記します。トークンや秘密鍵はコミットしないでください。

| 環境変数 | 設定内容 |
| --- | --- |
| `DISCORD_TOKEN`、`DISCORD_APPLICATION_ID` | 開発用 Bot のトークンとアプリケーション ID |
| `TURSO_DATABASE_URL`、`TURSO_AUTH_TOKEN` | 開発用 DB の接続先と認証トークン |
| `PORT`、`HOST`、`NODE_ENV` | ローカル例は順に `3000`、`127.0.0.1`、`development` |
| `DISCORD_CLIENT_ID`、`DISCORD_CLIENT_SECRET` | Web ログイン用の Discord OAuth2 クライアント情報 |
| `DISCORD_REDIRECT_URI` | `http://localhost:3000/api/auth/callback`。Discord 側の OAuth2 リダイレクト先にも同じ URL を登録 |
| `JWT_SECRET` | 開発用に生成したランダムな署名用シークレット |
| `CORS_ORIGINS` | `http://localhost:5173` |

### 2. Bot と API を起動

```sh
cd backend
npm install
npm run build
npm start
```

開発中に変更を自動反映する場合は、上のプロセスを停止してから Bash で `npm run dev` を実行します。PowerShell では `$env:NODE_ENV="development"; npx nodemon --exec ts-node server.ts` を使えます。

初回やコマンド定義の変更時は、開発用アプリの ID とトークンであることを確認し、`backend/` で `npm run deploy-commands` を実行します。この操作は Discord アプリのグローバルコマンド一覧を更新します。

### 3. Web ダッシュボードを起動

別のターミナルで実行し、[http://localhost:5173](http://localhost:5173) を開きます。

```sh
cd frontend
npm install
npm run dev
```

API の既定値は `http://localhost:3000` です。接続先を変える場合は `frontend/.env.local` に `VITE_API_BASE_URL` を設定します。フロントエンドの環境変数に秘密情報を入れないでください。

## 稼働確認と本番更新

| パス | 正常時の応答・用途 |
| --- | --- |
| `/` | `{"status":"ok"}` |
| `/health` | Koyeb の死活監視用。ステータスと時刻を返す |
| `/api/bot-info` | Discord 接続時は `{"status":"online"}` |
| `/health/readiness` | Discord と DB の両方が正常なら `{"status":"ok"}` |

`/api/bot-info` と `/health/readiness` は異常時に HTTP 503 を返します。公開の `/health/stats` は削除済みです。統計の取得には認証付きの `/api/stats` を使います。

Koyeb の Autodeploy はオフです。バックエンドの更新時は、旧 Bot の停止と稼働数 0 台を確認してから新版を起動します。停止中は通知や通話記録が抜ける可能性があります。

**[Koyeb の手動デプロイ手順と復旧方法](docs/DEVELOPMENT.md#二重起動を避ける手動デプロイ手順)** を参照してください。
