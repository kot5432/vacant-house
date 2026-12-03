# docsの整理方針｜最初に読む資料と履歴を分ける

**docsの全ファイル分類**：[238ファイルの分類台帳](v3/DOCUMENT_INVENTORY_20261204.md)（入口・正式決定/契約・調査/根拠・過去の設計履歴）。

**どのファイルを作成・編集する？**：[A〜Dファイル担当表](roles/FILE_OWNERSHIP.md)（既存PR内のファイルと新規作成候補を区別）。


**更新：2026年12月2日。** A〜Dが開発中に古い手順や採用前の設計を誤って使わないよう、**現行ガイド・正式仕様・履歴**を分けて案内します。

## A〜Dが普段読むのはこの順番

| 順番 | 開くもの | 何を確認する？ |
|---|---|---|
| **1** | **[A〜D担当別ガイド](roles/README.md)** | **今、自分が何を作るか／作らないか** |
| **2** | **[12月7日開始の開発スケジュール](v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)** | いつまでに何を提出するか |
| **3** | **[Codex開発スタート](CODEX_START_HERE.md)**・[PowerShell + Git](POWERSHELL_GIT_GUIDE.md) | どう作る・どうPRを出すか |
| **4** | **自分のGitHub Issueと最新コメント** | 作業の具体的な完成条件 |
| **必要時** | [v3の正式仕様](v3/README.md) | 担当機能に必要なADR・画面・API契約 |

初心者が `docs/` のファイルを全部読む必要はありません。**最初は自分の担当ページだけ**で大丈夫です。

## docsの分類

| 区分 | 代表資料 | 誰が使う？ |
|---|---|---|
| **現在の入口** | [担当別](roles/README.md)、[Codex](CODEX_START_HERE.md)、[PowerShell](POWERSHELL_GIT_GUIDE.md)、[セットアップ](ALL_MEMBERS_PC_SETUP.md) | A〜D・E |
| **現在の進行管理** | [12/7開始スケジュール](v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)、[Issue](https://github.com/kot5432/vacant-house/issues)、[PR](https://github.com/kot5432/vacant-house/pulls) | 全員 |
| **正式仕様** | [採用済みADR-001〜032](v3/README.md)、[画面/エラー](v3/STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md)、[型/API](v3/STEP25_TYPESCRIPT_DOMAIN_TYPES_AND_REPOSITORY_SIGNATURES_20261119.md)、[状態遷移](v3/STEP26_SAVE_EDIT_RECHECK_STATE_TRANSITIONS_20261119.md)、[Schema/fixtures](v3/contracts/VALIDATION_NOTES.md) | 担当者・Codex・レビュアー |
| **検証・証拠** | [地域一次資料](v3/STEP28_TAKAOKA_VERIFIED_SOURCE_REVIEW_REGISTER_20261119.md)、[需要調査](v3/STEP22_DEMAND_DIFFERENTIATION_VALIDATION_PLAN_20261119.md)、[アンケート最新版](v3/STEP2_GOOGLE_FORM_FINAL_STRUCTURE_AND_BRANCHING_20261121.md) | 主にE |
| **履歴** | **[古い検討資料の索引](v3/HISTORY_INDEX.md)** | 採用理由をたどる場合のみ |

## どの情報を正しいとする？

1. **最新の正式採用ADRと現在の担当Issue**（矛盾したらEに確認）。
2. mainの実際のソースコードと最新のAPI契約（**実装状態**の確認）。
3. 現行のガイド・仕様索引。
4. 過去の検討案・旧スケジュール・旧Issueコメント（参考のみ）。

**現在の製品は「富山県の地域活動に参加する／企画する」単一Webアプリ**です。旧空き家マッチング案・子チェック機能は実装しません。

## 古い資料と削除について

以前の整理で旧v1/v2資料や古いGitHub Desktop専用ガイドは現行docsから削除し、Git履歴に保存しています。今回も**現行入口に古い操作説明を残さないことを優先**しています。

`docs/v3/`には設計の採用前候補・比較・決定の経緯が残っています。**このフォルダ内のファイル数が多いことは、それらを全部読むべきという意味ではありません。** 履歴の一覧は[HISTORY_INDEX](v3/HISTORY_INDEX.md)へ。

さらにファイルを削除するときは、**現行のADR・型契約・fixture・公式出典・採用済み調査との参照関係を確認してから**行います。正式ADR、`contracts/`、一次情報の証拠は安易に削除しません。

## いまの進め方

1. 12月7日開始の担当別スケジュールを見て着手。
2. PowerShellで作業ブランチと未Commitの変更を確認。
3. Codexに担当Issue・正式仕様を読ませ、**計画を確認してから**実装。
4. 実機テスト→差分確認→PR→Eレビュー→main統合。
5. 進捗・課題・PRの事実は担当Issueに残す。

CI、Vercel公開、外部へのアンケート配布、応募送信は別途確認する工程です。
