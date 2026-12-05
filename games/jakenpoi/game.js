const names = ["Bato", "Papel", "Gunting"];
const reason = ["Dinurog ng bato ang gunting.", "Binalot ng papel ang bato.", "Ginupit ng gunting ang papel."];
const byId = id => document.getElementById(id);
const buttons = [...document.querySelectorAll("[data-move]")];
let player = 0;
let computer = 0;
let rounds = 0;

function play(move) {
  if (player === 3 || computer === 3) return;
  const other = Math.floor(Math.random() * names.length);
  const result = (move - other + 3) % 3;
  rounds++;
  let message = "Tabla! Pareho ang tira.";
  if (result === 1) {
    player++;
    message = "Puntos mo! " + reason[move];
  } else if (result === 2) {
    computer++;
    message = "Puntos ng computer. " + reason[other];
  }
  byId("left").textContent = names[move];
  byId("right").textContent = names[other];
  byId("you").textContent = player;
  byId("cpu").textContent = computer;
  const finished = player === 3 || computer === 3;
  if (finished) {
    message += player === 3 ? " Panalo ka sa laban!" : " Panalo ang computer sa laban.";
    buttons.forEach(button => button.disabled = true);
    byId("reset").focus();
  }
  byId("status").textContent = message;
  byId("round").textContent = finished ? rounds + " rounds · Tapos" : "Round " + (rounds + 1);
}

buttons.forEach(button => button.addEventListener("click", () => play(Number(button.dataset.move))));
document.addEventListener("keydown", event => {
  if (!event.repeat && !event.altKey && !event.ctrlKey && !event.metaKey && ["1","2","3"].includes(event.key)) play(Number(event.key) - 1);
});
byId("reset").addEventListener("click", () => {
  player = computer = rounds = 0;
  byId("you").textContent = byId("cpu").textContent = "0";
  byId("left").textContent = byId("right").textContent = "—";
  byId("status").textContent = "Pumili ng tira para magsimula.";
  byId("round").textContent = "Round 1";
  buttons.forEach(button => button.disabled = false);
  buttons[0].focus();
});
