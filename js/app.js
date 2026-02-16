// app.js — メインアプリロジック・画面遷移
const App = (() => {
    const screens = ['home', 'practice', 'review'];
    let currentScreen = 'home';
    let currentUnit = 0; // 0 = all

    function init() {
        renderNav();
        showScreen('home');
        document.getElementById('nav-home').addEventListener('click', () => showScreen('home'));
        document.getElementById('nav-practice').addEventListener('click', () => showScreen('practice'));
        document.getElementById('nav-review').addEventListener('click', () => showScreen('review'));
    }

    function renderNav() {
        // Nav is in HTML, just wire up events
    }

    function showScreen(name) {
        screens.forEach(s => {
            const el = document.getElementById(`screen-${s}`);
            if (el) {
                el.classList.toggle('active', s === name);
            }
        });
        // Update nav active state
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.id === `nav-${name}`);
        });
        currentScreen = name;

        if (name === 'home') Home.render();
        if (name === 'practice') Practice.start();
        if (name === 'review') Review.start();
    }

    function getUnit() { return currentUnit; }
    function setUnit(u) { currentUnit = u; }

    function getWordsForUnit(unit) {
        if (unit === 0) return WORDS;
        const start = (unit - 1) * 30;
        return WORDS.slice(start, start + 30);
    }

    function getUnitCount() {
        return Math.ceil(WORDS.length / 30);
    }

    return { init, showScreen, getUnit, setUnit, getWordsForUnit, getUnitCount };
})();

// Home screen
const Home = (() => {
    function render() {
        const container = document.getElementById('word-list');
        const searchInput = document.getElementById('search-input');
        const unitSelect = document.getElementById('unit-select-home');

        // Build unit selector
        buildUnitSelector(unitSelect);

        // Initial render
        renderWords(container, App.getWordsForUnit(App.getUnit()));

        // Search
        searchInput.oninput = () => {
            const q = searchInput.value.toLowerCase();
            const words = App.getWordsForUnit(App.getUnit()).filter(w =>
                w.word.toLowerCase().includes(q) || w.meaning.includes(q)
            );
            renderWords(container, words);
        };

        unitSelect.onchange = () => {
            App.setUnit(parseInt(unitSelect.value));
            const words = App.getWordsForUnit(App.getUnit());
            renderWords(container, words);
        };
    }

    function buildUnitSelector(select) {
        select.innerHTML = '<option value="0">すべて</option>';
        for (let i = 1; i <= App.getUnitCount(); i++) {
            const opt = document.createElement('option');
            opt.value = i;
            opt.textContent = `Unit ${i} (${(i - 1) * 30 + 1}–${Math.min(i * 30, WORDS.length)})`;
            select.appendChild(opt);
        }
        select.value = App.getUnit();
    }

    function renderWords(container, words) {
        container.innerHTML = words.map((w, i) => `
      <div class="word-card" style="animation-delay:${i * 0.03}s">
        <div class="word-card-top">
          <div class="word-main">
            <span class="word-text">${w.word}</span>
            <span class="word-phonetic">${w.phonetic || ''}</span>
            <span class="word-pos">${w.partOfSpeech}</span>
          </div>
        </div>
        <div class="word-meaning">${w.meaning}</div>
        <div class="word-sentence">
          <p class="sentence-en">${w.btsSentence}</p>
          <p class="sentence-ja">${w.btsSentenceJa}</p>
        </div>
      </div>
    `).join('');
    }

    return { render };
})();

document.addEventListener('DOMContentLoaded', App.init);
