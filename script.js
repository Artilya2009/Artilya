// ================= ЭКРАН ВХОДА И МУЗЫКА =================
const music = document.getElementById('bgMusic');
const enterScreen = document.getElementById('enterScreen');
const profileCard = document.getElementById('profileCard');
const musicBtn = document.getElementById('musicBtn');

music.loop = true;
music.volume = 0.5;
let playing = false;

// Клик по экрану входа
enterScreen.addEventListener('click', () => {
  music.play().then(() => {
    playing = true;
    musicBtn.textContent = '🔊';
  }).catch(err => {
    console.log("Ошибка музыки:", err);
  });

  enterScreen.classList.add('hide');
  profileCard.classList.remove('hidden');
  musicBtn.classList.remove('hidden');
});

// Кнопка вкл/выкл
musicBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!playing) {
    music.play();
    musicBtn.textContent = '🔊';
    playing = true;
  } else {
    music.pause();
    musicBtn.textContent = '🔇';
    playing = false;
  }
});

// Остановка при уходе со вкладки
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) {
    music.pause();
    musicBtn.textContent = '🔇';
    playing = false;
  }
});

// ================= ЗВЁЗДЫ =================
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

for (let i = 0; i < 100; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.3,
    speed: Math.random() * 0.2 + 0.05,
    alpha: Math.random() * 0.4 + 0.2
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
    ctx.fill();

    s.y += s.speed;
    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(drawStars);
}
drawStars();
