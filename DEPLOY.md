# BTS VocabMaster GitHub公開手順

以下の手順で、作成したアプリをあなたのGitHubアカウントで公開できます。

## ステップ1：GitHubに新しいリポジトリを作成
1. ブラウザで [GitHub](https://github.com/new) にアクセスします。
2. **Repository name** に `bts-vocab-master` （または好きな名前）を入力します。
3. **Public** を選択します。
4. "Add a README file" などのチェックボックスは**何もチェックせず**、そのまま **Create repository** ボタンを押します。

## ステップ2：コードをプッシュする
作成後の画面に表示されるコマンドのうち、「**…or push an existing repository from the command line**」にあるコマンドをコピーして、このターミナルで実行します。

あなたのユーザー名が `your-username` の場合、コマンドは以下のようになります（これをやる前に、**必ずご自身のGitHub画面のコマンドをコピー**してください）：

```bash
git remote add origin https://github.com/your-username/bts-vocab-master.git
git branch -M main
git push -u origin main
```
※ ユーザー名とパスワード（またはトークン）を聞かれる場合があります。

## ステップ3：公開設定 (GitHub Pages)
1. GitHubのリポジトリページで、上部の **Settings** タブをクリックします。
2. 左サイドバーの **Pages** をクリックします。
3. **Source** の下のプルダウンメニューで `None` を `main` に変更します。
4. フォルダ選択はそのままで（`/(root)`）、**Save** をクリックします。

## 完了！
数分待つと、ページ上部に公開URL（例：`https://your-username.github.io/bts-vocab-master/`）が表示されます。そのURLにアクセスすれば、誰でもアプリを利用できます！
