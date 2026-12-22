/* -------------------------
   LISTE DES MORCEAUX
   Pour ajouter un morceau : mettre le mp3 dans audio/ et ajouter une ligne ici.
--------------------------*/
const tracks = [
  { name: "Time is running out/MUSE", file: "audio/MUSE - Time Is Running Out.mp3", duration: "3:56" },
  { name: "Use somebody/KOL", file: "audio/KINGS OF LEON - Use Somebody.m4a", duration: "3:50" },
  { name: "Creep(+0.5)/RADIOHEAD", file: "audio/RADIOHEAD - Creep (+0,5 ton).mp3", duration: "3:58" },
  { name: "Plug in baby/MUSE", file: "audio/MUSE - Plugin baby.mp3", duration: "3:40" },
  { name: "Can't stop/RHCP", file: "audio/RHCP - Can't Stop.mp3", duration: "4:37" },
  { name: "Lonely day(+1.5)/SOAD", file: "audio/SOAD - Lonely Day (+1,5 ton)+solo basse.mp3", duration: "2:51" },
  { name: "Shadow of the day(Version Echoes)/LINKIN PARK", file: "audio/LP - Shadow of the day (version Echoes).m4a_mixed 24.01.mp3", duration: "4:20" },
  { name: "Help(Version Echoes)/THE BEATLES", file: "audio/ZOOM0125 - THE BEATLS -Help -(Version Echoes).mp3", duration: "4:00" },
  { name: "Echoes(tu nous connais pas)/ECHOES", file: "audio/ZOOM0276 - Echoes  - Echoes - tu nous connais pas- version du 18.08.26.mp3", duration: "4:45" },
  { name: "Interlude/MUSE", file: "audio/MUSE - Interlude.mp3", duration: "0:36" },
  { name: "Hysteria/MUSE", file: "audio/MUSE - Hysteria.mp3", duration: "3:46" },
  { name: "Battez-vous/BRIGITTE", file: "audio/BRIGITTE - Battez-vous.mp3", duration: "4:04" },
  { name: "Not an addict(Intro Echoes)/KS CHOICE", file: "audio/K's CHOICE - Not an addict (Démarrage Echoes).mp3", duration: "4:43" },
  { name: "Supermassive black hole/MUSE", file: "audio/MUSE - Supermassive Black Hole.mp3", duration: "3:32" },
  { name: "Lola(structure Echoes)/SUPERBUS", file: "audio/SUPERBUS - Lola (structure finale).MP3", duration: "4:09" },
  { name: "Le Brio/BIG SOUL", file: "audio/BIG SOUL - Le Brio (version Echoes).m4a", duration: "2:10" },
  { name: "C'est comme ça(Version Echoes)/LES RITA MITSOUKO", file: "audio/ZOOM0135 - LES RITA - Cest comme ça (version Echoes).mp3", duration: "4:00" },
  { name: "Tout l'amour que j'ai pour toi(Version Echoes)/MORENO", file: "audio/MORENO - Toutt l'amour que j'ai pour toi (Version Echoes).MP3", duration: "1:59" },
  { name: "Celebrity skin/HOLE", file: "audio/HOLE - Celebrity Skin.mp3", duration: "2:43" },
  { name: "Sweet dreams/MARILYN MANSON", file: "audio/MARILYN MANSON - Sweet Dreams.mp3", duration: "4:51" },
  { name: "Nightcall(Version Echoes)/KAVINSKY", file: "audio/KAVINSKI - Nightcall (versin Echoes fin ok).mp3", duration: "5:12" },
  { name: "Aie Aie Aie/ECHOES", file: "audio/Echoes -  Aie Aie Aie record 13.10.mp3", duration: "4:12" }, 
  { name: "In bloom/NIRVANA", file: "audio/NIRVANA - In Bloom.mp3", duration: "4:15" }, 
  { name: "Banquet/BLOC PARTY", file: "audio/BLOC PARTY - Banquet.m4a", duration: "3:21" }, 
  { name: "Medley 'avec solo ACDC", file: "audio/Medley - Enter rock to hell 19.08.26.mp3", duration: "6:55" }, 
  { name: "Song2(+0.5)/BLUR", file: "audio/BLUR - Song 2 (+ 0,5 ton).mp3", duration: "2:02" }, 
  { name: "Cause toujours/ECHOES", file: "audio/ZOOM0236 - Cause toujours 26.05 remixé 29.05-3.mp3", duration: "4:29" },
  { name: "The Pretender(Sans presentation Echoes)/FOO FIGHTERS", file: "audio/Foo Fighters - The Pretender (version Echoes - sans presentation).mp3", duration: "4:33" },
  { name: "Zombie/THE CRANBERRIES", file: "audio/THE CRANBERRIES - Zombie.mp3", duration: "5:07" },
  { name: "7 Nation army/THE WHITE STRIPES", file: "audio/THE WHITE STRIPES - 7 Nation army (version Echoes).MP3", duration: "3:47" },
  { name: "QG(13.10)/ECHOES", file: "audio/ECHOES - QG record 13.10.mp3", duration: "4:26" },
  { name: "Coeur statique(impro 13.10)/ECHOES", file: "audio/Echoes - Coeur static record 13.10.mp3", duration: "4:26" },
  { name: "Setpiste13.10v2(démo)/ECHOES", file: "audio/setpiste 13.10v2.mp3", duration: "3:54" },
   
];

/* -------------------------
   ÉTAT + ÉLÉMENTS
--------------------------*/
let current = -1;
let repeatMode = false;

const $ = (id) => document.getElementById(id);
const app = document.querySelector(".app");
const audio = $("audio");
const title = $("title");
const nowLabel = $("now-label");
const playlistEl = $("playlist");
const searchInput = $("search");
const emptyEl = $("empty");
const canvas = $("wave");
const waveLoading = $("wave-loading");
const currentTimeEl = $("current-time");
const durationEl = $("duration");
const repeatBtn = $("repeat-btn");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return mins + ":" + String(secs).padStart(2, "0");
}

function parseDuration(text) {
  const [min, sec] = (text || "0:00").split(":").map(Number);
  return (min || 0) * 60 + (sec || 0);
}

/* -------------------------
   EN-TÊTE : nombre de morceaux + durée totale
--------------------------*/
(function renderMeta() {
  const total = tracks.reduce((sum, t) => sum + parseDuration(t.duration), 0);
  const hours = Math.floor(total / 3600);
  const minutes = Math.round((total % 3600) / 60);
  const duration = (hours ? hours + " h " : "") + minutes + " min";
  $("playlist-meta").textContent = `${tracks.length} morceaux · ${duration}`;
})();

/* -------------------------
   LISTE
--------------------------*/
tracks.forEach((t, i) => {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "track";
  btn.id = "track-" + i;
  btn.innerHTML = `
    <span class="track-num"><span class="num-text">${i + 1}</span><span class="eq"><i></i><i></i><i></i></span></span>
    <span class="track-name"></span>
    <span class="track-dur">${t.duration || ""}</span>`;
  btn.querySelector(".track-name").textContent = t.name;
  btn.addEventListener("click", () => {
    if (i === current) playPause();
    else playTrack(i);
  });
  li.appendChild(btn);
  playlistEl.appendChild(li);
});

searchInput.addEventListener("input", () => {
  const value = searchInput.value.trim().toLowerCase();
  let visible = 0;
  tracks.forEach((t, i) => {
    const match = t.name.toLowerCase().includes(value);
    $("track-" + i).parentElement.hidden = !match;
    if (match) visible++;
  });
  emptyEl.hidden = visible > 0;
});

/* -------------------------
   LECTURE
--------------------------*/
function playTrack(i) {
  current = i;
  const track = tracks[i];
  audio.src = track.file;
  title.textContent = track.name;
  durationEl.textContent = track.duration || "0:00";
  currentTimeEl.textContent = "0:00";

  document.querySelectorAll(".track.active").forEach((el) => el.classList.remove("active"));
  const active = $("track-" + i);
  active.classList.add("active");
  active.scrollIntoView({ behavior: "smooth", block: "nearest" });

  highlighted = null;
  renderCues();
  loadWaveform(track.file);
  updateMediaSession();
  audio.play().catch(() => {});
}

function playPause() {
  if (current < 0) { playTrack(0); return; }
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
}

function nextTrack() { playTrack((current + 1) % tracks.length); }
function prevTrack() {
  // Comme sur un lecteur classique : revient au début si on est déjà avancé dans le morceau.
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  playTrack((Math.max(current, 0) - 1 + tracks.length) % tracks.length);
}

function skip(seconds) {
  if (current < 0 || !Number.isFinite(audio.duration)) return;
  audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + seconds));
}

function toggleRepeat() {
  repeatMode = !repeatMode;
  repeatBtn.setAttribute("aria-pressed", repeatMode);
}

$("play-btn").addEventListener("click", playPause);
$("next-btn").addEventListener("click", nextTrack);
$("prev-btn").addEventListener("click", prevTrack);
document.querySelectorAll(".skip-btn").forEach((btn) => {
  btn.addEventListener("click", () => skip(Number(btn.dataset.skip)));
});
repeatBtn.addEventListener("click", toggleRepeat);
$("download-btn").addEventListener("click", downloadCurrentTrack);

audio.addEventListener("play", () => { app.classList.add("playing"); nowLabel.textContent = "En lecture"; });
audio.addEventListener("pause", () => { app.classList.remove("playing"); nowLabel.textContent = current < 0 ? "Prêt" : "En pause"; });
audio.addEventListener("ended", () => {
  if (repeatMode) { audio.currentTime = 0; audio.play(); }
  else nextTrack();
});
audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
  drawWave();
});
audio.addEventListener("timeupdate", () => {
  currentTimeEl.textContent = formatTime(audio.currentTime);
  if (!seeking) drawWave();
});

// Raccourcis clavier : espace = lecture/pause, flèches = ±10 s (±30 s avec Maj),
// M = repère, F = plein écran
document.addEventListener("keydown", (e) => {
  if (e.target.closest("input") || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.code === "Space") { e.preventDefault(); playPause(); }
  else if (e.key === "m" || e.key === "M") addCue();
  else if (e.key === "f" || e.key === "F") toggleFullscreen();
  else if (e.key === "ArrowRight") skip(e.shiftKey ? 30 : 10);
  else if (e.key === "ArrowLeft") skip(e.shiftKey ? -30 : -10);
});

/* -------------------------
   PLEIN ÉCRAN
   Bouton masqué si le navigateur ne le permet pas (Safari sur iPhone).
--------------------------*/
const fullscreenBtn = $("fullscreen-btn");
const pageEl = document.documentElement;
const requestFs = pageEl.requestFullscreen || pageEl.webkitRequestFullscreen;
const exitFs = document.exitFullscreen || document.webkitExitFullscreen;
const isFullscreen = () => !!(document.fullscreenElement || document.webkitFullscreenElement);

function toggleFullscreen() {
  if (!requestFs) return;
  // Les anciens Safari ne renvoient pas de promesse.
  Promise.resolve(isFullscreen() ? exitFs.call(document) : requestFs.call(pageEl)).catch(() => {});
}

function updateFullscreenBtn() {
  const on = isFullscreen();
  pageEl.classList.toggle("is-fullscreen", on);
  fullscreenBtn.setAttribute("aria-label", on ? "Quitter le plein écran" : "Plein écran");
  fullscreenBtn.title = (on ? "Quitter le plein écran" : "Plein écran") + " (F)";
}

fullscreenBtn.hidden = !requestFs;
fullscreenBtn.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", updateFullscreenBtn);
document.addEventListener("webkitfullscreenchange", updateFullscreenBtn);

/* -------------------------
   FORME D'ONDE
   Le mp3 est décodé une fois pour en tirer les pics, puis gardé en cache.
--------------------------*/
const waveCache = new Map();
let peaks = null;
let waveRequest = 0;
let seeking = false;
let seekPreview = null;

async function loadWaveform(file) {
  const request = ++waveRequest;
  peaks = waveCache.get(file) || null;
  drawWave();
  if (peaks) return;

  waveLoading.hidden = false;
  try {
    const data = await (await fetch(file)).arrayBuffer();
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const buffer = await new Ctx(1, 1, 44100).decodeAudioData(data);
    const result = computePeaks(buffer, 1000);
    waveCache.set(file, result);
    if (request === waveRequest) peaks = result;
  } catch (err) {
    console.warn("Forme d'onde indisponible :", err);
  } finally {
    if (request === waveRequest) {
      waveLoading.hidden = true;
      drawWave();
    }
  }
}

function computePeaks(buffer, bins) {
  const out = new Float32Array(bins);
  const per = buffer.length / bins;
  let max = 0;
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const data = buffer.getChannelData(c);
    for (let b = 0; b < bins; b++) {
      const end = Math.min(data.length, Math.floor((b + 1) * per));
      let m = out[b];
      for (let i = Math.floor(b * per); i < end; i++) {
        const v = data[i] < 0 ? -data[i] : data[i];
        if (v > m) m = v;
      }
      out[b] = m;
      if (m > max) max = m;
    }
  }
  // Normalisé : les morceaux enregistrés faibles restent lisibles.
  if (max > 0) for (let b = 0; b < bins; b++) out[b] /= max;
  return out;
}

function drawWave() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (!w || !h) return;
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, w, h);

  const css = getComputedStyle(document.documentElement);
  const accent = css.getPropertyValue("--accent").trim();
  const idle = css.getPropertyValue("--wave").trim();
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const time = seekPreview ?? audio.currentTime;
  const playX = duration ? (time / duration) * w : 0;
  const mid = h / 2;

  if (!peaks) {
    // En attendant le décodage : simple barre de progression.
    const lh = Math.max(2, Math.round(3 * dpr));
    ctx.fillStyle = idle;
    ctx.fillRect(0, mid - lh / 2, w, lh);
    ctx.fillStyle = accent;
    ctx.fillRect(0, mid - lh / 2, playX, lh);
  } else {
    const bar = Math.max(2, Math.round(2 * dpr));
    const gap = Math.max(1, Math.round(dpr));
    const step = bar + gap;
    const per = peaks.length / (w / step);
    for (let x = 0, i = 0; x < w; x += step, i++) {
      let m = 0;
      const s = Math.floor(i * per);
      const e = Math.max(s + 1, Math.floor((i + 1) * per));
      for (let k = s; k < e && k < peaks.length; k++) if (peaks[k] > m) m = peaks[k];
      const bh = Math.max(gap * 2, m * (h - 8));
      ctx.fillStyle = x < playX ? accent : idle;
      ctx.fillRect(x, mid - bh / 2, bar, bh);
    }
  }

  // Repères : trait fin + petit triangle en haut.
  if (duration) {
    const tri = 5 * dpr;
    ctx.fillStyle = "#ffd2bd";
    for (const cue of currentCues()) {
      const x = Math.round((cue.t / duration) * w);
      ctx.globalAlpha = 0.55;
      ctx.fillRect(x, 0, Math.max(1, Math.round(dpr)), h);
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(x - tri, 0);
      ctx.lineTo(x + tri + 1, 0);
      ctx.lineTo(x + 0.5, tri * 1.3);
      ctx.fill();
    }
  }

  if (playX > 0) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(Math.round(playX), 0, Math.max(1, Math.round(dpr)), h);
  }
}

new ResizeObserver(drawWave).observe(canvas);

// Clic ou glisser (souris et doigt) pour se déplacer dans le morceau.
function timeAt(clientX) {
  const rect = canvas.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  return ratio * (audio.duration || 0);
}
canvas.addEventListener("pointerdown", (e) => {
  if (current < 0 || !Number.isFinite(audio.duration)) return;
  seeking = true;
  canvas.setPointerCapture(e.pointerId);
  seekPreview = timeAt(e.clientX);
  currentTimeEl.textContent = formatTime(seekPreview);
  drawWave();
});
canvas.addEventListener("pointermove", (e) => {
  if (!seeking) return;
  seekPreview = timeAt(e.clientX);
  currentTimeEl.textContent = formatTime(seekPreview);
  drawWave();
});
const endSeek = () => {
  if (!seeking) return;
  seeking = false;
  audio.currentTime = seekPreview;
  seekPreview = null;
  drawWave();
};
canvas.addEventListener("pointerup", endSeek);
canvas.addEventListener("pointercancel", endSeek);

/* -------------------------
   REPÈRES (cues)
   Posés depuis l'interface, enregistrés dans le navigateur (propres à chaque appareil).
--------------------------*/
// Tous les sites d'un même compte GitHub Pages partagent le même stockage :
// la clé contient donc le nom du site.
const CUES_KEY = "cues:" + (location.pathname.split("/")[1] || "local");
const cuesEl = $("cues");
const cueBtn = $("cue-btn");
let cueStore = {};
try { cueStore = JSON.parse(localStorage.getItem(CUES_KEY)) || {}; } catch { cueStore = {}; }

function saveCues() {
  try { localStorage.setItem(CUES_KEY, JSON.stringify(cueStore)); } catch { /* stockage indisponible */ }
}

function currentCues() {
  return current < 0 ? [] : cueStore[tracks[current].file] || [];
}

function addCue() {
  if (current < 0 || !Number.isFinite(audio.duration)) return;
  const file = tracks[current].file;
  const list = cueStore[file] || (cueStore[file] = []);
  const t = Math.round(audio.currentTime * 10) / 10;
  // Pas de doublon à moins d'une seconde d'un repère existant.
  if (list.some((c) => Math.abs(c.t - t) < 1)) return;
  const cue = { t, label: "Repère " + (list.length + 1) };
  list.push(cue);
  list.sort((a, b) => a.t - b.t);
  saveCues();
  renderCues(cue);
  drawWave();
}

function removeCue(cue) {
  const file = tracks[current].file;
  cueStore[file] = currentCues().filter((c) => c !== cue);
  if (!cueStore[file].length) delete cueStore[file];
  saveCues();
  renderCues();
  drawWave();
}

function editCue(cue, chip) {
  const labelEl = chip.querySelector(".cue-label");
  const input = document.createElement("input");
  input.className = "cue-input";
  input.value = cue.label;
  input.setAttribute("aria-label", "Nom du repère");
  labelEl.replaceWith(input);
  input.focus();
  input.select();
  let done = false;
  const finish = (save) => {
    if (done) return;
    done = true;
    if (save && input.value.trim()) {
      cue.label = input.value.trim().slice(0, 40);
      saveCues();
    }
    renderCues();
  };
  input.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Enter") finish(true);
    else if (e.key === "Escape") finish(false);
  });
  input.addEventListener("blur", () => finish(true));
  input.addEventListener("click", (e) => e.stopPropagation());
}

function renderCues(editing) {
  const list = currentCues();
  cuesEl.replaceChildren();
  cuesEl.hidden = list.length === 0;
  for (const cue of list) {
    const chip = document.createElement("div");
    chip.className = "cue";
    chip.innerHTML = `
      <button type="button" class="cue-jump" title="Aller au repère · double-clic pour renommer">
        <span class="cue-time">${formatTime(cue.t)}</span><span class="cue-label"></span>
      </button>
      <button type="button" class="cue-del" aria-label="Supprimer le repère">×</button>`;
    chip.querySelector(".cue-label").textContent = cue.label;
    const jump = chip.querySelector(".cue-jump");
    jump.addEventListener("click", () => {
      audio.currentTime = cue.t;
      if (audio.paused) audio.play().catch(() => {});
    });
    jump.addEventListener("dblclick", () => editCue(cue, chip));
    chip.querySelector(".cue-del").addEventListener("click", () => removeCue(cue));
    cuesEl.appendChild(chip);
    if (cue === editing) {
      editCue(cue, chip);
      chip.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  highlightCue();
  cueBtn.disabled = current < 0;
}

// Met en avant le repère de la section en cours.
let highlighted = null;
function highlightCue() {
  const list = currentCues();
  let idx = -1;
  for (let i = 0; i < list.length; i++) if (list[i].t <= audio.currentTime + 0.05) idx = i;
  const chips = cuesEl.querySelectorAll(".cue");
  const next = chips[idx] || null;
  if (next === highlighted) return;
  highlighted?.classList.remove("current");
  next?.classList.add("current");
  highlighted = next;
}

cueBtn.addEventListener("click", addCue);
audio.addEventListener("timeupdate", highlightCue);
cueBtn.disabled = true;

/* -------------------------
   CONTRÔLES DE L'ÉCRAN VERROUILLÉ (mobile)
--------------------------*/
function updateMediaSession() {
  if (!("mediaSession" in navigator) || current < 0) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: tracks[current].name,
    artist: document.querySelector(".top h1").textContent,
    artwork: [{ src: document.querySelector(".logo").src }],
  });
}
if ("mediaSession" in navigator) {
  const ms = navigator.mediaSession;
  ms.setActionHandler("play", () => audio.play());
  ms.setActionHandler("pause", () => audio.pause());
  ms.setActionHandler("previoustrack", prevTrack);
  ms.setActionHandler("nexttrack", nextTrack);
  ms.setActionHandler("seekbackward", () => skip(-10));
  ms.setActionHandler("seekforward", () => skip(10));
}

/* -------------------------
   TÉLÉCHARGEMENT
--------------------------*/
function downloadCurrentTrack() {
  if (current < 0) {
    alert("Aucun morceau sélectionné.");
    return;
  }
  const track = tracks[current];
  const link = document.createElement("a");
  link.href = track.file;
  link.download = track.file.split("/").pop();
  document.body.appendChild(link);
  link.click();
  link.remove();
}

drawWave();
