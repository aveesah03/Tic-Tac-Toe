const game = new Array(9).fill(-1);

let player1 = prompt("Please enter player 1 name:") || "Player 1";
let player2 = prompt("Please enter player 2 name:") || "Player 2";

let player = player1;
const setPlayer = function () {
    player = (player === player1) ? player2 : player1;
}

let gameOver = false;

const grid = document.querySelector(".grid-container");
grid.addEventListener("click", function(e) {
    const block = e.target.closest(".grid-item");
    if(block.classList.contains("player1") || block.classList.contains("player2") || gameOver) return;
    if(player === player1) {
        block.classList.add("player1");
        game[Number(block.dataset.index)] = 1;
    } else {
        block.classList.add("player2");
        game[Number(block.dataset.index)] = 0;
    }
    if(checkWin()) {
        document.querySelector("#winner").style.display = "block";
        document.querySelector("#winner").textContent = `${player} Wins!!!`;
        gameOver = true;
    }
    setPlayer();
});

const checkWin = function() {
    const g = game;
    return (
        (g[0] !== -1 && g[0] === g[1] && g[1] === g[2]) ||
        (g[3] !== -1 && g[3] === g[4] && g[4] === g[5]) ||
        (g[6] !== -1 && g[6] === g[7] && g[7] === g[8]) ||

        (g[0] !== -1 && g[0] === g[3] && g[3] === g[6]) ||
        (g[1] !== -1 && g[1] === g[4] && g[4] === g[7]) ||
        (g[2] !== -1 && g[2] === g[5] && g[5] === g[8]) ||

        (g[0] !== -1 && g[0] === g[4] && g[4] === g[8]) ||
        (g[2] !== -1 && g[2] === g[4] && g[4] === g[6])
    );
};