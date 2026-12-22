# Koyeb での手動デプロイ

[目次](../README.md) · [障害対応](troubleshooting.md)

```mermaid
flowchart TD
    A[対象の SHA を控える] --> B[Pause service]
    B --> C{Stopped かつ 0 台？}
    C -->|いいえ| D[停止を待つ]
    D --> C
    C -->|はい| E[Settings から With build]
    E --> F{対象 SHA と一致？}
    F -->|いいえ| B
    F -->|はい| G[Healthy・1 台・API を確認]
    G --> H[テスト通話で開始と終了を確認]
```

**旧版が `Stopped` かつ `0 of 1 running` になってから、新版をビルドする。** 通常のローリング更新では、新旧の Bot が同じ Discord イベントを受け取る時間が生じ得る。最大台数が 1 台でも、稼働中の `Redeploy` は使わない。

この手順ではビルド中も Bot が停止する。停止中は通知や通話記録が欠ける可能性があるため、通話がなく定期通知とも重ならない時間帯に実施する。

## 1. 更新対象を確定する

- [GitHub の main](https://github.com/atnuhs-1/voice-notify-bot/commits/main/) でマージ後の対象コミット SHA を控える。作業中は追加マージや他の人によるデプロイを避ける。
- [Koyeb のサービス画面](https://app.koyeb.com/services/83136bff-4930-4d13-bbbe-95e7d2daaf10) で `complete-doralynne / voice-notify-bot` を開き、現在の正常なデプロイ ID とコミット SHA を控える。以前のビルドを再利用している場合は、元のビルドのリンク先で SHA を確認する。
- `Settings → Source` でリポジトリが `atnuhs-1/voice-notify-bot`、ブランチが `main`、`Autodeploy` がオフであることを確認する。ローカルなどで同じ本番トークンを使った Bot を起動しない。

## 2. 旧版を停止する

1. `Settings → Pause service → Pause` を選ぶ。
2. 確認欄に `voice-notify-bot` を入力し、`Pause service` を押す。
3. `Overview` で `Service paused`、旧デプロイの `Stopped`、`0 of 1 running` のすべてを確認する。台数が 0 でも `Stopping` の間は待つ。別のデプロイが進行中なら先に状態を確認する。

## 3. 停止中に main からビルドする

1. 一時停止したまま `Settings → Builder` を開く。今回は Buildpack の `Work directory` を `./backend` から同じディレクトリを指す `backend` に変更した。すでに `backend` ならまずそのまま試す。変更が必要な場合のみ同じディレクトリの表記を使い、ほかの設定は変えない。
2. `Save and deploy → With build` を選ぶ。今回、この操作でサービスも再開した。追加で `Resume` や `Redeploy` を押さない。
3. `Overview → View latest deployment` で新しいデプロイ ID と `Commit` を確認する。ビルドログの `HEAD is now at` も手順 1 の SHA と照合する。画面に旧デプロイが残っている場合は表示中の ID を確認する。

> **旧版が選ばれた場合**　`Resume → Trigger build` では、以前のコミットが再ビルドされた実績がある。`Skip build` も以前のビルドを再利用する。SHA が違う場合は追加のデプロイを重ねず、手順 2 に戻って停止を確認し、ソース設定と main の先頭を再確認する。ディレクトリの表記だけで取得される SHA は保証できない。

## 4. 稼働と通知を確認する

- [ ] 新版がアクティブで、`Build: Completed`、`Deployment: Healthy`、`1 of 1 running`。旧版は停止済み。更新前が `Stopped` でも、新版の成功までは作業完了としない。
- [ ] Koyeb の Overview にある Public URL に GET して次の応答を確認する。監視先の `/health` だけでは Discord と DB の接続状態は分からない。

| パス | HTTP | 期待する応答 |
|---|---:|---|
| `/health` | 200 | `status` が `ok` |
| `/health/readiness` | 200 | `{"status":"ok"}` |
| `/api/bot-info` | 200 | `{"status":"online"}` |
| `/` | 200 | `{"status":"ok"}` |
| `/health/stats` | 404 | 公開統計ルートは削除済み |

- [ ] 通知先が 1 つのテスト用ボイスチャンネルに、人がいない状態から 1 人だけ入室し、数秒後に退室する。実際に通知が届くため、テスト可能な場所で行う。
- [ ] Koyeb の実行ログで同じ時間帯・チャンネルの `Call started` と `Call ended` が各 1 回、同じ通知先の `Notification sent` が `call_start` と `call_end` で各 1 回あることを確認する。Discord 側でも各 1 件であることを確認する。

## 失敗時の復旧

ビルド失敗や接続異常が続く場合はログで原因を確認する。復旧を優先する場合は、対象サービスを再度停止して 0 台を確認し、控えた正常版のビルドを明示的に選べる場合に限り再利用する。選べない場合は修正または取り消しの PR を main にマージし、手順 1 からやり直す。復旧後も台数と通知を確認する。旧版に戻すと公開情報の制限も元に戻る可能性がある。

**実施例**　[PR #25](https://github.com/atnuhs-1/voice-notify-bot/pull/25) では、再開時に旧版 `498656f3` が選ばれたため再停止し、`With build` で `2a635479` を反映した。デプロイ `bd889cb0` は 1 台で正常稼働し、テスト通話の開始・終了ともに送信ログは各 1 件だった。次回はその時点の SHA と ID を使う。
