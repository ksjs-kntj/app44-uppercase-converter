/*---- DOM参照 ---------------------------*/
const sourceInputEl = document.getElementById('sourceInput');
const upperBtnEl = document.getElementById('upperBtn');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');


/*---- メイン処理 ---------------------------*/
const convertUppercaseFunc = () => {
  // 入力取得
  const sourcetextValue = sourceInputEl.value;

  // 入力チェック
  const sourceInputFlag = (sourcetextValue === 0);

  if (sourceInputFlag === true) {
    // 空文字 → status「⚠️ エラー: 入力が空です」、resultは空
    statusEl.textContent = "⚠️ エラー: 入力が空です";
    resultEl.textContent = "";
  } else {
    //    - 入力あり → status「👌 OK」、toUpperCase()した結果を viewTextValue に
    statusEl.textContent = "👌 OK";
    resultEl.textContent = sourcetextValue.toUpperCase();
  }
};


/*---- クリックイベント登録 ---------------------------*/
upperBtnEl.addEventListener('click', convertUppercaseFunc);

/*
[DOM要素]HTML要素そのもの（document.getElementById で取得）
sourceInputEl => 入力ボックス
upperBtnEl => 大文字変換ボタン
statusEl => ステータスメッセージ
resultEl => 結果

[処理の途中でだけ使う定数]
const sourcetextValue => 入力取得
sourceInputValue => 入力チェック後

[判定]
sourceInputFlag => 入力チェック

[自分で定義した関数]
convertUppercaseFunc => メイン処理

[核となる定数]
Core => 

*/
