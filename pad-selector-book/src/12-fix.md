# 実践：idが変わるログインフォームを直す

[イントロ](README.md)で用意したフローを使って、実際にセレクターを直していきます。

## 1. idが変わることを確かめる

[練習用のログイン画面](practice/login.html)を開いて、ユーザー名の入力欄をデベロッパーツールで表示します。ページを開き直して、もう一度同じところを見てください。

<div class="fig">
<div class="cols">
<div><p class="cap">1回目</p><div class="html">&lt;input type="text"
  name="username"
  <mark>id="user-5cc8"</mark>&gt;</div></div>
<div class="to">→</div>
<div><p class="cap">開き直したとき</p><div class="html">&lt;input type="text"
  name="username"
  <mark>id="user-2c71"</mark>&gt;</div></div>
</div>
</div>

見た目は同じですが、idの値が変わっています。この状態でフローを実行すると、UI要素が見つからず、エラーになります。

## 2. ユーザー名のセレクターを直す

変わらないname属性を使った書き方に直します。

1. UI要素の一覧で「ユーザー名」をダブルクリックして、セレクター ビルダーを開く
2. 「テキスト エディター」をオンにする
3. セレクターを、次のように書き換える
4. 「テスト」ボタンを押して、部品が見つかることを確認する
5. 「保存」を押す

<div class="fig">
<p class="cap">直す前</p>
<div class="sel"><b>input<i>[Id="user-5cc8"]</i></b></div>
<p class="cap second">直した後</p>
<div class="sel"><b class="on">input<i>[Name="username"]</i></b></div>
</div>

書き換えるときは、次の行をコピーして貼り付けても大丈夫です。

```text
input[Name="username"]
```

## 3. 残りのUI要素も直す

同じように、パスワードとログインボタンも直します。

| UI要素 | 直した後のセレクター |
|---|---|
| ユーザー名 | `input[Name="username"]` |
| パスワード | `input[Name="password"]` |
| ログインボタン | `form > button` |

ログインボタンも、開くたびにidが変わっています。ボタンにはname属性がないので、階層で指定します。formの中にbuttonは1つしかないので、`form > button` で1つに決まります。

## 4. 何度か実行して確かめる

3つとも直したら、F5キーで実行します。ブラウザを閉じて、2回、3回と実行してみてください。

毎回「ログインに成功しました」と表示されれば完成です。これで、ページの中身が変わっても動くフローになりました。
