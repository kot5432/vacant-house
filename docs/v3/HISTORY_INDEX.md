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

## 現在の決定と取り違えないこと

- **12月7日開始**：[新スケジュール](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。11月23日/29日の日程は旧計画。
- **Git操作はPowerShell**：[現行操作ガイド](../POWERSHELL_GIT_GUIDE.md)。過去のGitHub Desktop手順は使わない。
- **製品は「参加する／企画する」の単一アプリ**：[ADR-030](ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)。旧空き家案は採用しない。
- **親タスクP01〜P12だけ**：[ADR-031](ADR_031_PARENT_TASK_PROGRESS_ONLY_NO_CHILD_CHECKS_ADOPTED.md)。旧子チェック案は採用しない。
- **保存型・JSON契約**：[ADR-029](ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md)・[ADR-032](ADR_032_TECHNICAL_V1_DATA_RECHECK_EQUIPMENT_AND_API_ADOPTED.md)。

## 削除・整理するときの方針

歴史資料を整理する際は、**現行のADR・型契約・検証fixture・出典台帳からの参照だけでなく、docsの他の資料やGitHub Issue・PRの参照も確認し、リンクを更新・検証してから削除を検討**します。資料名だけで不要と判断しません。削除されたファイルはGit履歴から復元可能です。

**古い資料はCodexに一括で読ませない**。担当Issue・現行ADRと矛盾する説明を見つけたら、Eへ相談してください。
