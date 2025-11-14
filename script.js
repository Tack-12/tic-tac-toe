const gameboard = (function Gameboard() {
    const gameboard = [];
    const rows = 3;
    const columns = 3;
    


    const initGameBoard = function () {
        let num = 1;
        for (let i = 0; i < rows; i++) {
            gameboard[i] = []
            for (let j = 0; j < columns; j++) {
                gameboard[i][j] = num++;
            }
        }
    }
    
    initGameBoard();

    const getCurrentBoard = function () { return gameboard };

    const placeChoices = function (player, choice) {

        let placed = false;

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < columns; j++) {
                if (gameboard[i][j] == choice) {
                    gameboard[i][j] = player;
                    placed = true;
                    break;
                }
            }
        }

        return placed;
    }

    const displayBoard = function () {
        gameboard.forEach((row) => { console.log(...row) })

    }

    return { initGameBoard, getCurrentBoard, placeChoices, displayBoard }
})();



const game = function () {

    const player = [
        {
            name: "player1",
            choice: "X",
        },
        {
            name: "player2",
            choice: "O",
        }
    ];

    let activePlayer = player[0];

    const getActivePlayer = function () {
        return activePlayer;
    }

    const switchPlayer = function () {
        activePlayer = (activePlayer === player[0]) ? player[1] : player[0];
        return activePlayer;
    }

    const validateWin = function (currentBoard) {
        // check main diagonal
        if (currentBoard[0][0] === currentBoard[1][1] && currentBoard[1][1] === currentBoard[2][2] && typeof currentBoard[0][0] !== "number") {
            return "WIN";
        }

        // check anti-diagonal
        if (currentBoard[0][2] === currentBoard[1][1] && currentBoard[1][1] === currentBoard[2][0] && typeof currentBoard[0][2] !== "number") {
            return "WIN";
        }

        // check rows
        for (let i = 0; i < 3; i++) {
            if (currentBoard[i][0] === currentBoard[i][1] && currentBoard[i][1] === currentBoard[i][2] && typeof currentBoard[i][0] !== "number") {
                return "WIN";
            }
        }

        // check columns
        for (let i = 0; i < 3; i++) {
            if (currentBoard[0][i] === currentBoard[1][i] && currentBoard[1][i] === currentBoard[2][i] && typeof currentBoard[0][i] !== "number") {
                return "WIN";
            }
        }

        let oneDboard = currentBoard.flat();
        let spaceLeft = oneDboard.filter((columns) => { return (typeof columns == "number") });


        if (spaceLeft == 0) {
            return "DRAW"
        }
        // no winner
        return "NO WINNER";
    };


    const gameplay = function () {
        let placed;
        let won = "NO WINNER";


        gameboard.displayBoard();
        displayGame.displayGuiBoard();

        do {

            let choose = prompt(`${activePlayer.name} its your turn`);
            choose = parseInt(choose);

            gameboard.displayBoard();

            placed = gameboard.placeChoices(activePlayer.choice, choose);
            console.log(placed);

            if (placed) {
                console.log("placed: ", placed)

                gameboard.displayBoard();
                won = validateWin(gameboard.getCurrentBoard());

                console.log("won : ", won);

                if (won === "WIN") {
                    console.log(`${activePlayer.name} has Wonnn`);
                }
                else if (won === "DRAW") {
                    console.log(`game is Drawn :)`)
                }
                else { switchPlayer(); }

            }


        } while (won == "NO WINNER");

    }

    return { gameplay, validateWin, switchPlayer, getActivePlayer, player }

}();


// game.gameplay();


const displayGame = (function () {

    let start_button = document.querySelector('.start');
    let reset_button = document.querySelector('.reset');
    let cellList;
    let status = document.querySelector(".status");

    const switchPlayer = game.switchPlayer;

    const container = document.querySelector(".container");

    const displayGuiBoard = function () {
        container.innerHTML = "";
        let num = 1;

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                let cells = document.createElement("div");
                cells.classList.add("cells");
                cells.setAttribute("value", num++);
                container.appendChild(cells);
            }
        }
        cellList = document.querySelectorAll(".cells");
    }

    const playGame = function () {

        cellList.forEach((cell) => {
            cell.addEventListener("click", gameplayed);
        });
    }

    function gameplayed(e) {

        if (e.target.innerHTML !== "") return;

        let num = parseInt(e.target.getAttribute("value"));
        if (isNaN(num)) return;

        e.target.innerHTML = game.getActivePlayer().choice;

        gameboard.placeChoices(game.getActivePlayer().choice, num);

        let check_win = game.validateWin(gameboard.getCurrentBoard());

        if (check_win === "WIN") {
            status.innerHTML = `${game.getActivePlayer().name} Has Won the Game!!`;
            cellList.forEach((cell) => {
                cell.removeEventListener("click", gameplayed);
            });

        }
        else if (check_win === "DRAW") {
            status.innerHTML = "The Game has ended in a Draw :))";
            cellList.forEach((cell) => {
                cell.removeEventListener("click", gameplayed);
            });
        }
        else {
            switchPlayer();
            status.innerHTML = `It's ${game.getActivePlayer().name}'s turn.`;
        }
    }

    function start() {
        displayGuiBoard();
        gameboard.displayBoard();
        status.innerHTML= " Game Started "
        playGame();
    }

    function reset() {

        cellList.forEach(cell => {
            container.removeChild(cell);
        });
        gameboard.initGameBoard();

        status.innerHTML = "Welcome to TIC TAC TOE";

    }

    const main = function () {
        start_button.addEventListener("click", start);
        reset_button.addEventListener("click", reset);
    }

    return { main }
})();


displayGame.main();