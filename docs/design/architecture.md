# システム構成

[目次](../README.md) · [API](api.md) · [データベース](database.md)

Koyeb の同じ Node.js プロセスで Discord Bot、Fastify、定期処理が動く。Discord の通話イベントは Web 画面を開いていなくても処理される。

```mermaid
flowchart LR
    U[管理者] --> W[React / Vercel]
    W -->|HTTPS| A
    subgraph K[Koyeb]
      A[Fastify API]
      B[discord.js]
      C[node-cron]
    end
    D[Discord] -->|通話イベント| B
    B -->|通話通知| D
    C -->|定期サマリー| D
    A <-->|OAuth2| D
    A <--> T[(Turso)]
    B <--> T
    C <--> T
```

## 通話イベントの判定

| イベント | 変更後の人間の人数 | 通知 |
| --- | --- | --- |
| 入室 | 1 人 | 通話開始 |
| 入室 | 2 人以上 | 途中参加 |
| 退出 | 1 人以上 | 個別の退出通知は送らない |
| 退出 | 0 人 | 通話終了 |

[通話処理](../../backend/plugins/discord.ts) は Bot を人数から除く。通知先は [コマンド](../../backend/plugins/commands.ts) で設定する。[スケジューラー](../../backend/plugins/scheduler.ts) は毎分、定期通知の設定を調べる。

HTTP の監視が正常でも複数の Bot が同じイベントを受け取る可能性がある。[本番更新](../operations/deployment-koyeb.md) では旧版の停止を確認する。
