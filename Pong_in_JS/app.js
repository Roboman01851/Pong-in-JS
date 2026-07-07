'use strict';
const eventPaddle1 = document.querySelector("paddle1");

function handleEvent(event) {

}


function drawPaddle1() {
    const paddle1 = document.getElementById("paddle1");
    const ctx = paddle1.getContext("2d");

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, paddle1.width, paddle1.height);

    

    let start;
    function stepPaddle1(timestamp, object) {
        if (start === undefined) {
            start = timestamp;
        }

        const elapsed = timestamp - start;

        const shift = Math.min(0.1 * elapsed, 200);
        paddle1.style.transform = 'translateX(${shift}px)';
        if (shift < 200) {
            requestAnimationFrame(drawPaddle1);
        }
    }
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
    drawGameBackground();

    const canvas = document.getElementById("canvas", (event) => {
        const keyName = event.key;

        if (keyName === "ArrowUp") {
            alert(`test`);
        }
    });
}
game();
requestAnimationFrame(drawPaddle1);

console.log(eventPaddle1);