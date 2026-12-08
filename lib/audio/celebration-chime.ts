const midiToHz = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

export function playCelebrationChime(ctx: AudioContext) {
  const now = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.value = 0.16;
  out.connect(ctx.destination);
  const notes = [72, 76, 79, 84, 88, 91];
  notes.forEach((n, i) => {
    const t = now + i * 0.075;
    [1, 2.01].forEach((ratio, layer) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = midiToHz(n) * ratio;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(layer === 0 ? 0.5 : 0.15, t + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      osc.connect(env).connect(out);
      osc.start(t);
      osc.stop(t + 1.5);
    });
  });
}
