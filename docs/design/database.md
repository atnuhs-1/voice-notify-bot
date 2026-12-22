# データベース設計

[目次](../README.md) · [テーブル定義とクエリ](../../backend/plugins/database.ts)

通話 1 回をセッション、各ユーザーの入室から退出までを活動記録として扱う。たとえば 2 人が 1 回ずつ参加した通話は、セッション 1 件と活動記録 2 件になる。

```mermaid
erDiagram
    voice_sessions ||--o{ user_voice_activities : contains
    voice_sessions {
        int id PK
        string guildId
        string channelId
        datetime startTime
        datetime endTime
        boolean isActive
    }
    user_voice_activities {
        int id PK
        int sessionId
        string userId
        datetime joinTime
        datetime leaveTime
        boolean isSessionStarter
    }
```

図は主要列と論理的な対応を示す。通話の `id` と活動の `sessionId` を照合する。

| テーブル | 保存する内容 |
| --- | --- |
| `notifications` | サーバーごとのボイスチャンネルと送信先テキストチャンネルの組 |
| `voice_sessions` | チャンネル単位の開始・終了時刻と継続状態 |
| `user_voice_activities` | 各参加者の入退室、滞在時間、開始者かどうか |
| `period_user_stats` | サーバー・ユーザー・期間ごとの合計時間、参加回数、開始回数 |
| `notification_schedules` | サーバーごとの定期配信種別、時刻、有効状態 |
| `daily_activity_summaries` | 日次の集計と送信状態 |
| `weekly_activity_summaries` | 週次の集計と送信状態 |
| `monthly_activity_summaries` | 月次の集計と送信状態 |

## 集計が合わないとき

まずサーバーとチャンネル、対象期間をそろえる。通話の経過時間と各参加者の滞在時間の合計は異なる。再起動をまたいだ場合は、実際の参加者とセッション・活動記録の両方の `isActive` を照合する。
