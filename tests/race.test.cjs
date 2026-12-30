// Headless regression tests for Showfloor Sprint (single-file index.html).
// Stubs DOM/canvas, loads the inline script, simulates full 1P and 2P races.
// Run: node tests/race.test.cjs
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error('FAIL: no inline script found'); process.exit(1); }
new vm.Script(m[1]); // syntax check

function makeCtx() {
  const grad = { addColorStop() {} };
  return new Proxy({}, {
    get(t, k) {
      if (k === 'canvas') return { width: 1920, height: 1080 };
      if (k === 'measureText') return () => ({ width: 50 });
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => grad;
      if (typeof k === 'string' && !(k in t)) return () => {};
      return t[k];
    },
    set(t, k, v) { t[k] = v; return true; },
  });
}
function makeEl() {
  return {
    style: {}, textContent: '', innerHTML: '', value: 'YOU', width: 0, height: 0,
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    addEventListener() {}, appendChild() {}, focus() {}, blur() {},
    getContext: () => makeCtx(),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 50 }),
  };
}
const store = {};
const sandbox = {
  console, Math, JSON, URLSearchParams, performance,
  innerWidth: 1920, innerHeight: 1080, devicePixelRatio: 1,
  location: { search: '' },
  navigator: { getGamepads: () => [] },
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
  },
  document: {
    getElementById: () => makeEl(),
    createElement: () => makeEl(),
    body: makeEl(),
  },
  requestAnimationFrame: () => {},
  addEventListener: () => {},
  matchMedia: () => ({ matches: false }),
  setTimeout, clearTimeout,
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(m[1], sandbox);
const G = sandbox.__showfloor;

let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; console.log('ok -', name); }
  else { fail++; console.log('FAIL -', name); }
}
function runRace(players, seconds) {
  G.startRace(players);
  for (let t = 0; t < seconds; t += 1 / 60) G.update(1 / 60);
}

ok(!!G, 'test hook exposed');
ok(G.state === 'menu', 'boots to menu/attract');

// 1P full race (countdown + 90s + finish)
runRace(1, 100);
ok(G.numPlayers === 1, '1P mode');
ok(G.karts().length === 6, '1P field is 6 karts');
ok(G.karts().filter(k => k.isPlayer).length === 1, '1P has exactly 1 human');
ok(G.standings().length === 6, '1P standings cover 6');
console.log('1P laps', G.karts().map(k=>k.name+':'+k.lap).join(' ')); ok(G.karts().filter(k=>!k.isPlayer).every(k => k.lap >= 3), '1P AI karts completed laps');
ok(G.karts().every(k => Number.isFinite(k.x) && Number.isFinite(k.y)), '1P positions finite');
ok(G.state === 'results', '1P reaches results after 90s');
G.render(); G.drawHUD();
ok(true, '1P render + HUD do not throw');

// 2P full race
runRace(2, 100);
ok(G.numPlayers === 2, '2P mode');
ok(G.karts().filter(k => k.isPlayer).length === 2, '2P has exactly 2 humans');
ok(G.karts()[0].name === 'P1' && G.karts()[1].name === 'P2', '2P karts named P1/P2');
console.log('2P laps', G.karts().map(k=>k.name+':'+k.lap).join(' ')); ok(G.karts().filter(k=>!k.isPlayer).every(k => k.lap >= 3), '2P AI karts completed laps');
ok(G.standings().length === 6, '2P standings cover 6');
ok(G.state === 'results', '2P reaches results after 90s');
G.render(); G.drawHUD();
ok(true, '2P split render + HUD do not throw');

// inputs are independent per player
G.keys['KeyW'] = true;
const i1 = G.readInputP1(), i2 = G.readInputP2();
ok(i1.throttle > 0, 'P1 WASD throttle reads');
ok(i2.throttle === 0, 'P2 unaffected by P1 keys');
delete G.keys['KeyW'];
G.keys['ArrowUp'] = true; G.keys['Period'] = true;
ok(G.readInputP2().throttle > 0, 'P2 arrow throttle reads');
ok(G.readInputP2().drift === true, 'P2 period drift reads');
ok(G.readInputP1().throttle === 0, 'P1 unaffected by P2 keys');
delete G.keys['ArrowUp']; delete G.keys['Period'];
G.keys['Space'] = true;
ok(G.readInputP1().drift === true, 'P1 space drift reads');
delete G.keys['Space'];

// AI input sane
const ai = G.aiInput(G.karts()[3], 1 / 60);
ok(ai && ai.throttle >= 0 && ai.throttle <= 1, 'AI throttle in range');
ok(ai.steer >= -1 && ai.steer <= 1, 'AI steer in range');

// rematch + menu transitions
G.startRace(2);
for (let t = 0; t < 5; t += 1 / 60) G.update(1 / 60);
ok(G.numPlayers === 2, 'rematch keeps 2P');
G.toMenu();
G.render();
ok(true, 'menu render after race does not throw');

// determinism-ish: two identical-length sims both finish laps
runRace(1, 40);
const lapsA = G.karts().map(k => k.lap).join(',');
runRace(1, 40);
const lapsB = G.karts().map(k => k.lap).join(',');
ok(Math.max(...lapsA.split(',').map(Number)) >= 3 && Math.max(...lapsB.split(',').map(Number)) >= 3,
   'mid-race laps progress in repeated sims');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
