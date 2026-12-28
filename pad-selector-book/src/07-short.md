# セレクターの省略した書き方

前のページでは、`html > body > form > button` のように、外側のタグから順番に書きました。ただ、毎回すべて書くと、長くなってしまいます。

## 外側から省略する

セレクターは、部品が1つに決まる範囲なら、外側、つまり左側から省略して、短く書くことができます。

<div class="fig">
<div class="sel"><b>html</b>&gt;<b>body</b>&gt;<b>form</b>&gt;<b class="on">button</b><span class="r">✓ 1つに決まる</span></div>
<div class="sel"><b class="off">html</b><span class="off">&gt;</span><b>body</b>&gt;<b>form</b>&gt;<b class="on">button</b><span class="r">✓ 1つに決まる</span></div>
<div class="sel"><b class="off">html</b><span class="off">&gt;</span><b class="off">body</b><span class="off">&gt;</span><b>form</b>&gt;<b class="on">button</b><span class="r">✓ 1つに決まる</span></div>
<div class="sel"><b class="off">html</b><span class="off">&gt;</span><b class="off">body</b><span class="off">&gt;</span><b class="off">form</b><span class="off">&gt;</span><b class="on">button</b><span class="r ng">△ 複数あると決まらない</span></div>
</div>

上の3つは、どれもログインボタンに決まります。formの中に、buttonは1つしかないからです。

ただし、4つ目のように `button` だけにしてしまうと、ページにボタンが複数ある場合、1つに決まりません。

<div class="fig">
<div class="cols top">
<div class="card"><strong>省略するメリット</strong>指定がシンプルになる分、部品を探しやすくなる</div>
<div class="card red"><strong>省略しすぎに注意</strong>短くしすぎると、当てはまる部品が複数見つかり、違う部品を操作してしまう</div>
</div>
</div>

長すぎず、短すぎず。部品が1つに決まる最小限の階層で指定するのがコツです。

## 途中の階層を飛ばす

では、外側ではなく、途中の階層を1つ飛ばすとどうなるでしょうか。bodyとbuttonの間にある、formを飛ばして書いてみます。

<div class="fig">
<div class="cols top">
<div><p class="head">「&gt;」：すぐ中</p><div class="sel mid"><b>body</b>&gt;<b>button</b></div>
<div class="box out">body<div class="box">form<div class="row"><div>button</div></div></div></div>
<p class="note ng">× bodyのすぐ中にbuttonがないので、見つからない</p></div>
<div><p class="head">スペース：どこかの中</p><div class="sel mid"><b>body</b><span class="sp">⎵</span><b>button</b></div>
<div class="box out">body<div class="box">form<div class="row"><div class="on">button</div></div></div></div>
<p class="note">○ 間にformがあっても見つかる</p></div>
</div>
</div>

「>」でつないだ `body > button` では、部品は見つかりません。「>」は「〜の中にある」という意味でしたが、正確には「すぐ中にある」という意味です。bodyのすぐ中にあるのはformで、buttonはさらにその中に入っています。

そこで使うのが、半角のスペースです。「>」の代わりにスペースを1つ入れて、`body button` と書きます。図では、スペースの場所を「⎵」の印で表しています。

スペースは、「どこかの中にある」という意味です。間にformが挟まっていても、buttonがbodyの中にあることには変わりないので、見つかります。

## ここまでのまとめ

| 書き方 | 説明 | 結果 |
|---|---|---|
| `form > button` | 外側（左側）を省略 | 見つかる |
| `body > button` | 途中を飛ばして「>」でつなぐ | 見つからない |
| `body button` | 途中を飛ばしてスペースでつなぐ | 見つかる |
| `button` | タグだけ | 複数あると決まらない |

部品が1つに決まる範囲で、できるだけ短く書く。これがポイントです。
