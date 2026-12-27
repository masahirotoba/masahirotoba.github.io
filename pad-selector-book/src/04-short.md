# セレクターを短く書く

`html` から毎回すべて書くと、セレクターは長くなってしまいます。実は、部品が1つに決まる範囲なら、短く書くことができます。

## 外側から省略する

省略するときは、外側、つまり左側から消していきます。

<div class="fig">
<div class="sel"><b>html</b>&gt;<b>body</b>&gt;<b>form</b>&gt;<b class="on">button</b><span class="r">✓ 1つに決まる</span></div>
<div class="sel"><b class="off">html</b><span class="off">&gt;</span><b>body</b>&gt;<b>form</b>&gt;<b class="on">button</b><span class="r">✓ 1つに決まる</span></div>
<div class="sel"><b class="off">html</b><span class="off">&gt;</span><b class="off">body</b><span class="off">&gt;</span><b>form</b>&gt;<b class="on">button</b><span class="r">✓ 1つに決まる</span></div>
<div class="sel"><b class="off">html</b><span class="off">&gt;</span><b class="off">body</b><span class="off">&gt;</span><b class="off">form</b><span class="off">&gt;</span><b class="on">button</b><span class="r ng">△ 複数あると決まらない</span></div>
</div>

ログイン画面では、`form` の中に `button` は1つしかありません。そのため、`form > button` まで短くしても、ログインボタンに決まります。

一方で、`button` だけにすると、ページにほかのボタンがあったときに1つに決まりません。違うボタンを押してしまう原因になります。

## 途中の階層を飛ばす

途中の階層を飛ばしたいときは、「>」ではなく半角スペースでつなぎます。

| 書き方 | 意味 | 結果 |
|---|---|---|
| `body > button` | bodyのすぐ中にあるbutton | 見つからない |
| `body button` | bodyの中のどこかにあるbutton | 見つかる |

「>」は、正確には「すぐ中にある」という意味です。`body` のすぐ中にあるのは `form` で、`button` はさらにその中にあります。そのため、`body > button` では見つかりません。

## 長すぎず、短すぎず

長いセレクターは、途中のタグが1つ変わっただけで見つからなくなります。短すぎるセレクターは、違う部品も当てはまってしまいます。

部品が1つに決まる、最小限の階層で書くのがコツです。
