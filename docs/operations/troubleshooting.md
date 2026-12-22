# 障害対応

[目次](../README.md) · [デプロイと復旧](deployment-koyeb.md)

まず発生時刻とタイムゾーン、デプロイ ID、コミット SHA を控える。ログはインスタンス別に確認し、直前のデプロイの停止ログと区別する。

| 症状 | 最初に確認すること | 次の対応 |
| --- | --- | --- |
| 同じ通知が 2 件届く | 同じ送信先・種類・時刻で送信ログを比較 | 同じ Bot の別プロセス、旧版の稼働、通知設定の重複を順に確認。追加の再デプロイは控える |
| 開始通知が届かない | 入室ログと `Call started` の有無 | `/notify status` と送信先の権限を確認。同時入室なら [#26](https://github.com/atnuhs-1/voice-notify-bot/issues/26) |
| 通話終了後も集計が続く | 停止や再起動をまたいだか | [DB の確認方法](../design/database.md) と [#30](https://github.com/atnuhs-1/voice-notify-bot/issues/30) を参照。原因が分かるまで記録を削除しない |
| 監視は正常だが Bot が応答しない | `/api/bot-info` と `/health/readiness` | offline なら Discord 接続、online かつ degraded なら DB 接続を優先して確認 |
| ログイン後にサーバーが出ない | Bot の参加と自分の管理権限 | OAuth2 のリダイレクト先、CORS、API 接続先を [設定例](../development/setup.md) と比較 |
| 更新後も旧版が表示される | 対象 SHA とビルドログの HEAD | [旧版の停止と再ビルド](deployment-koyeb.md) を実施 |

調査結果は [Issues](https://github.com/atnuhs-1/voice-notify-bot/issues) に残す。公開するログから認証情報、デプロイ設定を含む URL、サーバー名やメンバー名を除く。
