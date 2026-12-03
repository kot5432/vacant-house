# 過去の検討資料｜通常の開発では読まなくてよいもの

> **これは過去の設計過程を残すための索引です。** A〜Dの開発開始ページではありません。**現在の開発は [担当別ガイド](../roles/README.md) → [12/7開始スケジュール](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md) → [採用済み仕様](README.md)** の順で確認します。

## どうして大量のファイルがある？

このアプリは設計を何度も比較・見直しています。採用前の選択肢や旧日程、研究メモをすべて現行の仕様だと扱うと、Codexが古い機能を実装してしまいます。**昔の検討は参考資料であり、仕様の正本ではありません。**

| ファイル群 | 中身 | 日常の開発での扱い |
|---|---|---|
| `STEP2_SURVEY_Q*_OPTIONS*`、`STEP2_SURVEY_Q*_ADOPTED*` | アンケートの質問を一問ずつ検討した履歴 | **最新版の[Googleフォーム構成](STEP2_GOOGLE_FORM_FINAL_STRUCTURE_AND_BRANCHING_20261121.md)**を参照 |
| `STEP6_03〜07`、`STEP7_01〜21` | 入力・公式情報・バックアップ方式の複数案 | **ADR-001〜032**の正式採用事項を優先 |
| `STEP8_01〜23`、`STEP9*`、`STEP10_0*`、`STEP11_*`、`STEP12_*` | 優先度・進捗・型の検討履歴・監査 | **[現行契約の索引](README.md)**から担当に必要なものだけ |
| `PREDEV_*`、`PREIMPLEMENTATION_*` | 開発前の判断案・作業分担案 | 開発の開始判断や稼働状況には使わない |
| `FOUR_PERSON_*`、`GITHUB_EXECUTION_*`、`README_HISTORY_*` | 以前のチーム体制や長いREADMEの記録 | 現在はA〜D開発＋Eレビューの5人体制 |
| `DESIGN_DELIVERABLES_ROADMAP.md`、`TECH_SELECTION_V1_PROPOSAL.md` などの旧提案 | 仕様未確定だった当時の検討内容 | 正式ADRと現在の実装状況を優先 |

## 優先的に確認した「現行に見える旧資料」8件（2026-12-04）

以下8件は**名前だけを見ると今使う資料と誤解しやすい**ため、各ファイルの冒頭に警告と現在の参照先を追加しました。**本文の旧設計内容は変更せず、物理的な移動・削除もしていません。**

| 旧資料（履歴） | 現在の代わりに見るもの | 注意点 |
|---|---|---|
| [ARCHITECTURE_V1](ARCHITECTURE_V1.md) | [ADR-030](ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)・[画面間契約](STEP13_CROSS_FEATURE_INTERFACE_CONTRACT_20261119.md)・[担当ファイル表](../roles/FILE_OWNERSHIP.md) | 古いフォルダ案・主催機能のみの構造 |
| [PRODUCT_SPEC](PRODUCT_SPEC.md) | [正式仕様一覧](README.md)・[ADR-030](ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md) | 参加機能追加前の対象範囲 |
| [USER_FLOW](USER_FLOW.md) | [現行7画面](STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md) | 旧相談文中心の遷移 |
| [IMPLEMENTATION_PLAN](IMPLEMENTATION_PLAN.md) | [12/7開始スケジュール](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md) | 旧実装前・着手禁止の記述 |
| [FEATURE_MODULES_AND_GITHUB_ISSUES_PLAN](FEATURE_MODULES_AND_GITHUB_ISSUES_PLAN.md) | [担当表](../roles/FILE_OWNERSHIP.md) | 古い担当・フォルダ案 |
| [TEST_PLAN_V1_DRAFT](TEST_PLAN_V1_DRAFT.md) | [現行受入契約](STEP27_TEAM_TASK_ACCEPTANCE_AND_RELEASE_GATES_20261119.md) | 子チェック等の旧ケース |
| [FOUR_PERSON_AI_TEAM_OPERATING_GUIDE](FOUR_PERSON_AI_TEAM_OPERATING_GUIDE_20261118.md) | [現行5人の担当](../roles/README.md) | A〜Dの役割そのものが異なる |
| [GITHUB_EXECUTION_BOARD](GITHUB_EXECUTION_BOARD_20261118.md) | [GitHub Issues](https://github.com/kot5432/vacant-house/issues)・[Pull Requests](https://github.com/kot5432/vacant-house/pulls) | 11/18時点の「未作成」記録 |

## 残る履歴134件の物理整理に向けた分類

[全240ファイル分類台帳](DOCUMENT_INVENTORY_20261204.md)に記載した「設計履歴・比較案」134件を、**名前と役割に基づく確認の優先度**で分けます。これらは**削除してよいという結論ではありません**。

| 確認の優先度 | 対象の例 | 次の判断に必要なこと |
|---|---|---|
| **高：現行の指示と誤認しやすい** | 上記8件、`README_HISTORY_*`、旧`WORK_PACKAGE_*`、`GITHUB_EXECUTION_*` | 各文書冒頭の警告と後継資料が正しいか |
| **中：仕様決定前の選択肢** | `STEP2_SURVEY_Q*_OPTIONS*`、`STEP6_*`、`STEP7_*`、`STEP8_*`、`PREIMPLEMENTATION_*` | 該当する正式ADR・契約・最終採用の参照と重複の有無 |
| **慎重に保持：判断根拠や横断監査** | `FINAL_SOURCE_OF_TRUTH_*`、`STATIC_VALIDATION_*`、`TABLETOP_*`、調査・根拠の古い検討 | ADRからの参照、当時の判断・証拠の固有性 |

**物理的な`archive/`移動や削除の前に**、(1) ファイルの内容と後継正本、(2) docs間リンク、(3) GitHubのIssue/PR本文からの参照、(4) リンク更新後の確認、を個別に行います。今はリンクが存在しているため、一括移動で壊すより、**同じパスで警告を付ける方が安全**です。

## 現在の決定と取り違えないこと

- **12月7日開始**：[新スケジュール](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。11月23日/29日の日程は旧計画。
- **Git操作はPowerShell**：[現行操作ガイド](../POWERSHELL_GIT_GUIDE.md)。過去のGitHub Desktop手順は使わない。
- **製品は「参加する／企画する」の単一アプリ**：[ADR-030](ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)。旧空き家案は採用しない。
- **親タスクP01〜P12だけ**：[ADR-031](ADR_031_PARENT_TASK_PROGRESS_ONLY_NO_CHILD_CHECKS_ADOPTED.md)。旧子チェック案は採用しない。
- **保存型・JSON契約**：[ADR-029](ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md)・[ADR-032](ADR_032_TECHNICAL_V1_DATA_RECHECK_EQUIPMENT_AND_API_ADOPTED.md)。

## 削除・整理するときの方針

歴史資料を整理する際は、**現行のADR・型契約・検証fixture・出典台帳からの参照だけでなく、docsの他の資料やGitHub Issue・PRの参照も確認し、リンクを更新・検証してから削除を検討**します。資料名だけで不要と判断しません。削除されたファイルはGit履歴から復元可能です。

**古い資料はCodexに一括で読ませない**。担当Issue・現行ADRと矛盾する説明を見つけたら、Eへ相談してください。
