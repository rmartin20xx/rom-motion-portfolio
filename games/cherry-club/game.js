'use strict';
const symbols = [
  {name:'Cherries', face:'🍒', pays:12},
  {name:'Lemon', face:'🍋', pays:8},
  {name:'Bell', face:'🔔', pays:16},
  {name:'Bar', face:'BAR', style:'bar', pays:24},
  {name:'Lucky seven', face:'7', style:'seven', pays:50}
];
const bets = [1, 5, 10, 25, 50];
const get = id => document.getElementById(id);
const walletKey = 'cherry-club.wallet.v1';
let wallet = {credits:500, bet:10, win:0, sound:false};
try {
  const saved = JSON.parse(localStorage.getItem(walletKey));
  if (saved && Number.isSafeInteger(saved.credits) && saved.credits >= 0 &&
      bets.includes(saved.bet) && Number.isSafeInteger(saved.win) && saved.win >= 0) {
    wallet = {...wallet, credits:saved.credits, bet:saved.bet, win:saved.win, sound:saved.sound === true};
  }
} catch {}
function save() {
  try { localStorage.setItem(walletKey, JSON.stringify(wallet)); } catch {}
}
let spinning = false;
let audio;
function tone(frequency, length = .08) {
  if (!wallet.sound) return;
  try {
    audio ||= new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.045, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + length);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + length);
  } catch {}
}
function paint() {
  get('credits').value = wallet.credits;
  get('stake').value = wallet.bet;
  get('win').value = wallet.win;
  get('minus').disabled = spinning || wallet.bet === bets[0];
  get('plus').disabled = spinning || wallet.bet === bets.at(-1);
  get('spin').disabled = spinning || wallet.bet > wallet.credits;
  get('spin').textContent = spinning ? 'SPINNING' : 'SPIN';
  get('refill').hidden = spinning || wallet.credits > 0;
  get('sound').textContent = wallet.sound ? 'Sound on' : 'Sound off';
  get('sound').setAttribute('aria-pressed', String(wallet.sound));
}
function symbolNode(index) {
  const cell = document.createElement('div');
  cell.className = 'symbol';
  const icon = document.createElement('span');
  icon.className = symbols[index].style || '';
  icon.textContent = symbols[index].face;
  cell.append(icon);
  return cell;
}
const random = () => Math.floor(Math.random() * symbols.length);
const reels = [0, 4, 0].map((center, i) => {
  const reel = document.createElement('div');
  reel.className = 'reel';
  const strip = document.createElement('div');
  strip.className = 'strip';
  const initial = [(i+2)%5, center, (i+1)%5];
  strip.append(...initial.map(symbolNode));
  reel.append(strip);
  document.querySelector('.reels').append(reel);
  return {strip, visible:initial};
});
async function roll(reel, index, result) {
  const final = [random(), result, random()];
  const sequence = [...reel.visible, ...Array.from({length:9+index*4}, random), ...final];
  reel.strip.replaceChildren(...sequence.map(symbolNode));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && reel.strip.animate) {
    const steps = sequence.length - final.length;
    const animation = reel.strip.animate([
      {transform:'translateY(0)'},
      {transform:'translateY(-'+(100*steps/sequence.length)+'%)'}
    ], {duration:900+index*270, easing:'cubic-bezier(.45,.02,.18,1)', fill:'forwards'});
    try { await animation.finished; } catch {}
    animation.cancel();
  }
  reel.strip.replaceChildren(...final.map(symbolNode));
  reel.visible = final;
  tone(280 + index * 85);
}
function balanceHint() {
  if (!wallet.credits) return ' Refill for 500 free credits.';
  if (wallet.bet > wallet.credits) return ' Lower your bet to spin again.';
  return '';
}
async function spin() {
  if (spinning || wallet.credits < wallet.bet) return;
  spinning = true;
  const result = reels.map(random);
  const same = result.every(item => item === result[0]);
  const prize = same ? wallet.bet * symbols[result[0]].pays : 0;
  // Settle and persist the entire round before its visual reveal.
  wallet.credits += prize - wallet.bet;
  wallet.win = prize;
  save();
  get('spin').disabled = get('plus').disabled = get('minus').disabled = true;
  get('spin').textContent = 'SPINNING';
  get('status').textContent = 'Reels spinning…';
  tone(180);
  await Promise.all(reels.map((reel, i) => roll(reel, i, result[i])));
  spinning = false;
  paint();
  const line = result.map(n => symbols[n].name).join(' · ');
  get('status').textContent = line + (prize ? ' — Won '+prize+' credits!' : ' — No match.') + balanceHint();
  if (prize) tone(720,.28);
}
for (const [button, step] of [['minus',-1],['plus',1]]) {
  get(button).onclick = () => {
    if (spinning) return;
    wallet.bet = bets[bets.indexOf(wallet.bet)+step] ?? wallet.bet;
    save();
    paint();
    get('status').textContent = 'Bet set to '+wallet.bet+'.'+balanceHint();
  };
}
get('spin').onclick = spin;
get('refill').onclick = () => {
  if (spinning || wallet.credits) return;
  wallet.credits = 500;
  wallet.win = 0;
  save();
  paint();
  get('status').textContent = '500 free credits added.';
};
get('sound').onclick = () => {
  wallet.sound = !wallet.sound;
  tone(480);
  save();
  paint();
};
for (const symbol of symbols) {
  const row = document.createElement('li');
  const name = document.createElement('span');
  const payout = document.createElement('strong');
  name.textContent = symbol.face + '　' + symbol.name;
  payout.textContent = symbol.pays + '×';
  row.append(name,payout);
  get('prizes').append(row);
}
get('pay').onclick = () => document.querySelector('dialog').showModal();
paint();
get('status').textContent += balanceHint();
