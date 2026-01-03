// Select The Start Game Button
document.querySelector(".control-buttons span").onclick = function () {

     // Prompt Window To Ask For Name
     let yourName = prompt("What's Your Name Player 1?");
     let yourName2 = prompt("What's Your Name Player 2?");
     // If Name Is Empty
     if (yourName == null || yourName == "") {
   
         // Set Name To Unknown
         document.querySelector(".name span").innerHTML = 'Unknown';
   
         // Name Is Not Empty
     } else {
   
         // Set Name To Your Name
         document.querySelector(".name span").innerHTML = yourName;
   
     }
   
     // Remove Splash Screen
     document.querySelector(".control-buttons").remove();
   
   };

var gameBoard = document.getElementById('game-board');
var cards = [
  'A', 'A', 'B', 'B', 'C', 'C',
  'D', 'D', 'E', 'E', 'F', 'F',
  'G', 'G', 'H', 'H', 'I', 'I',
  'J', 'J', 'K', 'K', 'L', 'L'
];

// ערבוב של הכרטיסים
function shuffleArray(array) {
  for (let x = array.length; x > 0; x--) {
    let j = Math.floor(Math.random() * x);
    let k = array[x - 1];
    array[x - 1] = array[j];
    array[j] = k;
  }
  return array;
}

cards = shuffleArray(cards);

function createBoard() {
  gameBoard.innerHTML = '';

  for (var i = 0; i < cards.length; i++) {
    var card = '<section onkeyup="flipCard(this)" class="card" data-index="' + i + '" tabindex="0">' + "#" + '</section>';
    gameBoard.innerHTML += card;
  }
}

var flipped = false;
var firstCard, secondCard;
var flippedCards = [];

function flipCard(elem) {
  if (flippedCards.length < 2 && elem.textContent === '#') {
    elem.style.backgroundColor = 'red';
    showCardContent(elem);
    flippedCards.push(elem);

    if (flippedCards.length === 2) {
      checkForMatch();
    }
  }
}

function showCardContent(card) {
  var index = card.dataset.index;
  var content = cards[index];
  card.textContent = content;
  card.dataset.flipped = 'true';
}

function checkForMatch() {
  var card1 = flippedCards[0];
  var card2 = flippedCards[1];

  if (card1.textContent === card2.textContent) {
    disableCards();
  } else {
    setTimeout(flipBack, 1000);
  }
}

function disableCards() {
  flippedCards[0].removeEventListener('keyup', flipCard);
  flippedCards[1].removeEventListener('keyup', flipCard);
  flippedCards = [];
}

function flipBack() {
  for (var i = 0; i < flippedCards.length; i++) {
    var card = flippedCards[i];
    card.style.backgroundColor = 'rgb(74, 101, 123)';
    card.textContent = '#';
    card.dataset.flipped = 'false';
  }
  flippedCards = [];
}

function resetBoard() {
  flipped = false;
  firstCard = null;
  secondCard = null;
  flippedCards = [];
  createBoard();
}

createBoard();

