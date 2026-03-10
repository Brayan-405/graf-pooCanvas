// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Clase Ball
class Ball {
    constructor(x, y, radius, speedX, speedY, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.speedX = speedX;
        this.speedY = speedY;
        this.color = color;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    move() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
            this.speedY = -this.speedY;
        }
    }

    reset() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.speedX = -this.speedX;
    }
}

// Clase Paddle
class Paddle {
    constructor(x, y, width, height, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.speed = 8; // velocidad más fluida
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    move(direction) {

        if (direction === 'up' && this.y > 0) {
            this.y -= this.speed;
        }

        if (direction === 'down' && this.y + this.height < canvas.height) {
            this.y += this.speed;
        }

    }

    autoMove(ball) {

        if (ball.y < this.y + this.height / 2) {
            this.y -= this.speed;
        }

        if (ball.y > this.y + this.height / 2) {
            this.y += this.speed;
        }

    }
}

// Clase Game
class Game {

    constructor() {

        // 5 pelotas
        this.balls = [
            new Ball(400,300,10,4,4,"red"),
            new Ball(400,300,8,5,3,"yellow"),
            new Ball(400,300,12,3,5,"cyan"),
            new Ball(400,300,6,6,2,"lime"),
            new Ball(400,300,15,2,4,"orange")
        ];

        // Paleta jugador (doble altura)
        this.paddle1 = new Paddle(0, canvas.height/2 - 100, 10, 200, "blue");

        // Paleta CPU
        this.paddle2 = new Paddle(canvas.width-10, canvas.height/2 - 50, 10, 100, "red");

        this.keys = {};
    }

    draw() {

        ctx.clearRect(0,0,canvas.width,canvas.height);

        this.balls.forEach(ball => ball.draw());

        this.paddle1.draw();
        this.paddle2.draw();

    }

    update() {

        // Movimiento jugador (solo una vez por frame)
        if (this.keys["ArrowUp"]) {
            this.paddle1.move("up");
        }

        if (this.keys["ArrowDown"]) {
            this.paddle1.move("down");
        }

        // IA sigue solo la primera pelota
        this.paddle2.autoMove(this.balls[0]);

        this.balls.forEach(ball => {

            ball.move();

            // Colisión jugador
            if (
                ball.x - ball.radius <= this.paddle1.x + this.paddle1.width &&
                ball.y >= this.paddle1.y &&
                ball.y <= this.paddle1.y + this.paddle1.height
            ) {
                ball.speedX = -ball.speedX;
            }

            // Colisión CPU
            if (
                ball.x + ball.radius >= this.paddle2.x &&
                ball.y >= this.paddle2.y &&
                ball.y <= this.paddle2.y + this.paddle2.height
            ) {
                ball.speedX = -ball.speedX;
            }

            // reset
            if (
                ball.x - ball.radius <= 0 ||
                ball.x + ball.radius >= canvas.width
            ) {
                ball.reset();
            }

        });

    }

    handleInput() {

        window.addEventListener("keydown", (event)=>{
            this.keys[event.key] = true;
        });

        window.addEventListener("keyup", (event)=>{
            this.keys[event.key] = false;
        });

    }

    run() {

        this.handleInput();

        const gameLoop = () => {

            this.update();
            this.draw();

            requestAnimationFrame(gameLoop);

        };

        gameLoop();

    }

}

const game = new Game();
game.run();