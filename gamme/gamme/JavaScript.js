
var imagesarr = {
   photos: [
        '../images/A.png ','../images/B.png ','../images/C.png ','../images/D.png ',
        '../images/E.png ','../images/F.JPG ','../images/G.png ','../images/H.png ',
        '../images/I.png ','../images/J.png ','../images/K.png ','../images/L.png ',
        '../images/M.png ','../images/N.png ','../images/O.png ','../images/A.png ',
        '../images/B.png ','../images/C.png ','../images/D.png ','../images/E.png ',
        '../images/F.JPG ','../images/G.png ','../images/H.png ','../images/I.png ',
        '../images/J.png ', '../images/K.png ', '../images/L.png ', '../images/M.png ','../images/N.png ', '../images/O.png '
   ]
}
var startthegame = document.querySelector("#startgame");
var images = [];
startthegame.addEventListener("click", function (e) {
 if (e.target.classList.contains("startgame")) {
     activateStart(e.target.id);
     Display.classList.add("hidden");
 }
});
function activateStart(start) {
    for (let i = 0; i < 30; i++) { images.push(imagesarr[start][i]); }
    for (let i = 0; i < 30; i++) {
        var rand = Math.floor(Math.random() * (images.length - 1));
        Cards[i].innerHTML = "<img src='" + images[rand] + "' alt='image' class='hidden'>";
        images.splice(rand, 1);
    }
}

var Display = document.querySelector("#pre");
var Cards = document.getElementsByClassName("Cards");
var EndMessage = document.querySelector("#post");
var EndGame = document.querySelector("#final");
var win = 0;
var MAIN = document.querySelector(".main");
var score = 0;
var time = 0;
var TIMES = document.querySelector("#time");
var press = -1;
var click1 = "";
var click2 = "";
var SCORE = document.querySelector("#score");

MAIN.addEventListener("click", gameLogic);
function gameLogic(e) {
    if (e.target.classList.contains("play")) {
        e.target.firstChild.classList.remove("hidden");
    if (press< 1) {
            click1= e.target;
    if (press=== -1) {
         timer = setInterval(function () {
         time++;
         TIMES.innerHTML = time;
    }, 1000);
    }
         press= 1;
    }
    else if (e.target !== click1) {
          click2 = e.target;
    if (click1.firstChild.src !== click2.firstChild.src) {
          MAIN.removeEventListener("click", gameLogic);
          setTimeout(function () {
          click1.firstChild.classList.add("hidden");
          click2.firstChild.classList.add("hidden");
          MAIN.addEventListener("click", gameLogic);
    },1000);
    if    (score > 0) {
          score -= 2;
    }
          SCORE.innerHTML = score;
    }
    else {
          score += 10;
          win += 2;
          click1.firstChild.classList.add("outlined");
          click2.firstChild.classList.add("outlined");
          click1.classList.remove("play");
          click2.classList.remove("play");
          SCORE.innerHTML = score;
    if (win === 30) {
         clearInterval(timer);
         EndGame.innerHTML = "You win " + score + " points <br>  ";
         EndMessage.classList.remove("hidden");
    }
    }
         press= 0;
    }
    }
}
    var PlayAgain = document.querySelector("#again");
         PlayAgain.addEventListener("click", resetGame);
    function resetGame() {
         click1= "";
         click2 = "";
         press= -1;
         win = 0;
         score = 0;
         time = 0;
         EndMessage.classList.add("hidden");
         Display.classList.remove("hidden");
    for (let i = 0; i < 30; i++) {
         Cards[i].classList.add("play");
         Cards[i].firstChild.classList.add("hidden");
    }
        TIMES.textContent = time;
        SCORE.textContent = score;
    }