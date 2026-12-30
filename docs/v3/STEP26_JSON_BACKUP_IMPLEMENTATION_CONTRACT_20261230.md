# STEP26｜Issue #42 JSONバックアップ実装契約

Issue #42のJSON v1書き出し・検証・プレビュー・一括復元の実装記録。上位仕様は採用済みADR-015〜025、029、032とSTEP24/25。

## ImportPreviewの警告

`ImportPreview.warnings`は`ImportWarning[]`とし、警告なしを空配列で表す。現在の判別ケースは次のとおり。

- `future_exported_at`: バックアップの`exportedAt`が確認時の端末時刻より未来。
- `future_event_timestamps`: 未来日時を含むイベントごとのIDと日時一覧。

この構造化情報を追加する理由は、正式なRepository APIの戻り型だけではADR-023が要求する対象・日時の警告をU01へ渡せなかったため。`warnings: []`は警告なしを示す。ADR-023の不正日時・存在しない暦日・日時順序矛盾・未知形式は`unsupported_backup`として全件拒否し、未来の有効日時は拒否理由にせず、プレビューで説明し本人がチェックして明示承認した後に限り`confirmImport`を呼び出す。

## 保存境界

- `previewImport`はJSONを厳密検証し、衝突情報と日時警告を返すだけでDBを書き換えない。
- `confirmImport`はプレビューIDを必要とし、ひとつのDexie readwrite transactionでID状態を再確認し、全件を追加する。衝突分類が変われば`conflict`で中断する。
- 失敗時はトランザクションをロールバックし、成功した場合だけプレビューを消費する。再確認前・警告承認前に画面から確定APIを呼ばない。
- 警告承認状態は画面内の現在のプレビューに紐づく。プレビュー更新・ファイル差替え・キャンセル時に承認を解除する。
- プレビューには各イベントの概要・ID・追加方法を表示する。元IDがDBと衝突する対象は別コピーになると個別に示す。一覧更新・削除とバックアップ中は互いの操作を止め、選択対象が消えた場合は選択解除を案内し、revisionが変わった場合は再選択を求める。
- 復元先`createdAt`・`updatedAt`・`importedFrom.importedAt`は復元時刻、`revision`は1。ADR-018に従い`progressByTask.*.updatedAt`は元の値を保つ。未来の進捗日時はADR-023の警告対象で、再書き出し後の再取り込みでも同じ警告をプレビューし、明示承認の後に保存する。2回目以降の`importedFrom`は直接のバックアップ内レコードの日時だけを記録する。

## 実装上の上限

UTF-8 2MiB、100件、JSON深度64、JSON値トークン100,000。ファイル内の重複JSONキー（Unicode escapeで同値になるキーを含む）は構文検証で拒否する。旧版移行は未対応。`sourceBuildId`は`toyama-community-events@0.1.0`であり、互換判定には使用しない。

## 確認範囲

RepositoryのNode標準テストで形式、警告、確認前のDB不変、原子取込失敗時の既存データ保持を確認する。`U01EventList`にバックアップ部品を組み込むが、`App.tsx`接続はE担当のため、このPRの画面実操作は`not_connected` / `not_run`。
