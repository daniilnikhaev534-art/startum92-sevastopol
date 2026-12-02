const TRACK_DESCS = {
  "Дошкольники": "Занятия в спокойной и игровой форме: развитие внимания, речи, логики и мягкая подготовка к школе.",
  "Школьники": "Углубление школьных знаний, проектные навыки, логика и уверенная подготовка к проверочным работам.",
  "Взрослые": "Практические программы дополнительного образования и интенсивы в удобное время."
};

const formatEl = document.getElementById("format-sel");
const titleEl = document.getElementById("track-title");
const descEl = document.getElementById("track-desc");
const progEl = document.getElementById("st-prog");
let selectedAge = "Дошкольники";

function updateTrack() {
  const fmt = formatEl.value;
  titleEl.textContent = `${selectedAge} · ${fmt}`;
  descEl.textContent = TRACK_DESCS[selectedAge];
  progEl.value = `${selectedAge}: ${fmt}`;
}

document.querySelectorAll(".age-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".age-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedAge = btn.dataset.age;
    updateTrack();
  });
});

formatEl.addEventListener("change", updateTrack);

document.getElementById("use-track-btn").addEventListener("click", () => {
  updateTrack();
  document.getElementById("enroll").scrollIntoView({ behavior: "smooth" });
  document.getElementById("st-name").focus();
});

const form = document.getElementById("st-form");
const res = document.getElementById("st-res");
const pre = document.getElementById("st-pre");
const mail = document.getElementById("st-mail");
const copyBtn = document.getElementById("st-copy");
const statusEl = document.getElementById("st-status");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("st-name").value.trim();
  const phone = document.getElementById("st-phone").value.trim();
  const prog = progEl.value.trim();
  const agree = document.getElementById("st-agree").checked;

  if (!name || !phone || !prog || !agree) {
    res.hidden = false;
    pre.textContent = "Заполните имя, телефон, направление и подтвердите согласие.";
    return;
  }
  const text = `Заявка в центр «Стартум92» (Севастополь)\nИмя: ${name}\nТелефон: ${phone}\nПрограмма: ${prog}`;
  pre.textContent = text;
  res.hidden = false;
  statusEl.textContent = "";
  mail.href = `mailto:anchutochka@yandex.ru?subject=${encodeURIComponent("Запись на обучение: " + name)}&body=${encodeURIComponent(text)}`;
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pre.textContent);
    statusEl.textContent = "Скопировано. Телефон: +7 (901) 732-96-95.";
  } catch { statusEl.textContent = "Выделите текст вручную."; }
});

document.querySelectorAll("[data-modal]").forEach(t => {
  t.addEventListener("click", () => { const m = document.getElementById(t.dataset.modal); if (m) m.hidden = false; });
});
document.querySelectorAll(".modal").forEach(m => {
  m.addEventListener("click", e => { if (e.target === m || e.target.hasAttribute("data-close")) m.hidden = true; });
});

updateTrack();
