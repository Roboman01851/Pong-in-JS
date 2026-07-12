'use strict';

const keys = {};
const maxYOff = 700;

const paddle1 = document.getElementById('paddle1');
const paddle2 = document.getElementById('paddle2');
const ball = document.getElementById('ball');

document.addEventListener(`keydown`, function (event) { keys[event.key] = true; });
document.addEventListener(`keyup`, function (event) { keys[event.key] = false; });

let paddle1YOff = 10;
let paddle2YOff = 10;

let ballX = 10;
let ballY = 10;

let ballDirection = 0
function drawPaddle1(color) {
    const ctx = paddle1.getContext("2d");
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, paddle1.width, paddle1.height);
}

function drawPaddle2(color) { // Draw the left
    const ctx = paddle2.getContext("2d");
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, paddle2.width, paddle2.height);
}

function drawBall(color) {
    const ctx = ball.getContext("2d");
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 100, 100);
}

drawPaddle2("white");
function drawGameBackground() { // Draw background and bar for splitting the field
    const background = document.getElementById("gameBackground");
    const ctx = background.getContext("2d");

    ctx.fillStyle = "rgb(0, 0, 1)";
    ctx.fillRect(0, 0, background.width, background.height);

    ctx.fillStyle = "white";
    ctx.fillRect(background.width / 2, 0, 10, background.height);

}

function game() {
    i++;
    if (keys['w'] && paddle1YOff > 10) { // Move left paddle up
        paddle1YOff -= 1;
    }
    if (keys['s'] && paddle1YOff < 610) { // Move left paddle down
        paddle1YOff += 1;
    }

    if (keys['i'] && paddle2YOff > 10) { // Move right paddle up
        paddle2YOff -= 1;
    }
    if (keys['k'] && paddle2YOff < 610) { // Move right paddle down
        paddle2YOff += 1;
    }

    paddle1.style.top = paddle1YOff + "px";
    paddle2.style.top = paddle2YOff + "px";  

    ball.style.top = ballY + "px";
    ball.style.left = ballX + "px";

    requestAnimationFrame(game);
}
drawGameBackground();
drawPaddle1("white");
drawPaddle2("white");
drawBall("blue");
game();






