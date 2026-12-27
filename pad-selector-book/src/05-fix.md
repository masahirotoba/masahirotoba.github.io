# idが変わって動かないときの直し方

最後に、急に動かなくなったフローを直してみましょう。よくある原因の1つが、id属性の変化です。

## idはページを開くたびに変わることがある

ログイン画面のユーザー名を取得すると、PADは次のようなセレクターを作ることがあります。

<div class="fig">
<div class="sel"><b>input<i>[Id="user-5cc8"]</i></b></div>
</div>

id属性は、ページの中で1つの部品にしか付けられないルールになっています。そのため、idが分かれば部品は1つに決まります。

ただし、システムが自動で付けているidは、ページを開くたびに値が変わることがあります。

<div class="fig">
<div class="cols">
<div><p class="cap">取得したとき</p><div class="html">&lt;input <mark>id="user-5cc8"</mark>
  name="username"&gt;</div></div>
<div class="to">→</div>
<div><p class="cap">開き直したとき</p><div class="html">&lt;input <mark>id="user-2c71"</mark>
  name="username"&gt;</div></div>
</div>
<p class="note">「user-5cc8」の入力欄はもうないので、フローが止まる</p>
</div>

## 1. 変わらない属性を探す

ブラウザの「デベロッパーツール」を使うと、HTMLを確認できます。

1. 調べたい部品の上で右クリックする
2. メニューから「検証」を選ぶ
3. ハイライトされた行の、タグと属性を見る

ページを開き直して、もう一度同じ場所を確認します。上の例では、idは変わっていますが、`name="username"` は変わっていません。この属性が使えます。

## 2. セレクターを書き換える

PADのUI要素の一覧から、直したいUI要素をダブルクリックすると、「セレクター ビルダー」が開きます。「テキスト エディター」をオンにすると、セレクターを文字で編集できます。

<div class="fig">
<p class="cap">直す前</p>
<div class="sel"><b>input<i>[Id="user-5cc8"]</i></b></div>
<p class="cap" style="margin-top:1.6rem">直した後</p>
<div class="sel"><b class="on">input<i>[Name="username"]</i></b></div>
</div>

ページのほかの場所にも似た入力欄があるときは、`form > input[Name="username"]` のように、外側の階層も付けて絞り込みます。

ログインボタンのようにname属性がない部品は、前の章で見た `form > button` のように、階層で指定できます。

## 3. テストして保存する

「テスト」ボタンを押して、部品が見つかれば成功です。保存したら、ブラウザを何度か開き直してフローを実行し、毎回動くことを確認しましょう。
