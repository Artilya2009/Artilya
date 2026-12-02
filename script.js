// ================= ЭКРАН ВХОДА И МУЗЫКА =================
const music = document.getElementById('bgMusic');
const enterScreen = document.getElementById('enterScreen');
const profileCard = document.getElementById('profileCard');
const musicBtn = document.getElementById('musicBtn');

music.loop = true;    // зацикливаем
music.volume = 0.5;   // громкость
let playing = false;

// Клик по экрану входа
enterScreen.addEventListener('click', () => {
  // 1. Запускаем музыку (браузер разрешает, т.к. был клик)
  music.play().then(() => {
    playing = true;
    musicBtn.textContent = '🔊';
    musicBtn.classList.add('playing');
  }).catch(err => {
    console.log("Ошибка музыки:", err);
  });

  // 2. Скрываем экран входа
  enterScreen.classList.add('hide');

  // 3. Показываем карточку и кнопку музыки
  profileCard.classList.remove('hidden');
  musicBtn.classList.remove('hidden');
});

// Кнопка вкл/выкл музыки
musicBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!playing) {
    music.play();
    musicBtn.textContent = '🔊';
    musicBtn.classList.add('playing');
    playing = true;
  } else {
    music.pause();
    musicBtn.textContent = '🔇';
    musicBtn.classList.remove('playing');
    playing = false;
  }
});

// ================= ЗВЁЗДЫ НА ФОНЕ =================
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

for (let i = 0; i < 120; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    speed: Math.random() * 0.3 + 0.05,
    alpha: Math.random() * 0.5 + 0.3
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
// ================= ОСТАНОВКА МУЗЫКИ ПРИ УХОДЕ С САЙТА =================
document.addEventListener('visibilitychange', () => {
  // Если вкладка скрыта (ушли с сайта) и музыка играет
  if (document.hidden && playing) {
    music.pause();
    musicBtn.textContent = '🔇';
    musicBtn.classList.remove('playing');
    playing = false;
  }
});
