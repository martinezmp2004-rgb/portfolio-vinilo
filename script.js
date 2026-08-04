// ==========================================================================
// Portfolio — lógica base del brazo/aguja
// Esto es un esqueleto funcional: arrastras el brazo y "engancha" al surco
// más cercano entre los 5 disponibles. La física/easing final del gesto
// se refinará cuando tengamos las medidas reales del disco diseñado.
// ==========================================================================

document.getElementById("year").textContent = new Date().getFullYear();

const tonearm = document.getElementById("tonearm");
const grooves = Array.from(document.querySelectorAll(".groove"));
const nowPlaying = document.getElementById("now-playing");

const TOTAL_GROOVES = grooves.length;
const MAX_ROTATION = 25; // grados — rango de movimiento del brazo, ajustar con el diseño final

let isDragging = false;

function angleFromIndex(index) {
  // Reparte los surcos linealmente dentro del rango de rotación del brazo
  const step = MAX_ROTATION / (TOTAL_GROOVES - 1);
  return index * step;
}

function setArmAngle(deg) {
  tonearm.style.transform = `rotate(${deg}deg)`;
}

function nearestGrooveIndex(deg) {
  const step = MAX_ROTATION / (TOTAL_GROOVES - 1);
  const index = Math.round(deg / step);
  return Math.min(Math.max(index, 0), TOTAL_GROOVES - 1);
}

function selectGroove(index) {
  const groove = grooves[index];
  setArmAngle(angleFromIndex(index));
  nowPlaying.innerHTML = `<p>${groove.dataset.title}</p>`;
  // Aquí, más adelante: cargar/mostrar el contenido real del proyecto
}

function pointerToAngle(clientX, clientY) {
  const rect = tonearm.getBoundingClientRect();
  const originX = rect.left;
  const originY = rect.top;
  const dx = clientX - originX;
  const dy = clientY - originY;
  const rad = Math.atan2(dx, dy) * -1;
  const deg = (rad * 180) / Math.PI;
  return Math.min(Math.max(deg, 0), MAX_ROTATION);
}

tonearm.addEventListener("pointerdown", (e) => {
  isDragging = true;
  tonearm.setPointerCapture(e.pointerId);
});

tonearm.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const deg = pointerToAngle(e.clientX, e.clientY);
  setArmAngle(deg);
});

tonearm.addEventListener("pointerup", (e) => {
  if (!isDragging) return;
  isDragging = false;
  const deg = pointerToAngle(e.clientX, e.clientY);
  const index = nearestGrooveIndex(deg);
  selectGroove(index);
});

// Estado inicial: brazo apoyado en el primer surco
selectGroove(0);
