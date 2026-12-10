# D担当｜共通型・保存・バックアップ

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

**現在のファイル**：PR #70に `src/domain/types.ts` と `src/domain/repository.ts` が存在（**main統合済み**）。最新mainから検証境界の残作業を確認。次の#41で `src/storage/organizerDb.ts` 等を作る案。詳しくは[ファイル担当表](FILE_OWNERSHIP.md)。

**A〜Dのアプリが共通に使う主催イベントのデータ構造と、保存・読み出し・バックアップ機能**です。最初はデータ型の契約を確定し、次にIndexedDB/Dexie、最後にJSONバックアップへ進みます。

- **今のIssue：[ #40 共通データ型](https://github.com/kot5432/vacant-house/issues/40)**。[PR #70（共通型・Repository契約）](https://github.com/kot5432/vacant-house/pull/70)は**main統合済み**。#40はOpen。型を再作成せず、実行時検証の残作業と#41のAPI境界を確認する。
- **次のIssue：[ #41 Dexie保存・U01](https://github.com/kot5432/vacant-house/issues/41)**、その次は[ #42 JSONバックアップ](https://github.com/kot5432/vacant-house/issues/42)。それぞれ**別ブランチ・別PR**。
- 初回ブランチ：`feature/40-domain-types`。

## #40で確かめること
1. `EventInput`、`EventRecord`、`ParentTaskProgress`、JSON v1の型が**ADR-029〜032**と一致する。
2. `input.date`・親タスクの進捗・`needsRecheck`等が仕様どおり。子チェックは存在しない。
3. Repositoryの**正式契約の10メソッド**と結果型を確認。昔の「9個」という記述より現行契約を優先。
4. B/Cと型・関数名・引数・返り値を合意。変更が必要なら勝手に変えず、Issue/PRでEへ相談。

**現在のPR #70の範囲**はTypeScript型とRepositoryインターフェースであり、**データの保存・実行時バリデーション・画面は未実装**と申告されています。

## #41で作るもの
- `IndexedDB`＋`Dexie`でイベント作成・取得・一覧・更新・削除・U01一覧などを実装。
- revisionを確認して保存するCAS（更新競合の防止）。競合／対象なし／容量不足などを区別。
- B/Cへ実際のAPIを公開。保存できない場合は成功と返さない。

## #42で作るもの
- JSON v1のバックアップ書き出し、事前確認（プレビュー）、明示的な復元承認。
- 上限は**100件・2MiB**。厳密な検証を済ませ、問題があれば全件を変更せず中止。ID衝突時の扱いなど正式仕様を守る。

**まだ作らない**：Bの入力画面、Cの進捗カード操作、Aの公開活動カタログ、クラウド同期・公開デプロイ。

**12/10接続案内：** #40の検証境界をB/Cと確認し、#41のRepository実体へ進む。Dexie依存追加はEと調整。CAS失敗でデータを変更しない。

## 他担当とのつながり
- **B**：U02が出力する`EventInput`と`createEvent`。保存されていないのに成功画面へ進めない。
- **C**：親進捗と編集時の更新、revision競合の返し方。
- **E**：正式契約・JSON検証と実装境界のレビュー。実装の前にB/Cへ契約変更を共有。

## 実装後からPRまで（初心者向け）

**作り終わったら、次の順番です。Codexの「大丈夫」という回答だけではPRを出しません。**

1. **Codexにコードレビューを依頼**：[共通の実装後レビュー指示](../CODEX_START_HERE.md#codexへの実装後レビュー用の指示ad共通コピペ可)をコピー。担当Issueと設計どおりか、バグや不要な変更を確認。
2. **問題を修正して再確認**：重大な指摘を放置しない。意味が分からなければEへ相談。
3. **自分でコマンドを実行**：PowerShellで`npm run typecheck` → `npm run build`。画面がアプリに接続されている場合は`npm run dev`でブラウザーを開いて操作する。
4. **確認結果をメモ**：成功・失敗・未実施を区別する。画面未接続は`not_connected`、その画面の操作テストは`not_run`。E管理の`src/App.tsx`を勝手に編集しない。
5. **差分を見てPRを出す**：`git status`・`git diff`・新規ファイルを確認し、実際のレビュー結果とテスト結果をPRに書く。

**Dの確認例**：型とRepositoryの10メソッドがADRと一致するか。型だけのPR #70では実画面テストは不要だが、typecheck/buildや型のレビュー結果は記録。

詳しい順番とコピー用指示は[Codex共通ガイド](../CODEX_START_HERE.md)の「Codexへの実装後レビュー用の指示」、PowerShellの操作は[手順2-5以降](../POWERSHELL_GIT_GUIDE.md)を参照してください。

## PR前に自分で確認
- [ ] **Codexの実装後コードレビューを行い、重大な問題を直した（問題や保留事項があればPRに記載）**
- [ ] `npm run typecheck`／`npm run build`を実行し結果記録
- [ ] 型とRepo APIが現行契約に一致。画面のないPRを画面確認済みと書かない
- [ ] 保存/バリデーション未実装をPRで明記
- [ ] B/Cの型確認・Eのレビュー指摘に対応する

## Codexに送る担当専用の指示（まず説明だけ）

**コピー用の指示文は[共通Codexガイドのステップ1](../CODEX_START_HERE.md#codexへの最初の指示ad共通この1つを使う)に統一しました。** 自分の担当と現在のIssue番号を入れて送信し、この担当ページを参照させます。計画確認後は[ステップ2の実装開始指示](../CODEX_START_HERE.md#実装開始の指示)を使用してください。

関連：[ADR-029](../v3/ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md)／[ADR-032](../v3/ADR_032_TECHNICAL_V1_DATA_RECHECK_EQUIPMENT_AND_API_ADOPTED.md)／[型・API契約](../v3/STEP25_TYPESCRIPT_DOMAIN_TYPES_AND_REPOSITORY_SIGNATURES_20261119.md)／[JSON・検証ノート](../v3/contracts/VALIDATION_NOTES.md)
