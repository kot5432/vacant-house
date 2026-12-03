# 🔰 A〜D・Codex開発のスタート地点

**どのファイルを作成・編集する？**：[A〜Dファイル担当表](roles/FILE_OWNERSHIP.md)（既存PR内のファイルと新規作成候補を区別）。


**開発スケジュール（2026/12/7開始）**：[担当別の週ごとの目標と期限](v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。旧11月の期限ではなくこちらを参照。すでに提出したPRは再作成しない。


**まず [A〜Dの担当別ガイド](roles/README.md) から自分の担当ページを開き、今やることを確認してください。** その後、このページをCodexにも読ませてください。 現行MVPは「参加する／企画する」の**1つのWebアプリ**です。旧空き家アプリではありません。

## 7ステップの開発フロー（PowerShell + Git + Codex）

**①担当Issue確認 → ②ブランチ確認 → ③Codexで計画・実装 → ④Codexでコードレビュー → ⑤本人がテスト・画面確認 → ⑥PR提出 → ⑦Eレビュー・マージ・Pull。** [各ステップの「次へ進む条件」](roles/README.md)も必ず確認してください。

**Fetch・Pull・Mergeの違い、作業途中の変更を守る方法、具体的なコマンド・衝突時の対処は [PowerShell + Git操作ガイド](POWERSHELL_GIT_GUIDE.md#はじめにfetchpullmergeの違い) を最初に確認してください。** 初回のPC確認・Pullが済んでいる場合は再設定は不要です。

### 1. Issueと作業ブランチを確認
- 下の表から自分のIssueを開き、実装範囲・完成条件・関連ADRを読む。
- PowerShellでリポジトリのフォルダを開き、`git status` → `git fetch origin` → `git switch main` → `git pull --ff-only origin main`。
- 最初のIssueは下表の**作成済み作業ブランチ**へ `git switch <担当のブランチ>` で切替え、`git merge origin/main` で最新mainを取り込む。**main上で機能開発しない**。
- 未コミット変更や衝突があれば作業を破棄せずEに相談。

### 2. Codexで計画・実装
**今のIssueと実装内容は [担当別ページ](roles/README.md) を優先して確認します。**
**初心者は先に [「Codexで開発する」詳しい手順（2-1〜2-8）](POWERSHELL_GIT_GUIDE.md#2-codexで開発する初めてでも迷わない手順) を上から読んで進めてください。** フォルダの開き方、最初の指示、編集許可、変更確認、エラー対応、Eへの報告まで説明しています。

- Codexでこのリポジトリを開き、`AGENTS.md`、担当Issueの本文・最新コメント、関係するADRを確認させる。
- **まずは説明だけ依頼**し、「今回作るもの・変更予定ファイル（main／既存PR／未作成の別）・完成条件」を自分で確認してから、**小さい範囲だけ**実装を許可する。
- `git diff`と新規ファイルを自分でも確認し、PowerShellで`npm run typecheck`、`npm run build`、`npm run dev`と画面操作を試す。未実行は`not_run`と書く。
- **PR #70（D）・#71（B）のような提出済みPRがある場合は、毎回最新状態を確認し、レビュー対応を優先。** 同じ機能を最初から作らない。
- **画面がApp.tsxに未接続なら**、型チェック／ビルドの成功と画面操作テストを区別する。実画面操作ができない場合は`not_run`とし、Eへ接続相談。
- **CodexにCommit/Push/PR/デプロイを先回りさせない。** Git操作は次の段階で本人が行う。

### 3. Codexレビューと自分の確認（7ステップの④⑤／PR前に必ず）

**実装したら、すぐPRではありません。** 次の2つを両方行います。

1. **Codexによるコードレビュー**：下の「実装後レビュー用の指示」を送信して、Issueの条件・変更ファイル・バグ・他担当との衝突・テスト不足を確認します。**重大な問題があれば修正し、もう一度レビュー**します。
2. **本人による確認**：PowerShellで `npm run typecheck` → `npm run build` を実行。画面が接続されている担当は `npm run dev` でブラウザーを開き、実際に操作します。**自分が実際に試した内容**をメモします。

**テストの順番に関する注意**：現在の`package.json`には`npm test`がありません。`typecheck`や`build`は単体テストの代わりにはなりません。自動テストが必要になったら担当IssueでEに相談してください。

**画面がまだアプリに接続されていない場合**：`npm run dev` でその画面が見えなくても、勝手に `src/App.tsx` を編集しないでください。Eに接続を相談し、`not_connected`（未接続）、画面テストは`not_run`（未実施）と記載。**Dの型/APIだけの変更では画面操作テストは不要**ですが、仕様・型・テストの確認をしてください。

#### Codexへの実装後レビュー用の指示（A〜D共通・コピペ可）

```text
今回の担当Issueの実装を終えたので、PR前のコードレビューをお願いします。
AGENTS.md、docs/roles/FILE_OWNERSHIP.md、自分の担当ガイド、
担当Issueの受入条件と採用済みADRを基準に、
git diffと新規作成したファイル（git statusで確認）を調べてください。

次の7点を確認してください。
1. Issueの仕様・受入条件を満たしているか
2. バグ・例外時の問題・入力データの扱いに問題がないか
3. 他担当・E管理の共有ファイルを勝手に変更していないか
4. 既存の機能や型を重複して作っていないか
5. mock・保存未接続・画面未接続を完成扱いしていないか
6. 追加・不足しているテストがないか
7. 意図しない変更や秘密情報が含まれていないか

問題があれば、重要度（重大／軽微）、ファイル名、原因、
直し方をわかりやすく教えてください。
問題が見つからなくても「コードレビューで見つからなかった」と報告し、
動作が保証されたとは言わないでください。

まだコードの修正・Commit・Push・PR作成はしないでください。
私が確認した後に修正を指示します。
```

#### 自分の確認が終わったら

- [ ] Codexレビューの重大な指摘を解消した（不明ならEに相談）
- [ ] `npm run typecheck`と`npm run build`の実際の結果を確認
- [ ] 画面接続済みなら`npm run dev`で実際に操作（未接続なら`not_connected`と`not_run`）
- [ ] `git status`と差分、新規ファイルを自分で確認
- [ ] やったテスト・やっていないテスト・残課題をPRに正直に記載

### 4. Commit・Push・PR作成（7ステップの⑥）
- PowerShellで `git branch --show-current` と `git diff` を確認。**mainなら停止**。
- 意図したファイルのみ `git add <ファイル名>` → `git diff --cached` → `git commit -m "feat: ..."` → `git push -u origin HEAD`。
- [GitHubのPull requests](https://github.com/kot5432/vacant-house/pulls)から**base: main / compare: 自分のブランチ**でPRを作り、Issue・変更内容・実行結果と`not_run`を書いてEにレビュー依頼。

### 5. Eがレビューし、mainへマージ（7ステップの⑦）
- EがFiles changed・仕様・型チェック・操作結果・共有ファイルへの影響を確認する。
- 修正依頼があれば**同じブランチで修正 → Commit → Push**。同じPRへ自動反映される。**作成者は勝手にmainへマージしない**。
- Eが確認後にmainへマージして担当に連絡。

### 6. Pullして次のIssueへ（7ステップの⑦）
- A〜DはPowerShellで `git switch main` → `git pull --ff-only origin main`。
- **次のIssueは最新mainから新しいブランチを作成**する。マージ済みブランチは使い回さない。
- 並行作業中の別ブランチがあれば、`git fetch origin` のあとそのブランチへ切替えて `git merge origin/main`。詳細は[操作ガイド](POWERSHELL_GIT_GUIDE.md)参照。

**質問・進捗報告は担当Issueへ。** 保存型や共通UIなど他担当に影響する場合は先に相談してください。

## 担当別の最初のIssue

| 担当 | 最初のIssue・目標 | 次のIssue | 最初のブランチ |
|---|---|---|---|
| **A @Gr3311Moonn** | [#34：D00参加/企画の2入口・D01公開0件一覧](https://github.com/kot5432/vacant-house/issues/34) | [#35：活動詳細](https://github.com/kot5432/vacant-house/issues/35) | `feature/34-participation-entry` |
| **B @unoyuyu0913-design** | [#36：U02基本6問入力・保存境界](https://github.com/kot5432/vacant-house/issues/36) | [#37：P01〜P12判定](https://github.com/kot5432/vacant-house/issues/37) | `feature/36-organizer-input` |
| **C @ynykrrc1219-stack** | [#38：U03親タスク進捗・要再確認](https://github.com/kot5432/vacant-house/issues/38) | [#39：U04編集](https://github.com/kot5432/vacant-house/issues/39) | `feature/38-parent-progress` |
| **D @milkyara** | [#40：EventInput/EventRecordとRepository型](https://github.com/kot5432/vacant-house/issues/40) | [#41：保存/U01](https://github.com/kot5432/vacant-house/issues/41) → [#42：JSON](https://github.com/kot5432/vacant-house/issues/42) | `feature/40-domain-types` |

**共通UIは既に[PR #66](https://github.com/kot5432/vacant-house/pull/66)でmainに統合済み**。再作成せず、[コンポーネント使用ガイド](v3/SHARED_UI_IMPLEMENTATION_AND_OWNERSHIP_20261121.md)を参照。共通UIの専用実画面操作テストは**未実施**で、品質追跡は[#65](https://github.com/kot5432/vacant-house/issues/65)。

## Codexへの最初の指示（A〜D共通・この1つを使う）

**担当の `A/B/C/D` と `#XX` を自分のものに置き換えてから送信してください。** 担当別docsの指示文は補足です。本文・最新コメントを読めない場合はCodexにコピーして共有してください。

```text
私は富山県プログラミングコンテストの A/B/C/D 担当です。
現在の担当Issueは #XX です。
最初は調査と作業計画だけをしてください。
この時点ではコード・docs・設定を編集せず、Commit・Push・PR作成もしないでください。

【最初に確認する資料】
1. リポジトリルートの AGENTS.md
2. docs/CODEX_START_HERE.md
3. docs/roles/README.md
4. docs/roles/FILE_OWNERSHIP.md
5. 自分の担当別docs
6. 担当Issue #XXの本文・最新コメント、既存の関連PRとレビューコメント
7. 担当範囲の採用済みADR（特にADR-029〜032）と詳細契約
8. 実際のsrc/構造、Gitブランチとgit status

【編集前に報告すること】
1. Issueの受入条件と、現在の実装済み・未実装の範囲
2. すでにあるPRの状況と、レビュー対応が先かどうか
3. 今回作る最小範囲／今回作らない範囲
4. 新規作成するファイルと編集するファイルのフルパス・目的
5. 各ファイルが「mainに存在／既存PRに存在／未作成」のどれか
6. 他担当との依存やE管理の共有ファイルへの影響
7. typecheck・build・画面/操作テストの確認方法
8. コンポーネントがアプリに接続済みかどうか、未接続の場合の確認可能範囲

【守ること】
- 既存PR・実装を重複して作らない
- 推奨ファイル名を実在ファイルと思い込まない
- App.tsx、main.tsx、src/ui、共通設定の無断変更をしない
- 正式型と既存共通UIを利用し、担当外機能を作らない
- 保存できないmockを保存成功と表示しない
- コンポーネントが未接続なら、画面操作の確認を実施済みと報告しない
- 実施しなかったテストはnot_runとする
- ADRやIssueと矛盾したら推測で進めず質問する

計画の説明が終わったら止まり、私の確認後に実装してください。
実装許可後もCommit・Push・PR作成・mainマージ・デプロイは
別の指示があるまで行わないでください。
```

**注意**：CodexがGitHubのIssueを直接取得できない環境では、Issue本文・コメントを入力として共有する必要があります。アクセスできたふりをしないでください。

## どのdocsが仕様の正本？
- [docs/v3/README.md](v3/README.md)＝テーマ別の最新索引。大量の旧docsを最初から全部読む必要なし。
- [ADR-030](v3/ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)＝参加D00〜D02＋企画U01〜U04。
- [ADR-031](v3/ADR_031_PARENT_TASK_PROGRESS_ONLY_NO_CHILD_CHECKS_ADOPTED.md)＝P01〜P12**親タスクのみ**。
- [ADR-029](v3/ADR_029_JSON_V1_IDENTIFIERS_AND_DATE_ADOPTED.md)・[ADR-032](v3/ADR_032_TECHNICAL_V1_DATA_RECHECK_EQUIPMENT_AND_API_ADOPTED.md)＝保存型/JSON/判定の契約。
- [全画面・エラーの仕様](v3/STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md)・[型/API](v3/STEP25_TYPESCRIPT_DOMAIN_TYPES_AND_REPOSITORY_SIGNATURES_20261119.md)・[進捗/編集状態](v3/STEP26_SAVE_EDIT_RECHECK_STATE_TRANSITIONS_20261119.md)は**自分の担当に関係する箇所だけ**参照。
- [共通の作業とUIルール](v3/TEAM_SHARED_DEVELOPMENT_AND_UI_RULES_20261121.md)・[既存共通部品](v3/SHARED_UI_IMPLEMENTATION_AND_OWNERSHIP_20261121.md)。

**古い資料の「まだ雛形がない」「共通UI作成予定」「4人分担」「実装開始不可」などは記載当時の履歴。** 最新のmain/現在のIssueコメント/採用済みADRに照らして判断。矛盾は黙って直さずEに報告。

## 毎回どう報告する？
- 作業・質問・週1回の進捗は**自分のIssueコメント欄**に書く。
- 「今やっていること / 完了したこと / 詰まったこと / 次にすること / PR URL / 実行結果」を短く。
- 初回PCチェックは[#55](https://github.com/kot5432/vacant-house/issues/55)。B/C/Dの型や共有画面で衝突する場合は[#45](https://github.com/kot5432/vacant-house/issues/45)にもリンク。
- PowerShellでの操作は[PowerShell + Git操作ガイド](POWERSHELL_GIT_GUIDE.md)を参照。

## PR前の確認
- **[Codexの実装後レビュー](#codexへの実装後レビュー用の指示ad共通コピペ可)を実施**し、重大な指摘を確認・修正したか。
- Issueの受入条件を満たしたか。担当外のファイル変更や無断追加依存はないか。
- `npm run typecheck`、`npm run build`、必要な画面確認を**自分のPCで可能な範囲で実施**。未実行は`not_run`と理由を書く。
- 本物のデータ保存とmock、実在・掲載承認済み活動と例示を区別する。
- **PRを提出してEにレビュー依頼**。本人以外のレビュー・必要な確認・mainマージ後にIssueを完了とする。
- **CI・Vercel公開・外部アンケート配布・応募送信は許可された別工程まで行わない**。

**困ったとき：まず自分のIssueにコメント → 必要なら@kot5432をメンション。**
