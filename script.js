
const vocab = [["shy", "形容詞", "恥ずかしがりの"], ["kind", "形容詞", "親切な"], ["friendly", "形容詞", "人なつっこい"], ["quiet", "形容詞", "おとなしい、静かな"], ["polite", "形容詞", "礼儀正しい、ていねいな"], ["cheerful", "形容詞", "明るい、元気のよい"], ["honest", "形容詞", "正直な"], ["careful", "形容詞", "注意深い"], ["active", "形容詞", "活発な"], ["funny", "形容詞", "おもしろい"], ["brave", "形容詞", "勇敢な"], ["nice", "形容詞", "よい、すてきな"], ["new", "形容詞", "新しい、新入りの"], ["beautiful", "形容詞", "美しい、すばらしい"], ["delicious", "形容詞", "とてもおいしい"], ["excited", "形容詞", "わくわくして"], ["wonderful", "形容詞", "すばらしい"], ["heavy", "形容詞", "重い"], ["many", "形容詞", "たくさんの"], ["any", "形容詞", "いくらかの、いくつかの、何かの"], ["some", "形容詞", "いくらかの、いくつかの"], ["just", "副詞", "ちょうど、まさに"], ["much", "副詞", "おおいに"], ["sometimes", "副詞", "ときどき"], ["tomorrow", "副詞", "明日"], ["well", "副詞", "じょうずに"], ["fast", "副詞", "速く"], ["often", "副詞", "しばしば、よく、たびたび"], ["so", "副詞", "とても、非常に"], ["but", "接続詞", "しかし"], ["at", "前置詞", "〈場所を表して〉〜に／で"], ["of", "前置詞", "〈所属・所有を表して〉〜の"], ["after", "前置詞", "〜のあとに"], ["before", "前置詞", "〜の前に"], ["on", "前置詞", "〈日を表して〉〜に"], ["during", "前置詞", "〜の間に"], ["for", "前置詞", "〜用の／〜に向けた"], ["with", "前置詞", "〜といっしょに"], ["go", "動詞", "行く"], ["grow", "動詞", "栽培する、育てる"], ["use", "動詞", "使う"], ["walk", "動詞", "散歩させる"], ["ride", "動詞", "乗る"], ["watch", "動詞", "見る"], ["read", "動詞", "読む"], ["clean", "動詞", "掃除する"], ["study", "動詞", "勉強する"], ["draw", "動詞", "描く"], ["look", "動詞", "見る、目を向ける"], ["close", "動詞", "閉じる"], ["say", "動詞", "言う"], ["drink", "動詞", "飲む"], ["touch", "動詞", "さわる"], ["eat", "動詞", "食べる"], ["open", "動詞", "開ける、開く"], ["sing", "動詞", "歌う"], ["speak", "動詞", "話す"], ["take", "動詞", "〜をする"], ["wash", "動詞", "洗う"], ["write", "動詞", "書く"], ["know", "動詞", "知っている、わかる"], ["ski", "動詞", "スキーをする"], ["swim", "動詞", "泳ぐ"], ["skate", "動詞", "スケートをする"], ["perform", "動詞", "行う、演じる"], ["choose", "動詞", "選ぶ"], ["carry", "動詞", "運ぶ"], ["find", "動詞", "見つける"], ["climb", "動詞", "登る"], ["help", "動詞", "助ける、手伝う"], ["fly", "動詞", "飛ぶ"], ["dance", "動詞", "踊る"], ["teacher", "名詞", "先生、教師"], ["student", "名詞", "生徒、学生"], ["social studies", "名詞", "社会科"], ["math", "名詞", "数学"], ["P.E.", "名詞", "体育"], ["Japanese", "名詞", "日本語、国語、日本人"], ["science", "名詞", "理科、科学"], ["English", "名詞", "英語"], ["French", "名詞", "フランス語"], ["Chinese", "名詞", "中国語"], ["city", "名詞", "市、都市"], ["problem", "名詞", "問題"], ["class", "名詞", "クラス、学級"], ["fan", "名詞", "ファン、熱烈な支持者"], ["movie", "名詞", "映画"], ["video game", "名詞", "テレビゲーム"], ["weekend", "名詞", "週末"], ["home", "名詞", "家、家庭"], ["town", "名詞", "町"], ["bicycle", "名詞", "自転車"], ["flower", "名詞", "花"], ["piano", "名詞", "ピアノ"], ["book", "名詞", "本"], ["question", "名詞", "質問"], ["break", "名詞", "休憩"], ["picture", "名詞", "絵、写真"], ["notebook", "名詞", "ノート、帳面"], ["pencil", "名詞", "鉛筆"], ["girl", "名詞", "少女"], ["cup", "名詞", "カップ"], ["song", "名詞", "歌"], ["tea", "名詞", "茶、紅茶"], ["bath", "名詞", "入浴"], ["desk", "名詞", "机"], ["face", "名詞", "顔"], ["summer", "名詞", "夏"], ["winter", "名詞", "冬"], ["guitar", "名詞", "ギター"], ["map", "名詞", "地図"], ["talent", "名詞", "才能"], ["show", "名詞", "見せ物、ショー、番組"], ["thing", "名詞", "もの、こと"], ["water", "名詞", "水面、水"], ["tree", "名詞", "木"], ["people", "名詞", "人々"], ["sky", "名詞", "空"], ["key", "名詞", "カギ"], ["dance", "名詞", "踊り、ダンス"]];

let questions = [];
let index = 0;
let correct = 0;
let current = null;

const $ = id => document.getElementById(id);

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeQuestion(word, mode) {
  if (mode === "mix") mode = shuffle(["en-ja","ja-en","part"])[0];
  if (mode === "en-ja") return {q: word[0], a: word[2], label: "意味を日本語で答えよう"};
  if (mode === "ja-en") return {q: word[2], a: word[0], label: "英単語を答えよう"};
  return {q: word[0], a: word[1], label: "品詞を答えよう"};
}

function normalize(s) {
  return String(s).trim().toLowerCase().replace(/　/g," ").replace(/。/g,"");
}

function startQuiz() {
  const mode = $("mode").value;
  const count = Number($("count").value);
  questions = shuffle(vocab).slice(0, count).map(w => makeQuestion(w, mode));
  index = 0; correct = 0;
  showQuestion();
}

function showQuestion() {
  current = questions[index];
  $("progress").textContent = `${index+1} / ${questions.length}　${current.label}`;
  $("score").textContent = `正解 ${correct}`;
  $("question").textContent = current.q;
  $("answer").value = "";
  $("result").textContent = "";
  $("result").className = "";
  $("answer").focus();
}

function checkAnswer() {
  if (!current) return;
  const user = normalize($("answer").value);
  const ans = normalize(current.a);
  const ok = user && (ans.includes(user) || user.includes(ans));
  if (ok) {
    correct++;
    $("result").textContent = "正解！";
    $("result").className = "ok";
  } else {
    $("result").textContent = `答え：${current.a}`;
    $("result").className = "ng";
  }
  $("score").textContent = `正解 ${correct}`;
}

function nextQuestion() {
  if (!questions.length) return;
  index++;
  if (index >= questions.length) {
    $("question").textContent = "終了！おつかれさまです";
    $("progress").textContent = `結果：${correct} / ${questions.length}`;
    $("score").textContent = "";
    $("result").textContent = correct === questions.length ? "満点！つよい。" : "もう一回やるとかなり固まります。";
    return;
  }
  showQuestion();
}

function renderTable(filter="") {
  const f = normalize(filter);
  $("tbody").innerHTML = vocab.filter(w => normalize(w.join(" ")).includes(f)).map(w =>
    `<tr><td>${w[0]}</td><td>${w[1]}</td><td>${w[2]}</td></tr>`
  ).join("");
}

$("start").onclick = startQuiz;
$("check").onclick = checkAnswer;
$("next").onclick = nextQuestion;
$("answer").addEventListener("keydown", e => {
  if (e.key === "Enter") checkAnswer();
});
$("search").addEventListener("input", e => renderTable(e.target.value));
renderTable();
