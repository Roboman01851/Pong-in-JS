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
let paddleSpeed = 3;

let paddle1Chord = 0;
let paddle2Chord = 0;

let ballX = 350;
let ballY = 350;

let ballVelX = 1;
let ballVelY = 0;

const ballSize = ball.width;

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
    ctx.clearRect(0, 0, ball.width, ball.height);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, ball.width, ball.height);
}

function drawGameBackground() { // Draw background and bar for splitting the field
    const background = document.getElementById("gameBackground");
    const ctx = background.getContext("2d");

    ctx.fillStyle = "rgb(0, 0, 1)";
    ctx.fillRect(0, 0, background.width, background.height);

    ctx.fillStyle = "white";
    ctx.fillRect(background.width / 2, 0, 10, background.height);

}

function movePaddle() {
    if (keys['w'] && paddle1YOff > 10) { // Move left paddle up
        paddle1YOff -= paddleSpeed;
        paddle1Chord -= paddleSpeed;
    }
    if (keys['s'] && paddle1YOff < 610) { // Move left paddle down
        paddle1YOff += paddleSpeed;
        paddle1Chord += paddleSpeed;
    }

    if (keys['i'] && paddle2YOff > 10) { // Move right paddle up
        paddle2YOff -= paddleSpeed;
        paddle2Chord -= paddleSpeed;

    }
    if (keys['k'] && paddle2YOff < 610) { // Move right paddle down
        paddle2YOff += paddleSpeed;
        paddle2Chord += paddleSpeed;
    }

    paddle1.style.top = paddle1YOff + "px";
    paddle2.style.top = paddle2YOff + "px";
}

function moveBall() {
    ballX += ballVelX;
    ballY += ballVelY;

    if (ballX === 665 && ballY >= paddle2Chord - 200) {
        ballVelX = -ballVelX;
    }
    if (ballX === 25 && ballY >= paddle2Chord - 200) {
        ballVelX = -ballVelX;
    }


    if (ballX <= 0 || ballX > 720 - ballSize) {
        ballX = 350;
        ballY = 350;
    }
    if (ballY <= 0 || ballY >= 720 - ballSize) {
        ballVelY = -ballVelY;

    }
    

    
    ball.style.left = ballX + "px";
    ball.style.top = ballY + "px";
    
}
function game() {

    moveBall();
    drawBall("blue");
    movePaddle();

    console.log("P:" + paddle2Chord);
    requestAnimationFrame(game);
}
drawGameBackground();
drawPaddle1("white");
drawPaddle2("white");
game();






