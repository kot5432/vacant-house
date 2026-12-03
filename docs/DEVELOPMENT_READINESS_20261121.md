# 開発の現在地と確認事項（2026-12-02更新）

> **最新の開発開始日：2026年12月7日（月）。** 日程とA〜Dの担当作業は[12/7開始スケジュール](v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)・[担当別ガイド](roles/README.md)を参照。これは進捗確認用のページであり、実装やテストが完了したという記録ではありません。

## 今の状態

| 項目 | 確認できること | 次にすること |
|---|---|---|
| **共通アプリの土台** | React/TypeScript/Vite・lockfile・共通UIはmainに統合済み | 各担当者のPCで実際に確認 |
| **A #34** | IssueはOpen。初回PRは2026-12-02確認時点で未確認 | 12/7から入口・0件一覧の小PR |
| **B #36** | [PR #71](https://github.com/kot5432/vacant-house/pull/71) 提出済み・レビュー待ち | Eのレビュー→必要な修正。未接続の保存を完了扱いしない |
| **C #38** | IssueはOpen。初回PRは2026-12-02確認時点で未確認 | 12/7から親タスク進捗UIの小PR |
| **D #40** | [PR #70](https://github.com/kot5432/vacant-house/pull/70) 提出済み・レビュー待ち | EとB/Cが型・API契約を確認し、統合後に#41へ |
| **A〜DのPC確認** | EのPCではセットアップ/起動を確認済み。各人の最新実行結果は未検証 | [Issue #55](https://github.com/kot5432/vacant-house/issues/55)に本人の結果を記録 |
| **共通UIの実画面テスト** | UI部品はmainへ統合。専用操作テストは未確認 | [Issue #65](https://github.com/kot5432/vacant-house/issues/65)で追跡 |
| **main保護** | 過去のルール適用確認と実際のマージ挙動の整合が要確認 | [Issue #53](https://github.com/kot5432/vacant-house/issues/53)で権限・必須レビューを確認 |
| **地域データ・需要検証** | 実在活動の掲載承認と利用者調査はこれから | E担当 [#43](https://github.com/kot5432/vacant-house/issues/43)・[#44](https://github.com/kot5432/vacant-house/issues/44) |
| **機能の統合・デモ** | 全機能の実動作は未確認 | [#45 統合受入](https://github.com/kot5432/vacant-house/issues/45) |

## 今やる順番

1. **A〜D**：まず[初心者向け7ステップ](roles/README.md)を読み、今のIssue・PR状態と作業ブランチを確認。
2. **E**：PR [#70](https://github.com/kot5432/vacant-house/pull/70)の共有型・API、次に[#71](https://github.com/kot5432/vacant-house/pull/71)のU02入力をレビュー。
3. **12/7からA/C**：各自の小PRを作成。B/Dは提出済みPRのレビュー対応から開始。
4. **全員**：Codexの計画を確認して実装 → **Codexに実装後レビューを依頼** → 本人がtypecheck/build・可能ならdev画面を確認 → PR提出。Git操作は[PowerShellガイド](POWERSHELL_GIT_GUIDE.md)を使用。未Commit変更を勝手に破棄しない。
5. **Eとチーム**：統合の進捗、実機テスト、応募資料・公式締切を確認。失敗・未実施は `not_run` と記録。

**現時点で認められた範囲**：ローカルでの実装・テスト・PR提出。CI構築・Vercel公開・外部アンケート配布・応募送信は、別途確認する工程です。

## 完了の考え方

**資料がある／Codexが「問題なし」と返した／PRが作成された＝機能完成ではありません。** 担当Issueの受入条件を満たし、必要な実行結果を確認し、別人レビューを経てmainへ統合してから完了とします。

旧11月開始の資料やGitHub Desktop操作が記載された昔のIssueコメントより、[現行の文書整理方針](DOCUMENT_POLICY.md)と最新のガイドを優先してください。
