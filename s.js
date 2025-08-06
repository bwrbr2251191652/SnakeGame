let px = 32;
const area = {
	sz: px * 10,
	el: document.getElementById("area")
}
area.el.style.width = `${area.sz}px`;
area.el.style.height = `${area.sz}px`;
let values = [];
for(let i = 0; i < area.sz; i += px){
	values.push(i);
}
let snake;
let tailEls = [];
let positions = [];
let apple;
let scoreEl = document.getElementById("score");
let score = 0;
let rAF;
let started = true;
let dir;
let lastTimestamp = null;

function keydown(event){
	if(event.repeat || event.ctrlKey) return;
	if(event.code === "KeyR") start();
	if(!started) return;
	switch(event.code){
		case "KeyW": case "ArrowUp": if(snake.dir !== "down") dir = "up"; break;
		case "KeyA": case "ArrowLeft": if(snake.dir !== "right") dir = "left"; break;
		case "KeyS": case "ArrowDown": if(snake.dir !== "up") dir = "down"; break;
		case "KeyD": case "ArrowRight": if(snake.dir !== "left") dir = "right"; break;
	}
}
function getRandPos(){
	return values[~~(Math.random() * values.length)];
}
function ateApple(){
	scoreEl.textContent = ++score;
	apple.x = getRandPos();
	apple.y = getRandPos();
	apple.el.style.left = `${apple.x}px`;
	apple.el.style.top = `${apple.y}px`;
}
function lose(){
	started = false;
	cancelAnimationFrame(rAF);
}
function show(){
	snake.el.style.left = `${snake.x}px`;
	snake.el.style.top = `${snake.y}px`;
	apple.el.style.left = `${apple.x}px`;
	apple.el.style.top = `${apple.y}px`;
}
function start(){
	snake = {
		x: 0,
		y: 0,
		length: 1,
		dir: "right",
		el: document.getElementById("snake")
	}

	positions = [];
	dir = snake.dir;

	apple = {
		x: getRandPos(),
		y: getRandPos(),
		el: document.getElementById("apple")
	}
	show();
	scoreEl.textContent = score = 0;
	lastTimestamp = null;
	started = true;
	tailEls.forEach(el => el.remove());
	tailEls = [];
	cancelAnimationFrame(rAF);
	rAF = requestAnimationFrame(update);
	function update(timestamp){
		if(!started) return;
		if(lastTimestamp === null) lastTimestamp = timestamp;
		if(timestamp - lastTimestamp >= 250){
			lastTimestamp = timestamp;
			////////////////////////////////////////////////////////////////////////////////////////////////////
			snake.dir = dir;
			switch(snake.dir){
				case "up": snake.y -= px; break;
				case "left": snake.x -= px; break;
				case "down": snake.y += px; break;
				case "right": snake.x += px; break;
			}
			if(snake.x === apple.x && snake.y === apple.y){
				snake.length++;
				ateApple();
				let tail = document.createElement("div");
    			tail.className = "px";
    			tail.style.backgroundColor = "#f0f";
    			tail.style.position  = "absolute";
    			area.el.appendChild(tail);
    			tailEls.push(tail);
			}
			positions.push({x: snake.x, y: snake.y});
			if(positions.length > snake.length){
				positions.shift();
			}
			if(snake.x < 0 || snake.y < 0 || snake.x >= area.sz || snake.y >= area.sz){
				lose();
				return;
			}
			show();
			for(let i = 0; i < tailEls.length; i++){
				tailEls[i].style.left = `${positions[i].x}px`;
				tailEls[i].style.top = `${positions[i].y}px`;
			}
			////////////////////////////////////////////////////////////////////////////////////////////////////
		}
		rAF = requestAnimationFrame(update);
	}
}
document.addEventListener("keydown", keydown);
start();