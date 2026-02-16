// practice.js — 4択練習モード
const Practice = (() => {
  let words = [];
  let currentIndex = 0;
  let score = 0;
  let answered = [];

  function start() {
    const container = document.getElementById('screen-practice');
    // Show unit selector first
    container.innerHTML = `
      <div class="mode-header">
        <h2>4択練習</h2>
        <p class="mode-desc">英単語の正しい意味を選ぼう！</p>
      </div>
      <div class="unit-picker">
        <label for="unit-select-practice">出題範囲：</label>
        <select id="unit-select-practice" class="unit-select"></select>
        <button id="start-practice-btn" class="btn-primary">スタート</button>
      </div>
    `;
    const select = document.getElementById('unit-select-practice');
    select.innerHTML = '<option value="0">すべて</option>';
    for (let i = 1; i <= App.getUnitCount(); i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = `Unit ${i}`;
      select.appendChild(opt);
    }
    select.value = App.getUnit();
    document.getElementById('start-practice-btn').onclick = () => {
      const unit = parseInt(select.value);
      App.setUnit(unit);
      beginQuiz(unit);
    };
  }

  function beginQuiz(unit) {
    words = shuffle([...App.getWordsForUnit(unit)]);
    currentIndex = 0;
    score = 0;
    answered = [];
    showQuestion();
  }

  function showQuestion() {
    if (currentIndex >= words.length) {
      showResult();
      return;
    }
    const w = words[currentIndex];
    const progress = ((currentIndex) / words.length * 100).toFixed(0);

    // Generate 4 choices (1 correct + 3 distractors)
    const choices = generateChoices(w);

    const container = document.getElementById('screen-practice');
    container.innerHTML = `
      <div class="quiz-container">
        <div class="progress-bar-wrap">
          <div class="progress-bar" style="width:${progress}%"></div>
          <span class="progress-text">${currentIndex + 1} / ${words.length}</span>
        </div>
        <div class="quiz-word">
          <span class="quiz-word-text">${w.word}</span>
          ${w.phonetic ? `<span class="word-phonetic">${w.phonetic}</span>` : ''}
          <span class="quiz-pos">${w.partOfSpeech}</span>
        </div>
        <div class="choices" id="choices">
          ${choices.map((c, i) => `
            <button class="choice-btn" data-idx="${i}" data-correct="${c === w.meaning}">
              ${c}
            </button>
          `).join('')}
        </div>
        <div class="feedback" id="feedback"></div>
      </div>
    `;

    document.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(btn, w));
    });

  }

  function handleAnswer(btn, w) {
    const isCorrect = btn.dataset.correct === 'true';
    const feedback = document.getElementById('feedback');

    // Disable all buttons
    document.querySelectorAll('.choice-btn').forEach(b => {
      b.disabled = true;
      if (b.dataset.correct === 'true') b.classList.add('correct');
      if (b === btn && !isCorrect) b.classList.add('wrong');
    });

    if (isCorrect) {
      score++;
      feedback.innerHTML = `
        <div class="feedback-correct">
          <span class="feedback-icon">✨</span> 正解！
        </div>
        <div class="bts-sentence">
          <p class="sentence-en">${w.btsSentence}</p>
          <p class="sentence-ja">${w.btsSentenceJa}</p>
        </div>
      `;
    } else {
      feedback.innerHTML = `
        <div class="feedback-wrong">
          <span class="feedback-icon">😢</span> 不正解… 正解は「${w.meaning}」
        </div>
        <div class="bts-sentence">
          <p class="sentence-en">${w.btsSentence}</p>
          <p class="sentence-ja">${w.btsSentenceJa}</p>
        </div>
      `;
      answered.push(w);
    }

    feedback.classList.add('show');

    setTimeout(() => {
      currentIndex++;
      showQuestion();
    }, 6000);
  }

  function showResult() {
    const pct = ((score / words.length) * 100).toFixed(0);
    const container = document.getElementById('screen-practice');
    container.innerHTML = `
      <div class="result-container">
        <h2 class="result-title">練習結果</h2>
        <div class="result-score">
          <div class="score-circle">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="8"/>
              <circle cx="60" cy="60" r="54" fill="none" stroke="url(#grad)" stroke-width="8"
                stroke-dasharray="${Math.PI * 108}" stroke-dashoffset="${Math.PI * 108 * (1 - score / words.length)}"
                stroke-linecap="round" transform="rotate(-90 60 60)"/>
              <defs><linearGradient id="grad"><stop offset="0%" stop-color="#9b59b6"/><stop offset="100%" stop-color="#e91e8c"/></linearGradient></defs>
            </svg>
            <span class="score-number">${pct}<small>%</small></span>
          </div>
          <p class="score-detail">${words.length}問中 ${score}問正解</p>
        </div>
        ${answered.length > 0 ? `
        <div class="wrong-words">
          <h3>間違えた単語</h3>
          <div class="wrong-list">
            ${answered.map(w => `<div class="wrong-item"><strong>${w.word}</strong> — ${w.meaning}</div>`).join('')}
          </div>
        </div>
        ` : '<p class="perfect">🎉 パーフェクト！素晴らしい！</p>'}
        <div class="result-actions">
          <button class="btn-primary" onclick="Practice.start()">もう一度</button>
          <button class="btn-secondary" onclick="App.showScreen('home')">ホームへ</button>
        </div>
      </div>
    `;
  }

  function generateChoices(correctWord) {
    const allMeanings = WORDS.map(w => w.meaning).filter(m => m !== correctWord.meaning);
    const distractors = shuffle(allMeanings).slice(0, 3);
    return shuffle([correctWord.meaning, ...distractors]);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  return { start };
})();
