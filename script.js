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
const character = document.getElementById("character");
const eyeLeft = document.getElementById("eye-left");
const eyeRight = document.getElementById("eye-right");

const TOTAL_GROOVES = grooves.length;
const MAX_ROTATION = 25; // grados — rango de movimiento del brazo, ajustar con el diseño final
const LOOK_RANGE_PX = 4; // rango máximo de movimiento del iris dentro del hueco del ojo

let isDragging = false;

// ==========================================================================
// Personaje: párpados, seguimiento de la mirada y giro del vinilo.
// Por ahora solo hay dos estados ("idle" / "held"); la boca y el swap de
// aguja arrugada/extendida se añaden en una iteración posterior.
// ==========================================================================

function setCharacterState(state) {
  character.dataset.state = state;
}

function setLook(el, clientX, clientY) {
  const rect = el.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const dx = clientX - originX;
  const dy = clientY - originY;
  const dist = Math.hypot(dx, dy) || 1;
  const clamped = Math.min(dist, LOOK_RANGE_PX);
  el.style.setProperty("--look-x", `${(dx / dist) * clamped}px`);
  el.style.setProperty("--look-y", `${(dy / dist) * clamped}px`);
}

function updateEyeTracking(clientX, clientY) {
  setLook(eyeLeft, clientX, clientY);
  setLook(eyeRight, clientX, clientY);
}

function resetEyeTracking() {
  [eyeLeft, eyeRight].forEach((el) => {
    el.style.setProperty("--look-x", "0px");
    el.style.setProperty("--look-y", "0px");
  });
}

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
  setCharacterState("held");
  updateEyeTracking(e.clientX, e.clientY);
});

tonearm.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const deg = pointerToAngle(e.clientX, e.clientY);
  setArmAngle(deg);
  updateEyeTracking(e.clientX, e.clientY);
});

tonearm.addEventListener("pointerup", (e) => {
  if (!isDragging) return;
  isDragging = false;
  const deg = pointerToAngle(e.clientX, e.clientY);
  const index = nearestGrooveIndex(deg);
  selectGroove(index);
  // Estado inicial mínimo: al soltar, todo vuelve a reposo.
  // Cuando integremos la boca/aguja según surco, aquí distinguiremos
  // "soltar sobre un surco" (queda "reproduciendo") de "soltar fuera".
  setCharacterState("idle");
  resetEyeTracking();
});

// Estado inicial: brazo apoyado en el primer surco
selectGroove(0);
