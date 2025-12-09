const container = document.querySelector(".conatiner");
const basket = document.querySelector(".secondImg");

let score = 0;
const scoreBoard = document.getElementById("scoreBoard");

const basket_game = new Basket(basket);

setInterval(() => {
  new Egg(container, basket_game);
}, 1500);
