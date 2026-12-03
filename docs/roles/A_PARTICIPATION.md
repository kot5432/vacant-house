# A担当｜地域活動に参加する画面

**どのファイルを作成・編集する？**：[A〜Dファイル担当表](FILE_OWNERSHIP.md)（既存PR内のファイルと新規作成候補を区別）。


**開発スケジュール（2026/12/7開始）**：[担当別の週ごとの目標と期限](../v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。旧11月の期限ではなくこちらを参照。すでに提出したPRは再作成しない。


> **2026-12-02版｜このページは担当者の「今やること」を示す入口です。** 仕様は担当Issueと採用済みADRを優先します。過去のIssue本文にあるGitHub Desktop・11月の予定・環境未完成の記述は古い情報です。PC操作の共通手順は[PowerShell + Git](../POWERSHELL_GIT_GUIDE.md)、Codexの操作は[同ガイドの手順2](../POWERSHELL_GIT_GUIDE.md#2-codexで開発する初めてでも迷わない手順)を見てください。

## 最初に毎回すること
1. **下の「今のIssue」と「PRの状態」を確認**。すでに提出したPRがあるなら、同じ機能を作り直さない。
2. PowerShellで `git branch --show-current` と `git status` を実行。**mainで開発せず、未Commitの変更を勝手に破棄しない**。
3. Codexには `AGENTS.md`、このページ、担当Issueの**本文と最新コメント**、関係するADRを読ませる。読めない場合は本文を共有。
4. **まず実装計画だけ**出してもらい、変更ファイル・完了条件を自分で確認してから小さく実装。
5. **実装後は必ずCodexにコードレビューを依頼**し、重大な指摘を修正する。次に自分で`npm run typecheck`、`npm run build`、可能な場合は`npm run dev`で画面を確認する。失敗・未実施（`not_run`）・画面未接続（`not_connected`）はPRに書く。
6. Codexレビューと自分の確認が終わったら、差分確認→Commit・Push→GitHubでPR→**E @kot5432**へレビュー依頼。レビューが必要なPRはEの確認なしにmainへマージしない。

**困ったら：** 担当Issueへ「何をした／何が起きた／どの判断が必要か」を書いてEへ相談。型や共通UIに関係することは他担当にも共有します。

## 自分は何を作る？

**最初に作る予定のファイル**：`src/features/participation/ParticipationEntry.tsx`（二入口）と `src/features/participation/ActivityList.tsx`（一覧/0件）。どちらも**提案パス・mainには未作成**。`src/App.tsx`の接続はEへ依頼。詳しくは[ファイル担当表](FILE_OWNERSHIP.md)。

**「イベントに参加したい人」が、アプリの入口から地域活動を探し、正しい公式情報へ進める画面**です。主催者の入力・保存機能は担当しません。

- **今のIssue：[ #34 D00・D01](https://github.com/kot5432/vacant-house/issues/34)**。最初の小PRは「参加する／企画する」の2入口と、公開承認された活動が**0件でも使える一覧**。
- **次のIssue：[ #35 D02](https://github.com/kot5432/vacant-house/issues/35)**。出典・確認日・対象・費用・募集状況・公式リンクを示す活動詳細。**#34をレビュー・main統合してから**最新mainで新ブランチを作る。
- 初回作業ブランチ：`feature/34-participation-entry`。PRを作成済みかは[Pull requests](https://github.com/kot5432/vacant-house/pulls)で確認。

## #34で最初に作る順番
1. D00：「参加する」「企画する」を選ぶ入口。参加するを押したらD01へ移動。
2. D01：地域・分野の絞り込みと、**掲載承認済み0件**の空状態。「まだ掲載できる活動がありません」等と案内する。
3. 戻る操作で検索条件が不自然に消えないことを確認。
4. 320px程度の狭い画面、キーボード操作で問題がないか確かめる。

**まだ作らない**：申込フォーム、参加者管理、実在イベントの架空掲載、主催者のEventRecordとの結合、#35の詳細画面。

## 他担当とのつながり
- E：掲載してよい活動、確認日、公式出典、掲載停止条件を決める。**Eの承認がない活動を一覧に出さない。**
- B：D00の「企画する」入口からU01/U02へ進む責務を相談。画面を二重に作らない。
- D：**参加活動カタログと主催者の保存データは別物**。IndexedDBの主催者記録に活動を混ぜない。

## 実装後からPRまで（初心者向け）

**作り終わったら、次の順番です。Codexの「大丈夫」という回答だけではPRを出しません。**

1. **Codexにコードレビューを依頼**：[共通の実装後レビュー指示](../CODEX_START_HERE.md)をコピー。担当Issueと設計どおりか、バグや不要な変更を確認。
2. **問題を修正して再確認**：重大な指摘を放置しない。意味が分からなければEへ相談。
3. **自分でコマンドを実行**：PowerShellで`npm run typecheck` → `npm run build`。画面がアプリに接続されている場合は`npm run dev`でブラウザーを開いて操作する。
4. **確認結果をメモ**：成功・失敗・未実施を区別する。画面未接続は`not_connected`、その画面の操作テストは`not_run`。E管理の`src/App.tsx`を勝手に編集しない。
5. **差分を見てPRを出す**：`git status`・`git diff`・新規ファイルを確認し、実際のレビュー結果とテスト結果をPRに書く。

**Aの確認例**：参加／企画の入口と0件一覧。まだ`App.tsx`に接続されていなければ、画面操作テストは`not_run`と記載しEへ接続依頼。

詳しい順番とコピー用指示は[Codex共通ガイド](../CODEX_START_HERE.md)の「Codexへの実装後レビュー用の指示」、PowerShellの操作は[手順2-5以降](../POWERSHELL_GIT_GUIDE.md)を参照してください。

## PR前に自分で確認
- [ ] **Codexの実装後コードレビューを行い、重大な問題を直した（問題や保留事項があればPRに記載）**
- [ ] 「参加する」から0件一覧に進める
- [ ] 0件でもエラーや偽のイベントが表示されない
- [ ] 絞り込み・戻る・狭い画面・キーボードを確認（できなければ`not_run`）
- [ ] PRに担当範囲・変更ファイル・未実装・検証結果を書く

## Codexに送る担当専用の指示（まず説明だけ）
```text
私はA担当、Issue #34です。AGENTS.md、docs/roles/A_PARTICIPATION.md、
Issue #34本文と最新コメント、ADR-030、共通UIの使い方を確認してください。
最初はD00の2入口とD01の承認済み0件一覧だけ作ります。
実在イベントのデータや公式リンクは創作しないでください。
編集前に、今回の範囲・変更予定ファイル・動作確認方法と他担当への影響を説明してください。
まだ編集・Commit・Pushはしないでください。
```

関連：[ADR-030](../v3/ADR_030_TOYAMA_PARTICIPATE_AND_ORGANIZE_MVP_SCOPE_ADOPTED.md)／[共通UI](../v3/SHARED_UI_IMPLEMENTATION_AND_OWNERSHIP_20261121.md)／[画面契約](../v3/STEP14_SCREEN_BEHAVIOR_AND_ERROR_MATRIX_20261119.md)
