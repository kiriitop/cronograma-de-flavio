window.addEventListener('DOMContentLoaded', () => {
  const startScreen = document.getElementById('start-screen');
  const heartScreen = document.getElementById('heart-screen');
  const enterBtn = document.getElementById('enter-btn');
  const container = document.getElementById('heart-container');

  if (!enterBtn || !startScreen || !heartScreen) return;

  // Data: 16/11/2025
  const startDate = new Date(2025, 10, 16, 0, 0, 0);

  const titleText = "Para você, meu xuxu";
  const bodyText = "Desde que você entrou na minha vida, tudo ganhou mais cor, sentido e leveza. Cada detalhe seu me faz ter certeza de que encontrei o meu lugar favorito no mundo.";
  const signatureText = "Com todo o meu amor, Flávinho.";

  const phrase = "I love you";
  const totalLayers = 5;
  const pointsPerLayer = 38;
  const words = [];
  let started = false;

  function updateCounter() {
    const now = new Date();
    const diff = Math.max(0, now.getTime() - startDate.getTime());

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('minutes');
    const secsEl = document.getElementById('seconds');

    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCounter();
  setInterval(updateCounter, 1000);

  function typeText(el, text, speed, callback) {
    if (!el) return;
    let i = 0;
    el.textContent = '';
    el.classList.add('typing');

    const timer = setInterval(() => {
      el.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        el.classList.remove('typing');
        if (callback) callback();
      }
    }, speed);
  }

  function startTyping() {
    const titleEl = document.getElementById('typed-title');
    const bodyEl = document.getElementById('typed-body');
    const sigEl = document.getElementById('typed-signature');

    typeText(titleEl, titleText, 75, () => {
      setTimeout(() => {
        typeText(bodyEl, bodyText, 45, () => {
          setTimeout(() => {
            typeText(sigEl, signatureText, 60);
          }, 300);
        });
      }, 250);
    });
  }

  function initHeart() {
    if (!container) return;
    container.innerHTML = '';
    words.length = 0;

    const isMobile = window.innerWidth <= 900;
    const baseScale = isMobile ? 8.0 : 11.5;

    for (let layer = 1; layer <= totalLayers; layer++) {
      const scale = (layer / totalLayers) * baseScale;
      const count = Math.floor(pointsPerLayer * (layer / totalLayers)) + 8;

      for (let i = 0; i < count; i++) {
        const span = document.createElement('span');
        span.className = 'love-word';
        span.textContent = phrase;
        span.style.opacity = 0.35 + (layer / totalLayers) * 0.65;

        container.appendChild(span);

        words.push({
          element: span,
          angle: (i / count) * Math.PI * 2,
          scale: scale,
          speed: 0.004 + (layer * 0.0005)
        });
      }
    }
  }

  function animate() {
    if (!container) return;
    const centerX = container.offsetWidth / 2 || 230;
    const centerY = container.offsetHeight / 2 || 230;

    words.forEach((item) => {
      item.angle += item.speed;
      const t = item.angle;

      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

      const posX = centerX + x * item.scale - 35;
      const posY = centerY + y * item.scale - 10;

      item.element.style.transform = `translate(${posX}px, ${posY}px)`;
    });

    requestAnimationFrame(animate);
  }

  enterBtn.addEventListener('click', () => {
    startScreen.classList.add('hide');
    heartScreen.classList.add('show');

    setTimeout(() => {
      startScreen.style.display = 'none';
    }, 500);

    if (!started) {
      started = true;
      initHeart();
      animate();
      startTyping();
    }
  });
});
