# A〜D共通｜チーム開発・統合・UIルール v1（2026-11-21）

> **2026-12-04 運用更新**：開発スケジュールは[12/7開始の最新版](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)を優先。初心者は[7ステップの入口](../roles/README.md)、Git操作は[PowerShell + Git](../POWERSHELL_GIT_GUIDE.md)を使用します。旧11月の期限や未実装時代の説明は現行ルールではありません。

> **対象**：富山県の地域活動に「参加する／企画する」単一のReact+TypeScript+Viteアプリ、A〜D開発者・E品質責任者。
> **位置づけ**：既存の[CONTRIBUTING](../../CONTRIBUTING.md)、[Git操作詳細](GIT_WORKFLOW_AND_BRANCH_RULES.md)、[ADR-029〜032](README.md)を優先して運用する**チーム共通の実施ルール**。本資料は設計・作業ルールであり、UI部品の実装や動作検証を済ませたことを意味しない。
> **重要**：A〜Dは4つの別アプリを作らない。リポジトリは1つ。短命ブランチからPR→レビュー→main統合して、全員が最新mainを取り込む。チーム承認前の配色数値は「仮基準」であり正式UIの最終決定ではない。

## 1. 守る原則（全員必須）
1. **同一リポジトリ・同一アプリ**。各担当者は自分のIssueと担当機能に集中する。別のViteプロジェクト、新しいpackage-lock.json、別の保存方式を独自に作らない。
2. **mainへ直接pushしない**。Issueごとに短命ブランチ→小PR→本人以外のレビュー→mainマージ。PR作成者の自己承認・自己マージは禁止（既存CONTRIBUTINGに準拠）。
3. **着手前に最新mainを取り込む**。他担当のPRがmainへ入ったら自分の作業ブランチを更新し、動作確認を繰り返す。**他人のファイルを手でコピーしない**。
4. **他担当の共有ファイルを勝手に改変しない**。共通API・UI・アプリのルート変更はIssue/PRで影響する担当者のレビューを求める。
5. **小さく統合する**。2026年12月7日開始の新スケジュールに沿って、小PRから順次mainへ統合。未完成の機能は明確にmockとし、実データや本保存と混同しない。
6. **既決ADRを守る**。D00〜D02＋U01〜U04、P01〜P12の親タスクのみ。旧空き家の物件機能や子チェックを足さない。
7. **無断公開しない**。CI・Vercel・外部公開・アンケート配布・イベント掲載承認は別の作業であり、このルールの追加では許可しない。

## 2. 誰がどこを担当するか

| 担当 | 主なIssueと責任 | 触ることを想定する領域 | 相互レビュー |
|---|---|---|---|
| **A @Gr3311Moonn** | #34 D00/D01、#35 D02、参加カタログ表示 | 参加画面と参加用部品（命名・フォルダは最初のPRで合意） | E（出典）、B（導線/UI） |
| **B @unoyuyu0913-design** | #36 U02、#37 P01〜P12判定・U03読取カード | 入力UI、判定純粋関数、カード表示 | D（共有型）、C（U03接続）、E |
| **C @ynykrrc1219-stack** | #38 U03進捗、#39 U04編集 | 進捗UI・編集UI・保存サービス呼び出し | D（CAS/保存）、B（U03カード）、E |
| **D @milkyara** | #40共有型/validation、#41 Dexie・U01、#42 JSON | domain/type、Repository、保存層、一覧・バックアップ | B/C（呼出し契約）、E |
| **E @kot5432** | #43活動一次資料、#44調査、#45統合受入、レビュー調整 | docs、出典台帳・承認/掲載停止、横断の品質チェック | 自分の変更はA〜Dの別人確認 |

**共有編集の境界**：U03はBの表示カードとCの進捗操作が同居するため、別々のコンポーネントとして実装し、結合する親画面の編集者をB/C/Eで先に決める。U01はDの担当だが、全画面のナビゲーションは共通アプリ側。公開活動カタログはEの承認前にAが表示を有効化しない。どのファイルを所有するかは実際のPRで衝突がないよう明記し、未決のフォルダ案を確定済みと誤認しない。

## 3. 型・API・データの共有
- **Dが正本**：EventInput / EventRecord / 親TaskProgress / validation / Repository契約。B/Cは同じ型をimportして使う。既存の[STEP25](STEP25_TYPESCRIPT_DOMAIN_TYPES_AND_REPOSITORY_SIGNATURES_20261119.md)とADR-032に従う。必要な10メソッドを勝手に減らさない。
- **Bが正本**：P01〜P12優先順位・該当性・理由と次の一歩の判定。画面側で独自に優先度を再計算しない。
- **C**：進捗更新・要再確認解除・編集はDのRepository APIを経由し、Dexieへ直接書き込まない。保存状態とUI仮状態を区別。
- **A/E**：ActivityCatalog（公開活動）と個人のEventRecord（主催）は別データ。参加閲覧で利用者の主催レコードを書き換えない。
- **B/C/Dの型接続は、新スケジュールで調整**。Dは型/APIの名称、引数、返り値、エラーと「まだmockの箇所」をIssue #40へ記載しB/Cへ知らせる。未完成の間は型に沿ったmockでUIを開発してよいが、本物の保存成功表示はしない。
- 共通API変更時：まずIssueに変更理由→使用者全員（特にB/C/D）に連絡→型と呼び出し側を調整→テスト結果をPRへ記載。

## 4. PowerShell + Git で共同開発する（2026-12-02 更新）

**GitHub Desktopは使いません。** 現在の標準手順は [初心者向け7ステップ](../roles/README.md)・[Codex開発ガイド](../CODEX_START_HERE.md)・[PowerShell + Git操作ガイド](../POWERSHELL_GIT_GUIDE.md) に一本化しています。この文書では役割・共有API・UIのルールのみ正本とします。

- 作業前：`git fetch origin`、`git switch main`、`git pull --ff-only origin main`、担当ブランチに切り替えて`git merge origin/main`。
- 作業時：Codexに担当Issue・ADRを読ませ、編集前に変更予定を説明させる。実装後は**Codexによるコードレビューと重大指摘の修正**を経て、**本人が**型チェック・ビルド・可能な画面操作を確認する。
- PR：PowerShellで差分を確認してCommit/Push。GitHubのWebでPRを作り、Eのレビューを経てマージ。
- マージ後：`git switch main`、`git pull --ff-only origin main`。次のIssueでは新しいブランチを作る。
- 競合を無理に解消せずE/関係担当に相談。force pushや既存変更の破棄はしない。

## 5. UI/UXを統一するルール（必須の原則）
1. **全画面で同じヘッダー・戻る導線・本文最大幅・主ボタン・カード・フォーム部品を使う**。共通部品が完成するまでは同じ暫定スタイルを使い、後で画面ごとに違う独自CSS体系を残さない。
2. **スマホ優先**。最低320px幅、200%文字拡大、Tab/Enter/Space/Escapeの主要操作を確認。色のみで重要状態を伝えない。
3. **同一操作は同じ見た目と文言**。主操作は各画面で原則1つ。ボタンの危険操作（削除）は二次操作＋確認。
4. **保存・失敗の語句を共通化**。「保存中…」「このブラウザに保存しました」「保存できませんでした」「別のタブで変更されました」など。ローカル保存をクラウド同期と表現しない。
5. **カード・入力・ラベルの構造を揃える**。ラベル→入力→補足/エラーの順。フォームに無意味な必須項目を増やさない。画面遷移は[全7画面契約](STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md)に従う。
6. **共通UI・App.tsx・グローバルCSSはEが変更を調整する**。[担当ファイル表](../roles/FILE_OWNERSHIP.md)を優先し、他担当が無断で共有ファイルを変更しない。Eが必要な変更担当とレビュー者をIssue/PRごとに決める。
7. 開発画面に架空のイベントやmockを使う場合、**開発用サンプルと分かる表示**をする。承認済み公開イベントが0件なら0件と表示する。

### デザイントークンの**仮基準**（チーム確認前の推奨値）
仕様文書にある「明るい背景・落ち着いた青緑・読みやすい日本語」を起点とした**暫定の数値**。以下はまだ正式採用色ではなく、チーム承認後に単一のtoken/CSS変数へ集約する。各担当が独立した色・間隔を決めない。

| トークン | 推奨初期値 | 用途 |
|---|---|---|
| `--color-bg` | `#F7FAF9` | ページ背景 |
| `--color-surface` | `#FFFFFF` | カード、入力欄 |
| `--color-text` | `#18322E` | 主要文字 |
| `--color-muted` | `#60736F` | 補足説明（コントラスト検証前） |
| `--color-primary` | `#167B72` | 主操作 |
| `--color-border` | `#D9E5E1` | 区切り・入力枠 |
| `--radius-card` | `12px` | カード |
| `--radius-control` | `8px` | 入力欄・ボタン |
| `--space-unit` | `4px` | 8/12/16/24/32px単位の余白 |
| `--content-max` | `960px` | 本文の最大幅（スマホ時は左右16px目安） |
| 本文 | `16px`, `line-height: 1.6` | 日本語可読性 |
| フォント | システム日本語サンセリフ（例：`system-ui, sans-serif`） | 個別の外部フォント読み込みなし |

文字色・ボタン色・エラー色のコントラストを実機で検証し、必要なら数値を修正する。危険/注意/保存失敗は色に加えてアイコンまたは文章を表示。**仮基準を勝手に既決ADRと同等に扱わない**。

### 共通UIの現在地

**共通UI部品はPR #66でmainに統合済み**です。旧11月の「これから作る」予定は現在の指示ではありません。実画面への接続・操作確認は機能ごとのPRや[Issue #65](https://github.com/kot5432/vacant-house/issues/65)で追跡します。

- **12月7日開始の正式な週別目標**：[A〜D最新スケジュール](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)
- **各画面の担当範囲・共有ファイル**：[FILE_OWNERSHIP](../roles/FILE_OWNERSHIP.md)
- **初回の既存PR**：Bの[PR #71](https://github.com/kot5432/vacant-house/pull/71)、Dの[PR #70](https://github.com/kot5432/vacant-house/pull/70)（状態は毎回再確認）
- **受入条件**：Codexによる変更レビュー + 本人の実際のテスト + EのPRレビュー。未接続画面は`not_connected`・実画面テスト`not_run`と記録

## 6. チームのレビューとスケジュール

**旧11/22・11/25・11/29・12/06・12/20の期限表は現行計画から除外しました。** 旧表の経緯はGit履歴から確認できます。実際の期限は[12/7開始の週別計画](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)のみを参照し、PR/Issueの状態が変わればEが調整します。

## 7. 実装前・配布前のチェック
- [ ] A〜D全員がPC環境をIssue #55に報告済み
- [ ] 最新のmainを取り込む方法を全員が理解
- [ ] 共通UI担当が決まり、仮tokenと共有部品の受け入れ方針を合意
- [ ] D/B/Cの型・Repository・判定/進捗境界が一致
- [ ] App.tsxやルーティング等の**共有編集者を指定**
- [ ] A/Cは初回Issueの小PR、B/Dは既存PRのレビュー対応範囲を最新Issue/PRで確認
- [ ] 公式活動公開の別人レビュー手続きがEとAで整合
- [ ] コード統合の実行/確認は担当者・環境・日付を記録

## 関連文書
- [A〜D期限入り個別計画](TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)
- [Git操作ルール](GIT_WORKFLOW_AND_BRANCH_RULES.md)
- [PowerShell + Git操作ガイド](../POWERSHELL_GIT_GUIDE.md)
- [PCセットアップ](../ALL_MEMBERS_PC_SETUP.md)
- [機能間API](STEP13_CROSS_FEATURE_INTERFACE_CONTRACT_20261119.md)
- [二入口UXと論理アーキテクチャ](DUAL_ENTRY_UX_SEARCH_ARCHITECTURE_REVIEW_20261121.md)
- [旧アーキテクチャ草案（履歴）](ARCHITECTURE_V1.md)／**現在の責任分界は[担当ファイル表](../roles/FILE_OWNERSHIP.md)・[ADR-030](ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)・[画面間の契約](STEP13_CROSS_FEATURE_INTERFACE_CONTRACT_20261119.md)を優先**
- [共通UIフォルダ案](FEATURE_MODULES_AND_GITHUB_ISSUES_PLAN.md)
