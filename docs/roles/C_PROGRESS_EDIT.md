# C担当｜準備タスクの進捗と編集

**初めて作業するときは、先に[初心者向け7ステップ（担当・作業・次へ進む条件）](README.md)を読んでください。** 迷ったらそこへ戻れば大丈夫です。


**どのファイルを作成・編集する？**：[A〜Dファイル担当表](FILE_OWNERSHIP.md)（既存PR内のファイルと新規作成候補を区別）。


**開発スケジュール（2026/12/7開始）**：[担当別の週ごとの目標と期限](../v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。旧11月の期限ではなくこちらを参照。すでに提出したPRは再作成しない。


> **2026-12-10版｜このページは担当者の「今やること」を示す入口です。** 仕様は担当Issueと採用済みADRを優先します。過去のIssue本文にあるGitHub Desktop・11月の予定・環境未完成の記述は古い情報です。PC操作の共通手順は[PowerShell + Git](../POWERSHELL_GIT_GUIDE.md)、Codexの操作は[同ガイドの手順2](../POWERSHELL_GIT_GUIDE.md#2-codexで開発する初めてでも迷わない手順)を見てください。

## 最初に毎回すること
1. **下の「今のIssue」と「PRの状態」を確認**。すでに提出したPRがあるなら、同じ機能を作り直さない。
2. PowerShellで `git branch --show-current` と `git status` を実行。**mainで開発せず、未Commitの変更を勝手に破棄しない**。
3. Codexには `AGENTS.md`、このページ、担当Issueの**本文と最新コメント**、関係するADRを読ませる。読めない場合は本文を共有。
4. **まず実装計画だけ**出してもらい、変更ファイル・完了条件を自分で確認してから小さく実装。
5. **実装後は必ずCodexにコードレビューを依頼**し、重大な指摘を修正する。次に自分で`npm run typecheck`、`npm run build`、可能な場合は`npm run dev`で画面を確認する。失敗・未実施（`not_run`）・画面未接続（`not_connected`）はPRに書く。
6. Codexレビューと自分の確認が終わったら、差分確認→Commit・Push→GitHubでPR→**E @kot5432**へレビュー依頼。レビューが必要なPRはEの確認なしにmainへマージしない。

**困ったら：** 担当Issueへ「何をした／何が起きた／どの判断が必要か」を書いてEへ相談。型や共通UIに関係することは他担当にも共有します。

## 自分は何を作る？

**最初に作る予定のファイル**：`src/features/organizer/ParentTaskProgressControl.tsx` と同名の `.module.css`。どちらも**提案パス・mainには未作成**。Bの読取カード・Dの保存実装とは別ファイル。詳しくは[ファイル担当表](FILE_OWNERSHIP.md)。

**イベントの準備プランを見た人が「未着手／進行中／完了／非該当」を管理し、企画内容の変更後に再確認できる部分**です。Bが準備カード本文、Dが保存・競合制御、Cが進捗操作と編集を担当します。

- **今のIssue：[ #38 U03親タスク進捗](https://github.com/kot5432/vacant-house/issues/38)**。最初の小PRは**親タスクの操作UI**。独自のDBを作る必要はない。
- **次のIssue：[ #39 U04入力編集・再確認](https://github.com/kot5432/vacant-house/issues/39)**。#38がレビュー・main統合してから着手する。
- 初回作業ブランチ：`feature/38-parent-progress`。

## #38で最初に作る順番
1. P01〜P12の**親タスクだけ**に進捗ステータスを付け替えるUIを作る。
2. `status`と`needsRecheck`は別の状態。**完了済み（completed）かつ要再確認（true）は両立**する。
3. 保存はDのRepository/CAS（リビジョン確認）を使う。まだ接続できない場合は**mockと明示**し、成功扱いしない。
4. 保存失敗・別タブ競合・削除済みのとき、ユーザーの変更を黙って上書きしない。

**やってはいけない**：`checkedItemIds`や子チェックの追加、独自のIndexedDB、優先順位の計算をUIの内部に作り込むこと。

## 次の#39で作るもの
- U04で元データから**編集用草稿を別に作り**、キャンセルなら元データを変更しない。
- 入力を変更した結果、影響する親タスクだけを「要再確認」にする。無関係な進捗を勝手に変えない。
- 別タブで先に更新されたとき、黙って上書きしない。影響理由コードと古い施設情報の扱いは正式仕様どおり。

## 他担当とのつながり
- **B**：P01〜P12の表示カードと優先度はB。Cは操作部分だけを担当する。必要なpropsを相談する。
- **D**：状態の正式型、保存API、期待revision、競合エラーを共有する。[PR #70](https://github.com/kot5432/vacant-house/pull/70)はmain統合済み。既存作業を保持して最新mainを担当ブランチに取り込み、`src/domain/types.ts`・`src/domain/repository.ts`を参照。保存実体は#41。
- **E**：操作の分かりやすさと保存・失敗時の表示をレビュー。

## 実装後からPRまで（初心者向け）

**作り終わったら、次の順番です。Codexの「大丈夫」という回答だけではPRを出しません。**

1. **Codexにコードレビューを依頼**：[共通の実装後レビュー指示](../CODEX_START_HERE.md#codexへの実装後レビュー用の指示ad共通コピペ可)をコピー。担当Issueと設計どおりか、バグや不要な変更を確認。
2. **問題を修正して再確認**：重大な指摘を放置しない。意味が分からなければEへ相談。
3. **自分でコマンドを実行**：PowerShellで`npm run typecheck` → `npm run build`。画面がアプリに接続されている場合は`npm run dev`でブラウザーを開いて操作する。
4. **確認結果をメモ**：成功・失敗・未実施を区別する。画面未接続は`not_connected`、その画面の操作テストは`not_run`。E管理の`src/App.tsx`を勝手に編集しない。
5. **差分を見てPRを出す**：`git status`・`git diff`・新規ファイルを確認し、実際のレビュー結果とテスト結果をPRに書く。

**Cの確認例**：親P01〜P12だけを扱い、`completed`と`needsRecheck`が両立すること。未接続の場合は表示を確認済みと書かない。

詳しい順番とコピー用指示は[Codex共通ガイド](../CODEX_START_HERE.md)の「Codexへの実装後レビュー用の指示」、PowerShellの操作は[手順2-5以降](../POWERSHELL_GIT_GUIDE.md)を参照してください。

## PR前に自分で確認
- [ ] **Codexの実装後コードレビューを行い、重大な問題を直した（問題や保留事項があればPRに記載）**
- [ ] 12個の親タスクだけを扱う。子チェックなし
- [ ] completedとneedsRecheck=trueの組み合わせを保持できる
- [ ] 保存未接続やエラー時に成功を偽装しない
- [ ] 狭い画面・キーボード操作・型チェック／ビルドの結果（または`not_run`）を記録

## Codexに送る担当専用の指示（まず説明だけ）

**コピー用の指示文は[共通Codexガイドのステップ1](../CODEX_START_HERE.md#codexへの最初の指示ad共通この1つを使う)に統一しました。** 自分の担当と現在のIssue番号を入れて送信し、この担当ページを参照させます。計画確認後は[ステップ2の実装開始指示](../CODEX_START_HERE.md#実装開始の指示)を使用してください。

関連：[ADR-031](../v3/ADR_031_PARENT_TASK_PROGRESS_ONLY_NO_CHILD_CHECKS_ADOPTED.md)／[状態遷移](../v3/STEP26_SAVE_EDIT_RECHECK_STATE_TRANSITIONS_20261119.md)／[型・API契約](../v3/STEP25_TYPESCRIPT_DOMAIN_TYPES_AND_REPOSITORY_SIGNATURES_20261119.md)
