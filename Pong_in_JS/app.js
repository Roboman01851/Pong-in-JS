'use strict';

const paddle1 = {
    player1Paddle = document.getElementById('paddle1'),
    player1PaddleCtx = player1Paddle.getContext("2d"),

};

const paddle2 = {

};

function draw() {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "rgb(0, 0, 0)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.fillRect(canvas.width/2, 0, 10, canvas.height);
}
draw();