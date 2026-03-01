import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const suits = ['♠', '♥', '♣', '♦'];

  let randomValue = Math.floor(Math.random() * values.length);
  let randomSuit = Math.floor(Math.random() * suits.length);

  console.log()

  let htmlTopSuitElement = document.querySelector('.top-suit');
  let htmlValueElement = document.querySelector('.value');
  let htmlBottomSuitElement = document.querySelector('.bottom-suit'); 

  htmlTopSuitElement.innerHTML = suits[randomSuit];
  htmlValueElement.innerHTML = values[randomValue];
  htmlBottomSuitElement.innerHTML = suits[randomSuit];

  if (suits[randomSuit] === '♥' || suits[randomSuit] === '♦') {
    htmlTopSuitElement.style.color = "red";
    htmlBottomSuitElement.style.color = "red";
   htmlBottomSuitElement.style.transform = "scaleY(-1)";
  }else{
    htmlTopSuitElement.style.color = "black"
    htmlBottomSuitElement.style.color = "black";
  }

};
