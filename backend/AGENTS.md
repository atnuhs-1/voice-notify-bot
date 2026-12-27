# バックエンド

[共通方針](../AGENTS.md) に従い、以下のパスは backend/ 基準で読む。

- Fastify の起点は `server.ts`。変更時は `app.ts` のプラグイン登録順と `routes/` の自動読み込みを確認する。DB・Discord・定期処理が同じプロセスで動くため、疎通確認だけのために起動しない。
- [通話処理](plugins/discord.ts) は Bot を除いた人数で判定する。入室後 1 人なら開始、2 人以上なら途中参加、退出後 0 人なら終了。Bot だけが残る場合も確認する。通知先は [コマンド](plugins/commands.ts)、定期通知は [スケジューラー](plugins/scheduler.ts) を追う。
- 管理 API は認証と対象サーバーの管理権限を確認する。公開ステータスに統計や内部情報を加えない。永続化の変更は [DB 設計](../docs/design/database.md) と [DB 初期化](plugins/database.ts) を照合する。
- 共通の BE 検証をすべて実行する。[#62](https://github.com/atnuhs-1/voice-notify-bot/issues/62) では [テストヘルパー](test/helper.js) が直下の `app.js` を探すが、`app.ts` の出力は `dist/app.js`。ルートテストの起動失敗と新規の失敗を区別し、`.tap/` はステージしない。
