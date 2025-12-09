class Egg {
  constructor(container, basket) {
    this.container = container;
    this.basket = basket;
    this.#create();
    this.#fall();
  }

  #create() {
    this.egg = document.createElement("img");
    this.egg.src = "images/Eeg.png";
    this.egg.className = "firstImg";

    this.top = 0;
    this.left = Math.random() * (this.container.offsetWidth - 50);

    this.egg.style.left = this.left + "px";

    this.container.appendChild(this.egg);
  }

  #fall() {
    this.intervalId = setInterval(() => {
      this.top += 10;
      this.egg.style.top = this.top + "px";

      if (this.#detectCatch()) {
        clearInterval(this.intervalId);
        this.egg.style.display = "none";

        score++;
        scoreBoard.textContent = "Score: " + score;
        return;
      }

      if (this.top + this.egg.offsetHeight >= this.container.offsetHeight) {
        clearInterval(this.intervalId);
        this.egg.src = "images/deadEeg.png";

        setTimeout(() => {
          this.egg.style.display = "none";
        }, 1500);
      }
    }, 25);
  }

  #detectCatch() {
    const eggRect = this.egg.getBoundingClientRect();
    const basketRect = this.basket.getRect();

    return (
      eggRect.bottom >= basketRect.top &&
      eggRect.left + eggRect.width >= basketRect.left &&
      eggRect.left <= basketRect.right
    );
  }
}
