# ローカル環境の構築

[目次](../README.md) · [動作確認](testing.md)

Node.js 22.12 以降と npm を用意します。以下はリポジトリのルートから実行する例です。**本番の Bot トークンをローカルで使うと、同じイベントを二重に処理する恐れがあります。** 開発用の Discord アプリ、テストサーバー、開発用 DB を使ってください。

## 1. バックエンドの設定

[backend/.env.example](../../backend/.env.example) を `backend/.env` にコピーし、次の値を設定します。サンプルにない項目は追記します。トークンや秘密鍵はコミットしないでください。

| 環境変数 | 設定内容 |
| --- | --- |
| `DISCORD_TOKEN`、`DISCORD_APPLICATION_ID` | 開発用 Bot のトークンとアプリケーション ID |
| `TURSO_DATABASE_URL`、`TURSO_AUTH_TOKEN` | 開発用 DB の接続先と認証トークン |
| `PORT`、`HOST`、`NODE_ENV` | ローカル例は順に `3000`、`127.0.0.1`、`development` |
| `DISCORD_CLIENT_ID`、`DISCORD_CLIENT_SECRET` | Web ログイン用の Discord OAuth2 クライアント情報 |
| `DISCORD_REDIRECT_URI` | `http://localhost:3000/api/auth/callback`。Discord 側の OAuth2 リダイレクト先にも同じ URL を登録 |
| `JWT_SECRET` | 開発用に生成したランダムな署名用シークレット |
| `CORS_ORIGINS` | `http://localhost:5173` |

## 2. Bot と API を起動

```sh
cd backend
npm install
npm run build
npm start
```

開発中に変更を自動反映する場合は、上のプロセスを停止してから Bash で `npm run dev` を実行します。PowerShell では `$env:NODE_ENV="development"; npx nodemon --exec ts-node server.ts` を使えます。

初回やコマンド定義の変更時は、開発用アプリの ID とトークンであることを確認し、`backend/` で `npm run deploy-commands` を実行します。この操作は Discord アプリのグローバルコマンド一覧を更新します。

## 3. Web ダッシュボードを起動

別のターミナルで実行し、[http://localhost:5173](http://localhost:5173) を開きます。

```sh
cd frontend
npm install
npm run dev
```

API の既定値は `http://localhost:3000` です。接続先を変える場合は `frontend/.env.local` に `VITE_API_BASE_URL` を設定します。フロントエンドの環境変数に秘密情報を入れないでください。

