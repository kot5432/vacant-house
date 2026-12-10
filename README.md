# 富山県プログラミングコンテスト｜地域活動「参加・企画」Webアプリ

**docsの全ファイル分類**：[242ファイルの分類台帳](docs/v3/DOCUMENT_INVENTORY_20261204.md)（入口・正式決定/契約・調査/根拠・過去の設計履歴）。

**どのファイルを作成・編集する？**：[A〜Dファイル担当表](docs/roles/FILE_OWNERSHIP.md)（既存PR内のファイルと新規作成候補を区別）。


富山県で**地域活動に参加したい人**と、**初めて小規模な地域イベントを企画する人**を支援する1つのWebアプリを開発しています。リポジトリ名 `vacant-house` は過去の案によるもので、現在は空き家マッチングアプリを開発していません。

## 🔰 A〜Dの開発メンバーはここから

**[ここを開く：初心者向け7ステップと担当別の最初の仕事](docs/roles/README.md)**。一度に全資料を読む必要はありません。今のIssue・既存PRを確認 → Codexの計画・実装 → Codexの実装後レビュー → 本人のtypecheck/build・可能なら画面確認 → PRの順で進めます。

| 知りたいこと | 見るページ |
|---|---|
| **自分が今何を作るか** | **[A〜D担当別ガイド](docs/roles/README.md)** |
| **いつまでに進めるか** | **[12月7日開始の開発スケジュール](docs/v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)** |
| **Codexに送る指示文（全6段階）** | **[この1ページからコピー](docs/CODEX_START_HERE.md)** |
| **Git・Commit・Push・PRの操作** | [PowerShell + Git操作ガイド](docs/POWERSHELL_GIT_GUIDE.md) |
| **初回PCセットアップ** | [Windowsセットアップ](docs/ALL_MEMBERS_PC_SETUP.md) |
| **正式な仕様・設計** | [v3採用済み仕様の索引](docs/v3/README.md) |
| **開発・レビューのルール** | [CONTRIBUTING.md](CONTRIBUTING.md)、[AGENTS.md](AGENTS.md) |

**全員で共通のReactアプリを作ります。GitHub Desktopは使わずPowerShell＋Gitで操作し、Codexで実装を支援します。** 各自のfeatureブランチで小さく作り、PRを提出してEがレビューし、mainへ統合します。

## 開発スケジュール（2026年12月7日開始）

- **12/7〜13**：A/Cは最初の小PR。B/Dは提出済みPRのレビュー対応を優先。
- **12/14〜20**：最初の機能を統合し、次の機能へ。
- **12/21〜27**：主要機能の接続・統合を進める。
- **12/28〜2027/1/3**：実機テスト・不具合対応・デモと応募資料の準備。
- **2027/1/4〜7**：最終確認・内部提出目標。**コンテストの公式締切は別途確認が必要**。

日程は目標であり、コードやPRの進捗は[Issues](https://github.com/kot5432/vacant-house/issues)と[Pull requests](https://github.com/kot5432/vacant-house/pulls)で確認します。

## アプリの担当範囲

- **A・参加**：D00二入口→D01活動一覧/絞り込み→D02詳細と公式情報。**実在イベントは出典確認・別人承認済みのみ**。
- **B・企画入力/判定**：U02基本6問、P01〜P12の理由付き優先順位とU03の読取カード。
- **C・進捗/編集**：U03親タスクの進捗、U04編集/要再確認。**子チェックは作らない**。
- **D・共通データ**：EventInput/EventRecord、Repository、IndexedDB/Dexie、JSONバックアップ。
- **E・品質/検証**：地域一次情報・需要調査、PRレビュー、全体統合、応募準備。

## 技術と安全な運用

React + TypeScript + Vite、IndexedDB + Dexie。Vercelは今後の公開予定先で、**公開・CI・外部アンケート配布・応募送信は別の判断が必要**です。

主催者の記録と参加活動の公開カタログは別データ。採用済みの [ADR-029](docs/v3/ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md)・[ADR-030](docs/v3/ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)・[ADR-031](docs/v3/ADR_031_PARENT_TASK_PROGRESS_ONLY_NO_CHILD_CHECKS_ADOPTED.md)・[ADR-032](docs/v3/ADR_032_TECHNICAL_V1_DATA_RECHECK_EQUIPMENT_AND_API_ADOPTED.md)を守ります。

## docsの整理方針

**普段は上の入口から必要なページだけを読む**。過去の検討資料と現行の開発資料は[文書の分類・扱い](docs/DOCUMENT_POLICY.md)で区別しています。過去の草案が、現在の正式な決定を置き換えることはありません。

資料があることと機能が動くことは別です。実際のテスト・PRレビュー・main統合をもって進捗を判断してください。
