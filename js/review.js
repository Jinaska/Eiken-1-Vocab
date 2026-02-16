// review.js — 穴埋め復習テスト
const Review = (() => {
  let words = [];
  let currentIndex = 0;
  let score = 0;
  let mistakes = [];

  function start() {
    const container = document.getElementById('screen-review');
    container.innerHTML = `
      <div class="mode-header">
        <h2>穴埋め復習テスト</h2>
        <p class="mode-desc">BTS英文の空欄に正しい単語を入力しよう！</p>
      </div>
      <div class="unit-picker">
        <label for="unit-select-review">出題範囲：</label>
        <select id="unit-select-review" class="unit-select"></select>
        <button id="start-review-btn" class="btn-primary">スタート</button>
      </div>
    `;
    const select = document.getElementById('unit-select-review');
    select.innerHTML = '<option value="0">すべて</option>';
    for (let i = 1; i <= App.getUnitCount(); i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = `Unit ${i}`;
      select.appendChild(opt);
    }
    select.value = App.getUnit();
    document.getElementById('start-review-btn').onclick = () => {
      const unit = parseInt(select.value);
      App.setUnit(unit);
      beginReview(unit);
    };
  }

  function beginReview(unit) {
    words = shuffle([...App.getWordsForUnit(unit)]);
    currentIndex = 0;
    score = 0;
    mistakes = [];
    showQuestion();
  }

  function showQuestion() {
    if (currentIndex >= words.length) {
      showResult();
      return;
    }
    const w = words[currentIndex];
    const progress = ((currentIndex) / words.length * 100).toFixed(0);
    const blankSentence = w.btsSentence.replace(new RegExp(`\\b${w.word}\\b`, 'gi'), '_____');

    const container = document.getElementById('screen-review');
    container.innerHTML = `
      <div class="quiz-container">
        <div class="progress-bar-wrap">
          <div class="progress-bar" style="width:${progress}%"></div>
          <span class="progress-text">${currentIndex + 1} / ${words.length}</span>
        </div>
        <div class="review-card">
          <div class="review-meaning">
            <span class="meaning-label">意味：</span>
            <span class="meaning-text">${w.meaning}</span>
            <span class="review-pos">${w.partOfSpeech}</span>
          </div>
          <div class="review-sentence">
            <p class="blank-sentence">${blankSentence}</p>
            <p class="sentence-ja-small">${w.btsSentenceJa}</p>
          </div>
          <div class="answer-area">
            <input type="text" id="answer-input" class="answer-input" placeholder="英単語を入力..." autocomplete="off" autocapitalize="none" spellcheck="false"/>
            <button id="submit-answer" class="btn-primary btn-submit">回答</button>
          </div>
          <div class="hint-area">
            <button id="hint-btn" class="btn-hint" onclick="Review.showHint()">💡 ヒント</button>
            <span id="hint-text" class="hint-text"></span>
          </div>
          <div class="feedback" id="review-feedback"></div>
        </div>
      </div>
    `;

    const input = document.getElementById('answer-input');
    const submitBtn = document.getElementById('submit-answer');

    input.focus();
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkAnswer(w);
    });
    submitBtn.addEventListener('click', () => checkAnswer(w));
  }

  function checkAnswer(w) {
    const input = document.getElementById('answer-input');
    const feedback = document.getElementById('review-feedback');
    const answer = input.value.trim().toLowerCase();
    const correct = w.word.toLowerCase();

    input.disabled = true;
    document.getElementById('submit-answer').disabled = true;

    if (answer === correct) {
      score++;
      feedback.innerHTML = `
        <div class="feedback-correct">
          <span class="feedback-icon">✨</span> 正解！
        </div>
      `;
      feedback.classList.add('show');
    } else {
      mistakes.push(w);
      feedback.innerHTML = `
        <div class="feedback-wrong">
          <span class="feedback-icon">😢</span> 不正解…
          <div class="correct-answer">正解: <strong>${w.word}</strong> <span class="word-phonetic">${w.phonetic || ''}</span></div>
        </div>
      `;
      feedback.classList.add('show');
    }

    setTimeout(() => {
      currentIndex++;
      showQuestion();
    }, 2500);
  }

  function showHint() {
    const w = words[currentIndex];
    const hintText = document.getElementById('hint-text');
    const firstTwo = w.word.substring(0, 2);
    const rest = w.word.substring(2).replace(/./g, '_ ');
    hintText.textContent = `${firstTwo}${rest}（${w.word.length}文字）`;
    document.getElementById('hint-btn').disabled = true;
  }

  function showResult() {
    const pct = ((score / words.length) * 100).toFixed(0);
    const container = document.getElementById('screen-review');
    container.innerHTML = `
      <div class="result-container">
        <h2 class="result-title">復習テスト結果</h2>
        <div class="result-score">
          <div class="score-circle">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="8"/>
              <circle cx="60" cy="60" r="54" fill="none" stroke="url(#grad2)" stroke-width="8"
                stroke-dasharray="${Math.PI * 108}" stroke-dashoffset="${Math.PI * 108 * (1 - score / words.length)}"
                stroke-linecap="round" transform="rotate(-90 60 60)"/>
              <defs><linearGradient id="grad2"><stop offset="0%" stop-color="#6c5ce7"/><stop offset="100%" stop-color="#a29bfe"/></linearGradient></defs>
            </svg>
            <span class="score-number">${pct}<small>%</small></span>
          </div>
          <p class="score-detail">${words.length}問中 ${score}問正解</p>
        </div>
        ${mistakes.length > 0 ? `
        <div class="wrong-words">
          <h3>間違えた単語</h3>
          <div class="wrong-list">
            ${mistakes.map(w => `
              <div class="wrong-item">
                <strong>${w.word}</strong> — ${w.meaning}
              </div>
            `).join('')}
          </div>
        </div>
        ` : '<p class="perfect">🎉 パーフェクト！素晴らしい！</p>'}
        <div class="result-actions">
          <button class="btn-primary" onclick="Review.start()">もう一度</button>
          <button class="btn-secondary" onclick="App.showScreen('home')">ホームへ</button>
        </div>
      </div>
    `;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  return { start, showHint };
})();
