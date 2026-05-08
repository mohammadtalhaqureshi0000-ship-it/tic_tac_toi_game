let turn = "X";
let gameOver = false;

const startGame = () => {
    document.getElementById("start").style.display = "block";
    document.getElementById("startBtn").style.display = "none";
};
const getClicked = (button) => {
    if (button.innerText !== "" || gameOver) return;
    button.innerText = turn;
    checkWin();
    checkDraw();
    turn = (turn === "X") ? "O" : "X";
};

const checkWin = () => {
    const buttons = document.querySelectorAll(".board button");

    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    wins.forEach(combo => {
        const [a, b, c] = combo;
        if (
            buttons[a].innerText !== "" &&
            buttons[a].innerText === buttons[b].innerText &&
            buttons[a].innerText === buttons[c].innerText
        ) {
            buttons[a].classList.add("win");
            buttons[b].classList.add("win");
            buttons[c].classList.add("win");
            document.getElementById("message").innerText =
                `🎉 Player ${buttons[a].innerText} Wins!`;
            gameOver = true;
        }
    });
};
const checkDraw = () => {
    const buttons = document.querySelectorAll(".board button");
    let isDraw = true;
    buttons.forEach(btn => {
        if (btn.innerText === "") {
            isDraw = false;
        }
    });

    if (isDraw && !gameOver) {
        document.getElementById("message").innerText = "😐 It's a Draw!";
        gameOver = true;
    }
};
const resetGame = () => {
    const buttons = document.querySelectorAll(".board button");
    buttons.forEach(btn => {
        btn.innerText = "";
        btn.classList.remove("win"); // remove highlight
    });
    turn = "X";
    gameOver = false;
    document.getElementById("message").innerText = "";
};