const canvas = document.getElementById("confetti");
const context = canvas.getContext("2d");
const button = document.getElementById("celebrate");
let particles = [];
let animationId;

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * scale;
  canvas.height = window.innerHeight * scale;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function createBurst() {
  const rect = button.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const colors = ["#df6f82", "#f4bdca", "#9eac91", "#f4c96d", "#fff6df"];

  for (let i = 0; i < 90; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 7;
    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      gravity: 0.12 + Math.random() * 0.08,
      size: 5 + Math.random() * 7,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  }
}

function animate() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles = particles.filter((particle) => particle.life > 0);
  particles.forEach((particle) => {
    particle.vx *= 0.99;
    particle.vy += particle.gravity;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.rotation += particle.spin;
    particle.life -= 0.012;

    context.save();
    context.globalAlpha = Math.max(particle.life, 0);
    context.translate(particle.x, particle.y);
    context.rotate(particle.rotation);
    context.fillStyle = particle.color;
    context.fillRect(-particle.size / 2, -particle.size / 3, particle.size, particle.size * 0.66);
    context.restore();
  });

  if (particles.length > 0) {
    animationId = requestAnimationFrame(animate);
  } else {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
}

button.addEventListener("click", () => {
  createBurst();
  if (!animationId) {
    animate();
  }
  window.setTimeout(() => {
    window.location.href = "memories.html";
  }, 700);
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();