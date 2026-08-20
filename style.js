const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameRunning = true;


// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


// Cell click
cells.forEach(cell => {

    cell.addEventListener("click", function () {

        const index = this.getAttribute("data-index");

        if (board[index] !== "" || !gameRunning) {
            return;
        }

        board[index] = currentPlayer;

        this.textContent = currentPlayer;

        checkWinner();

    });

});


// Check winner
function checkWinner() {

    let roundWon = false;

    for (let condition of winningConditions) {

        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        if (a === "" || b === "" || c === "") {
            continue;
        }

        if (a === b && b === c) {

            roundWon = true;
            break;

        }
    }


    if (roundWon) {

        statusText.textContent =
            "🎉 Player " + currentPlayer + " Wins!";

        gameRunning = false;

        return;
    }


    // Check draw
    if (!board.includes("")) {

        statusText.textContent = "🤝 Game Draw!";

        gameRunning = false;

        return;
    }


    // Change player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
        "Player " + currentPlayer + "'s Turn";
}


// Restart game
restartButton.addEventListener("click", restartGame);


function restartGame() {

    board = ["", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameRunning = true;

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}