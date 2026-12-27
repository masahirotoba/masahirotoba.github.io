# セレクターの読み方

ログインボタンを指定するセレクターは、次のように書きます。

<div class="fig">
<div class="sel"><b>html</b>&gt;<b>body</b>&gt;<b>form</b>&gt;<b class="on">button</b></div>
</div>

「>」は、「〜の中にある」という意味です。左から順番に読むと、「htmlの中の、bodyの中の、formの中にあるbutton」となります。

## 住所と同じ考え方

外側から順番に絞り込んでいく書き方は、住所とよく似ています。

<div class="fig">
<div class="sel"><b>東京都</b>&gt;<b>千代田区</b>&gt;<b>丸の内</b>&gt;<b class="on">1-1</b></div>
<div class="box">東京都<div class="box">千代田区<div class="box">丸の内<div class="row"><div class="on">1-1</div><div>1-2</div><div>1-3</div></div></div></div></div>
</div>

「1-1」とだけ言われても、同じ番地は日本中にあるので、場所は決まりません。東京都、千代田区、丸の内と絞り込むことで、1か所に決まります。

セレクターも同じです。`button` だけでは、ページにボタンがいくつもあると、どれか分かりません。外側のタグから絞り込むことで、部品が1つに決まります。

## 属性で指定する

タグの後ろに `[ ]` を付けると、属性でも指定できます。

<div class="fig">
<div class="sel"><b class="on">input<i>[Name="username"]</i></b></div>
<p class="note">name属性が「username」の入力欄</p>
</div>

## 読んでみよう

次のセレクターは、ログイン画面のどの部品を指しているでしょうか。

<div class="fig">
<div class="sel"><b>form</b>&gt;<b>input<i>[Name="password"]</i></b></div>
</div>

<details>
<summary>答えを見る</summary>

パスワードの入力欄です。「formの中にあるinputのうち、name属性がpasswordのもの」と読めます。

</details>

このように、階層と属性を組み合わせると、場所と特徴の両方で絞り込めます。
