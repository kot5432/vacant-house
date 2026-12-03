# 履歴134資料｜GitHub Issue/PR本文の参照監査（2026-12-04）

> **削除判定ではなく、物理整理の前提を調べる静的スナップショットです。** 開発の入口は[担当別7ステップ](../roles/README.md)、現行仕様は[正式仕様一覧](README.md)。過去資料を現在の仕様として採用しません。

## 調査対象と方法

- GitHub `kot5432/vacant-house` のmainにある[履歴分類台帳](DOCUMENT_INVENTORY_20261204.md)の**134件**を対象とした。
- 2026-12-04にGitHub APIから**Issue 43件（OPEN 15件）**、**PR 49件（OPEN 2件）**を取得。GitHub APIの`issues`一覧にはPRも含まれるため、`pull_request`を含むレコードはIssue数から除外し、PR一覧と二重集計していない。
- 各履歴ファイル名（例：`WORK_PACKAGE_DEPENDENCIES_AND_START_GUIDES_20261119.md`）を**Issue・PRの本文（body）文字列**と照合。**ファイル名への言及**の有無を数え、GitHubの検索エンジンによる厳密なリンク解釈、見出しアンカー解決、URLの有効性検証ではない。
- この監査は**Issue/PRの本文のみ**を網羅する。コメント・reviewスレッド・PR差分・Git履歴・外部資料・docs同士の参照はこの全件集計の対象外。OPEN Issue 15件のコメントは別途取得して一部の候補ファイル名を点検したが、全134件についてコメント内検索を完了したという意味ではない。

## 結果

| 判定 | 履歴ファイル数 | 解釈 |
|---|---:|---|
| OPEN Issueの本文からファイル名が参照される | **1** | 開発中の作業と直接関係するため**現行パス維持が必須** |
| OPEN Issueを含まないが、CLOSED IssueまたはPR本文で言及される | **43** | 過去の根拠リンクを残す。削除は個別の代替・リンク確認後に判断 |
| 取得したIssue/PRの本文にファイル名が登場しない | **90** | **削除可能ではない。** docs内リンクやIssue/PRコメントなどの参照が未検証 |
| 合計 | **134** | **移動・削除は未承認／未実施** |

### 現行OPEN Issueから参照される旧資料（最優先保護）

**[WORK_PACKAGE_DEPENDENCIES_AND_START_GUIDES_20261119.md](WORK_PACKAGE_DEPENDENCIES_AND_START_GUIDES_20261119.md)** は、**OPEN Issue #34〜#45の12件すべて**の本文にファイル名が残っています。経緯の資料としては有用ですが、当時の着手状況・期限は古いため、まず冒頭の注意書きから[最新担当ガイド](../roles/README.md)と[現行の担当範囲](../roles/FILE_OWNERSHIP.md)へ進むこと。**この文書は移動・削除しない。**

## 134件のIssue/PR本文参照マトリクス

各ファイルの「—」は、**今回取得した本文にファイル名の一致がない**ことのみを示します。リンクが存在しないことや、資料が不要という意味ではありません。

| 履歴ファイル | OPEN Issue本文 | CLOSED Issue本文 | PR本文 |
|---|---|---|---|
| [`ACTION_CHECKLIST_OWNER_DELIVERABLES_20261119.md`](ACTION_CHECKLIST_OWNER_DELIVERABLES_20261119.md) | — | — | [#33](https://github.com/kot5432/vacant-house/pull/33) |
| [`ARCHITECTURE_DATA_V1_PROPOSAL.md`](ARCHITECTURE_DATA_V1_PROPOSAL.md) | — | — | [#88](https://github.com/kot5432/vacant-house/pull/88) |
| [`ARCHITECTURE_V1.md`](ARCHITECTURE_V1.md) | — | — | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`DATA_DESIGN_V1.md`](DATA_DESIGN_V1.md) | — | — | — |
| [`DECISION_AND_AI_LOG.md`](DECISION_AND_AI_LOG.md) | — | — | — |
| [`DECISION_RULES.md`](DECISION_RULES.md) | — | — | [#88](https://github.com/kot5432/vacant-house/pull/88) |
| [`DESIGN_DELIVERABLES_ROADMAP.md`](DESIGN_DELIVERABLES_ROADMAP.md) | — | — | [#88](https://github.com/kot5432/vacant-house/pull/88) |
| [`DESIGN_REVIEW_AND_DECISIONS.md`](DESIGN_REVIEW_AND_DECISIONS.md) | — | — | [#88](https://github.com/kot5432/vacant-house/pull/88) |
| [`DEVELOPMENT_OPERATIONS_PLAN_V1.md`](DEVELOPMENT_OPERATIONS_PLAN_V1.md) | — | — | — |
| [`FEATURE_MODULES_AND_GITHUB_ISSUES_PLAN.md`](FEATURE_MODULES_AND_GITHUB_ISSUES_PLAN.md) | — | [#13](https://github.com/kot5432/vacant-house/issues/13)、[#12](https://github.com/kot5432/vacant-house/issues/12)、[#11](https://github.com/kot5432/vacant-house/issues/11)、[#10](https://github.com/kot5432/vacant-house/issues/10)、[#9](https://github.com/kot5432/vacant-house/issues/9)、[#8](https://github.com/kot5432/vacant-house/issues/8)、[#7](https://github.com/kot5432/vacant-house/issues/7)、[#6](https://github.com/kot5432/vacant-house/issues/6)、[#4](https://github.com/kot5432/vacant-house/issues/4) | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`FINAL_SOURCE_OF_TRUTH_AND_LEGACY_CONFLICT_AUDIT_20261119.md`](FINAL_SOURCE_OF_TRUTH_AND_LEGACY_CONFLICT_AUDIT_20261119.md) | — | — | — |
| [`FOUR_PERSON_AI_TEAM_OPERATING_GUIDE_20261118.md`](FOUR_PERSON_AI_TEAM_OPERATING_GUIDE_20261118.md) | — | [#4](https://github.com/kot5432/vacant-house/issues/4) | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`GITHUB_EXECUTION_BOARD_20261118.md`](GITHUB_EXECUTION_BOARD_20261118.md) | — | — | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`HUMAN_ONLY_ACTIONS_AND_FINAL_GATE_20261119.md`](HUMAN_ONLY_ACTIONS_AND_FINAL_GATE_20261119.md) | — | [#27](https://github.com/kot5432/vacant-house/issues/27) | — |
| [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md) | — | — | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`OFFICIAL_SOURCES_REVIEW_CADENCE_PROPOSAL.md`](OFFICIAL_SOURCES_REVIEW_CADENCE_PROPOSAL.md) | — | — | — |
| [`ONLINE_SCOPE_OPTIONS_V1.md`](ONLINE_SCOPE_OPTIONS_V1.md) | — | — | — |
| [`PERSONAS_AND_PARTICIPATION_TO_ORGANIZATION_JOURNEY_20261121.md`](PERSONAS_AND_PARTICIPATION_TO_ORGANIZATION_JOURNEY_20261121.md) | — | — | — |
| [`PREDEVELOPMENT_PLAN.md`](PREDEVELOPMENT_PLAN.md) | — | — | — |
| [`PREDEV_FOUR_PERSON_AI_DEVELOPMENT_PLAN_20261117.md`](PREDEV_FOUR_PERSON_AI_DEVELOPMENT_PLAN_20261117.md) | — | — | — |
| [`PREDEV_MULTI_FACILITY_COMPARISON_20261117.md`](PREDEV_MULTI_FACILITY_COMPARISON_20261117.md) | — | [#5](https://github.com/kot5432/vacant-house/issues/5) | — |
| [`PREDEV_NON_SURVEY_ACTIONS_20261117.md`](PREDEV_NON_SURVEY_ACTIONS_20261117.md) | — | — | — |
| [`PREIMPLEMENTATION_FIXED_ACCEPTANCE_VECTORS_20261118.md`](PREIMPLEMENTATION_FIXED_ACCEPTANCE_VECTORS_20261118.md) | — | [#3](https://github.com/kot5432/vacant-house/issues/3) | — |
| [`PREIMPLEMENTATION_GITHUB_ISSUE_READY_PLAN.md`](PREIMPLEMENTATION_GITHUB_ISSUE_READY_PLAN.md) | — | [#13](https://github.com/kot5432/vacant-house/issues/13)、[#12](https://github.com/kot5432/vacant-house/issues/12)、[#11](https://github.com/kot5432/vacant-house/issues/11)、[#10](https://github.com/kot5432/vacant-house/issues/10)、[#9](https://github.com/kot5432/vacant-house/issues/9)、[#8](https://github.com/kot5432/vacant-house/issues/8)、[#7](https://github.com/kot5432/vacant-house/issues/7)、[#6](https://github.com/kot5432/vacant-house/issues/6)、[#4](https://github.com/kot5432/vacant-house/issues/4) | — |
| [`PREIMPLEMENTATION_INPUT_AND_ID_AUDIT_20261118.md`](PREIMPLEMENTATION_INPUT_AND_ID_AUDIT_20261118.md) | — | [#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`PREIMPLEMENTATION_SHARED_DATA_CONTRACT_REVIEW.md`](PREIMPLEMENTATION_SHARED_DATA_CONTRACT_REVIEW.md) | — | — | — |
| [`PREIMPLEMENTATION_TECHNICAL_FREEZE_CANDIDATES_20261118.md`](PREIMPLEMENTATION_TECHNICAL_FREEZE_CANDIDATES_20261118.md) | — | [#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`PREIMPLEMENTATION_UI_SERVICES_AND_ERROR_CONTRACT.md`](PREIMPLEMENTATION_UI_SERVICES_AND_ERROR_CONTRACT.md) | — | [#17](https://github.com/kot5432/vacant-house/issues/17)、[#16](https://github.com/kot5432/vacant-house/issues/16)、[#15](https://github.com/kot5432/vacant-house/issues/15)、[#14](https://github.com/kot5432/vacant-house/issues/14)、[#2](https://github.com/kot5432/vacant-house/issues/2) | [#88](https://github.com/kot5432/vacant-house/pull/88) |
| [`PRODUCT_SPEC.md`](PRODUCT_SPEC.md) | — | — | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`README_HISTORY_20261121.md`](README_HISTORY_20261121.md) | — | — | — |
| [`REQUIREMENTS_V1_DRAFT.md`](REQUIREMENTS_V1_DRAFT.md) | — | — | [#88](https://github.com/kot5432/vacant-house/pull/88) |
| [`STATIC_VALIDATION_AUDIT_AND_GAP_REGISTER_20261119.md`](STATIC_VALIDATION_AUDIT_AND_GAP_REGISTER_20261119.md) | — | — | [#46](https://github.com/kot5432/vacant-house/pull/46) |
| [`STEP10_02_CROSS_MODULE_CONTRACT_REVIEW_20261118.md`](STEP10_02_CROSS_MODULE_CONTRACT_REVIEW_20261118.md) | — | [#16](https://github.com/kot5432/vacant-house/issues/16)、[#14](https://github.com/kot5432/vacant-house/issues/14)、[#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`STEP10_03_PREIMPLEMENTATION_GATE_AND_REVIEW_ORDER_20261118.md`](STEP10_03_PREIMPLEMENTATION_GATE_AND_REVIEW_ORDER_20261118.md) | — | [#17](https://github.com/kot5432/vacant-house/issues/17)、[#15](https://github.com/kot5432/vacant-house/issues/15) | — |
| [`STEP10_04_TASK_IDS_AND_REASON_AUDIT_20261118.md`](STEP10_04_TASK_IDS_AND_REASON_AUDIT_20261118.md) | — | [#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`STEP10_05_PARTICIPATION_FRESHNESS_AND_EDITORIAL_WORKFLOW_20261118.md`](STEP10_05_PARTICIPATION_FRESHNESS_AND_EDITORIAL_WORKFLOW_20261118.md) | — | [#17](https://github.com/kot5432/vacant-house/issues/17)、[#14](https://github.com/kot5432/vacant-house/issues/14) | — |
| [`STEP10_06_PROPOSED_CHILD_IDS_RECHECK_CODES_AND_EQUIPMENT_20261118.md`](STEP10_06_PROPOSED_CHILD_IDS_RECHECK_CODES_AND_EQUIPMENT_20261118.md) | — | [#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`STEP10_08_FOUR_PERSON_REVIEW_AND_DECISION_BACKLOG_20261118.md`](STEP10_08_FOUR_PERSON_REVIEW_AND_DECISION_BACKLOG_20261118.md) | — | [#17](https://github.com/kot5432/vacant-house/issues/17)、[#4](https://github.com/kot5432/vacant-house/issues/4) | — |
| [`STEP10_09_PARENT_ONLY_SAVE_BACKUP_UI_IMPACT_20261118.md`](STEP10_09_PARENT_ONLY_SAVE_BACKUP_UI_IMPACT_20261118.md) | — | [#16](https://github.com/kot5432/vacant-house/issues/16)、[#12](https://github.com/kot5432/vacant-house/issues/12)、[#10](https://github.com/kot5432/vacant-house/issues/10)、[#8](https://github.com/kot5432/vacant-house/issues/8)、[#3](https://github.com/kot5432/vacant-house/issues/3)、[#2](https://github.com/kot5432/vacant-house/issues/2)、[#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`STEP11_01_PARENT_ONLY_EVENT_RECORD_BACKUP_CONTRACT_20261118.md`](STEP11_01_PARENT_ONLY_EVENT_RECORD_BACKUP_CONTRACT_20261118.md) | — | [#16](https://github.com/kot5432/vacant-house/issues/16)、[#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`STEP11_02_PARENT_RECHECK_CODE_AND_TRANSITION_CONTRACT_20261118.md`](STEP11_02_PARENT_RECHECK_CODE_AND_TRANSITION_CONTRACT_20261118.md) | — | [#2](https://github.com/kot5432/vacant-house/issues/2) | — |
| [`STEP11_03_PARTICIPATION_PUBLISHING_AND_NEXT_ACTION_CONTRACT_20261118.md`](STEP11_03_PARTICIPATION_PUBLISHING_AND_NEXT_ACTION_CONTRACT_20261118.md) | — | [#17](https://github.com/kot5432/vacant-house/issues/17)、[#15](https://github.com/kot5432/vacant-house/issues/15)、[#14](https://github.com/kot5432/vacant-house/issues/14) | — |
| [`STEP11_04_FINAL_PREIMPLEMENTATION_GATE_20261118.md`](STEP11_04_FINAL_PREIMPLEMENTATION_GATE_20261118.md) | — | [#4](https://github.com/kot5432/vacant-house/issues/4)、[#3](https://github.com/kot5432/vacant-house/issues/3) | — |
| [`STEP12_01_FINAL_TECHNICAL_REVIEW_DEFAULTS_20261119.md`](STEP12_01_FINAL_TECHNICAL_REVIEW_DEFAULTS_20261119.md) | — | [#16](https://github.com/kot5432/vacant-house/issues/16)、[#14](https://github.com/kot5432/vacant-house/issues/14)、[#1](https://github.com/kot5432/vacant-house/issues/1) | — |
| [`STEP12_02_FOUR_MEMBER_OWNERSHIP_REVIEW_PLAN_20261119.md`](STEP12_02_FOUR_MEMBER_OWNERSHIP_REVIEW_PLAN_20261119.md) | — | [#17](https://github.com/kot5432/vacant-house/issues/17)、[#15](https://github.com/kot5432/vacant-house/issues/15)、[#4](https://github.com/kot5432/vacant-house/issues/4)、[#2](https://github.com/kot5432/vacant-house/issues/2) | — |
| [`STEP16_TEAM_ISSUE_DEPENDENCY_AND_ACCEPTANCE_PLAN_20261119.md`](STEP16_TEAM_ISSUE_DEPENDENCY_AND_ACCEPTANCE_PLAN_20261119.md) | — | — | — |
| [`STEP17_PREIMPLEMENTATION_REVIEW_AND_DECISION_REGISTER_20261119.md`](STEP17_PREIMPLEMENTATION_REVIEW_AND_DECISION_REGISTER_20261119.md) | — | — | — |
| [`STEP18_EVENT_RECORD_V1_SCHEMA_DECISION_PACKAGE_20261119.md`](STEP18_EVENT_RECORD_V1_SCHEMA_DECISION_PACKAGE_20261119.md) | — | — | — |
| [`STEP1_E_REGIONAL_INFO_OWNER_DECISION_20261121.md`](STEP1_E_REGIONAL_INFO_OWNER_DECISION_20261121.md) | — | — | — |
| [`STEP1_PROBLEM_TARGET.md`](STEP1_PROBLEM_TARGET.md) | — | — | — |
| [`STEP21_ISSUE_BREAKDOWN_AND_HANDOFF_ORDER_20261119.md`](STEP21_ISSUE_BREAKDOWN_AND_HANDOFF_ORDER_20261119.md) | — | — | — |
| [`STEP23_READINESS_GATE_AND_OPEN_DECISIONS_20261119.md`](STEP23_READINESS_GATE_AND_OPEN_DECISIONS_20261119.md) | — | — | — |
| [`STEP2_SURVEY_Q10_ADOPTED_Q11_OPTIONS_20261121.md`](STEP2_SURVEY_Q10_ADOPTED_Q11_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q11_ADOPTED_Q12_OPTIONS_20261121.md`](STEP2_SURVEY_Q11_ADOPTED_Q12_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q12_ADOPTED_Q13_OPTIONS_20261121.md`](STEP2_SURVEY_Q12_ADOPTED_Q13_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q1_ADOPTED_Q2_OPTIONS_20261121.md`](STEP2_SURVEY_Q1_ADOPTED_Q2_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q2_ADOPTED_Q3_OPTIONS_20261121.md`](STEP2_SURVEY_Q2_ADOPTED_Q3_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q3_ADOPTED_Q4_OPTIONS_20261121.md`](STEP2_SURVEY_Q3_ADOPTED_Q4_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q4_ADOPTED_Q5_OPTIONS_20261121.md`](STEP2_SURVEY_Q4_ADOPTED_Q5_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q5_ADOPTED_Q6_OPTIONS_20261121.md`](STEP2_SURVEY_Q5_ADOPTED_Q6_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q6_ADOPTED_Q7_OPTIONS_20261121.md`](STEP2_SURVEY_Q6_ADOPTED_Q7_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q7_ADOPTED_Q8_OPTIONS_20261121.md`](STEP2_SURVEY_Q7_ADOPTED_Q8_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q8_ADOPTED_Q9_OPTIONS_20261121.md`](STEP2_SURVEY_Q8_ADOPTED_Q9_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_SURVEY_Q9_ADOPTED_Q10_OPTIONS_20261121.md`](STEP2_SURVEY_Q9_ADOPTED_Q10_OPTIONS_20261121.md) | — | — | — |
| [`STEP2_VALUE_DIFFERENTIATION.md`](STEP2_VALUE_DIFFERENTIATION.md) | — | — | — |
| [`STEP3_MVP_BOUNDARY.md`](STEP3_MVP_BOUNDARY.md) | — | — | [#90](https://github.com/kot5432/vacant-house/pull/90) |
| [`STEP4_11_MVP_REQUIREMENTS_DRAFT.md`](STEP4_11_MVP_REQUIREMENTS_DRAFT.md) | — | — | [#90](https://github.com/kot5432/vacant-house/pull/90) |
| [`STEP4_12_MVP_REQUIREMENTS_V01.md`](STEP4_12_MVP_REQUIREMENTS_V01.md) | — | — | [#90](https://github.com/kot5432/vacant-house/pull/90) |
| [`STEP4_INPUT_OUTPUT_EVIDENCE.md`](STEP4_INPUT_OUTPUT_EVIDENCE.md) | — | — | — |
| [`STEP4_RULE_REVIEW_V12.md`](STEP4_RULE_REVIEW_V12.md) | — | — | — |
| [`STEP5_05_UI_DECISIONS.md`](STEP5_05_UI_DECISIONS.md) | — | — | — |
| [`STEP5_SCREEN_DESIGN_V01.md`](STEP5_SCREEN_DESIGN_V01.md) | — | — | [#90](https://github.com/kot5432/vacant-house/pull/90) |
| [`STEP5_USER_EXPERIENCE.md`](STEP5_USER_EXPERIENCE.md) | — | — | — |
| [`STEP6_01_PROGRESS_RECHECK_SPEC.md`](STEP6_01_PROGRESS_RECHECK_SPEC.md) | — | — | — |
| [`STEP6_02_VALIDATION_CONTRACT.md`](STEP6_02_VALIDATION_CONTRACT.md) | — | — | [#90](https://github.com/kot5432/vacant-house/pull/90) |
| [`STEP6_03_INACTIVE_FACILITY_DATA_OPTIONS.md`](STEP6_03_INACTIVE_FACILITY_DATA_OPTIONS.md) | — | — | — |
| [`STEP6_04_VALIDATION_REMAINING_OPTIONS.md`](STEP6_04_VALIDATION_REMAINING_OPTIONS.md) | — | — | — |
| [`STEP6_05_COUNT_TEXT_LIMIT_OPTIONS.md`](STEP6_05_COUNT_TEXT_LIMIT_OPTIONS.md) | — | — | — |
| [`STEP6_06_TEXT_LENGTH_DESIGN_OPTIONS.md`](STEP6_06_TEXT_LENGTH_DESIGN_OPTIONS.md) | — | — | — |
| [`STEP6_07_OFFICIAL_SOURCE_CADENCE_OPTIONS.md`](STEP6_07_OFFICIAL_SOURCE_CADENCE_OPTIONS.md) | — | — | — |
| [`STEP6_CONTEST_READINESS.md`](STEP6_CONTEST_READINESS.md) | — | — | [#90](https://github.com/kot5432/vacant-house/pull/90) |
| [`STEP7_01_STALE_OFFICIAL_INFO_POLICY_OPTIONS.md`](STEP7_01_STALE_OFFICIAL_INFO_POLICY_OPTIONS.md) | — | — | — |
| [`STEP7_02_SOURCE_REVIEW_DUE_DATE_OPTIONS.md`](STEP7_02_SOURCE_REVIEW_DUE_DATE_OPTIONS.md) | — | — | — |
| [`STEP7_03_SOURCE_EFFECTIVE_STATUS_CONTRACT.md`](STEP7_03_SOURCE_EFFECTIVE_STATUS_CONTRACT.md) | — | — | — |
| [`STEP7_04_SOURCE_UPDATE_DELIVERY_OPTIONS.md`](STEP7_04_SOURCE_UPDATE_DELIVERY_OPTIONS.md) | — | — | — |
| [`STEP7_05_OLD_TAB_UPDATE_CHOICES.md`](STEP7_05_OLD_TAB_UPDATE_CHOICES.md) | — | — | — |
| [`STEP7_06_SCHEMA_AND_OLD_TAB_SAFETY_REVIEW.md`](STEP7_06_SCHEMA_AND_OLD_TAB_SAFETY_REVIEW.md) | — | — | — |
| [`STEP7_07_BROWSER_SUPPORT_OPTIONS.md`](STEP7_07_BROWSER_SUPPORT_OPTIONS.md) | — | — | — |
| [`STEP7_08_BROWSER_COMPATIBILITY_TEST_MATRIX.md`](STEP7_08_BROWSER_COMPATIBILITY_TEST_MATRIX.md) | — | — | — |
| [`STEP7_09_BACKUP_SCOPE_OPTIONS.md`](STEP7_09_BACKUP_SCOPE_OPTIONS.md) | — | — | — |
| [`STEP7_10_BACKUP_IMPORT_CONFLICT_OPTIONS.md`](STEP7_10_BACKUP_IMPORT_CONFLICT_OPTIONS.md) | — | — | — |
| [`STEP7_11_BACKUP_SAFETY_CONTRACT_DRAFT.md`](STEP7_11_BACKUP_SAFETY_CONTRACT_DRAFT.md) | — | — | — |
| [`STEP7_12_REPEAT_IMPORT_OPTIONS.md`](STEP7_12_REPEAT_IMPORT_OPTIONS.md) | — | — | — |
| [`STEP7_13_IMPORT_METADATA_AND_TRANSACTION_DRAFT.md`](STEP7_13_IMPORT_METADATA_AND_TRANSACTION_DRAFT.md) | — | — | — |
| [`STEP7_14_RESTORED_EVENT_METADATA_OPTIONS.md`](STEP7_14_RESTORED_EVENT_METADATA_OPTIONS.md) | — | — | — |
| [`STEP7_15_BACKUP_LIMIT_OPTIONS.md`](STEP7_15_BACKUP_LIMIT_OPTIONS.md) | — | — | — |
| [`STEP7_16_EXPORT_SPLIT_OPTIONS.md`](STEP7_16_EXPORT_SPLIT_OPTIONS.md) | — | — | — |
| [`STEP7_17_EXPORT_SELECTION_UI_OPTIONS.md`](STEP7_17_EXPORT_SELECTION_UI_OPTIONS.md) | — | — | — |
| [`STEP7_18_BACKUP_VERSION_COMPATIBILITY_OPTIONS.md`](STEP7_18_BACKUP_VERSION_COMPATIBILITY_OPTIONS.md) | — | — | — |
| [`STEP7_19_IMPORTED_TIMESTAMP_VALIDATION_OPTIONS.md`](STEP7_19_IMPORTED_TIMESTAMP_VALIDATION_OPTIONS.md) | — | — | — |
| [`STEP7_20_TEXT_BYTE_SAFETY_LIMIT_OPTIONS.md`](STEP7_20_TEXT_BYTE_SAFETY_LIMIT_OPTIONS.md) | — | — | — |
| [`STEP7_21_EXISTING_OVERSIZE_RECORD_OPTIONS.md`](STEP7_21_EXISTING_OVERSIZE_RECORD_OPTIONS.md) | — | — | — |
| [`STEP7_PREIMPLEMENTATION_OPEN_ITEMS.md`](STEP7_PREIMPLEMENTATION_OPEN_ITEMS.md) | — | — | — |
| [`STEP8_01_CORE_VALUE_RULES_AND_LEGACY_PROGRESS_REVIEW.md`](STEP8_01_CORE_VALUE_RULES_AND_LEGACY_PROGRESS_REVIEW.md) | — | — | — |
| [`STEP8_02_RULES_CORE_VALUE_AUDIT.md`](STEP8_02_RULES_CORE_VALUE_AUDIT.md) | — | — | — |
| [`STEP8_03_FACILITY_P08_PRIORITY_GATE.md`](STEP8_03_FACILITY_P08_PRIORITY_GATE.md) | — | — | — |
| [`STEP8_04_REASON_CODE_AND_SCREEN_COPY_DRAFT.md`](STEP8_04_REASON_CODE_AND_SCREEN_COPY_DRAFT.md) | — | — | — |
| [`STEP8_05_RULE_UI_CONSISTENCY_REVIEW.md`](STEP8_05_RULE_UI_CONSISTENCY_REVIEW.md) | — | — | — |
| [`STEP8_06_PREIMPLEMENTATION_VALIDATION_CHECKLIST.md`](STEP8_06_PREIMPLEMENTATION_VALIDATION_CHECKLIST.md) | — | — | — |
| [`STEP8_07_CROSS_SCREEN_STATE_TRANSITIONS.md`](STEP8_07_CROSS_SCREEN_STATE_TRANSITIONS.md) | — | — | — |
| [`STEP8_08_REMAINING_PRIORITY_POLICY_GATE.md`](STEP8_08_REMAINING_PRIORITY_POLICY_GATE.md) | — | — | — |
| [`STEP8_11_U03_STATE_COPY_AND_USABILITY_PLAN.md`](STEP8_11_U03_STATE_COPY_AND_USABILITY_PLAN.md) | — | — | — |
| [`STEP8_12_BACKUP_JSON_V1_SCHEMA_DRAFT.md`](STEP8_12_BACKUP_JSON_V1_SCHEMA_DRAFT.md) | — | — | — |
| [`STEP8_13_OFFICIAL_SOURCE_PARTIAL_RECHECK_20261116.md`](STEP8_13_OFFICIAL_SOURCE_PARTIAL_RECHECK_20261116.md) | — | — | — |
| [`STEP8_14_FIRST_ORGANIZER_USABILITY_RESEARCH_PLAN.md`](STEP8_14_FIRST_ORGANIZER_USABILITY_RESEARCH_PLAN.md) | — | — | — |
| [`STEP8_15_READINESS_AND_EVIDENCE_GATES.md`](STEP8_15_READINESS_AND_EVIDENCE_GATES.md) | — | — | — |
| [`STEP8_16_USER_RESEARCH_SESSION_KIT.md`](STEP8_16_USER_RESEARCH_SESSION_KIT.md) | — | — | — |
| [`STEP8_17_OFFICIAL_SOURCE_APPLICABILITY_REVIEW.md`](STEP8_17_OFFICIAL_SOURCE_APPLICABILITY_REVIEW.md) | — | — | — |
| [`STEP8_18_TECHNICAL_CONTRACT_CONSOLIDATION.md`](STEP8_18_TECHNICAL_CONTRACT_CONSOLIDATION.md) | — | — | — |
| [`STEP8_19_ACCEPTANCE_CASES_AND_EVIDENCE_TEMPLATE.md`](STEP8_19_ACCEPTANCE_CASES_AND_EVIDENCE_TEMPLATE.md) | — | [#3](https://github.com/kot5432/vacant-house/issues/3) | — |
| [`STEP8_20_PRIORITY_DESK_WALKTHROUGH.md`](STEP8_20_PRIORITY_DESK_WALKTHROUGH.md) | — | — | — |
| [`STEP8_21_OFFICIAL_PRIMARY_SOURCE_VERIFICATION.md`](STEP8_21_OFFICIAL_PRIMARY_SOURCE_VERIFICATION.md) | — | — | — |
| [`STEP8_22_FINAL_DECISION_AND_EVIDENCE_BACKLOG.md`](STEP8_22_FINAL_DECISION_AND_EVIDENCE_BACKLOG.md) | — | — | — |
| [`STEP9_14_FINAL_DESIGN_HANDOFF.md`](STEP9_14_FINAL_DESIGN_HANDOFF.md) | — | — | — |
| [`TABLETOP_SCENARIOS.md`](TABLETOP_SCENARIOS.md) | — | — | — |
| [`TECH_SELECTION_V1_PROPOSAL.md`](TECH_SELECTION_V1_PROPOSAL.md) | — | — | — |
| [`TECH_STACK_COMPARISON_VERCEL.md`](TECH_STACK_COMPARISON_VERCEL.md) | — | — | — |
| [`TEST_PLAN_V1_DRAFT.md`](TEST_PLAN_V1_DRAFT.md) | — | — | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`TOYAMA_PARTICIPATE_ORGANIZE_IMPLEMENTATION_HANDOFF_V02_20261118.md`](TOYAMA_PARTICIPATE_ORGANIZE_IMPLEMENTATION_HANDOFF_V02_20261118.md) | — | [#17](https://github.com/kot5432/vacant-house/issues/17)、[#16](https://github.com/kot5432/vacant-house/issues/16)、[#15](https://github.com/kot5432/vacant-house/issues/15)、[#14](https://github.com/kot5432/vacant-house/issues/14) | — |
| [`TOYAMA_PARTICIPATE_ORGANIZE_MVP_PROPOSAL_20261118.md`](TOYAMA_PARTICIPATE_ORGANIZE_MVP_PROPOSAL_20261118.md) | — | — | — |
| [`USER_FLOW.md`](USER_FLOW.md) | — | — | [#84](https://github.com/kot5432/vacant-house/pull/84) |
| [`VALIDATION_PROTOCOL_V31.md`](VALIDATION_PROTOCOL_V31.md) | — | — | — |
| [`VALUE_PROPOSITION_V31.md`](VALUE_PROPOSITION_V31.md) | — | — | — |
| [`WORK_PACKAGE_DEPENDENCIES_AND_START_GUIDES_20261119.md`](WORK_PACKAGE_DEPENDENCIES_AND_START_GUIDES_20261119.md) | [#45](https://github.com/kot5432/vacant-house/issues/45)、[#44](https://github.com/kot5432/vacant-house/issues/44)、[#43](https://github.com/kot5432/vacant-house/issues/43)、[#42](https://github.com/kot5432/vacant-house/issues/42)、[#41](https://github.com/kot5432/vacant-house/issues/41)、[#40](https://github.com/kot5432/vacant-house/issues/40)、[#39](https://github.com/kot5432/vacant-house/issues/39)、[#38](https://github.com/kot5432/vacant-house/issues/38)、[#37](https://github.com/kot5432/vacant-house/issues/37)、[#36](https://github.com/kot5432/vacant-house/issues/36)、[#35](https://github.com/kot5432/vacant-house/issues/35)、[#34](https://github.com/kot5432/vacant-house/issues/34) | [#27](https://github.com/kot5432/vacant-house/issues/27)、[#26](https://github.com/kot5432/vacant-house/issues/26)、[#25](https://github.com/kot5432/vacant-house/issues/25)、[#24](https://github.com/kot5432/vacant-house/issues/24)、[#23](https://github.com/kot5432/vacant-house/issues/23) | [#46](https://github.com/kot5432/vacant-house/pull/46) |

## 次段階の物理整理ゲート

1. **最優先でパス維持**：OPEN Issue #34〜45が使用する`WORK_PACKAGE_...`。実装時にはその**最新ガイドへの誘導**を明示する。
2. **43件の過去参照あり資料**：CLOSED Issue・PR本文と、過去の意思決定記録の参照が残る。参照を残すか移動元に短い案内を残すか、個別に検証する。
3. **90件の本文未検出資料**：docs間の相対リンク・現行ADR/契約への参照・Issue/PRのコメントと差分・証拠の固有性・書類の類似度を別途確認する。本文に登場しないことだけで移動・削除しない。
4. **候補の移動・統合時**：後継正本とリンクの全移行先を決め、PRを作成し、リンク検証後に移動する。旧パスを維持すべきなら物理的な移動より先頭案内を優先。
5. 新しいIssue/PRやコメントが追加されたら、このスナップショットは再集計する。**実装済み・検証済み・現在OPEN等の状態を恒久的な事実としない。**

この文書は開発者に読むことを要求する追加仕様ではありません。**A〜Dは引き続き[担当別ガイド](../roles/README.md)だけを入口にします。**

## 追加監査：正式決定・契約から履歴への参照（第1群・1〜12件目）

「正式決定・契約」の分類台帳にある**先頭12件**の本文で、履歴134件の**ファイル名が明記されているか**を調べました。資料の削除可否はこの検査だけでは判断できません。参照が0でも他の形式のリンク・GitHubコメントは残り得ます。

| 現行契約側の文書 | 履歴ファイル名への言及数 | 参照される歴史資料 |
|---|---:|---|
| [ADR_001_TECH_STACK_ADOPTED.md](ADR_001_TECH_STACK_ADOPTED.md) | 6 | [`ARCHITECTURE_V1.md`](ARCHITECTURE_V1.md)、[`DATA_DESIGN_V1.md`](DATA_DESIGN_V1.md)、[`REQUIREMENTS_V1_DRAFT.md`](REQUIREMENTS_V1_DRAFT.md)、[`TECH_SELECTION_V1_PROPOSAL.md`](TECH_SELECTION_V1_PROPOSAL.md)、[`TECH_STACK_COMPARISON_VERCEL.md`](TECH_STACK_COMPARISON_VERCEL.md)、[`TEST_PLAN_V1_DRAFT.md`](TEST_PLAN_V1_DRAFT.md) |
| [ADR_002_NO_PHYSICAL_VENUE_SCOPE.md](ADR_002_NO_PHYSICAL_VENUE_SCOPE.md) | 0 | — |
| [ADR_003_PRIORITY_RULES_ADOPTED.md](ADR_003_PRIORITY_RULES_ADOPTED.md) | 2 | [`STEP4_RULE_REVIEW_V12.md`](STEP4_RULE_REVIEW_V12.md)、[`TEST_PLAN_V1_DRAFT.md`](TEST_PLAN_V1_DRAFT.md) |
| [ADR_004_EXPLICIT_RECHECK_CLEAR.md](ADR_004_EXPLICIT_RECHECK_CLEAR.md) | 3 | [`DATA_DESIGN_V1.md`](DATA_DESIGN_V1.md)、[`STEP6_01_PROGRESS_RECHECK_SPEC.md`](STEP6_01_PROGRESS_RECHECK_SPEC.md)、[`TEST_PLAN_V1_DRAFT.md`](TEST_PLAN_V1_DRAFT.md) |
| [ADR_005_CLEAR_INAPPLICABLE_FACILITY_INPUT.md](ADR_005_CLEAR_INAPPLICABLE_FACILITY_INPUT.md) | 1 | [`DATA_DESIGN_V1.md`](DATA_DESIGN_V1.md) |
| [ADR_006_ALLOW_PAST_SCHEDULE.md](ADR_006_ALLOW_PAST_SCHEDULE.md) | 3 | [`DATA_DESIGN_V1.md`](DATA_DESIGN_V1.md)、[`STEP6_02_VALIDATION_CONTRACT.md`](STEP6_02_VALIDATION_CONTRACT.md)、[`TEST_PLAN_V1_DRAFT.md`](TEST_PLAN_V1_DRAFT.md) |
| [ADR_007_ATTENDEE_COUNT_WARNING.md](ADR_007_ATTENDEE_COUNT_WARNING.md) | 1 | [`DATA_DESIGN_V1.md`](DATA_DESIGN_V1.md) |
| [ADR_008_OPTIONAL_TEXT_LIMITS.md](ADR_008_OPTIONAL_TEXT_LIMITS.md) | 0 | — |
| [ADR_009_OFFICIAL_SOURCE_MONTHLY_RELEASE_REVIEWS.md](ADR_009_OFFICIAL_SOURCE_MONTHLY_RELEASE_REVIEWS.md) | 3 | [`DEVELOPMENT_OPERATIONS_PLAN_V1.md`](DEVELOPMENT_OPERATIONS_PLAN_V1.md)、[`STEP6_07_OFFICIAL_SOURCE_CADENCE_OPTIONS.md`](STEP6_07_OFFICIAL_SOURCE_CADENCE_OPTIONS.md)、[`TEST_PLAN_V1_DRAFT.md`](TEST_PLAN_V1_DRAFT.md) |
| [ADR_010_STALE_SOURCE_FAIL_CLOSED.md](ADR_010_STALE_SOURCE_FAIL_CLOSED.md) | 0 | — |
| [ADR_011_MONTH_END_SOURCE_REVIEW_DEADLINE.md](ADR_011_MONTH_END_SOURCE_REVIEW_DEADLINE.md) | 0 | — |
| [ADR_012_BUNDLED_OFFICIAL_SOURCE_CATALOG.md](ADR_012_BUNDLED_OFFICIAL_SOURCE_CATALOG.md) | 0 | — |

## 追加監査：正式決定・契約から履歴への参照（第2群・13〜24件目）

| 現行契約側の文書 | 履歴ファイル名への言及数 | 参照される歴史資料 |
|---|---:|---|
| [ADR_013_MANUAL_REFRESH_ON_AUTO_VERSION_DETECTION.md](ADR_013_MANUAL_REFRESH_ON_AUTO_VERSION_DETECTION.md) | 0 | — |
| [ADR_014_MAJOR_DESKTOP_MOBILE_BROWSER_SUPPORT.md](ADR_014_MAJOR_DESKTOP_MOBILE_BROWSER_SUPPORT.md) | 0 | — |
| [ADR_015_JSON_BACKUP_EXPORT_IMPORT.md](ADR_015_JSON_BACKUP_EXPORT_IMPORT.md) | 3 | [`STEP4_12_MVP_REQUIREMENTS_V01.md`](STEP4_12_MVP_REQUIREMENTS_V01.md)、[`STEP7_10_BACKUP_IMPORT_CONFLICT_OPTIONS.md`](STEP7_10_BACKUP_IMPORT_CONFLICT_OPTIONS.md)、[`STEP7_16_EXPORT_SPLIT_OPTIONS.md`](STEP7_16_EXPORT_SPLIT_OPTIONS.md) |
| [ADR_016_IMPORT_COLLISION_AS_COPY.md](ADR_016_IMPORT_COLLISION_AS_COPY.md) | 3 | [`DATA_DESIGN_V1.md`](DATA_DESIGN_V1.md)、[`STEP7_10_BACKUP_IMPORT_CONFLICT_OPTIONS.md`](STEP7_10_BACKUP_IMPORT_CONFLICT_OPTIONS.md)、[`STEP7_12_REPEAT_IMPORT_OPTIONS.md`](STEP7_12_REPEAT_IMPORT_OPTIONS.md) |
| [ADR_017_REPEAT_IMPORT_WITH_CONFIRMATION.md](ADR_017_REPEAT_IMPORT_WITH_CONFIRMATION.md) | 2 | [`STEP7_12_REPEAT_IMPORT_OPTIONS.md`](STEP7_12_REPEAT_IMPORT_OPTIONS.md)、[`STEP7_14_RESTORED_EVENT_METADATA_OPTIONS.md`](STEP7_14_RESTORED_EVENT_METADATA_OPTIONS.md) |
| [ADR_018_RESTORED_EVENT_REVISION_AND_PROVENANCE.md](ADR_018_RESTORED_EVENT_REVISION_AND_PROVENANCE.md) | 0 | — |
| [ADR_019_JSON_BACKUP_LIMIT_2MIB_100_EVENTS.md](ADR_019_JSON_BACKUP_LIMIT_2MIB_100_EVENTS.md) | 1 | [`STEP7_16_EXPORT_SPLIT_OPTIONS.md`](STEP7_16_EXPORT_SPLIT_OPTIONS.md) |
| [ADR_020_MANUAL_EVENT_SELECTION_EXPORT.md](ADR_020_MANUAL_EVENT_SELECTION_EXPORT.md) | 2 | [`STEP7_16_EXPORT_SPLIT_OPTIONS.md`](STEP7_16_EXPORT_SPLIT_OPTIONS.md)、[`STEP7_17_EXPORT_SELECTION_UI_OPTIONS.md`](STEP7_17_EXPORT_SELECTION_UI_OPTIONS.md) |
| [ADR_021_EXPORT_INITIAL_NONE_SELECT_ALL_WITHIN_100.md](ADR_021_EXPORT_INITIAL_NONE_SELECT_ALL_WITHIN_100.md) | 2 | [`STEP7_17_EXPORT_SELECTION_UI_OPTIONS.md`](STEP7_17_EXPORT_SELECTION_UI_OPTIONS.md)、[`STEP7_18_BACKUP_VERSION_COMPATIBILITY_OPTIONS.md`](STEP7_18_BACKUP_VERSION_COMPATIBILITY_OPTIONS.md) |
| [ADR_022_BACKUP_KNOWN_VERSION_COMPATIBILITY.md](ADR_022_BACKUP_KNOWN_VERSION_COMPATIBILITY.md) | 2 | [`STEP7_18_BACKUP_VERSION_COMPATIBILITY_OPTIONS.md`](STEP7_18_BACKUP_VERSION_COMPATIBILITY_OPTIONS.md)、[`STEP7_19_IMPORTED_TIMESTAMP_VALIDATION_OPTIONS.md`](STEP7_19_IMPORTED_TIMESTAMP_VALIDATION_OPTIONS.md) |
| [ADR_023_BACKUP_TIMESTAMP_STRICT_WITH_FUTURE_WARNING.md](ADR_023_BACKUP_TIMESTAMP_STRICT_WITH_FUTURE_WARNING.md) | 2 | [`STEP7_19_IMPORTED_TIMESTAMP_VALIDATION_OPTIONS.md`](STEP7_19_IMPORTED_TIMESTAMP_VALIDATION_OPTIONS.md)、[`STEP7_20_TEXT_BYTE_SAFETY_LIMIT_OPTIONS.md`](STEP7_20_TEXT_BYTE_SAFETY_LIMIT_OPTIONS.md) |
| [ADR_024_UTF8_TEXT_BYTE_LIMITS.md](ADR_024_UTF8_TEXT_BYTE_LIMITS.md) | 2 | [`STEP7_20_TEXT_BYTE_SAFETY_LIMIT_OPTIONS.md`](STEP7_20_TEXT_BYTE_SAFETY_LIMIT_OPTIONS.md)、[`STEP7_21_EXISTING_OVERSIZE_RECORD_OPTIONS.md`](STEP7_21_EXISTING_OVERSIZE_RECORD_OPTIONS.md) |
