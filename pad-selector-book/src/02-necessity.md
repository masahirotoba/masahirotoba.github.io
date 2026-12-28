# セレクターの必要性

セレクターの詳しい内容に入る前に、なぜセレクターが必要なのかを考えてみましょう。

## これまでの作り方

PADでWebページを操作するフローは、次の2つで作れます。

<div class="fig">
<div class="cols top">
<div><p class="head">① 手作業をアクションに置き換える</p>
<div class="act"><span>ブラウザを開く</span>→<b>ブラウザを起動する</b></div>
<div class="act"><span>ユーザー名を入力する</span>→<b>テキストを入力する</b></div>
<div class="act"><span>ログインボタンを押す</span>→<b>ボタンを押す</b></div></div>
<div><p class="head">② 操作するUI要素を指定する</p><div class="screen">ユーザー名<span class="pick">user</span>パスワード<span>●●●●</span><em>ログイン</em></div><p class="note">赤い枠が出たら Ctrl＋クリック</p></div>
</div>
</div>

これだけで、簡単な自動化のフローを作ることができます。

## うまく指定できない3つの場面

ところが、これだけではうまくいかないことがあります。

<div class="fig">
<div class="cols top">
<div class="card red"><strong>取得できない</strong>複雑なページで、狙った部品をうまく取得できない</div>
<div class="card red"><strong>急に止まる</strong>昨日まで動いていたのに、突然フローが動かなくなる</div>
<div class="card red"><strong>間違える</strong>似たボタンが並んでいて、違うボタンを押してしまう</div>
</div>
</div>

## PADは、裏側のHTMLを読んでいる

なぜ、こうなるのでしょうか。それは、PADが画面の見た目ではなく、裏側の「HTML」を読んで、UI要素を指定しているからです。HTMLとは、Webページの設計図のようなものです。

<div class="fig">
<div class="cols top">
<div><p class="head">人が見ているもの</p><div class="screen">ユーザー名<span>user</span>パスワード<span>●●●●</span><em class="on">ログイン</em></div></div>
<div><p class="head">PADが読んでいるもの</p><div class="html">&lt;form&gt;
  &lt;input name="username"&gt;
  &lt;input name="password"&gt;
  <mark>&lt;button&gt;ログイン&lt;/button&gt;</mark>
&lt;/form&gt;</div></div>
</div>
</div>

私たちには「ログイン」というボタンに見えていても、PADは、HTMLの中からオレンジの枠の部分を探しています。HTMLの読み方は次のページから説明するので、今は雰囲気だけつかめれば大丈夫です。

そのため、HTMLが複雑なページでは、狙ったUI要素をうまく指定できないことがあります。また、サイトの更新などでHTMLが変わると、昨日まで動いていたフローが突然止まることもあります。見た目は同じでも、裏側のHTMLだけが変わっていることもあります。

## セレクターを使うと、自分で直せる

そこで必要になるのが、セレクターです。実は、UI要素を取得すると、PADはセレクターを自動で作っています。ただ、自動で作られたセレクターのままだと、HTMLが変わったときに見つからなくなることがあります。

<div class="fig">
<p class="cap">PADが自動で作った指定</p>
<div class="sel"><b>input<i>[Id="user-5cc8"]</i></b><span class="r ng">× HTMLが変わると見つからない</span></div>
<p class="cap second">自分で直した指定</p>
<div class="sel"><b>input<i>[Name="username"]</i></b><span class="r">○ HTMLが変わっても見つかる</span></div>
</div>

セレクターの書き方が分かれば、HTMLを見ながら自分で指定を直せます。すると、HTMLが変わっても止まりにくいフローになります。

## セレクターが分かると、できること

私自身、PADのようなRPAツールを使いこなすうえで、一番重要なのは、このセレクターを理解することだと思っています。セレクターが分かると、できることは3つあります。

<div class="fig">
<div class="cols top">
<div class="card"><strong>複雑な画面も操作できる</strong>赤い枠ではうまく指定できないUI要素も指定できる</div>
<div class="card"><strong>画面の変化に強くなる</strong>Webページが更新されても、止まりにくいフローを作れる</div>
<div class="card"><strong>似た部品も区別できる</strong>同じようなボタンの中から、狙ったものを指定できる</div>
</div>
</div>
