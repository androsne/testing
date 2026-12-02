const btnRed = document.getElementById("btn-red");
const btnBlue = document.getElementById("btn-blue");
const btnReset = document.getElementById("btn-reset");
const resultBox = document.getElementById("result");
const resultMessage = document.getElementById("result-message");

function play() {
  const hasWon = Math.random() < 0.5;

  resultMessage.textContent = hasWon ? "Has ganado" : "Has perdido";
  resultMessage.className = "result-message " + (hasWon ? "win" : "lose");

  btnRed.disabled = true;
  btnBlue.disabled = true;
  resultBox.classList.remove("hidden");
}

function resetGame() {
  btnRed.disabled = false;
  btnBlue.disabled = false;
  resultBox.classList.add("hidden");
  resultMessage.textContent = "";
  resultMessage.className = "result-message";
}

btnRed.addEventListener("click", play);
btnBlue.addEventListener("click", play);
btnReset.addEventListener("click", resetGame);
