# API 早見表

[目次](../README.md) · [クライアントの呼び出しと型](../../frontend/src/utils/api.ts) · [サーバー側のルート](../../backend/routes/)

## 公開ステータス

| パス | 正常時の応答・用途 |
| --- | --- |
| `/` | `{"status":"ok"}` |
| `/health` | Koyeb の死活監視用。ステータスと時刻を返す |
| `/api/bot-info` | Discord 接続時は `{"status":"online"}` |
| `/health/readiness` | Discord と DB の両方が正常なら `{"status":"ok"}` |

`/api/bot-info` と `/health/readiness` は異常時に HTTP 503 を返します。公開の `/health/stats` は削除済みです。統計の取得には認証付きの `/api/stats` を使います。

## 管理画面からのリクエスト

Discord OAuth2 でログイン後、クライアントは認証が必要なリクエストに `Authorization: Bearer <token>` を付ける。管理対象は Bot が参加し、ログインユーザーが管理権限を持つサーバー。トークンをログや Issue に貼らない。

| メソッド | パス | 用途 |
| --- | --- | --- |
| GET | `/api/auth/me` | ログイン中のユーザー |
| GET | `/api/guilds` | 管理対象サーバー |
| GET | `/api/stats` | 管理対象の全体統計 |
| GET | `/api/notifications` | 通話通知の設定 |
| GET | `/api/sessions` | 通話履歴 |
| GET | `/api/guild/:guildId/voice` | ボイスチャンネルの状態 |

## サーバー別の統計・配信

以下はフロントエンドが使うパスの一覧。先頭に `/api/v1/guilds/:guildId` を付け、`:guildId` を対象サーバーの ID に置き換える。

| メソッド | 相対パス | 用途 |
| --- | --- | --- |
| GET | `/statistics/rankings` | 滞在時間・参加回数・開始回数の順位 |
| GET | `/statistics/summaries` | 期間内のサマリー |
| GET | `/statistics/timeline` | タイムライン用データ |
| GET | `/notifications/schedules` | 定期配信設定の一覧 |
| PUT | `/notifications/schedules/:scheduleType` | 配信種別ごとの設定変更 |
| POST | `/notifications/test` | テスト通知。実際の送信先を事前に確認する |

ランキングの例は `GET /api/v1/guilds/:guildId/statistics/rankings?metric=duration&period=this_week`。任意の期間には `period` の代わりに `from` と `to` を使う。
