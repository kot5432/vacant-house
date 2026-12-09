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

## 第2回：追加で現行案内と区別した旧資料12件（2026-12-04）

以下の文書は、**旧4人分担、未着手時点の開発計画、採用前の引継ぎ**を含むため、各冒頭に「履歴資料」の警告と現行資料への誘導を加えました。文書本文・既存ファイルパスは変更していません。

| 種類 | 履歴資料 | 現在見るべき資料 |
|---|---|---|
| 旧README・旧開発計画 | [README_HISTORY](README_HISTORY_20261121.md)、[DEVELOPMENT_OPERATIONS_PLAN](DEVELOPMENT_OPERATIONS_PLAN_V1.md)、[PREDEVELOPMENT_PLAN](PREDEVELOPMENT_PLAN.md) | [現在の担当・7ステップ](../roles/README.md)・[現行仕様](README.md) |
| 旧4人分担・開発準備 | [PREDEV_FOUR_PERSON](PREDEV_FOUR_PERSON_AI_DEVELOPMENT_PLAN_20261117.md)、[PREIMPLEMENTATION_GITHUB_ISSUE_READY](PREIMPLEMENTATION_GITHUB_ISSUE_READY_PLAN.md)、[STEP12-02](STEP12_02_FOUR_MEMBER_OWNERSHIP_REVIEW_PLAN_20261119.md) | [現行の担当表](../roles/FILE_OWNERSHIP.md)・[Git操作ガイド](../POWERSHELL_GIT_GUIDE.md) |
| 旧引継ぎ・Issue案 | [WORK_PACKAGE](WORK_PACKAGE_DEPENDENCIES_AND_START_GUIDES_20261119.md)、[STEP21](STEP21_ISSUE_BREAKDOWN_AND_HANDOFF_ORDER_20261119.md)、[STEP16](STEP16_TEAM_ISSUE_DEPENDENCY_AND_ACCEPTANCE_PLAN_20261119.md) | [担当別最新Issue](../roles/README.md)・[現行の週別計画](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md) |
| 旧仕様確定前・レビュー | [STEP9-14](STEP9_14_FINAL_DESIGN_HANDOFF.md)、[TOYAMA handoff v0.2](TOYAMA_PARTICIPATE_ORGANIZE_IMPLEMENTATION_HANDOFF_V02_20261118.md)、[STEP10-08](STEP10_08_FOUR_PERSON_REVIEW_AND_DECISION_BACKLOG_20261118.md) | [正式ADR・APIの索引](README.md) |

**整理の進捗**：前回8件＋今回12件＝**合計20件の履歴資料**に個別の警告と後継資料案内を付けました。残る履歴資料の内容重複・現行資料からの参照・Issue/PRからのパス参照は一律に確定しておらず、**ファイル移動・削除が安全であるという判断はまだしていません。**

## 第3回：STEP6〜STEP8の旧案と正式決定の対応（2026-12-04）

**STEP6〜STEP8の資料は、採用前の選択肢・設計レビューを含む履歴です。** 当時の「未決」「A/B/C案」「現行」より、**正式ADRと現在の機能契約**を優先してください。

| 旧資料の範囲 | 現在参照する決定・契約 | 注意点 |
|---|---|---|
| `STEP6_03〜06` 入力・検証・人数・メモ | [ADR-005](ADR_005_CLEAR_INAPPLICABLE_FACILITY_INPUT.md)、[ADR-006](ADR_006_ALLOW_PAST_SCHEDULE.md)、[ADR-007](ADR_007_ATTENDEE_COUNT_WARNING.md)、[ADR-008](ADR_008_OPTIONAL_TEXT_LIMITS.md) | 旧文書の選択肢や未決表記は採用前 |
| `STEP6_07` と `STEP7_01〜05` 公式情報・更新 | [ADR-009](ADR_009_OFFICIAL_SOURCE_MONTHLY_RELEASE_REVIEWS.md)〜[ADR-013](ADR_013_MANUAL_REFRESH_ON_AUTO_VERSION_DETECTION.md) | 月末超過・静的カタログ・手動更新などの既決方針を優先 |
| `STEP7_06〜08` 旧タブ・ブラウザー | [ADR-014](ADR_014_MAJOR_DESKTOP_MOBILE_BROWSER_SUPPORT.md)、[保存状態遷移](STEP26_SAVE_EDIT_RECHECK_STATE_TRANSITIONS_20261119.md) | テスト計画はテスト実行結果ではない |
| `STEP7_09〜18` JSONバックアップ | [ADR-015](ADR_015_JSON_BACKUP_EXPORT_IMPORT.md)〜[ADR-022](ADR_022_BACKUP_KNOWN_VERSION_COMPATIBILITY.md)、[ADR-029](ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md) | 仮のformatIdや型、未決の版番号は採用しない |
| `STEP7_19〜21` 日時・バイト上限 | [ADR-023](ADR_023_BACKUP_TIMESTAMP_STRICT_WITH_FUTURE_WARNING.md)〜[ADR-025](ADR_025_LEGACY_OVERSIZED_RECORD_READ_ONLY_UNTIL_FIXED.md) | 旧比較表でなく正式決定を優先 |
| `STEP8_01〜08` 進捗・優先順位・理由 | [ADR-026](ADR_026_U03_PROGRESS_CAS_INDEPENDENT_OF_INVALID_INPUT.md)〜[ADR-028](ADR_028_LIMITED_P2_PRIORITY_BY_EXISTING_INPUTS.md)、[ADR-003](ADR_003_PRIORITY_RULES_ADOPTED.md) | P08の施設条件によるP1自動昇格は禁止 |
| `STEP8_11〜22` UI/JSON/技術統合・受入 | [ADR-029](ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md)〜[ADR-032](ADR_032_TECHNICAL_V1_DATA_RECHECK_EQUIPMENT_AND_API_ADOPTED.md)、[画面契約](STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md)、[受入契約](STEP27_TEAM_TASK_ACCEPTANCE_AND_RELEASE_GATES_20261119.md) | 草案の後継契約にない実装詳細を自動採用しない |

今回、既存の決定後注記が足りなかった**13資料**（STEP7の技術草案4件とSTEP8の検討・画面・受入9件）に冒頭警告と正本へのリンクを追加しました。これで以前の20件と合わせて**計33件**に個別の現行案内を整備しています。注記済み資料が33件であり、残る101件が無確認・不要・削除可能という意味ではありません。

## 第4回：アンケートQ1〜Q13の決定過程（2026-12-04）

アンケートの「Qn採用・Q(n+1)検討」形式の**12ファイル**には、**採用済みQnの決定記録**と、**その時点では未決だった次の設問Q(n+1)の比較案**が混在します。次の設問もその後決定されているため、各ファイルの冒頭に整理注記を追加しました。

| 資料群 | 役割 | 今、フォームを作るときに参照する正本 |
|---|---|---|
| `STEP2_SURVEY_Q1_ADOPTED_Q2_OPTIONS`〜`STEP2_SURVEY_Q12_ADOPTED_Q13_OPTIONS`（12件） | 決定の経緯。**前半のQn採用記録は残す／後半のQ(n+1)案は当時の選択肢** | **[Q1〜Q13統合版・分岐・配布前チェック](STEP2_GOOGLE_FORM_FINAL_STRUCTURE_AND_BRANCHING_20261121.md)** |
| [Q13正式採用記録](STEP2_SURVEY_Q13_ADOPTED_20261121.md) | 最後の設問の採用根拠 | 同じ統合版（この正式採用記録は削除対象ではない） |
| [アンケート対象の決定](STEP2_SURVEY_TARGET_B_ADOPTED_20261121.md)、[Googleフォーム方式決定](STEP2_GOOGLE_FORMS_SURVEY_METHOD_DECISION_20261121.md) | 対象と方法の採用経緯 | 各決定記録と統合版を参照 |

**未完了の区別**：質問・分岐は文書上で設計されていますが、Googleフォームの作成、分岐の実機確認、回答募集・回収をこの整理で実施したわけではありません。最新の実施状況は担当Issueや実際のフォームで確認します。

**整理済み件数**：前回まで33件の履歴資料に個別の現行参照案内を追加。今回、履歴分類の12件を追加して**計45件**。残る89件は「不要」や「削除可能」の意味ではありません。

## 第5回：旧仕様と判断根拠を区別する個別監査（2026-12-04）

今回、履歴134件のうち**次の20件の冒頭・内容**を個別に確認しました。「保持」は最新の指示としての採用ではなく、設計根拠を消さないという意味です。完全一致ファイルの不在は内容の重複がない証拠ではありません。

| 資料 | 監査判定 | 理由と次の対応 |
|---|---|---|
| [DECISION_RULES](DECISION_RULES.md) | **旧案：現行として使用禁止** | 障壁→最初の一歩中心の旧モデル。[ADR-003/027/028](README.md)と[ADR-030](ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)優先。冒頭警告追加 |
| [ARCHITECTURE_DATA_V1_PROPOSAL](ARCHITECTURE_DATA_V1_PROPOSAL.md) | **旧案：現行として使用禁止** | 旧4画面・旧フォルダ案。[担当表](../roles/FILE_OWNERSHIP.md)とADR-032優先。冒頭警告追加 |
| [REQUIREMENTS_V1_DRAFT](REQUIREMENTS_V1_DRAFT.md) | **旧案：現行として使用禁止** | 参加機能追加前の要件草案。[ADR-030](ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)優先。冒頭警告追加 |
| [DESIGN_REVIEW_AND_DECISIONS](DESIGN_REVIEW_AND_DECISIONS.md) | **旧案：現行として使用禁止** | 旧相談文中心UXの設計判断。[現行画面契約](STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md)優先。冒頭警告追加 |
| [DESIGN_DELIVERABLES_ROADMAP](DESIGN_DELIVERABLES_ROADMAP.md) | **旧案：現行として使用禁止** | 技術・実装の旧状況。[現行開発入口](../roles/README.md)優先。冒頭警告追加 |
| [PREIMPLEMENTATION_UI_SERVICES_AND_ERROR_CONTRACT](PREIMPLEMENTATION_UI_SERVICES_AND_ERROR_CONTRACT.md) | **旧案：現行として使用禁止** | 旧4画面API案。[現行画面/エラー](STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md)・ADR-032優先。冒頭警告追加 |
| [DECISION_AND_AI_LOG](DECISION_AND_AI_LOG.md) | **判断履歴として保持** | 初期のターゲット変更・AI利用判断の記録。採否の証拠を失わない |
| [FINAL_SOURCE_OF_TRUTH_AND_LEGACY_CONFLICT_AUDIT](FINAL_SOURCE_OF_TRUTH_AND_LEGACY_CONFLICT_AUDIT_20261119.md) | **矛盾監査として保持** | 子チェック・JSON・識別子の旧仕様との衝突根拠。現行ADRを上書きしない |
| [STATIC_VALIDATION_AUDIT_AND_GAP_REGISTER](STATIC_VALIDATION_AUDIT_AND_GAP_REGISTER_20261119.md) | **監査証拠として保持** | 実行試験ではないことを記録している。未実施テストを合格扱いしない |
| [PREDEV_MULTI_FACILITY_COMPARISON](PREDEV_MULTI_FACILITY_COMPARISON_20261117.md) | **一次資料比較の履歴として保持** | 4施設の机上比較。個別施設の利用承認・最新確認を保証しない |
| [PERSONAS_AND_PARTICIPATION_TO_ORGANIZATION_JOURNEY](PERSONAS_AND_PARTICIPATION_TO_ORGANIZATION_JOURNEY_20261121.md) | **設計仮説として保持** | 参加→主催のユーザー像は実利用者の需要検証ではない |
| [PREIMPLEMENTATION_FIXED_ACCEPTANCE_VECTORS](PREIMPLEMENTATION_FIXED_ACCEPTANCE_VECTORS_20261118.md) | **試験期待値の履歴として保持** | 全件`not_run`の固定ケース。後継[正式受入契約](STEP27_TEAM_TASK_ACCEPTANCE_AND_RELEASE_GATES_20261119.md)と照合前に削除しない |
| [PREIMPLEMENTATION_INPUT_AND_ID_AUDIT](PREIMPLEMENTATION_INPUT_AND_ID_AUDIT_20261118.md) | **契約策定経緯として保持** | JSON ID・日時・子ID検討。後続ADR-029/031/032が正本 |
| [PREIMPLEMENTATION_SHARED_DATA_CONTRACT_REVIEW](PREIMPLEMENTATION_SHARED_DATA_CONTRACT_REVIEW.md) | **契約策定経緯として保持** | `checkedItemIds`等の旧設計を含む。ADR-031の採用記録と突合が必要 |
| [PREIMPLEMENTATION_TECHNICAL_FREEZE_CANDIDATES](PREIMPLEMENTATION_TECHNICAL_FREEZE_CANDIDATES_20261118.md) | **契約策定経緯として保持** | 技術値の候補を記録。採用済みADR-032の値だけを実装する |
| [ACTION_CHECKLIST_OWNER_DELIVERABLES](ACTION_CHECKLIST_OWNER_DELIVERABLES_20261119.md) | **旧運用の履歴として保持** | 運用タスクと日程は固定のスナップショット。現在は[担当Issue](../roles/README.md)優先 |
| [HUMAN_ONLY_ACTIONS_AND_FINAL_GATE](HUMAN_ONLY_ACTIONS_AND_FINAL_GATE_20261119.md) | **旧運用の履歴として保持** | 未割当・未承認時代の残件。現在の作業進捗の根拠にしない |
| [OFFICIAL_SOURCES_REVIEW_CADENCE_PROPOSAL](OFFICIAL_SOURCES_REVIEW_CADENCE_PROPOSAL.md) | **採用前比較として保持** | [ADR-009](ADR_009_OFFICIAL_SOURCE_MONTHLY_RELEASE_REVIEWS.md)と後続の期限・更新ADRが正本 |
| [ONLINE_SCOPE_OPTIONS_V1](ONLINE_SCOPE_OPTIONS_V1.md) | **採用前比較として保持** | [ADR-002](ADR_002_NO_PHYSICAL_VENUE_SCOPE.md)の採否を説明する履歴 |
| [PREDEV_NON_SURVEY_ACTIONS](PREDEV_NON_SURVEY_ACTIONS_20261117.md) | **採用前比較として保持** | 旧3〜4人体制・JSON・施設比較の変更経緯。現在の担当と混同しない |

**安全な物理整理の判断**：この20件について、現時点で**無条件の削除可と確定したファイルは0件**。上記6件には現行仕様との衝突を防ぐ警告を追加しました。残り14件は固有の経緯や証拠が含まれるため、リンクやIssue/PR参照の検査を経ずに移動・削除しません。

**個別の現行誘導追加件数**：従来45件＋今回6件＝**51件**。これは履歴134件中51件が「安全に削除可能」という意味ではありません。

## 第6回：STEP10〜23の設計ハンドオフ14件を個別監査（2026-12-04）

本文と冒頭を確認し、**旧ゲート5件には追加警告**を付け、**9件は設計・検証根拠として保持**と判断しました。後継の規範は[正式仕様索引](README.md)と[担当別ガイド](../roles/README.md)です。現行の規範として使う場合はADR-029〜032および最新の画面・API・JSON Schemaを優先します。

| 資料 | 個別判断 | 理由と後継先 |
|---|---|---|
| [STEP10_02_CROSS_MODULE_CONTRACT_REVIEW_20261118](STEP10_02_CROSS_MODULE_CONTRACT_REVIEW_20261118.md) | **技術審査の経緯として保持** | 参加カタログ・主催EventRecordの分離。厳密な型はADR-032優先 |
| [STEP10_03_PREIMPLEMENTATION_GATE_AND_REVIEW_ORDER_20261118](STEP10_03_PREIMPLEMENTATION_GATE_AND_REVIEW_ORDER_20261118.md) | **旧運用：現行指示として使用禁止** | PR未作成時代の記録。冒頭警告追加 |
| [STEP10_04_TASK_IDS_AND_REASON_AUDIT_20261118](STEP10_04_TASK_IDS_AND_REASON_AUDIT_20261118.md) | **旧技術：子チェック不採用** | 子チェックID案を含む。ADR-031優先。冒頭警告追加 |
| [STEP10_05_PARTICIPATION_FRESHNESS_AND_EDITORIAL_WORKFLOW_20261118](STEP10_05_PARTICIPATION_FRESHNESS_AND_EDITORIAL_WORKFLOW_20261118.md) | **運用設計根拠として保持** | 募集表示の鮮度に関する設計。現在の掲載審査を優先 |
| [STEP10_06_PROPOSED_CHILD_IDS_RECHECK_CODES_AND_EQUIPMENT_20261118](STEP10_06_PROPOSED_CHILD_IDS_RECHECK_CODES_AND_EQUIPMENT_20261118.md) | **不採用案の証拠として保持** | 子チェック24件は不採用。既存警告あり、ADR-031/032優先 |
| [STEP10_09_PARENT_ONLY_SAVE_BACKUP_UI_IMPACT_20261118](STEP10_09_PARENT_ONLY_SAVE_BACKUP_UI_IMPACT_20261118.md) | **ADR-031変更経緯として保持** | 親タスクのみへの変更とJSON/U03影響の履歴 |
| [STEP11_01_PARENT_ONLY_EVENT_RECORD_BACKUP_CONTRACT_20261118](STEP11_01_PARENT_ONLY_EVENT_RECORD_BACKUP_CONTRACT_20261118.md) | **Schema策定根拠として保持** | 未採用required/optional表を含む。contracts/backup-v1.schema.json優先 |
| [STEP11_02_PARENT_RECHECK_CODE_AND_TRANSITION_CONTRACT_20261118](STEP11_02_PARENT_RECHECK_CODE_AND_TRANSITION_CONTRACT_20261118.md) | **コード選定の経緯として保持** | 再確認理由コード候補。採用値はADR-032を優先 |
| [STEP11_03_PARTICIPATION_PUBLISHING_AND_NEXT_ACTION_CONTRACT_20261118](STEP11_03_PARTICIPATION_PUBLISHING_AND_NEXT_ACTION_CONTRACT_20261118.md) | **公開審査ルールの根拠として保持** | 表示候補と募集確定を区別。現在の掲載審査と出典を優先 |
| [STEP11_04_FINAL_PREIMPLEMENTATION_GATE_20261118](STEP11_04_FINAL_PREIMPLEMENTATION_GATE_20261118.md) | **旧運用：現行指示として使用禁止** | 11/18時点の最終ゲート。冒頭警告追加 |
| [STEP12_01_FINAL_TECHNICAL_REVIEW_DEFAULTS_20261119](STEP12_01_FINAL_TECHNICAL_REVIEW_DEFAULTS_20261119.md) | **旧技術：現行指示として使用禁止** | 当時の未決値はADR-032採用済み。冒頭警告追加 |
| [STEP17_PREIMPLEMENTATION_REVIEW_AND_DECISION_REGISTER_20261119](STEP17_PREIMPLEMENTATION_REVIEW_AND_DECISION_REGISTER_20261119.md) | **横断監査の証拠として保持** | 机上の照合であり実行試験の合格ではない |
| [STEP18_EVENT_RECORD_V1_SCHEMA_DECISION_PACKAGE_20261119](STEP18_EVENT_RECORD_V1_SCHEMA_DECISION_PACKAGE_20261119.md) | **旧技術：現行指示として使用禁止** | 採用前の型候補。現在のJSON Schema優先。冒頭警告追加 |
| [STEP23_READINESS_GATE_AND_OPEN_DECISIONS_20261119](STEP23_READINESS_GATE_AND_OPEN_DECISIONS_20261119.md) | **当時の監査記録として保持** | ADR-032・Schema作成前の残件。既存の後続更新注記あり |

**削除・移動可と確定したものは0件**。Issue/PRに記載されたパスや個々の設計判断の根拠を失わないため、物理的な変更はしていません。個別の現行参照案内は既存51件＋今回5件＝**56件**です。

## 第7回：初期STEP1〜6の資料14件を個別監査（2026-12-04）

初期のターゲット・中心価値・画面・検証・応募計画の14件を確認しました。**6件は旧案のまま実装すると現行ADRと衝突するため、冒頭に警告と後継資料へのリンクを追加**しました。**8件は決定・比較の経緯として保持**し、本文の検討結果は現在の仕様を上書きしません。

| 資料 | 扱い | 理由 |
|---|---|---|
| [STEP1_E_REGIONAL_INFO_OWNER_DECISION_20261121](STEP1_E_REGIONAL_INFO_OWNER_DECISION_20261121.md) | **正式なE地域情報責任の決定として保持** | 掲載候補は別人レビュー必須。文書内の当時のIssue割当は最新状態を確認 |
| [STEP1_PROBLEM_TARGET](STEP1_PROBLEM_TARGET.md) | **課題・ターゲットの最初の決定として保持** | 中心価値の原点。参加側追加はADR-030 |
| [STEP2_VALUE_DIFFERENTIATION](STEP2_VALUE_DIFFERENTIATION.md) | **中心価値の決定として保持** | 準備全体像と優先順位。実際の需要実証ではない |
| [STEP3_MVP_BOUNDARY](STEP3_MVP_BOUNDARY.md) | **旧MVP境界：現行仕様として使用禁止** | 当時の検討中の範囲。ADR-030へ誘導済み |
| [STEP4_11_MVP_REQUIREMENTS_DRAFT](STEP4_11_MVP_REQUIREMENTS_DRAFT.md) | **旧要件草案：現行仕様として使用禁止** | 技術未決時代の資料。ADR-001/015/030へ誘導済み |
| [STEP4_12_MVP_REQUIREMENTS_V01](STEP4_12_MVP_REQUIREMENTS_V01.md) | **旧要件初版：現行仕様として使用禁止** | 当時JSONをMVP外としたがADR-015で採用。警告追加 |
| [STEP4_INPUT_OUTPUT_EVIDENCE](STEP4_INPUT_OUTPUT_EVIDENCE.md) | **優先度設計の経緯として保持** | 未承認の詳細判定を含む。ADR-003/027/028優先 |
| [STEP4_RULE_REVIEW_V12](STEP4_RULE_REVIEW_V12.md) | **判定仕様レビューとして保持** | P01〜P12の古い候補。ADR-003/027/028が正式 |
| [STEP5_05_UI_DECISIONS](STEP5_05_UI_DECISIONS.md) | **UI細則の比較・経緯として保持** | 複数タスク開閉など未承認の提案。現行画面契約を優先 |
| [STEP5_SCREEN_DESIGN_V01](STEP5_SCREEN_DESIGN_V01.md) | **旧画面設計：現行仕様として使用禁止** | 参加側追加前の画面正本。現行7画面のSTEP14へ誘導済み |
| [STEP5_USER_EXPERIENCE](STEP5_USER_EXPERIENCE.md) | **旧UXの不採用経緯として保持** | 既存の注意で旧画面と明記済み |
| [STEP6_01_PROGRESS_RECHECK_SPEC](STEP6_01_PROGRESS_RECHECK_SPEC.md) | **進捗・再確認の設計経緯として保持** | 子チェック案が混ざる。親のみADR-031優先 |
| [STEP6_02_VALIDATION_CONTRACT](STEP6_02_VALIDATION_CONTRACT.md) | **旧検証契約：現行仕様として使用禁止** | scheduleとinput.dateの混同に注意。ADR-029/032を優先 |
| [STEP6_CONTEST_READINESS](STEP6_CONTEST_READINESS.md) | **旧応募・デモ構想：現行仕様として使用禁止** | 旧相談文中心。最新の参加・主催設計へ誘導済み |

**個別案内の累計**：これまでの56件＋今回6件＝**62件**。この14件について、Issue/PR参照先と固有の意思決定根拠を安全に置換できると確認された削除対象は**0件**です。ファイルは移動せず、元のURLを保ちます。

## 第8回：旧構想・検証・一次根拠15件の個別監査（2026-12-04）

**歴史資料15件の本文冒頭と判断の位置付けを確認**し、最新仕様として誤使用する危険の高い5件に冒頭警告を追加しました。過去の技術比較、公式資料の当時の確認、受入シナリオなどの**固有の根拠は保持**しています。

| 資料 | 監査判定 | 理由 |
|---|---|---|
| [DATA_DESIGN_V1](DATA_DESIGN_V1.md) | **旧データ型・移行の判断経緯として保持** | 現行ADR-031/032とJSON Schemaが正本。既存注意あり |
| [TECH_SELECTION_V1_PROPOSAL](TECH_SELECTION_V1_PROPOSAL.md) | **採用前の技術比較として保持** | Cloudflare Pages案を含み、ADR-001でVercel採用。既存注意あり |
| [TECH_STACK_COMPARISON_VERCEL](TECH_STACK_COMPARISON_VERCEL.md) | **技術選定の根拠として保持** | ADR-001の採用経緯。既存注意あり |
| [TOYAMA_PARTICIPATE_ORGANIZE_MVP_PROPOSAL_20261118](TOYAMA_PARTICIPATE_ORGANIZE_MVP_PROPOSAL_20261118.md) | **旧参加＋主催MVP提案として保持・警告追加** | ADR-030の採用より前の候補。掲載数等は決定事項ではない |
| [VALUE_PROPOSITION_V31](VALUE_PROPOSITION_V31.md) | **旧中心価値案として保持・警告追加** | 障壁と相談文中心の旧案。現行の準備全体像・優先度とは異なる |
| [VALIDATION_PROTOCOL_V31](VALIDATION_PROTOCOL_V31.md) | **旧需要調査の設計として保持・警告追加** | 実行前の比較計画。現行Q1〜Q13と初主催者研究を優先 |
| [TABLETOP_SCENARIOS](TABLETOP_SCENARIOS.md) | **旧机上ケースとして保持・警告追加** | blocker入力と旧相談文の想定。コードテスト結果ではない |
| [STEP8_14_FIRST_ORGANIZER_USABILITY_RESEARCH_PLAN](STEP8_14_FIRST_ORGANIZER_USABILITY_RESEARCH_PLAN.md) | **初主催者の検証計画として保持** | ユーザー調査の実施記録ではない |
| [STEP8_16_USER_RESEARCH_SESSION_KIT](STEP8_16_USER_RESEARCH_SESSION_KIT.md) | **利用者検証実施用の質問票として保持** | 非誘導・同意・記録形式の根拠。実施済みではない |
| [STEP8_20_PRIORITY_DESK_WALKTHROUGH](STEP8_20_PRIORITY_DESK_WALKTHROUGH.md) | **優先順位の机上期待例として保持** | 実行テスト合格ではない。ADR-028参照 |
| [STEP8_21_OFFICIAL_PRIMARY_SOURCE_VERIFICATION](STEP8_21_OFFICIAL_PRIMARY_SOURCE_VERIFICATION.md) | **当時の一次出典確認として保持** | 2026年11月時点の資料。現時点の最新掲載保証ではない |
| [STEP8_17_OFFICIAL_SOURCE_APPLICABILITY_REVIEW](STEP8_17_OFFICIAL_SOURCE_APPLICABILITY_REVIEW.md) | **施設の適用範囲の監査根拠として保持** | 施設管理者の承認や個別許可を保証しない |
| [STEP8_13_OFFICIAL_SOURCE_PARTIAL_RECHECK_20261116](STEP8_13_OFFICIAL_SOURCE_PARTIAL_RECHECK_20261116.md) | **出典の再照合履歴として保持** | 当時の部分照合。本文に既存後続追記あり |
| [STEP8_15_READINESS_AND_EVIDENCE_GATES](STEP8_15_READINESS_AND_EVIDENCE_GATES.md) | **旧着手ゲートとして保持・警告追加** | 実装前・ADR-029/032前の情報で現況を表さない |
| [STEP8_19_ACCEPTANCE_CASES_AND_EVIDENCE_TEMPLATE](STEP8_19_ACCEPTANCE_CASES_AND_EVIDENCE_TEMPLATE.md) | **受入期待値・記録の雛形として保持** | 試験結果は未記録。後続STEP27と実際のテスト結果を優先 |

**今回の扱い**：15件のうち、5件に警告追加、残り10件は既存注記または内容の「歴史・未実証」の明記を維持。**削除可・移動可と確定した資料は0件**です。外部の公式資料は当時の確認結果であり、2026年12月現在の鮮度をこの監査で再検証したわけではありません。

**累計の個別旧資料案内：62件＋今回5件＝67件**。これは134件の意味的な重複解消率でも、削除可能数でもありません。

## 第9回：既存の「決定後追記」がある比較資料23件を監査（2026-12-04）

以下の**23資料はすでに冒頭で採用済みADRを指している**ため、重複する警告を追加せず、その注記を尊重して資料を保持しました。**これらは上の「追加の警告67件」に含めていません。** 複数の設計案を比較したという経緯があるため、元の本文を削除して「A案採用」とだけ書き直さない方針です。

| 範囲（代表資料） | 対応する決定 | 扱い |
|---|---|---|
| [STEP6_03 / 05〜07](STEP6_03_INACTIVE_FACILITY_DATA_OPTIONS.md) | ADR-005 / ADR-007〜009 | 施設値クリア、人数、任意メモ、公式情報の更新頻度。決定後注記あり |
| [STEP7_01 / 02 / 04 / 05 / 07](STEP7_01_STALE_OFFICIAL_INFO_POLICY_OPTIONS.md) | ADR-010〜014 | 出典の期限・月末・静的同梱・旧タブ再読込・対象ブラウザー。決定後注記あり |
| [STEP7_09 / 10 / 12 / 14〜21](STEP7_09_BACKUP_SCOPE_OPTIONS.md) | ADR-015〜025 | バックアップ採用、ID衝突・再取込・由来・容量・書出し・互換・日時・テキスト上限等。決定後注記あり |
| [STEP8_01 / 03 / 08](STEP8_01_CORE_VALUE_RULES_AND_LEGACY_PROGRESS_REVIEW.md) | ADR-026〜028 | 旧イベント進捗・施設P08の優先度・残るタスク優先度。決定後注記あり |

対象は**STEP6の4件（03/05/06/07）＋STEP7の16件（01/02/04/05/07/09/10/12/14/15/16/17/18/19/20/21）＋STEP8の3件（01/03/08）＝計23件**です。今回の23件は既存の決定後注記がある資料であり、個別警告67件と単純に合算して監査完了率とはしません。

**監査上の限界**：対応ADRが存在することと、Issue/PRからその資料が使われていないことは別です。現行仕様としては採用しませんが、設計経緯としてのパスは維持します。削除可と確定したファイルは0件です。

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

## Issue/PRからの実際の参照状況（2026-12-04）

[履歴134件のGitHub Issue/PR本文参照監査](ISSUE_PR_REFERENCE_AUDIT_20261204.md)では、**1件がOPEN Issue本文、43件がCLOSED IssueまたはPR本文から参照され、90件は今回の本文検索では未検出**でした。特に旧[WORK_PACKAGE](WORK_PACKAGE_DEPENDENCIES_AND_START_GUIDES_20261119.md)は現在OPENの#34〜#45で参照されており、**パスを変更しません**。

**追加監査結果**：正式決定・契約59件と、索引3件を除く現行入口・調査根拠45件も本文のファイル名一致で検査しました。Issue/PR本文と合わせて履歴134件中**87件に参照を検出し、47件は今回の直接言及検索では未検出**です。[対象47件の一覧と次の判定ゲート](ISSUE_PR_REFERENCE_AUDIT_20261204.md#参照調査の統合結果2026-12-04追加)を参照。**47件は削除候補として確定した件数ではありません。** 履歴相互のリンク、Issue/PRコメント・レビュー、外部資料、判断根拠の固有性は引き続き確認が必要です。通常の開発担当はこの監査ファイルを読む必要はありません。

## 過去資料134件どうしの参照監査（2026-12-04）

[履歴相互参照の全134件マトリクス](HISTORY_INTERNAL_LINK_AUDIT_20261204.md)を追加しました。上記調査で直接言及未検出だった47件のうち、**39件は別の履歴資料から名前が参照される**ことが分かりました。残り**8件には今回の直接言及を検出しませんでしたが、いずれも正式な決定過程**（アンケートQ1/Q2/Q4/Q5/Q6/Q8/Q11の採用記録、Eの地域情報担当の決定）を残しています。

- **削除・移動可能と確定したファイルは0件。** これらを無理に`archive/`へ移すより、従来URLを保ったまま現行仕様への導線を維持する方が安全です。
- 検索方法は本文に**完全なファイル名が存在するか**の照合であり、相対リンクの有無、意味的依存、全GitHubコメントや外部参照の不存在を保証しません。
- 開発者は履歴監査資料を読む必要はありません。[初心者向け担当ガイド](../roles/README.md)と[正式決定](README.md)を優先します。

## 削除・整理するときの方針

歴史資料を整理する際は、**現行のADR・型契約・検証fixture・出典台帳からの参照だけでなく、docsの他の資料やGitHub Issue・PRの参照も確認し、リンクを更新・検証してから削除を検討**します。資料名だけで不要と判断しません。削除されたファイルはGit履歴から復元可能です。

**古い資料はCodexに一括で読ませない**。担当Issue・現行ADRと矛盾する説明を見つけたら、Eへ相談してください。
