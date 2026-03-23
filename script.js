document.addEventListener("DOMContentLoaded", () => {

  const canvas = document.getElementById("airCanvas");
  const ctx = canvas.getContext("2d");
  const btn = document.getElementById("acBtn");
  const freeze = document.getElementById("freezeEffect");
  const sound = document.getElementById("acSound");
  const tempDisplay = document.getElementById("tempDisplay");

  canvas.width = 220;   
  canvas.height = 80;

  let particles = [];
  let ligado = true;
  let temperatura = 24;

  let mouseX = 100;
  let mouseY = 40;

  // botão liga/desliga (CORRIGIDO)
  btn.addEventListener("click", () => {
    ligado = !ligado;

    freeze.style.backdropFilter = ligado ? "blur(4px)" : "blur(0px)";

    if (ligado) {
      sound.volume = 0.2;
      sound.play();
    } else {
      sound.pause();
    }
  });

  // mouse influencia o vento
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // cria partículas
  function createParticle() {
    particles.push({
      x: 10,
      y: Math.random() * canvas.height,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 3 + 1,
      opacity: 1
    });
  }

  // animação do ar
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (ligado && particles.length < 80) {
      createParticle();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      let p = particles[i];

      p.x += p.speed;

      let dx = mouseX - p.x;
      let dy = mouseY - p.y;

      p.y += Math.sin(p.x * 0.05) * 0.5 + dy * 0.0003;

      p.opacity -= 0.01;

      ctx.fillStyle = `rgba(0,200,255,${p.opacity})`;
      ctx.fillRect(p.x, p.y, p.size, p.size);

      if (p.opacity <= 0) {
        particles.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }

  // temperatura dinâmica
  function atualizarTemp() {
    if (ligado && temperatura > 18) {
      temperatura -= 0.03;
    }

    if (!ligado && temperatura < 28) {
      temperatura += 0.03;
    }

    tempDisplay.innerText = temperatura.toFixed(1) + "°C";

    requestAnimationFrame(atualizarTemp);
  }

  animate();
  atualizarTemp();

});