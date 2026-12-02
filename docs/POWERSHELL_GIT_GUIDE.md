# PowerShell + Git + Codex｜操作ガイド（A〜D）

> **GitHub Desktopは使用しません。** Windows PowerShellでGitを実行し、Codexで編集、GitHubのWeb画面でPRを作成します。アプリは1つだけ。**機能開発中にmainへ直接コミット・Pushしない**でください。担当と仕様は [Codex開発入口](CODEX_START_HERE.md) を参照。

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

## 2. Codexで開発する
1. Codexで**このリポジトリのルートフォルダ**を開き、`AGENTS.md` と [共通開発ガイド](CODEX_START_HERE.md)、**担当Issueの本文・最新コメント**を確認させる。IssueにアクセスできないCodexには、Issue本文を共有する。
2. **編集する前に**変更範囲・変更予定ファイル・完成条件をCodexに説明させ、担当外のファイルは無断で変更させない。
3. 実装後にPowerShellで次を実行：

   ```powershell
   npm run typecheck
   npm run build
   npm run dev
   ```

   `npm run dev` は表示されたURLをブラウザーで開いて試す。終了はターミナルで `Ctrl+C`。実行できない場合はPRに `not_run` と理由を書く。必要に応じて `npm run doctor` を実行。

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
4. **Create pull request** → E（@kot5432）にレビュー依頼。レビューで修正が必要なら**同じブランチにCommit/Push**すれば同じPRに反映される。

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
