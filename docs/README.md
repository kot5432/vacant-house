# 開発者向けドキュメントの入口

**docsの全ファイル分類**：[242ファイルの分類台帳](v3/DOCUMENT_INVENTORY_20261204.md)（入口・正式決定/契約・調査/根拠・過去の設計履歴）。

**どのファイルを作成・編集する？**：[A〜Dファイル担当表](roles/FILE_OWNERSHIP.md)（既存PR内のファイルと新規作成候補を区別）。


**開発スケジュール（2026/12/7開始）**：[担当別の週ごとの目標と期限](v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。旧11月の期限ではなくこちらを参照。すでに提出したPRは再作成しない。


**A〜Dは最初に [初心者向け7ステップ・担当選択](roles/README.md) を開いてください。** いま作るもの、作らないもの、現在のPR、次のIssueを担当別に短くまとめています。Codexへ送るコピー用指示は [Codex開発スタートガイド](CODEX_START_HERE.md) に集約しています。

## E担当・プロコン発表用の課題根拠

地域イベント運営の課題について、**調査対象・実施年・回答母数・確認できた結果・発表で使える文章・言い過ぎになる主張**を [発表用の出典付き根拠集](v3/STEP8_23_RELATED_SURVEYS_AND_DEMAND_EVIDENCE.md#発表で使える地域イベント運営課題の根拠2026-12-05再確認) にまとめています。草津市の「特定の人への負担集中や役割分担 21.3%（問21・n=536）」など、元資料で確認できる数値のみ使用します。

この資料は**課題の存在の周辺根拠**であり、富山の初主催者の需要や共同編集機能の必要性の実証ではありません。調査の実施・結果は [Issue #44](https://github.com/kot5432/vacant-house/issues/44)、チーム機能の採否は [Issue #45](https://github.com/kot5432/vacant-house/issues/45) で管理します。

## E担当・応募準備の入口

**[作品部門の応募要件・審査4軸・根拠と未検証事項・動画準備の進行表](v3/STEP12_03_TOYAMA_CONTEST_SUBMISSION_REQUIREMENTS_20261119.md)** を応募用の一本目の索引にします。新しい応募資料を増やす前に、この表の参照先を更新してください。

- **問題と需要**：[需要と未検証点](v3/EVIDENCE_AND_VALIDATION.md) → [E担当の需要検証 #44](https://github.com/kot5432/vacant-house/issues/44)。公的統計はアプリ需要の実証ではありません。
- **独自性と既存手段**：[競合比較](v3/COMPETITOR_POSITIONING_AND_FALSIFICATION_20261119.md)を根拠とし、優位性を断言しません。
- **技術と動画**：[正式な仕様・型](v3/README.md) → [統合受入 #45](https://github.com/kot5432/vacant-house/issues/45)。実動作・コード・テスト証拠が揃った機能だけ撮影します。
- **AIの活用**：[現行の意思決定・AI利用記録](v3/DECISION_AND_AI_LOG.md)と各PR・担当者の確認を突き合わせます。旧[AI利用申告](AI_USAGE_DISCLOSURE.md)は旧空き家案を含むため、そのまま転載しません。

**2026-12-05公式確認**：作品部門は10分以内のMP4/MOV動画。応募期間は2026-12-01〜2027-01-10、チーム上限5人。コードの構成・仕組み、生成AIを使った場合の活用方法を説明。参照：[富山県の発表](https://www.pref.toyama.jp/140511/kensei/kouhou/houdou/2026/mirainodx_contest_1006.html)・[大会特設サイト](https://setupnext-project.com/)。応募・提出・本人資格は未確認のまま管理します。

## 最初に見るページ

| 目的 | 開くページ |
|---|---|
| **自分の担当・今の作業を確認する** | **[A〜Dの担当別ガイド](roles/README.md)** |
| **Codexに送る指示文（全6段階）** | **[CODEX_START_HERE.md](CODEX_START_HERE.md)** |
| PCの準備・自分の実行結果の報告 | [ALL_MEMBERS_PC_SETUP.md](ALL_MEMBERS_PC_SETUP.md) → [Issue #55](https://github.com/kot5432/vacant-house/issues/55) |
| 仕様を確認する | **[v3の正式仕様・担当別資料](v3/README.md)** |
| 開発中の残確認事項 | [開発前チェックリスト](DEVELOPMENT_READINESS_20261121.md) |

**Git操作はPowerShellを使います。** 初心者はまず [Fetch・Pull・Mergeの違いと作業を守る方法](POWERSHELL_GIT_GUIDE.md#はじめにfetchpullmergeの違い) を読んでください。コマンドとPRの操作も同じガイドにあります。GitHub Desktopは使用しません。

## 担当者の最初のIssue

| A：参加 | B：入力・判定 | C：進捗・編集 | D：型・保存 |
|---|---|---|---|
| [#34](https://github.com/kot5432/vacant-house/issues/34) → [#35](https://github.com/kot5432/vacant-house/issues/35) | [#36](https://github.com/kot5432/vacant-house/issues/36) → [#37](https://github.com/kot5432/vacant-house/issues/37) | [#38](https://github.com/kot5432/vacant-house/issues/38) → [#39](https://github.com/kot5432/vacant-house/issues/39) | [#40](https://github.com/kot5432/vacant-house/issues/40) → [#41](https://github.com/kot5432/vacant-house/issues/41) → [#42](https://github.com/kot5432/vacant-house/issues/42) |

Eは [#43 一次資料](https://github.com/kot5432/vacant-house/issues/43)・[#44 需要検証](https://github.com/kot5432/vacant-house/issues/44)・[#45 全体統合](https://github.com/kot5432/vacant-house/issues/45)・A〜DのPRレビューを担当します。

## 正本と過去の資料の違い

- **現行アプリ**：「地域活動に参加する／初めて企画する」。旧空き家マッチング案ではありません。
- **正式に採用した仕様**：ADR-001〜032、特に [ADR-029](v3/ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md)、[ADR-030](v3/ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)、[ADR-031](v3/ADR_031_PARENT_TASK_PROGRESS_ONLY_NO_CHILD_CHECKS_ADOPTED.md)、[ADR-032](v3/ADR_032_TECHNICAL_V1_DATA_RECHECK_EQUIPMENT_AND_API_ADOPTED.md)。
- **共通UIは実装済みの土台**：[PR #66](https://github.com/kot5432/vacant-house/pull/66)でmainに統合。[使用方法](v3/SHARED_UI_IMPLEMENTATION_AND_OWNERSHIP_20261121.md)。専用の実画面操作テストは未実施。
- **過去の検討履歴**は原則として開発時に読まなくて大丈夫です。大量のdocsの分類・保存理由は **[DOCUMENT_POLICY.md](DOCUMENT_POLICY.md)** へ。

## 共通作業の原則

**同じReactアプリを各自のブランチで編集 → Codexで実装後レビュー → 本人がtypecheck/build・可能なら画面操作 → 小PR → Eのレビュー → mainへ統合**。最新mainは各自のブランチに取り込みます。mainへ直接Pushしません。

- [共通UI/チーム開発ルール](v3/TEAM_SHARED_DEVELOPMENT_AND_UI_RULES_20261121.md)
- [GitとPRの詳しいルール](v3/GIT_WORKFLOW_AND_BRANCH_RULES.md)・[CONTRIBUTING](../CONTRIBUTING.md)

**開発進行中**：旧11月の提出目標ではなく12月7日開始の計画を使用します。現在の作業・期限・PR状態は担当Issueと最新PRを確認してください。CI・デプロイ・外部公開・無承認イベントの掲載・応募送信は別途判断します。

**迷ったら**：Codexにはまず [AGENTS.md](../AGENTS.md) と [CODEX_START_HERE.md](CODEX_START_HERE.md)、**自分のIssue本文と最新コメント**を読ませてください。昔のSTEPを全部読ませないこと。
