const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const board = document.querySelector('#board');
const mode = document.querySelector('#mode');
const statusText = document.querySelector('#status');
const scores = { friend: { O:0, X:0, draw:0 }, cpu: { O:0, X:0, draw:0 } };
let marks, turn, finished;
const cells = Array.from({length:9}, (_, index) => {
  const button = document.createElement('button');
  button.className = 'cell';
  button.onclick = () => play(index);
  board.append(button);
  return button;
});
function winningLine(player) {
  return lines.find(line => line.every(i => marks[i] === player));
}
function move(index) {
  marks[index] = turn;
  const cell = cells[index];
  cell.textContent = cell.dataset.mark = turn;
  cell.setAttribute('aria-label', 'Square ' + (index+1) + ', ' + turn);
  const line = winningLine(turn);
  finished = Boolean(line) || marks.every(Boolean);
  if (finished) {
    scores[mode.value][line ? turn : 'draw']++;
    statusText.textContent = line ? turn + ' wins!' : 'Round drawn';
    if (line) line.forEach(i => cells[i].classList.add('win'));
    showScore();
  } else {
    turn = turn === 'O' ? 'X' : 'O';
    statusText.textContent = turn + ' to play';
  }
}
function computerMove() {
  const empty = [4,0,2,6,8,1,3,5,7].filter(i => !marks[i]);
  for (const player of ['X','O']) {
    for (const index of empty) {
      marks[index] = player;
      const wins = winningLine(player);
      marks[index] = '';
      if (wins) return index;
    }
  }
  return empty[0];
}
function play(index) {
  if (finished || marks[index]) return;
  move(index);
  if (!finished && mode.value === 'cpu') move(computerMove());
}
function showScore() {
  const score = scores[mode.value];
  document.querySelector('#score').textContent = 'O wins ' + score.O + '  ·  Draws ' + score.draw + '  ·  X wins ' + score.X;
}
function startGame() {
  marks = Array(9).fill('');
  turn = 'O';
  finished = false;
  cells.forEach((cell,i) => {
    cell.textContent = cell.dataset.mark = '';
    cell.classList.remove('win');
    cell.setAttribute('aria-label','Square ' + (i+1) + ', empty');
  });
  statusText.textContent = mode.value === 'cpu' ? 'Your turn · O' : 'O to play';
  showScore();
}
document.querySelector('#restart').onclick = startGame;
mode.onchange = startGame;
startGame();