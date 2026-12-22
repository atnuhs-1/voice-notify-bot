# 開発・運用ドキュメント

[Bot の使い方](../README.md) · [本番デプロイ](operations/deployment-koyeb.md) · [障害対応](operations/troubleshooting.md)

| やりたいこと | 読む資料 |
| --- | --- |
| 手元で起動して変更を検証する | [環境構築](development/setup.md) → [テスト手順](development/testing.md) |
| Discord と Web のつながりを知る | [システム構成と通知条件](design/architecture.md) |
| 画面から呼ぶ API を調べる | [API 早見表](design/api.md) |
| 通話履歴と集計の関係を調べる | [データベース設計](design/database.md) |
| 設計の経緯や旧仕様を調べる | [過去の資料](archive/README.md) |

## 作業の管理

計画、優先度、進捗、完了条件は [GitHub Issues](https://github.com/atnuhs-1/voice-notify-bot/issues) で管理する。作業前に既存の Issue を検索し、実装時は PR と関連付ける。仕様や手順の変更は同じ PR で該当ページにも反映する。

- [ボイス通知の既知課題を検索](https://github.com/atnuhs-1/voice-notify-bot/issues?q=is%3Aissue%20VN-%20in%3Atitle)
- [管理画面の通知設定](https://github.com/atnuhs-1/voice-notify-bot/issues/31) · [タイムライン](https://github.com/atnuhs-1/voice-notify-bot/issues/32) · [統計と状態管理の検証](https://github.com/atnuhs-1/voice-notify-bot/issues/33)
- [今後の機能候補と採否](https://github.com/atnuhs-1/voice-notify-bot/issues/34)
