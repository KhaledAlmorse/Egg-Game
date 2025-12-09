class Basket {
  constructor(element) {
    this.element = element;
    this.left = element.offsetLeft;
    this.speed = 20;

    document.addEventListener("keydown", (e) => this.move(e));
  }

  move(e) {
    if (e.key === "ArrowLeft") this.left -= this.speed;
    if (e.key === "ArrowRight") this.left += this.speed;

    if (this.left < 0) this.left = 0;
    if (this.left > container.offsetWidth - this.element.offsetWidth)
      this.left = container.offsetWidth - this.element.offsetWidth;

    this.element.style.left = this.left + "px";
  }

  getRect() {
    return this.element.getBoundingClientRect();
  }
}
