let audio = null;
export function playTone(enabled, frequency = 520) {
  if (!enabled) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.frequency.value = frequency;
    gain.gain.value = 0.04;
    osc.connect(gain).connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.12);
  } catch { /* sound is optional */ }
}
export function playSentenceSound(enabled, kind) {
  if (!enabled) return;
  const notes = {
    commit: [523, 659, 784], hit: [392, 311, 233], heal: [659, 784, 988],
    shield: [440, 554, 659], move: [440, 587], win: [523, 659, 784, 1047],
    lose: [392, 330, 262], select: [600],
  }[kind] || [520];
  notes.forEach((note, i) => {
    setTimeout(() => playTone(true, note), i * 85);
  });
}
