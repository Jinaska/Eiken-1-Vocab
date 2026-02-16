# BTS VocabMaster 公開手順

このアプリは「静的サイト（Static Site）」として作られているため、以下のサービスを使って無料で簡単に公開できます。ビルドコマンドなどは不要です。

## 方法1：Vercel（推奨・最も簡単）
Vercelは非常に高速で、ドラッグ＆ドロップで公開できます。

1. [Vercel](https://vercel.com/)のアカウントを作成（GitHubアカウントなどがあればすぐログインできます）。
2. ダッシュボードの「Add New...」→「Project」を選択。
3. GitHub連携をしていない場合は、CLIツールを使うか、以下の方法を使います：
   - **Netlify** の方がドラッグ＆ドロップ機能がわかりやすいかもしれません（後述）。

### Vercel CLIを使う場合（エンジニア向け）
ターミナルで以下のコマンドを実行します：
```bash
npm i -g vercel
vercel login
vercel
```
これだけでデプロイが完了し、URLが発行されます。

---

## 方法2：Netlify（ドラッグ＆ドロップでOK）
GUIだけで完結する一番簡単な方法です。

1. [Netlify Drop](https://app.netlify.com/drop) にアクセスします（ログインが必要な場合があります）。
2. 以下のフォルダを**フォルダごと**ブラウザ画面にドラッグ＆ドロップします：
   - フォルダパス：`/Users/sophie/.gemini/antigravity/playground/vector-eagle`
3. 数秒でアップロードが完了し、公開URLが発行されます。

---

## 方法3：GitHub Pages（GitHubユーザー向け）
ソースコードをGitHubで管理する場合に便利です。

1. GitHubに新しいリポジトリを作成し、コードをプッシュします。
2. リポジトリの **Settings** > **Pages** に移動します。
3. **Source** を `Deploy from a branch` に設定。
4. **Branch** を `main` (または `master`) / `/(root)` に設定して Save します。
5. 数分後、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます。

## 注意点
- **音声機能**：削除済みですので、ブラウザのセキュリティ制限などを気にする必要はありません。
- **更新**：Netlifyのドラッグ＆ドロップの場合、更新するたびに新しいフォルダをドロップする必要があります。頻繁に更新する場合はGitHub連携をおすすめします。
