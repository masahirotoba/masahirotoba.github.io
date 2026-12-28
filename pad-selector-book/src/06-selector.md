# セレクターとは

セレクターとは、操作するUI要素を指定するための書き方のことです。ここでは、ログインボタンを例に、その仕組みを見ていきます。

## 外側のタグから絞り込む

<div class="fig">
<div class="cols">
<div><p class="cap">画面</p><div class="screen">ユーザー名<span>user</span>パスワード<span>●●●●</span><em class="on">ログイン</em></div></div>
<div><p class="cap">HTML</p><div class="html">&lt;html&gt;
  &lt;body&gt;
    &lt;form&gt;
      &lt;input name="username"&gt;
      &lt;input name="password"&gt;
      <mark>&lt;button&gt;ログイン&lt;/button&gt;</mark>
    &lt;/form&gt;
  &lt;/body&gt;
&lt;/html&gt;</div></div>
</div>
<p class="cap second">セレクター</p>
<div class="sel"><b>html</b>&gt;<b>body</b>&gt;<b>form</b>&gt;<b class="on">button</b></div>
</div>

HTMLを見ると、htmlの中にbody、bodyの中にform、そしてformの中に、2つのinputと1つのbuttonが入っています。

ログインボタンを操作したいとき、PADはセレクターを使って、html、body、form、buttonと、外側のタグから順番に絞り込んでいきます。

## 階層構造は「住所」と同じ

「階層構造で絞り込む」というイメージは、住所に置き換えると分かりやすくなります。

<div class="fig">
<div class="sel"><b>東京都</b>&gt;<b>千代田区</b>&gt;<b>丸の内</b>&gt;<b class="on">1-1</b></div>
<div class="box out">東京都<div class="box">千代田区<div class="box">丸の内<div class="row"><div class="on">1-1</div><div>1-2</div><div>1-3</div></div></div></div></div>
</div>

住所は、大きい範囲から小さい範囲へと絞り込んでいきます。東京都の中に千代田区があり、千代田区の中に丸の内があります。「>」の右側は、左側の範囲の中にある、という関係です。

もし「1-1」とだけ言われても、日本中に1-1という番地はたくさんあるので、場所は決まりません。東京都、千代田区、丸の内と順に絞り込めば、1か所に決まります。

## セレクターの読み方

セレクターも、この住所とまったく同じです。「>」は「〜の中にある」という意味なので、先ほどのセレクターは次のように読めます。

<div class="fig">
<div class="sel"><b>html</b>&gt;<b>body</b>&gt;<b>form</b>&gt;<b class="on">button</b></div>
<p class="note left">htmlの中の、bodyの中の、formの中にあるbutton</p>
</div>

`button` とだけ書くと、ページにボタンがいくつもある場合、どのボタンか決まりません。外側から絞り込めば、1つに決まります。

## ここまでのまとめ

- セレクターとは、UI要素を指定するための書き方のこと
- 「>」は「〜の中にある」という意味。`form > button` なら「formの中にあるbutton」
- 住所のように、外側のタグから中へ絞り込んで、部品を1つに決める
