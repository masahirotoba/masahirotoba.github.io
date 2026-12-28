# HTMLについて学ぶ2つのこと

ここからは、セレクターを理解するための土台になる「HTML」を見ていきます。

HTMLと聞くと難しく感じるかもしれませんが、すべてを覚える必要はありません。知っておきたいことは、2つだけです。

<div class="fig">
<div class="cols top">
<div><p class="head">① HTMLは、タグの集まり</p>
<div class="sel"><b>&lt;input&gt;</b>→<span class="r">ユーザー名の入力欄</span></div>
<div class="sel"><b>&lt;input&gt;</b>→<span class="r">パスワードの入力欄</span></div>
<div class="sel"><b>&lt;button&gt;</b>→<span class="r">ログインボタン</span></div>
<p class="note">タグの1つ1つが、画面の部品を表している</p></div>
<div><p class="head">② タグは、入れ子になることがある</p>
<div class="box">&lt;form&gt;<div class="stack"><div>&lt;input&gt;</div><div>&lt;input&gt;</div><div>&lt;button&gt;</div></div></div>
<p class="note">タグの中に、別のタグが入っている</p></div>
</div>
</div>

1つ目は、「HTMLは、タグの集まり」だということです。タグの1つ1つが、入力欄やボタンといった、画面の部品を表しています。

2つ目は、「タグは、入れ子になることがある」ということです。入れ子とは、箱の中に別の箱が入っているような状態のことです。図の②では、formというタグの中に、inputやbuttonが入っています。

この2つを押さえれば、セレクターの書き方も分かるようになります。次のページで①のタグを、その次のページで②の入れ子を、順番に見ていきましょう。
