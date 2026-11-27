// Gameboard object using IIFE
const gameboard = (function () {

    let board = [ // 3x3 board variable stored in array
        ["-", "-", "-"],
        ["-", "-", "-"],
        ["-", "-", "-"]
    ];

    function getBoard() {
        return board;
    }

    function logBoard() { // Display board in console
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

    function addToken(row, col, token) { // Add token only if cell is empty
        if (board[row][col] === "-") {
            board[row][col] = token;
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

    return {getBoard, logBoard, addToken, resetBoard};

})();

gameboard.logBoard();
gameboard.addToken(0, 0, "X");
gameboard.logBoard();
gameboard.resetBoard();
gameboard.logBoard();