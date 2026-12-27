# HTMLはタグの集まり

HTMLと聞くと、難しく感じるかもしれません。ただ、セレクターを使うために知っておくことは、2つだけです。

1. HTMLは、タグの集まりである
2. タグは、入れ子になる

## HTMLはWebページの設計図

ログイン画面を例に、HTMLと実際の画面を見比べてみましょう。

<div class="fig">
<div class="cols">
<div><p class="cap">HTML（設計図）</p><div class="html">&lt;form&gt;
  &lt;p&gt;ユーザー名&lt;/p&gt;
  &lt;input name="username"&gt;
  &lt;p&gt;パスワード&lt;/p&gt;
  &lt;input name="password"&gt;
  &lt;button&gt;ログイン&lt;/button&gt;
&lt;/form&gt;</div></div>
<div class="to">→</div>
<div><p class="cap">Web上の画面（見た目）</p><div class="screen">ユーザー名<span>user</span>パスワード<span>●●●●</span><em>ログイン</em></div></div>
</div>
<p class="note">ブラウザがHTMLを読み取って、画面に描いている</p>
</div>

`form` や `input`、`button` といった文字が並んでいます。この1つ1つが「タグ」です。ブラウザはこのタグを上から順に読み取って、入力欄やボタンを画面に描いています。

## タグと属性

入力欄のタグを、1行だけ取り出してみます。

```html
<input type="text" name="username">
```

この1行は、2つの部分でできています。

| 部分 | 呼び方 | 表すもの |
|---|---|---|
| `input` | タグ | 部品の種類（入力欄） |
| `type="text"` `name="username"` | 属性 | 部品の特徴（文字を入力する、usernameという名前） |

属性は、`属性名="値"` の形で書かれます。

## タグは入れ子になる

もう一度ログイン画面のHTMLを見ると、`form` というタグの中に、`input` や `button` が入っています。このように、タグの中に別のタグが入っている状態を「入れ子」といいます。

`form` の外側には `body`、さらにその外側には `html` があります。箱の中に箱が入っているイメージです。

<div class="fig">
<div class="box">html<div class="box">body<div class="box">form<div class="row"><div>input</div><div>input</div><div class="on">button</div></div></div></div></div>
</div>

セレクターは、この入れ子を利用して部品を探します。次の章で、いよいよセレクターを読んでみましょう。
