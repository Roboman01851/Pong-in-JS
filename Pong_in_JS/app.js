'use strict';


const keys = {};

const paddle1 = document.getElementById('paddle1');
const paddle2 = document.getElementById('paddle2');

document.addEventListener(`keydown`, function (event) { keys[event.key] = true; });
document.addEventListener(`keyup`, function (event) { keys[event.key] = false; });

let paddle1_Y = 0
let paddle1YOff = 0;
function drawPaddle1() {
    const paddle1 = document.getElementById("paddle1");
    const ctx = paddle1.getContext("2d");

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, paddle1.width, paddle1YOff);

}

function drawGameBackground() {
    const background = document.getElementById("gameBackground");
    const ctx = background.getContext("2d");

    ctx.fillStyle = "rgb(0, 0, 1)";
    ctx.fillRect(0, 0, background.width, background.height);

    ctx.fillStyle = "white";
    ctx.fillRect(background.width / 2, 0, 10, background.height);

}

function game() {
    if (keys['w']) {
        if (paddle1YOff >= 0) {
            paddle1YOff += 1;
        }
        console.log(paddle1YOff);

    }
    if (keys['s']) {
        console.log("test2");
    }
    drawGameBackground();
    drawPaddle1();
    requestAnimationFrame(game);
}
game();






