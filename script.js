document.addEventListener("DOMContentLoaded", () => {
  const bgContainer = document.getElementById("night-sky-bg");

  // Create canvas dynamically
  const canvas = document.createElement("canvas");
  bgContainer.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let stars = [];
  const maxStars = 40; // Kept low for clean minimalism

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Star {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5;
      this.speedX = (Math.random() - 0.5) * 0.1;
      this.speedY = (Math.random() - 0.5) * 0.1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Screen wrap-around mechanics
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function init() {
    resizeCanvas();
    for (let i = 0; i < maxStars; i++) {
      stars.push(new Star());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => {
      star.update();
      star.draw();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resizeCanvas);

  init();
  animate();
  console.log(
    "Professional deep-space portfolio grid initialized successfully.",
  );
});
