const gameboard = (function Gameboard() {
    const gameboard = [];
    const rows = 3;
    const columns = 3;
    let num = 1;


    for (let i = 0; i < rows; i++) {
        gameboard[i] = []
        for (let j = 0; j < columns; j++) {
            gameboard[i][j] = num++;
        }
    }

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

    return { getCurrentBoard, placeChoices, displayBoard }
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

    const switchPlayer = function () {
        activePlayer = (activePlayer === player[0]) ? player[1] : player[0];
        return activePlayer;
    }

    const validateWin = function (currentBoard) {
    // check main diagonal
    if (currentBoard[0][0] === currentBoard[1][1] && currentBoard[1][1] === currentBoard[2][2] && typeof currentBoard[0][0] !== "number" ){
        return "WIN";
    }

    // check anti-diagonal
    if (currentBoard[0][2] === currentBoard[1][1] && currentBoard[1][1] === currentBoard[2][0] && typeof currentBoard[0][2] !== "number"){
        return "WIN";
    }

    // check rows
    for (let i = 0; i < 3; i++) {
        if ( currentBoard[i][0] === currentBoard[i][1] && currentBoard[i][1] === currentBoard[i][2] && typeof currentBoard[i][0] !== "number") {
            return "WIN";
        }
    }

    // check columns
    for (let i = 0; i < 3; i++) {
        if ( currentBoard[0][i] === currentBoard[1][i] && currentBoard[1][i] === currentBoard[2][i] && typeof currentBoard[0][i] !== "number") {
            return "WIN";
        }
    }

    let oneDboard = currentBoard.flat();
    let spaceLeft= oneDboard.filter((columns)=>{ return (typeof columns == "number")});
    

    if (spaceLeft == 0){
        return "DRAW"
    }
    // no winner
    return false;
};


const gameplay = function () {
        let placed;
        let won = false;

        gameboard.displayBoard();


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
                else if (won === "DRAW"){
                    console.log(`game is Drawn :)`)
                }
                else { switchPlayer(); }

            }


        } while (!won);

    }

    return { gameplay, }

}();


game.gameplay();
