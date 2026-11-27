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


// Function to play a single round

function playRound(player1, player2) {

    let selectedPlayer = player1;

    // Play each turn
    while (gameboard.checkWinCondition(player1, player2) === -1) {

        // Repeatedly query until valid input
        while (true) {
            const [inputRow, inputCol] = getInput(selectedPlayer);
            if (gameboard.addToken(inputRow, inputCol, selectedPlayer)) break;
        }

        // Toggle selected player
        if (selectedPlayer === player1) selectedPlayer = player2;
        else selectedPlayer = player1;

    }

    const roundResult = gameboard.checkWinCondition(player1, player2);

    if (roundResult === 1) player1.incrementScore();
    else if (roundResult === 2) player2.incrementScore();

    gameboard.resetBoard();

}


// Game control function

function gameControl(player1Name, player2Name, rounds) {

    const player1 = Player(player1Name, "O");
    const player2 = Player(player2Name, "X");

    while (rounds--) playRound(player1, player2);

    // Return winning player or draw
    if (player1.getScore() > player2.getScore()) return 1;
    else if (player1.getScore() < player2.getScore()) return 2;

    return 0;
    
}


// Function to get user input

function getInput(player) {

    const row = Number(prompt(`Enter row for ${player.getPlayerName()}:`, 0));
    const col = Number(prompt(`Enter column for ${player.getPlayerName()}:`, 0));

    return [row, col];

}

gameControl("Player 1", "Player 2", 3);