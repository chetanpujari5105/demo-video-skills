// npm test: every built-in sound works and lands on its cue. No browser needed.
const assert = require('node:assert'), { makeSound, KINDS } = require('./sound.cjs');
(async () => {
  const cues = KINDS.map((k, i) => ({ t: 1.5 + i * .7, k })), len = 1.5 + KINDS.length * .7 + 2;
  console.log(await makeSound({ cues, len, bpm: 120, drop: 3, fps: 30 })); // throws if an effect is off its cue
  await assert.rejects(makeSound({ cues: [{ t: 1, k: 'nope' }], len: 3 }), /Unknown sound/);
  console.log('sound test ok');
})().catch(e => { console.error(e); process.exit(1); });
