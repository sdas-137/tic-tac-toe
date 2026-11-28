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
    Note for outputs 1 and 2, we also return the winning row/column/diagonal
    which helps in highlighting it in the DOM
    eg. [2, 'r1'] means that player 2 has all X in row 1 (2nd row) of the board
    */

    function checkWinCondition(player1, player2) {

        // Helper function to check which player wins based off of win condition
        function checkPlayerWin(boardToken) {
            if (boardToken === player1.getToken()) return 1;
            return 2;
        }

        // Check rows
        for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
            if (board[rowIndex][0] !== "-" && board[rowIndex][0] === board[rowIndex][1] && board[rowIndex][1] === board[rowIndex][2]) {
                return [checkPlayerWin(board[rowIndex][0]), `r${rowIndex}`];
            }
        }

        // Check columns
        for (let colIndex = 0; colIndex < 3; colIndex++) {
            if (board[0][colIndex] !== "-" && board[0][colIndex] === board[1][colIndex] && board[1][colIndex] === board[2][colIndex]) {
                return [checkPlayerWin(board[0][colIndex]), `c${colIndex}`];
            }
        }

        // Check diagonals
        if (board[0][0] !== "-" && board[0][0] === board[1][1] && board[1][1] === board[2][2]) {
            return [checkPlayerWin(board[0][0]), `d0`];
        }
        if (board[0][2] !== "-" && board[0][2] === board[1][1] && board[1][1] === board[2][0]) {
            return [checkPlayerWin(board[0][2]), `d1`];
        }

        // Check continue by searching for empty cell
        for (const row of board) {
            for (const cell of row) {
                if (cell === "-") return [-1];
            }
        }

        // Draw
        return [0];

    }

    return {getBoard, logBoard, addToken, resetBoard, checkWinCondition};

})();


// Player object using factory function

function Player(token) {

    let score = 0;
    let playerName = "Player";

    function setPlayerName(newPlayerName) {
        playerName = newPlayerName;
    }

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

    return {setPlayerName, getPlayerName, getToken, incrementScore, resetScore, getScore};

}


// Game object using factory function

function Game (player1, player2) {

    let selectedPlayer = player1;

    function getSelectedPlayer() {
        return selectedPlayer;
    }

    // Function to play a single round
    function playRound(inputRow, inputCol) {

        if (gameboard.addToken(inputRow, inputCol, selectedPlayer)) {

            // Toggle selected player
            if (selectedPlayer === player1) selectedPlayer = player2;
            else selectedPlayer = player1;

        }

        const roundResult = gameboard.checkWinCondition(player1, player2)[0];

        if (roundResult === 1) player1.incrementScore();
        else if (roundResult === 2) player2.incrementScore();

        return roundResult;

    }

    return {getSelectedPlayer, playRound};

};


// Function to play game in DOM

function playGame() {

    const CELL_BACKGROUND_COLOR_DEFAULT = "#FFDC8A";
    const CELL_BACKGROUND_COLOR_WIN = "#FF5500";

    const newGameButton = document.querySelector(".new-game-button");
    const resetScoresButton = document.querySelector(".reset-scores-button");
    const startContainer = document.querySelector("form");
    const player1Input = document.querySelector("#player1");
    const player2Input = document.querySelector("#player2");
    const gameContainer = document.querySelector(".game-container");
    const cells = document.querySelectorAll(".cell");
    const currentPlayerMessage = document.querySelector(".current-player");
    const quitGameButton = document.querySelector(".quit-game-button");
    const finalContainer = document.querySelector(".final-container");
    const winnerMessage = document.querySelector(".winner-message");
    const playerScoresMessage = document.querySelector(".player-scores");
    const resetGameButton = document.querySelector(".reset-game-button");


    // Helper function to update player scores
    function updatePlayerScoresMessage() {
        playerScoresMessage.textContent = `${player1Name} (O): ${player1.getScore()}\n${player2Name} (X): ${player2.getScore()}`;
    }

    // Helper function to return to main screen
    function returnToMainScreen() {

        // Save previous names
        player1Input.value = player1Name;
        player2Input.value = player2Name;

        gameContainer.setAttribute("hidden", "");
        finalContainer.setAttribute("hidden", "");
        startContainer.removeAttribute("hidden");

    }

    // Helper function to color gameboard based off of win condition
    // see gameboard.checkWinCondition for winCode form
    function colorBoard(winCode) {

        if (winCode[0] === 0) return; // Draw

        const arrayCode = winCode[1]; // Winning row/column/diagonal eg. 'r1'

        // Find which cells to be colored
        const cellsToColor = [];
        if (arrayCode[0] === "r") {
            const rowIndex = Number(arrayCode[1]);
            for (let colIndex = 0; colIndex < 3; colIndex++) cellsToColor.push({row: rowIndex, col: colIndex});
        }
        else if (arrayCode[0] === "c") {
            const colIndex = Number(arrayCode[1]);
            for (let rowIndex = 0; rowIndex < 3; rowIndex++) cellsToColor.push({row: rowIndex, col: colIndex});
        }
        else if (arrayCode === "d0") {
            for (let diaIndex = 0; diaIndex < 3; diaIndex++) cellsToColor.push({row: diaIndex, col:diaIndex});
        }
        else if (arrayCode === "d1") {
            for (let diaIndex = 0; diaIndex < 3; diaIndex++) cellsToColor.push({row: diaIndex, col:(2 - diaIndex)});
        }

        // Color appropriate cells
        cells.forEach((cell) => {

            const row = Number(cell.dataset.row);
            const col = Number(cell.dataset.col);

            for (let colorCell of cellsToColor) {
                if (colorCell.row === row && colorCell.col === col) cell.style.backgroundColor = CELL_BACKGROUND_COLOR_WIN;
            }

        });

    }


    // Game start screen
    let game;
    let player1Name = "Player 1";
    let player2Name = "Player 2";

    // Create player instances
    const player1 = Player("O");
    const player2 = Player("X");

    newGameButton.addEventListener("click", () => {

        // Reset cells to empty and color board to default
        cells.forEach((cell) => {
            cell.textContent = "";
            cell.style.backgroundColor = CELL_BACKGROUND_COLOR_DEFAULT;
            cell.removeAttribute("disabled");
        });

        // Update player names
        player1Name = player1Input.value;
        player2Name = player2Input.value;

        if (player1Name === "") player1Name = "Player 1";
        if (player2Name === "") player2Name = "Player 2";

        player1.setPlayerName(player1Name);
        player2.setPlayerName(player2Name);

        updatePlayerScoresMessage();

        // Initialize current player message
        currentPlayerMessage.removeAttribute("hidden");
        currentPlayerMessage.textContent = `${player1Name}'s turn! (O)`;

        // Create game instance
        game = Game(player1, player2);

        startContainer.setAttribute("hidden", "");
        gameContainer.removeAttribute("hidden");
        quitGameButton.removeAttribute("hidden");

    });


    // Reset scores button
    resetScoresButton.addEventListener("click", () => {

        player1.resetScore();
        player2.resetScore();

        updatePlayerScoresMessage();

    });
    

    // Cell click behaviour, this should progress the game
    cells.forEach((cell) => {

        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);

        cell.addEventListener("click", () => {

            const gameResult = game.playRound(row, col); // Play round on clicking cell

            // Update board visual
            cell.textContent = gameboard.getBoard()[row][col];
            currentPlayerMessage.textContent = `${game.getSelectedPlayer().getPlayerName()}'s turn! (${game.getSelectedPlayer().getToken()})`;
            
            // Game win condition
            if (gameResult !== -1) {

                // Highlight winning row/column/diagonal
                const winCode = gameboard.checkWinCondition(player1, player2);
                colorBoard(winCode);

                // Freeze and reset board
                gameboard.resetBoard();
                cells.forEach((cell) => cell.setAttribute("disabled", ""));
                currentPlayerMessage.setAttribute("hidden", "");

                // Winner message and final scores
                if (gameResult === 1) winnerMessage.textContent = `${player1Name} (O) is the winner!`;
                else if (gameResult === 2) winnerMessage.textContent = `${player2Name} (X) is the winner!`;
                else winnerMessage.textContent = `It's a draw!`;
                updatePlayerScoresMessage();

                quitGameButton.setAttribute("hidden", "");
                finalContainer.removeAttribute("hidden");

            }

        });

    });


    // Quit game button
    quitGameButton.addEventListener("click", () => gameboard.resetBoard());
    quitGameButton.addEventListener("click", returnToMainScreen);


    // Ending screen
    resetGameButton.addEventListener("click", returnToMainScreen);

}

playGame();