const gameboard = (function Gameboard() {
    const gameboard = [];
    const rows = 3;
    const columns = 3;


    for (i = 0; i < rows; i++) {
        for (j = 0; j < columns; j++) {
            gameboard[i][j] = null;
        }
    }

    const getBoard = function(){return gameboard}

    const placeChoices = function (player, choice) {

        if (choice>=1 && choice <=3){
            if ( gameboard[0][choice-1] == null){
                gameboard[0][choice-1] = player
            }
        }
        else if ( choice >= 4 && choice <= 6){
            if ( gameboard[1][choice-1] == null){
                gameboard[1][choice-1] = player
            }
        }
        else if ( choice >= 7 && choice <= 9){
            if ( gameboard[2][choice-1] == null){
                gameboard[2][choice-1] = player
            }
        }
    }

    const displayBoard = function (){
        gameboard.forEach((row)=> {
            row.forEach((columns)=>{
                console.log(columns);
            })
        })
    }


    return { getBoard , placeChoices , displayBoard }
})();


const players = function () {
    let player_choice;
    let xNotTaken = true;
    let oNotTaken = true;

    const playerChoice = function () {
        let choice = prompt("Choose your choice");

        if (choice === "x" && xNotTaken) {
            player_choice = "X";
            xNotTaken = false;
            console.log(" you got X");
            return (this.player_choice);
           
        }
        else if ( choice === "o" && oNotTaken){
            player_choice = "O";
            oNotTaken = false;
            console.log(" you got O");
            return (this.player_choice);
        }
    }

    return { playerChoice }

}


const game = function (){

    players= [
        {
            name: Player1,
            choice: players.placeChoices()
        },
        {
            name: Player2,
            choice: players.placeChoices()
        }
    ];

    activePlayer = players[0];

    const switchPlayer = function(){
        activePlayer = (activePlayer === players[0]) ? players[1] : players [0];
        return activePlayer;
    }

    board = gameboard.getBoard();


}
