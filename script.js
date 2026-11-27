// Gameboard object using IIFE

const gameboard = (function () {

    // 3x3 board variable stored in array
    let board = [
        ["-", "-", "-"],
        ["-", "-", "-"],
        ["-", "-", "-"]
    ];

    function getBoard() {
        return board;
    }

    // Display board in console
    function logBoard() {
        let outputArray = [];
        for (const row of board) {
            for (const cell of row) {
                outputArray.push(cell);
                outputArray.push(" ");
            }
            outputArray.pop();
            outputArray.push("\n");
        }
        outputArray.pop();
        const outputString = outputArray.join(""); // Single O(n) instead of O(n^2)
        console.log(outputString);
    }

    // Add token only if cell is empty
    function addToken(row, col, player) {
        if (board[row][col] === "-") {
            board[row][col] = player.getToken();
            return true;
        }
        return false;
    }

    function resetBoard() {
        board = [
            ["-", "-", "-"],
            ["-", "-", "-"],
            ["-", "-", "-"]
        ];
    }

    /* 
    Function to check win condition
    -1 : game continue
    0 : draw
    1 : player1 wins
    2 : player2 wins
    */

    function checkWinCondition(player1, player2) {

        // Helper function to check which player wins based off of win condition
        function checkPlayerWin(boardToken) {
            if (boardToken === player1.getToken()) return 1;
            return 2;
        }

        // Check rows
        for (const row of board) {
            if (row[0] !== "-" && row[0] === row[1] && row[1] === row[2]) {
                return checkPlayerWin(row[0]);
            }
        }

        // Check columns
        for (let colIndex = 0; colIndex < 3; colIndex++) {
            if (board[0][colIndex] !== "-" && board[0][colIndex] === board[1][colIndex] && board[1][colIndex] === board[2][colIndex]) {
                return checkPlayerWin(board[0][colIndex]);
            }
        }

        // Check diagonals
        if (board[0][0] !== "-" && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
            return checkPlayerWin(board[0][0]);
        }
        if (board[0][2] !== "-" && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
            return checkPlayerWin(board[0][2]);
        }

        // Check continue by searching for empty cell
        for (const row of board) {
            for (const cell of row) {
                if (cell === "-") return -1;
            }
        }

        // Draw
        return 0;

    }

    return {getBoard, logBoard, addToken, resetBoard, checkWinCondition};

})();


// Player object using factory function

function Player(playerName, token) {

    let score = 0;

    function getPlayerName() {
        return playerName;
    }

    function getToken() {
        return token;
    }

    function incrementScore() {
        score++;
    }

    function resetScore() {
        score = 0;
    }

    function getScore() {
        return score;
    }

    return {getPlayerName, getToken, incrementScore, resetScore, getScore};

}


// Game object using factory function

function Game (player1Name, player2Name) {

    const player1 = Player(player1Name, "O");
    const player2 = Player(player2Name, "X");

    let selectedPlayer = player1;

    function getSelectedPlayer() {
        return selectedPlayer;
    }

    // Function to play a single round
    function playRound(inputRow, inputCol) {

        if (gameboard.addToken(inputRow, inputCol, selectedPlayer)) {
            console.log(selectedPlayer.getPlayerName());

            // Toggle selected player
            if (selectedPlayer === player1) selectedPlayer = player2;
            else selectedPlayer = player1;

            console.log(selectedPlayer.getPlayerName());
        };

        const roundResult = gameboard.checkWinCondition(player1, player2);

        if (roundResult === 1) player1.incrementScore();
        else if (roundResult === 2) player2.incrementScore();

    }

    return {getSelectedPlayer, playRound};

};


// Function to play game in DOM

function playGame() {

    const newGameButton = document.querySelector(".new-game-button");
    const form = document.querySelector("form");
    const player1Input = document.querySelector("#player1");
    const player2Input = document.querySelector("#player2");
    const gameContainer = document.querySelector(".game-container");

    // Game start screen
    let player1Name = "Player 1";
    let player2Name = "Player 2";
    newGameButton.addEventListener("click", () => {
        form.setAttribute("hidden", "");
        player1Name = player1Input.value;
        player2Name = player2Input.value;
        gameContainer.removeAttribute("hidden");
    });

    // Game instance
    const game = Game(player1Name, player2Name);
    
    const currentPlayer = document.querySelector(".current-player");
    const cells = document.querySelectorAll(".cell");
    cells.forEach((cell) => {

        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);

        cell.addEventListener("click", () => {

            game.playRound(row, col);
            currentPlayer.textContent = game.getSelectedPlayer().getPlayerName();
            cell.textContent = gameboard.getBoard()[row][col];

        });

    });

}

playGame();