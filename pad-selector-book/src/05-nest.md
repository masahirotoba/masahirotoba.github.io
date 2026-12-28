# タグは入れ子になる

2つ目のポイント「タグは、入れ子になることがある」を見ていきます。

## タグの並び方は2つある

<div class="fig">
<div class="cols top">
<div><p class="head">① 同じ階層に並ぶパターン</p><div class="html">&lt;input name="username"&gt;
&lt;input name="password"&gt;
&lt;button&gt;ログイン&lt;/button&gt;</div>
<div class="stack out"><div>&lt;input&gt;</div><div>&lt;input&gt;</div><div>&lt;button&gt;</div></div></div>
<div><p class="head">② 入れ子になるパターン</p><div class="html">&lt;form&gt;
  &lt;input name="username"&gt;
  &lt;input name="password"&gt;
  &lt;button&gt;ログイン&lt;/button&gt;
&lt;/form&gt;</div>
<div class="box out">&lt;form&gt;<div class="stack"><div>&lt;input&gt;</div><div>&lt;input&gt;</div><div>&lt;button&gt;</div></div></div></div>
</div>
</div>

①は、同じ階層に並ぶパターンです。タグ同士に上下の関係はなく、書かれた順に、上から部品が表示されます。

②は、入れ子になるパターンです。formタグの中に、input、input、buttonが入っています。このように、タグの中に別のタグが入ると、上下の階層ができます。

実際のWebページは、この入れ子が何重にも重なってできています。formの外側にはbody、さらにその外側にはhtmlがあります。

セレクターは、この入れ子の構造を利用して部品を探します。

## ここまでのまとめ

HTML、UI要素、セレクターの関係を、一度まとめておきます。

<div class="fig">
<div class="cols">
<div><p class="cap">HTML（ログインフォーム）</p><div class="html"><mark>&lt;form&gt;</mark>
  &lt;input name="username"&gt;
  &lt;input name="password"&gt;
  <mark>&lt;button&gt;ログイン&lt;/button&gt;</mark>
&lt;/form&gt;</div>
<p class="cap second">セレクター（ログインボタンを指定）</p>
<div class="sel"><b>form</b>&gt;<b>button</b></div></div>
<ol class="num"><li><strong>HTML：タグの集まり</strong>form、input、buttonなどのタグが集まって、Webページができている</li><li><strong>UI要素：1つ1つのタグ</strong>PADで取得する入力欄やボタンの正体は、HTMLのタグ</li><li><strong>セレクター：指定するための書き方</strong>タグの階層構造の中から、操作したいUI要素を指定する</li></ol>
</div>
</div>

この3つの関係がイメージできたら、次はいよいよセレクターの仕組みを見ていきます。
