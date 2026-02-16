// audio.js — Web Speech API 音声機能
const Audio = (() => {
  let synth = window.speechSynthesis;

  function speak(text, lang = 'en-US', rate = 0.9) {
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    utter.pitch = 1;
    synth.speak(utter);
  }

  function speakWord(word) {
    speak(word, 'en-US', 0.8);
  }

  function speakSentence(sentence) {
    speak(sentence, 'en-US', 0.85);
  }

  function stop() {
    synth.cancel();
  }

  return { speakWord, speakSentence, stop };
})();
