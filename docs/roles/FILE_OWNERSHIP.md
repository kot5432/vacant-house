# A〜D｜どのファイルに何を作るか（ファイル担当表）

> **2026-12-04 main確認・12/7開発開始用。** BのPR #71・DのPR #70は2026-12-04確認時点でOpen。**状態は固定ではないので、毎回GitHubのPRを開いて最新状態を確認**してください。 ここにあるパスは、①**mainに実在**、②**提出済みPR内に実在（まだmainにはない）**、③**新規作成を推奨する配置**の3種類です。③はまだ実在せず、GitHub Issue・既存コードと整合することを**Codexが編集前に確認**してください。ファイル名のためだけに既存コードをコピー・移動しないでください。
>
> **最初に読む**：[自分の担当ページ](README.md) → このファイル担当表 → [PowerShell・Codex操作](../POWERSHELL_GIT_GUIDE.md) → 自分のIssue最新コメント。

## まず知ること

- **全員でアプリは1つです。** A〜Dが別々にViteアプリを作ることはありません。
- **A/B/C/Dの担当ファイルは原則として自分だけが編集します**。共通接続が必要なら、まずIssueでEに相談。
- **`src/App.tsx`、`src/main.tsx`、`src/ui/**`、グローバルCSS、`package.json`、`package-lock.json`、TypeScript/Vite設定はEが編集を調整する共有ファイル**。A〜Dは指示なしに直接変更しません。
- `src/features/organizer/` はB/Cが同じフォルダを使いますが、**別々のファイル**を編集するため、同じファイルを同時編集しないでください。
- **保存の型はDが1つだけ作る**。B/Cがコピーや独自の正式型を作ると統合で問題になります。

## 今のmainに存在するもの

```text
src/
├── App.tsx                 ← E：全体の画面接続（mainに実在）
├── main.tsx                ← E：起動・スタイル読込（mainに実在）
├── style.css               ← E：全体スタイル（mainに実在）
├── ui/                     ← Eが共通管理（mainに実在）
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── FormField.tsx
│   │   ├── PageLayout.tsx
│   │   ├── StatusMessage.tsx
│   │   └── index.ts
│   └── styles/
│       ├── components.css
│       └── tokens.css
└── vite-env.d.ts           ← 環境定義：共有管理
```

**以下の機能別ファイルは、2026-12-04確認時点でmainにありません。** PRを提出しただけではmainや他のメンバーのPCに追加されません。

## A担当｜参加側 D00/D01/D02

| 作業するIssue | ファイル | 作る内容 | 状態 |
|---|---|---|---|
| [#34](https://github.com/kot5432/vacant-house/issues/34) | `src/features/participation/ParticipationEntry.tsx` | 「参加する／企画する」の二入口の表示部品。接続先はEと相談 | **推奨：未作成** |
| #34 | `src/features/participation/ActivityList.tsx` | 参加側一覧、地域・分野の絞込み、0件表示 | **推奨：未作成** |
| #34 | `src/features/participation/participation.module.css` | 参加画面専用スタイル。共通UIトークンを使う | **推奨：未作成** |
| [#35](https://github.com/kot5432/vacant-house/issues/35) | `src/features/participation/ActivityDetail.tsx` | 出典・確認日・対象・費用・募集・公式リンク等の詳細 | **後続の推奨：未作成** |

**Aは `src/App.tsx` を直接編集しない**。画面を全体につなげたい時はPRでEへ接続依頼。イベントデータはEが掲載承認したもののみ。**主催者のEventRecordを読み書きしない**。

## B担当｜企画入力 U02、判定 P01〜P12、U03読取

| 作業するIssue | ファイル | 作る内容 | 状態 |
|---|---|---|---|
| [#36](https://github.com/kot5432/vacant-house/issues/36) | `src/features/organizer/U02Form.tsx` | 基本6問の入力・未回答と未定の区別・入力保持 | **[PR #71](https://github.com/kot5432/vacant-house/pull/71)に実在／main未統合** |
| #36 | `src/features/organizer/U02Form.module.css` | U02専用スタイル | **PR #71に実在／main未統合** |
| [#37](https://github.com/kot5432/vacant-house/issues/37) | `src/features/organizer/rules/deriveParentTasks.ts` | P01〜P12の適用性・優先度・理由を入力から計算 | **推奨：未作成** |
| #37 | `src/features/organizer/PreparationTaskCard.tsx` | U03に表示する読取専用の準備タスクカード | **推奨：未作成** |
| #37 | `src/features/organizer/rules/deriveParentTasks.test.ts` | 判定ルールのテスト。既存のテスト環境に合わせて配置を調整 | **推奨：未作成** |

**Bが最初にすること**：PR #71のレビュー・修正。新しいU02Formを別名で作り直さない。Dの正式型とAPIを参照し、保存が未接続なら**保存済みと表示しない**。Cの進捗操作をBのカード内に独自実装しない。

## C担当｜U03進捗操作、U04編集

| 作業するIssue | ファイル | 作る内容 | 状態 |
|---|---|---|---|
| [#38](https://github.com/kot5432/vacant-house/issues/38) | `src/features/organizer/ParentTaskProgressControl.tsx` | 親タスクの状態変更・要再確認の表示と解除操作 | **推奨：未作成** |
| #38 | `src/features/organizer/ParentTaskProgressControl.module.css` | 進捗操作の専用スタイル | **推奨：未作成** |
| [#39](https://github.com/kot5432/vacant-house/issues/39) | `src/features/organizer/U04EventEdit.tsx` | 入力草稿の編集、保存・キャンセル・エラー表示 | **後続の推奨：未作成** |
| #39 | `src/features/organizer/U04EventEdit.module.css` | 編集画面の専用スタイル | **後続の推奨：未作成** |

**CはBの `PreparationTaskCard.tsx` や `U02Form.tsx` を勝手に編集しない**。Bの読取カードへCの操作部品をどう渡すかはB/C/Eで相談。保存はDのRepository APIを使う。**子タスクのチェック項目を追加しない**。本保存が未接続ならmockを明示する。

## D担当｜共通型、IndexedDB保存、JSONバックアップ

| 作業するIssue | ファイル | 作る内容 | 状態 |
|---|---|---|---|
| [#40](https://github.com/kot5432/vacant-house/issues/40) | `src/domain/types.ts` | EventInput、EventRecord、親進捗、JSON v1の型 | **[PR #70](https://github.com/kot5432/vacant-house/pull/70)に実在／main未統合** |
| #40 | `src/domain/repository.ts` | Repositoryの**10メソッド**と結果型の契約 | **PR #70に実在／main未統合** |
| [#41](https://github.com/kot5432/vacant-house/issues/41) | `src/storage/organizerDb.ts` | IndexedDB/DexieのDB定義 | **推奨：未作成** |
| #41 | `src/storage/organizerRepository.ts` | 作成・取得・更新・削除、revision/CAS等の実装 | **推奨：未作成** |
| #41 | `src/features/organizer/U01EventList.tsx` | 自分の企画一覧画面 | **推奨：未作成** |
| [#42](https://github.com/kot5432/vacant-house/issues/42) | `src/storage/backupV1.ts` | JSON v1書出し・検証・プレビュー・安全な取込 | **後続の推奨：未作成** |

**Dが最初にすること**：PR #70のレビュー・B/Cとの型確認。**#41/#42へ進むのは#40の統合とAPI境界の確認後**。保存成功・失敗・競合を区別し、JSONは100件・2MiBの既定上限を守る。上の未作成ファイル名は、既存APIの責務に合わせて必要なら変更を相談する。

## E担当｜全体接続・共通部品・レビュー

| ファイル群 | Eの責任 |
|---|---|
| `src/App.tsx` | Aの参加画面とB/C/Dの企画画面をつなぐ入口・画面遷移の調整 |
| `src/main.tsx`、`src/style.css` | 起動処理、共通CSSの読み込み |
| `src/ui/**` | 共通UI部品・デザイントークン・スタイルの変更調整 |
| `package.json`、`package-lock.json`、`tsconfig*.json`、`vite.config.ts` | 依存関係・設定変更の調整 |
| `docs/roles/**`、`docs/v3/README.md` | 担当・仕様の正本と最新版の案内 |

**「Eだけがコードを書く」という意味ではありません。** 共通部分の変更は、作業担当をIssue/PRで決め、Eが衝突を調整します。

## 新しいPRがマージされたときの更新方法（E担当）

1. mainの実際の`src/`構成と、[PR #70](https://github.com/kot5432/vacant-house/pull/70)・[PR #71](https://github.com/kot5432/vacant-house/pull/71)などの状態を確認する。
2. **PR内に実在／main未統合**が**mainに実在**へ変わったファイルだけ、状態欄を更新する。まだ存在しない推奨パスを実装済みと書かない。
3. 必要に応じてA〜Dの「今のIssue」「次のIssue」も更新する。既存PRを同じ機能で作り直す指示は出さない。
4. 更新が必要な場合は担当者に知らせる。古い日時の一覧より**GitHubの実際のファイル・PR・Issue**を優先する。

## Codexに編集前に必ず聞くこと

```text
まず AGENTS.md、docs/roles/FILE_OWNERSHIP.md、自分の担当ガイド、
現在のIssue本文・最新コメントと採用済みADRを読んでください。
mainと自分の作業ブランチの既存ファイルも確認してください。

1. 今回新規作成するファイル（パスを全部）
2. 今回編集する既存ファイル（パスを全部）
3. それぞれ何のために必要か
4. 他担当やEの共有ファイルへ影響しないか
5. そのファイルはmainにある／既存PRにある／まだない、のどれか

以上を先に説明してください。まだ編集・Commit・Pushしないでください。
ファイル名がこのガイドと違う場合は重複を作らず、理由を説明してください。
```

## PR提出前のチェック

- [ ] 自分のIssueの範囲だけを実装した
- [ ] `git status`で**新規作成ファイルも含めて**意図しない変更がない
- [ ] `git diff`と新規ファイルの内容を確認した
- [ ] E管理の共有ファイルに勝手な変更がない（必要なら事前相談）
- [ ] `npm run typecheck`・`npm run build`・必要な画面テストの結果を記録
- [ ] 未実装/mock/not_runを正直に記載
- [ ] PRをEに依頼し、レビュー後にmainへ統合する

## 関連
[担当別ガイド](README.md)／[共通UIの編集境界](../v3/SHARED_UI_IMPLEMENTATION_AND_OWNERSHIP_20261121.md)／[型/API契約](../v3/STEP25_TYPESCRIPT_DOMAIN_TYPES_AND_REPOSITORY_SIGNATURES_20261119.md)／[開発日程](../v3/TEAM_INDIVIDUAL_DEVELOPMENT_SCHEDULE_PROPOSAL_20261121.md)
