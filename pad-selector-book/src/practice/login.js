// ページを開くたびに、入力欄とボタンの id をランダムな値に変える
// 例：user-5cc8 → 次に開くと user-2c71
const randomSuffix = () => Math.random().toString(16).slice(2, 6).padEnd(4, '0');

document.querySelectorAll('[data-prefix]').forEach((el) => {
  el.id = `${el.dataset.prefix}-${randomSuffix()}`;
  el.removeAttribute('data-prefix');

  // 対応するラベルの for も同じ id に合わせる
  const label = document.querySelector(`label[data-for="${el.name}"]`);
  if (label) {
    label.htmlFor = el.id;
    label.removeAttribute('data-for');
  }
});

// 練習用の判定。入力した内容はどこにも送信しない
document.querySelector('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const { username, password } = event.target.elements;
  const ok = username.value === 'user' && password.value === 'pass';
  location.href = ok ? 'success.html' : 'failed.html';
});
