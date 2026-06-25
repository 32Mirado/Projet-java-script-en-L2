<template>
  <div class="home-container">
    <!-- Eto ambadika no asiana particles -->
    <canvas id="particles-bg" class="particles"></canvas>

    <!-- Contenu principal -->
    <div class="hero-content animate-fade-slide-up">
      <h1 class="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-xl text-center text-gradient">
        Bienvenue sur <span class="text-yellow-300">Vente Moto</span>
      </h1>

      <p class="text-lg md:text-2xl mb-10 text-center text-gray-200 max-w-2xl mx-auto leading-relaxed">
        Une solution moderne et intuitive pour gérer vos <span class="text-yellow-300 font-semibold">clients</span>, 
        <span class="text-yellow-300 font-semibold">produits</span>, 
        <span class="text-yellow-300 font-semibold">commandes</span> et 
        <span class="text-yellow-300 font-semibold">factures</span>.
      </p>

      <router-link
        to="/commande"
        class="cta-btn"
      >
        🚀 Commencer maintenant
      </router-link>
    </div>

    <!-- Illustration décorative -->
    <img
      src="https://cdn.pixabay.com/photo/2016/11/29/04/17/motorbike-1869398_1280.png"
      alt="Moto"
      class="hero-image animate-scale-fade-in"
    />
  </div>
</template>

<script setup>
import { onMounted } from "vue";

onMounted(() => {
  const canvas = document.getElementById("particles-bg");
  const ctx = canvas.getContext("2d");

  // Taille responsive
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  // Particles config
  const particles = [];
  const nbParticles = 80;

  for (let i = 0; i < nbParticles; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2,
      dx: (Math.random() - 0.5) * 0.6,
      dy: (Math.random() - 0.5) * 0.6,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      // Collision avec bord
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    requestAnimationFrame(animate);
  }

  animate();
});
</script>

<style scoped>
.home-container {
  @apply flex flex-col justify-center items-center min-h-screen px-6 bg-gradient-to-br from-blue-900 via-indigo-900 to-gray-900 relative overflow-hidden text-white;
}

.particles {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
}

.hero-content {
  @apply max-w-3xl w-full text-center z-10 relative;
}

.text-gradient {
  background: linear-gradient(90deg, #facc15, #f97316, #ef4444);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.cta-btn {
  @apply bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full transition duration-300 shadow-xl inline-block;
}

.hero-image {
  max-width: 450px;
  margin-top: 3rem;
  z-index: 5;
  border-radius: 16px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.6);
  object-fit: cover;
}

@keyframes fade-slide-up {
  0% {
    opacity: 0;
    transform: translateY(40px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-slide-up {
  animation: fade-slide-up 1.3s ease-out forwards;
}

@keyframes scale-fade-in {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
.animate-scale-fade-in {
  animation: scale-fade-in 1.5s ease-out forwards;
}

@media (max-width: 768px) {
  .hero-image {
    margin-top: 2rem;
    max-width: 100%;
  }
}
</style>
