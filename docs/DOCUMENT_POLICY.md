# docsの整理方針｜最初に読む資料と履歴を分ける

**docsの全ファイル分類**：[分類台帳（現行240件・初回238件）](v3/DOCUMENT_INVENTORY_20261204.md)（入口・正式決定/契約・調査/根拠・過去の設計履歴）。

**どのファイルを作成・編集する？**：[A〜Dファイル担当表](roles/FILE_OWNERSHIP.md)（既存PR内のファイルと新規作成候補を区別）。


**更新：2026年12月4日。** A〜Dが開発中に古い手順や採用前の設計を誤って使わないよう、**現行ガイド・正式仕様・履歴**を分けて案内します。

## A〜Dの入口は1つだけ

**まず [初心者向け7ステップと自分の担当](roles/README.md) を開いてください。**

1. 自分の担当（A/B/C/D）を選び、**今日のIssue・提出済みPR**を確認する。
2. [ファイル担当表](roles/FILE_OWNERSHIP.md)で、触ってよいファイル・共有部分を確認する。
3. [Codex開発ガイド](CODEX_START_HERE.md)の**最初の指示**をコピーし、計画を理解してから実装。
4. 完成後に**Codexコードレビュー → 本人がtypecheck/build・可能ならdevで操作確認**する。
5. [PowerShell操作ガイド](POWERSHELL_GIT_GUIDE.md)で差分・Commit・Pushを確認してPRを出し、Eがレビュー・マージ。

期日は[12月7日開始スケジュール](v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。正式仕様は[採用済み資料の索引](v3/README.md)から担当に必要な箇所だけ読む。**240件のdocsを全部読む必要はありません。**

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

さらにファイルを削除・移動するときは、**現行のADR・型契約・fixture・公式出典・採用済み調査からの参照だけでなく、docs内リンク・GitHub Issue/PRからの参照も確認してから**行います。正式ADR、`contracts/`、一次情報の証拠は安易に削除しません。

**今回の整理は入口・分類・古い説明の修正が中心です。過去の検討資料134件を一律削除しません。** 個々の履歴資料を削除候補にするには、(1) 採否と代替となる正本、(2) 他文書・Issueからの参照、(3) 根拠として保存する必要性、(4) リンク更新後の検証、を一件ずつ確認します。[分類台帳](v3/DOCUMENT_INVENTORY_20261204.md)は削除許可の一覧ではありません。

## いまの進め方（7ステップ・全資料共通）

**①担当Issue・既存PR確認 → ②featureブランチとgit status確認 → ③Codexの計画を確認して小さく実装 → ④Codexでコードレビュー・必要なら修正 → ⑤本人がtypecheck/build・可能ならdevで操作 → ⑥差分確認・PR提出 → ⑦Eがレビュー・mainへ統合後Pull。**

詳しい初心者向けの説明と、次へ進んでよい目安は[担当別7ステップ](roles/README.md)を正本とします。実際の進捗・課題・PRは各担当Issueに記録します。

CI、Vercel公開、外部へのアンケート配布、応募送信は別途確認する工程です。

## 整理・リンク監査の結果（2026-12-04）

- **docs/の240ファイルを全件確認**：相対Markdownリンク **1,964件**のリンク先ファイル存在確認で欠落0件（GitHub Issue・外部URL・見出しアンカーの有効性は対象外）。
- **リポジトリ直下の主要Markdown 4件を別途確認**：旧`PROJECT_CONCEPT.md`から削除済みv1/v2資料を指す35リンク（旧パス16種類）を発見し、リンクであると誤解されない旧パス名の記録に変更。
- **全リポジトリのblob SHAを比較**：バイト単位で完全一致するファイル0組。ただし文章の意味が重複するかどうかはこれだけでは判定できません。
- **物理配置**：現行docs/に240件、うち225件が`docs/v3/`配下（直下216件・`contracts/`9件）。設計履歴134件は`docs/v3/`に残し、ファイル名・参照パスを保持。
- **移動・削除なし**：MarkdownリンクだけでなくIssue/PRや過去コミットからのパス参照があり得るため、個別参照先と置換先を確認できない大規模移動はしない。

**2026-12-04追加整理**：[履歴索引](v3/HISTORY_INDEX.md)に、現在使う文書と誤認しやすい旧資料**計45件（初回8件＋追加12件＋STEP6〜8の13件＋アンケート検討12件）**の危険箇所・後継資料を明記し、各旧資料の冒頭に警告を付けました。**134件すべての削除可否を確定したという意味ではありません。** STEP6〜8の現行ADR対応表と、アンケートQ1〜Q13の決定過程・統合正本への導線は[履歴索引](v3/HISTORY_INDEX.md)を参照してください。

## E向け：資料の整理状態を維持するチェック（毎回）

1. **新しいdocsを作る前に**：[分類台帳](v3/DOCUMENT_INVENTORY_20261204.md)を検索。既存の正本を更新できるなら新規文書を増やさない。
2. **現在の仕様や操作方法が変わったら**：正本は[採用済み仕様](v3/README.md)、初心者の導線は[担当別7ステップ](roles/README.md)、Git操作は[PowerShellガイド](POWERSHELL_GIT_GUIDE.md)。旧資料に別の新ルールを重ねない。
3. **PRがマージされたら**：[担当ファイル表](roles/FILE_OWNERSHIP.md)の「main実在／PRのみ／未作成」を更新し、担当ガイドの現在のIssueとPRを見直す。BのPR #71・DのPR #70などを静的な完了情報として扱わない。
4. **ファイルを追加・移動・削除するとき**：分類台帳の件数と分類を更新し、相対リンク・関連するIssue/PRを確認。古い資料を削除候補にする場合は採否・代替正本・参照・根拠保存を先に記録。
5. **PR提出前に**：リンクと現行情報、変更の影響を確認。docsだけの変更では`npm`での動作検証を行ったと主張しない。アプリコードを触っていないことを記録。

**目的は「ファイル数を減らす」ことではなく、初心者とCodexが誤った仕様を選ばず、必要な根拠を失わないことです。**
