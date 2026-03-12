const player = document.getElementById("player");
const cars= document.querySelectorAll(".car");

let x=230;
let y=450;

document.addEventListener("keydown", movePlayer);

function movePlayer(e){
    const step =20;

    if (e.key === "ArrowLeft"){
        x-=step;
    }
    if(e.key==="ArrowRight"){
        x+=step;
    }
    if(e.key=="ArrowUp"){
        y-=step;
    }
    if(e.key=="ArrowDown"){
        y+=step;
    }

    if(x<0) x=0;
    if(x>460)x=460;

    if(y>460)y=460;

    if(y<0){
        alert("🥳You Won!");
        resetGame();
    }
    player.style.left = x + "px";
    player.style.top=y+"px";
}

function resetGame(){
    x=230;
    y=450;
    player.style.left=x+"px";
    player.style.top=y+"px";
}

setInterval(checkCollision,50);
function checkCollision(){
    cars.forEach(car =>{
        const carReact = car.getBoundingClientRect();
        const playerRect=player.getBoundingClientRect();

        if(
            playerRect.left <carReact.right &&
            playerRect.right>carReact.left &&
            playerRect.top < carReact.bottom &&
            playerRect.bottom > carReact.toop
        ){
            alert("Game Over! Try Again.");
            resetGame();
        }
    })
}