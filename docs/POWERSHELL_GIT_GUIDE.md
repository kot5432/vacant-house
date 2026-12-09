# PowerShell + Git + Codex｜操作ガイド（A〜D）

> **GitHub Desktopは使用しません。** Windows PowerShellでGitを実行し、Codexで編集、GitHubのWeb画面でPRを作成します。アプリは1つだけ。**機能開発中にmainへ直接コミット・Pushしない**でください。**自分の担当と今の仕事は [A〜D担当別ガイド](roles/README.md)**、全体の流れは [Codex開発入口](CODEX_START_HERE.md) を参照。

## 最初に（すでに環境確認・clone済みの人）
1. PowerShellを開き、**自分の `vacant-house` フォルダ**に移動します。移動例（パスは自分の環境に置き換える）：

   ```powershell
   Set-Location "C:\path\to\vacant-house"
   git status
   git branch --show-current
   ```

   リポジトリの場所がわからなければCodexに**パスの特定だけ**を相談。個人パス・ユーザー名・トークンをGitHubのIssueへ投稿しないこと。
2. 未コミットの作業が残っていたら**先に中断してEへ相談**。他人の作業を消さない。

## はじめに：Fetch・Pull・Mergeの違い

**どれも「GitHubにある他の人の変更を自分のPCに取り込む」ときに使いますが、役割が違います。**

| 操作 | 一言でいうと | 作業中のファイルは？ |
|---|---|---|
| **Fetch**（フェッチ） | GitHubの**最新情報だけを取得**する | **変わらない** |
| **Pull**（プル） | 最新情報を取得して、**今いるブランチへ反映**する | **変わることがある** |
| **Merge**（マージ） | 取得済みの変更を、**今いるブランチへ合体**する | **変わることがある** |

- `git fetch origin`：最新の状態を知る。今の編集内容を勝手に書き換えない。
- `git pull --ff-only origin main`：通常は**mainブランチにいるとき**に使い、GitHubのmainを自分のmainへ取り込む。履歴が分かれている場合は無理に統合せず停止する。
- `git merge origin/main`：通常は**自分のfeatureブランチにいるとき**に使い、すでに取得したmainの変更を取り込む。
- `git pull`は内部で**Fetch＋統合（設定によってMergeまたはRebaseなど）**を行う。どのブランチにいるかで反映先が変わるので、**いきなりPullする前に現在のブランチを確認**しよう。

### 自分の作業が消えないか心配なとき

**通常のFetch/Pull/Mergeは、作業を勝手に捨てるための操作ではありません。** ただし、編集内容が同じ部分に重なると**競合（コンフリクト）**が発生し、どちらの変更を残すか人が確認する必要があります。解決方法を間違えると変更が失われる可能性があります。

| 作業状態 | まず何をする？ |
|---|---|
| **まだ編集していない** | そのまま下の更新手順へ |
| **編集したけどCommitしていない** | `git status`で確認。**更新操作は一旦止める**。必要なら作業用ブランチで変更を確認してCommitする。迷ったらEへ相談 |
| **編集してCommit済み** | `git fetch origin` → `git merge origin/main`で統合を試せる。競合したら止めてEへ相談 |
| **他の人と同じ箇所を編集した** | 競合の可能性あり。**無理に選ばずEと関係担当へ相談** |

**大切**：Commitは「変更の記録」であり、PushしなければGitHubには送られません。途中のコードをCommitしてもよいですが、**完成したことにはなりません**。

### 開発途中で他の人の変更を取り込む（A〜Dの安全な基本手順）

**前提：自分のfeatureブランチにいて、未Commitの変更がないこと。** PowerShellで順番に実行します。

```powershell
git branch --show-current
git status
git fetch origin
git merge origin/main
git status
```

- **1行目**：`main`ではなく、自分の `feature/...` と表示されるか確認。
- **2行目**：`working tree clean` など、未Commitの作業がないことを確認。変更が残っていたら、**ここで止める**。
- **3行目**：GitHubから最新情報だけ取得する（編集中のファイルは変わらない）。
- **4行目**：最新mainの変更を自分のfeatureブランチに合体する。
- **5行目**：結果を確認する。競合が表示されたら、そこで止めてEに相談する。

**途中で編集していて変更が残っている場合はどうする？**

```powershell
git branch --show-current
git status
git diff
```

自分のfeatureブランチだと確認し、差分を見てから、**意図したファイルだけ** `git add <ファイル名>` → `git diff --cached` → `git commit -m "wip: 作業途中を保存"` として記録できます。**間違っている変更・秘密情報が含まれないか必ず確認**。どの変更をCommitすべきか判断できなければ止めてEに相談してください。その後、上のFetch→Merge手順へ進みます。

> **特に注意**：`git reset --hard` / `git clean -fd` / `git push --force` は、今回の初心者チームでは勝手に使いません。競合時も勝手に片方を全採用しないでください。

---

## 1. 作業の前にmainを取り込む

```powershell
git status
git fetch origin
git switch main
git pull --ff-only origin main
```

`git switch main` / `git pull` で未コミット変更・衝突が出たらそこで止める。**`git reset --hard`、`git clean -fd`、`git push --force` は実行しない**。

### 最初のIssueでは、すでに作成されたブランチを利用
| 担当 | Issue | 既存ブランチ |
|---|---|---|
| A | #34 | `feature/34-participation-entry` |
| B | #36 | `feature/36-organizer-input` |
| C | #38 | `feature/38-parent-progress` |
| D | #40 | `feature/40-domain-types` |

```powershell
# 例：Aの場合。担当に応じてブランチ名を置き換える
git switch feature/34-participation-entry
git merge origin/main
git status
```

`git switch` でブランチが見つからない場合は、`git branch -a` で確認してからEに相談。**最初のブランチを勝手に作り直さない**。

### 次のIssueでは新しいブランチを作る
**前のPRがmainへマージされ、mainをPullした後**に実行します。

```powershell
git switch main
git pull --ff-only origin main
git switch -c feature/35-activity-detail
```

`feature/35-activity-detail` はAのIssue #35の**例**。B/C/Dは必ず**自分の次のIssue番号と内容**で新しいブランチ名に置き換える。

## 2. Codexで開発する（初めてでも迷わない手順）

**最初に [自分の担当ページ](roles/README.md) を開き、「今回作るもの」と「まだ作らないもの」を確認します。**

**ここでやるのは「担当Issueの小さな機能を1つ作る → Codexでコードレビュー → 自分のPCで確認する」ことです。** まずは[初心者向け7ステップ](roles/README.md)のどこにいるか確認してください。 Codexはコードを書く手助けをしますが、**何を作るか決める・変更を確認するのは本人**です。操作環境によってCodexの画面やボタン名は異なるため、以下では共通する流れを説明します。

### 2-1. 開発する場所を確認する

1. PowerShellでリポジトリ（`vacant-house`）のフォルダへ移動します。
2. 次の2行を実行します。

   ```powershell
   git branch --show-current
   git status
   ```

3. **自分の `feature/...` ブランチであること**を確認してください。**`main` なら作業を始めません。**
4. 未Commitの変更が表示された場合は、以前の作業の可能性があります。無理に取り消さず、内容が分からなければEに相談します。
5. Codexで**PC上のこのリポジトリのルートフォルダ**を作業対象として開きます。**GitHubのWebページだけを開いても、PCのファイルを編集していることにはなりません。** Codexに今のフォルダ名・ブランチ名を確認させてください。

### 2-2. 共通の「最初の指示」をCodexに送る（まだ編集させない）

**最新版の指示は[CODEX_START_HERE.md「Codexへの最初の指示」](CODEX_START_HERE.md)に1つだけ置いています。** このページに古い指示文を重複して掲載しません。

1. [A〜Dファイル担当表](roles/FILE_OWNERSHIP.md)から、自分の担当ファイルを確認。
2. [共通の指示文](CODEX_START_HERE.md)をコピーし、担当A/B/C/DとIssue #XXを置き換えてCodexに送る。
3. Codexの回答を確認し、**計画だけ**出た段階で止める。編集開始は本人が確認してから。

**すでにPR提出済みのB（#71）・D（#70）は最新PRとコメントを確認してから修正**。状態は毎回GitHubで再確認してください。Issueにアクセスできなければ、そのことを伝え、Issue本文とコメントをCodexへ共有してください。

### 2-3. Codexの「実装前の説明」を自分で確認する

Codexの返答に、少なくとも次の4つがあるか確かめます。

- **作るもの**：担当Issueの最初の範囲だけになっているか
- **変えるファイル**：各パスがmainに存在／既存PRに存在／まだない、のどれかを示したか。他担当のコードや`src/App.tsx`・共通UIなどを勝手に変更しないか
- **完成条件**：画面や型をどのように確かめるのか
- **依存関係**：Dの型、B/Cの画面など未完成部分を「完成した」としていないか
- **画面の接続状態**：作ったコンポーネントが現状のアプリで表示可能か、表示できなければEのどの接続作業が必要か

分からない説明があれば、たとえば **「中学生にも分かる言葉で、どの画面に何が追加されるか説明してください」** と聞いて大丈夫です。**自分が理解できないまま「全部作って」と依頼しないこと**。

### 2-4. 問題なければ、最初の小さな部分だけ作ってもらう

```text
説明を確認しました。今回合意した小さな範囲だけ実装してください。
ほかの担当のファイル、採用済みADR、共有設定は無断変更しないでください。
既存のsrc/ui/componentsを再利用してください。
保存APIが未完成ならmockと明示し、保存できたふりをしないでください。
完成したら、変更ファイル・動作・未完成部分・テスト方法を教えてください。
App.tsxなどE管理ファイルへの接続が未完了ならnot_connectedと示し、実画面テストを実施済みにしないでください。
Commit、Push、PR作成、mainへのマージ、デプロイはまだ行わないでください。
```

変更が大きくなりそうなら「まず画面表示だけ」「まず型定義だけ」など、さらに小さく区切ります。

### 2-5. 実装後、Codexにコードレビューを頼む（必須）

**ここが追加された大事な手順です。コードができても、まだPRは出さないでください。**

1. [Codex共通ガイドの「実装後レビュー用の指示」](CODEX_START_HERE.md)をコピーして送信します（「Codexへの実装後レビュー用の指示」の見出し）。
2. Codexに**担当Issueと正式仕様に照らして**、バグ・他担当のファイル変更・重複・テスト不足を調べてもらいます。
3. 指摘があったら内容を読んで、**重大な問題を先に修正**します。修正後はもう一度Codexで確認します。
4. 問題が見つからなくても、**それだけで動作確認済みにはなりません**。次の手順を本人が行います。

Codexが難しい説明をしたら、「どのファイルの、どの問題か。どうすれば直せるかを初心者にもわかる言葉で教えて」と聞いてください。**わからない指摘は勝手に無視せずEに相談**。

### 2-6. Codexの変更を自分でも確認する

PowerShellで次を実行します。

```powershell
git status
git diff --stat
git diff
```

確認すること：

- 変更したファイルが、自分の担当範囲に収まっているか
- 意図しない削除、関係ないファイル・新しい依存パッケージの追加がないか
- `node_modules`、`dist`、パスワード、トークンなどが変更対象に入っていないか
- `git diff` に表示されない**新規ファイル**があれば `git status` でファイル名を確認し、中身もエディタで確認する（未追跡の新規ファイルは通常の`git diff`に出ません）

怪しい変更があれば、**「この変更はなぜ必要ですか。担当Issueとの関係を説明してください」** とCodexに聞きます。**理由が分からない変更はPRへ入れない**でください。

### 2-7. PowerShellとブラウザーで実際に試す

```powershell
npm run typecheck
npm run build
npm run dev
```

- `typecheck`：TypeScriptの型エラーがないかを確認
- `build`：アプリをビルドできるか確認
- `dev`：表示されたローカルURLをブラウザーで開き、実際に画面や操作を試す。終了は `Ctrl+C`

**重要：まだApp.tsxに接続されていない画面部品は、devサーバーを起動しただけではその画面を操作できません。** E管理ファイルを勝手に編集して無理につなげず、コンポーネント未接続を`not_connected`、操作テスト未実施を`not_run`としてPRに記録し、Eに画面接続を依頼します。画面なしの型/API変更では実画面テストを必須としません。

**「Codexが成功と言った」だけでなく、本人が実行結果を確認します。** エラーが出た場合は、表示された内容をCodexに渡し、**担当範囲で直せる原因だけ**修正します。他担当や設計変更が必要ならEに相談してください。

**各担当が最低限確かめること**

| 担当 | まず手で試すこと |
|---|---|
| **A #34** | Appへの接続が済んでいれば、参加／企画の2入口から移動できるか、活動が0件でも案内が表示されるか。未接続ならその事実を記録 |
| **B #36** | PR #71にあるU02の既存実装を確認。画面接続済みの場合のみ基本6問の操作を確認し、未接続なら`not_run` |
| **C #38** | 画面接続済みの場合のみ親タスクの進捗操作を確認。`completed`と`needsRecheck`の扱いは単体レベルでも点検 |
| **D #40** | PR #70の既存型が契約に一致するか、`typecheck`と`build`が成功するか。画面のない変更を画面テスト済みと書かない |

試せなかったことは **`not_run`（未実施）** と理由をメモします。既存アプリが起動できない場合、成功したことにせずエラーを共有してください。

### 2-8. PRへ渡す前にCodexに説明させる

```text
今回の変更を、レビューするE担当が理解できるように整理してください。
1. 関連Issue番号と実装した範囲
2. 変更したファイルと、その理由
3. まだ作っていない部分（mockや未接続・not_connectedも含む）
4. 実際に実行したコマンドと成功/失敗
5. 手で確認した操作と、未実施（not_run）の項目
6. 他担当との接続やレビューで注意してほしい点
推測で「テスト成功」「完成」と書かないでください。
```

**Codexレビューの指摘を解消し、自分でテストした結果を確認してから**、次の「3. 差分を見てCommit / Push」へ進みます。CodexにGit操作を全部任せず、**本人がPowerShellで差分を確認してからCommit・Pushする**のがチームの基本です。

**注意：現時点の`package.json`に`npm test`はありません。** 自動テストが必要なときはEへ相談。`npm run typecheck`と`npm run build`が成功しても、振る舞いが正しいことの証明にはなりません。

## 3. 差分を見てCommit / Push
```powershell
git branch --show-current
git status
git diff
git diff --stat
```

**`main` と表示されたらコミットせず停止。** 想定外のファイルや秘密情報がないか確認。

```powershell
# 自分で確認したファイルだけを追加する（実ファイル名に置き換える）
git add src/your-feature-file.tsx
git diff --cached
git commit -m "feat: 担当機能を追加"
git push -u origin HEAD
```

- `git add .` を機械的に使わず、対象ファイル名を指定する。
- `git push -u origin HEAD` は現在の作業ブランチをGitHubにPushする。**必ず事前に `git branch --show-current` でmainでないことを確認**する。
- コミットする変更がなければ `git commit` は実行しない。

## 4. GitHubのWeb画面でPRを作り、Eに依頼
1. [リポジトリのPull requests](https://github.com/kot5432/vacant-house/pulls) → **New pull request**。
2. **base = main、compare = 自分のfeatureブランチ**を選択。
3. タイトルと本文に次を記載：
   - 関連Issue番号
   - 実装したこと／未実装のこと
   - 変更ファイル
   - 実際に行ったテストと結果・`not_run`
   - 他担当への影響・相談事項
4. **Codexレビュー・本人のtypecheck/build・可能な画面確認の結果をPR本文に書く**。画面未接続なら`not_connected`、未実施は`not_run`と明記する。
5. **Create pull request** → E（@kot5432）にレビュー依頼。レビューで修正が必要なら**同じブランチにCommit/Push**すれば同じPRに反映される。

```powershell
# 修正時：作業ブランチにいることを確認
git branch --show-current
git status
git add src/your-feature-file.tsx
git commit -m "fix: レビュー指摘に対応"
git push
```

Eがレビューと必要な確認を終えた場合のみ、**Eがmainへマージ**する。PRを提出しただけで完了扱いしない。

## 5. Eのマージ後にPullし、次のIssueへ

```powershell
git status
git switch main
git pull --ff-only origin main
```

- **マージ済みの自分の古いブランチを再利用しない**。次のIssueなら上記の「新しいブランチ」を作る。
- **別のPRで作業中のブランチ**があれば、そのブランチへ `git switch <branch>` して `git merge origin/main`（先に `git fetch origin`）を行う。
- チームに共有しておく内容：今回完了した機能、次のIssue、残るmock/不具合。
- 作業が終わったら担当Issueの受入条件とレビュー結果を確認してクローズ。

## 困ったとき
| 状況 | 安全な対応 |
|---|---|
| `git switch`が拒否される | 変更を破棄せず、`git status`を見てEへ相談 |
| `git pull`で止まる | `git status`を共有。内容を消してやり直さない |
| `git merge`で衝突 | `git status`を確認してE・関係担当へ相談。無断の一括採用・force push禁止 |
| `npm run build`が失敗 | エラーを担当Issueで相談。未検証を成功と書かない |
| CodexがIssueを読めない | Issue本文と最新コメントを共有してから進める |
| GitHubの認証が失敗 | Git Credential Manager等の通常の認証を使う。パスワードやトークンをチャットに貼らない |

初回環境構築が必要な場合のみ [PCセットアップ](ALL_MEMBERS_PC_SETUP.md) を参照してください。
