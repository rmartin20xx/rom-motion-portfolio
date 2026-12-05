const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const get = id => document.getElementById(id);
const vectors = {up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const size = 20, tile = canvas.width / size;
let snake, food, heading, turns, score, best = 0, state, timer, touch;
try { best = Number(localStorage.getItem('snake-arcade-best')) || 0; } catch {}
get('best').textContent = best;
function prepare() {
  snake = [[7,10],[6,10],[5,10],[4,10]];
  food = [13,10]; heading = 'right'; turns = []; score = 0;
  get('score').textContent = score;
  render();
}
function render() {
  ctx.fillStyle = '#18251e'; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = '#364638';
  for(let x=0;x<size;x++) for(let y=0;y<size;y++) ctx.fillRect(x*tile,y*tile,2,2);
  snake.forEach(([x,y],i) => {
    ctx.fillStyle = i ? '#82b75e' : '#d6fc85';
    ctx.fillRect(x*tile+1,y*tile+1,tile-2,tile-2);
  });
  if(food) {
    ctx.fillStyle = '#ff966b'; ctx.beginPath();
    ctx.arc((food[0]+.5)*tile,(food[1]+.5)*tile,tile*.36,0,Math.PI*2); ctx.fill();
  }
}
function setState(next, message) {
  clearTimeout(timer); state = next;
  get('message').textContent = message;
  get('action').textContent = {ready:'Start game',play:'Pause',paused:'Resume',over:'Play again'}[next];
  get('speed').disabled = next === 'play' || next === 'paused';
}
function schedule() {
  timer = setTimeout(step,Math.max(60,Number(get('speed').value)-score*3));
}
function step() {
  if(state !== 'play') return;
  heading = turns.shift() || heading;
  const [dx,dy] = vectors[heading], [x,y] = snake[0];
  const a = x+dx, b = y+dy, eats = a===food[0] && b===food[1];
  const occupied = eats ? snake : snake.slice(0,-1);
  if(a<0 || b<0 || a>=size || b>=size || occupied.some(([x,y])=>x===a && y===b)) {
    setState('over','Game over · '+score); return;
  }
  snake.unshift([a,b]);
  if(eats) {
    get('score').textContent = ++score;
    if(score>best) {
      get('best').textContent = best = score;
      try { localStorage.setItem('snake-arcade-best',best); } catch {}
    }
    const free = [];
    for(let x=0;x<size;x++) for(let y=0;y<size;y++)
      if(!snake.some(([a,b])=>a===x && b===y)) free.push([x,y]);
    food = free[Math.floor(Math.random()*free.length)];
  } else snake.pop();
  render();
  if(food) schedule(); else setState('over','Board cleared!');
}
function action() {
  if(state==='play') { setState('paused','Paused'); return; }
  if(state!=='paused') prepare();
  setState('play',''); schedule();
}
function steer(next) {
  if(state!=='play' || turns.length>=2) return;
  const last = turns.at(-1) || heading;
  if(vectors[last][0]!==vectors[next][0] && vectors[last][1]!==vectors[next][1]) turns.push(next);
}
get('action').onclick = action;
document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>steer(b.dataset.dir));
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT') return;
  const key = e.key.replace('Arrow','').toLowerCase();
  if(Object.hasOwn(vectors,key)) { e.preventDefault(); steer(key); }
  else if((e.code==='Space' || e.key==='Enter') && e.target.tagName!=='BUTTON') {
    e.preventDefault(); if(!e.repeat) action();
  }
});
canvas.onpointerdown = e=>{canvas.setPointerCapture(e.pointerId); touch=[e.clientX,e.clientY];};
canvas.onpointercancel = ()=>touch=null;
canvas.onpointerup = e=>{
  if(!touch) return;
  const dx=e.clientX-touch[0],dy=e.clientY-touch[1]; touch=null;
  if(Math.max(Math.abs(dx),Math.abs(dy))<10) return;
  steer(Math.abs(dx)>Math.abs(dy) ? (dx>0?'right':'left') : (dy>0?'down':'up'));
};
document.addEventListener('visibilitychange',()=>{if(document.hidden && state==='play') action();});
prepare(); setState('ready','Ready to play');
