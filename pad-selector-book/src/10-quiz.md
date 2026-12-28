# クイズ：PADのセレクターを読んでみよう

ログイン画面のHTMLを使って、3種類のセレクターを読み解く練習をします。それぞれのセレクターが、A〜Cのどれを指しているかを考えてみてください。

<div class="fig">
<p class="cap">ログイン画面のHTML</p>
<div class="html">&lt;html&gt;
  &lt;body&gt;
    &lt;form&gt;
      <s>A</s> &lt;input id="user-5cc8" name="username"&gt;
      <s>B</s> &lt;input id="pass-4143" name="password"&gt;
      <s>C</s> &lt;button&gt;ログイン&lt;/button&gt;
    &lt;/form&gt;
  &lt;/body&gt;
&lt;/html&gt;</div>
</div>

## 問題① 階層による指定

<div class="fig">
<div class="sel"><b>html</b>&gt;<b>body</b>&gt;<b>form</b>&gt;<b>button</b></div>
</div>

<details>
<summary>答えを見る</summary>

答えはCです。htmlの中の、bodyの中の、formの中にあるbutton。つまり、ログインボタンを指定しています。

formの中にbuttonは1つしかないので、階層だけで1つに決まります。

</details>

## 問題② 属性による指定

角かっこの中が、属性の指定です。

<div class="fig">
<div class="sel"><b>input<i>[Id="user-5cc8"]</i></b></div>
</div>

<details>
<summary>答えを見る</summary>

答えはAです。inputタグのうち、id属性が「user-5cc8」のもの。つまり、ユーザー名の入力欄を指定しています。

階層は書いていませんが、同じidはページに1つだけなので、属性だけで1つに決まります。PADがこのUI要素を取得したときに、最初に作るのがこの形です。

</details>

## 問題③ 階層と属性による指定

<div class="fig">
<div class="sel"><b>form</b>&gt;<b>input<i>[Name="password"]</i></b></div>
</div>

<details>
<summary>答えを見る</summary>

答えはBです。formの中にあるinputタグのうち、name属性が「password」のもの。つまり、パスワードの入力欄を指定しています。

このように、階層と属性を組み合わせると、場所と特徴の両方で絞り込めます。

</details>

3問とも読めたら、セレクターを読む力は十分です。次は、いよいよセレクターを直していきます。
