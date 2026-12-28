# HTMLとはタグの集まり

1つ目のポイント「HTMLは、タグの集まり」から見ていきます。

## HTMLは、Webページの設計図

Webページは、「HTML」という、いわば設計図をもとに作られています。ログイン画面を例に、HTMLと実際の画面を見比べてみましょう。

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
<p class="note">ChromeなどのブラウザがHTMLを読み取って、画面に描く</p>
</div>

HTMLには、`form` や `input`、`button` といった文字が並んでいます。この1つ1つが「タグ」です。HTMLは、このタグがたくさん集まってできています。

そしてPADは、画面の見た目ではなく、このHTMLをもとに部品を探しています。だからこそ、HTMLの読み方を知っておく必要があります。

## タグは種類を、属性は特徴を表す

このタグを、1行だけ取り出して読んでみましょう。画面上では、文字を入力できる欄として表示される部品です。

<div class="fig">
<div class="sel big">&lt;<b>input</b><u>type="text"</u><u>name="username"</u>&gt;</div>
<div class="cols top gap">
<div class="card"><strong>タグ：部品の種類</strong>input なら入力欄、button ならボタン</div>
<div class="card green"><strong>属性：部品の特徴</strong>属性名="値" の形で書かれる</div>
</div>
</div>

先頭の `input` の部分を「タグ」と呼びます。タグは、部品の種類を表します。

その後ろの `type="text"` や `name="username"` の部分を「属性」と呼びます。属性は、部品の特徴を表します。

読み解くときのポイントは2つです。

1. まずは、タグに注目する。inputタグなので、「入力欄」という種類の部品だと分かる
2. 次に、属性をひと通り見る。`type="text"` なので文字の入力欄、`name="username"` なので「username」という名前が付いていると分かる

この本では、inputやbuttonの部分を「inputタグ」「buttonタグ」、nameやidの部分を「name属性」「id属性」と呼びます。
