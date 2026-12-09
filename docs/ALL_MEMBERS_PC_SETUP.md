# A〜D共通｜Windows PCの開発準備（初心者向け）

> **現在の操作方法は PowerShell + Git + Codex です。GitHub Desktopは使いません。**
> 初回のセットアップが済んでいる人は再インストール・再Cloneをしないでください。まず[担当別ガイド](roles/README.md)と[PowerShell操作ガイド](POWERSHELL_GIT_GUIDE.md)へ進みます。

## 0. 何のために準備するの？

**全員が同じReactアプリを、それぞれのPCで開いて動かせるようにするため**です。自分の担当ブランチで開発し、Codexに手伝ってもらい、PRでEに確認してもらいます。

## 1. 必要なもの

| 必要なもの | 何に使う？ | 確認方法 |
|---|---|---|
| **Git** | GitHubから取得・変更を記録 | `git --version` |
| **PowerShell** | Git・npmコマンドを入力 | WindowsでPowerShellを開く |
| **Node.js v26.13.1** | アプリを実行・ビルド | `node --version` |
| **npm** | 依存ライブラリをインストール | `npm --version` |
| **Codex** | 仕様確認・プログラム作成の支援 | 自分のリポジトリを作業対象にする |
| **GitHubアカウント** | Issueの確認・PR提出 | リポジトリにアクセスできる |

- [Gitの公式ダウンロード](https://git-scm.com/downloads/win)、[Node.js公式サイト](https://nodejs.org/en/download)を使用します。
- インストール方法がわからない場合はEに相談。管理者権限やPowerShellのセキュリティ設定をエラー回避のためにむやみに変更しない。
- EのPCでは共通lockfile・Node v26.13.1・ビルド等を確認済みですが、**A〜D本人のPCでも確認が必要**です。

PowerShellで：

```powershell
git --version
node --version
npm --version
```

Node.jsの表示が `v26.13.1` でない場合は、現在の管理方法に従ってバージョンをそろえてから先へ進みます。Node管理方法を無理に混在させないでください。

## 2. 自分のPCにコードがあるか確認

**以前に `vacant-house` をCloneした人はもう一度Cloneしません。** 既存フォルダを使います。

初めて取得する人だけ、PowerShellを開いて保存したい親フォルダへ移動し、次を実行：

```powershell
git clone https://github.com/kot5432/vacant-house.git
cd vacant-house
```

すでに取得済みなら、PowerShellで自分の `vacant-house` フォルダへ移動してから：

```powershell
git status
git branch --show-current
```

- `fatal: not a git repository` が出たら、今いる場所が違います。フォルダを確認してEへ相談。
- **未Commitの変更があるときは、勝手に捨てたりPullしたりしない**。状態を確認してEへ相談。

## 3. 最新mainを取得する（未Commitの変更がない場合）

```powershell
git status
git switch main
git pull --ff-only origin main
```

途中で止まったらエラーメッセージを確認し、**`git reset --hard`、`git clean -fd`、`git push --force` は実行しない**。

すでに担当ブランチで作業中の人は、上のコマンドを機械的に実行せず[作業途中の安全なFetch→Merge](POWERSHELL_GIT_GUIDE.md#開発途中で他の人の変更を取り込むa〜dの安全な基本手順)を確認します。

## 4. 依存関係をインストールし、起動を確認する

```powershell
npm ci
npm run doctor
npm run typecheck
npm run build
npm run dev
```

- `npm ci`：GitHubの `package-lock.json` に合わせてインストールする。**`npm install` で独自のlockfileを作り直さない**。
- `doctor`：開発環境の条件を確認。
- `typecheck`：TypeScriptのエラーを確認。
- `build`：アプリをビルドできるか確認。
- `dev`：表示されたローカルURLをブラウザーで開き、表示を確認。終了はPowerShellで `Ctrl+C`。

**成功した場合だけ成功と報告**します。実際に実行しなかった項目は `not_run` と記録します。

## 5. 自分の担当ブランチを確認する

| 担当 | 最初のIssue | 初回作業ブランチ |
|---|---|---|
| A | [#34](https://github.com/kot5432/vacant-house/issues/34) | `feature/34-participation-entry` |
| B | [#36](https://github.com/kot5432/vacant-house/issues/36) | `feature/36-organizer-input` |
| C | [#38](https://github.com/kot5432/vacant-house/issues/38) | `feature/38-parent-progress` |
| D | [#40](https://github.com/kot5432/vacant-house/issues/40) | `feature/40-domain-types` |

**BとDは最初のPRが提出済み**（2026-12-02時点）。同じブランチを勝手に作り直さず、まずPRの最新状態を確認してください。次のIssueでは最新mainから**新しいブランチ**を作ります。詳しい操作は[PowerShell + Gitガイド](POWERSHELL_GIT_GUIDE.md)へ。

## 6. 確認結果を報告する

[Issue #55](https://github.com/kot5432/vacant-house/issues/55)に、**自分で実際に確認した結果**をコメントしてください。

```text
【PC開発環境の確認】担当：A/B/C/D
git --version：
node --version：
npm --version：
npm ci：成功／失敗／not_run
npm run doctor：成功／失敗／not_run
npm run typecheck：成功／失敗／not_run
npm run build：成功／失敗／not_run
npm run dev と画面表示：成功／失敗／not_run
今の作業ブランチ：
困っていること：
```

個人のWindowsユーザー名、パスワード、アクセストークン等は投稿しないでください。

## 準備ができたら

**[A〜D担当別の入口](roles/README.md) → [Codex開発ガイド](CODEX_START_HERE.md) → [PowerShell操作ガイド](POWERSHELL_GIT_GUIDE.md)** の順に見て開発してください。

**新スケジュールは[2026年12月7日開始](v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)。** CI・Vercel公開・外部アンケート配布・応募送信は別途確認する工程です。
