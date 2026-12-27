// Toca o MIDI da página com o soundfont do site (biblioteca SpessaSynth, Apache-2.0).
const caixa = document.querySelector(".midi-player");
const botao = caixa.querySelector(".midi-botao");
const progresso = caixa.querySelector(".midi-progresso");
const tempo = caixa.querySelector(".midi-tempo");
const volume = caixa.querySelector(".midi-volume input");
const aviso = caixa.querySelector(".midi-aviso");

// Preferências do visitante (ficam só no navegador dele).
const ler = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const salvar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

let contexto, ganho, seq, carregando;
let querTocar = false;

volume.value = ler("midi-volume") ?? volume.value;
const nivel = () => (volume.value / 100) ** 2;

async function baixar(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} em ${url}`);
  return r.arrayBuffer();
}

async function carregar() {
  const { WorkletSynthesizer, Sequencer } = await import("./spessasynth.min.js");
  await contexto.audioWorklet.addModule(new URL("./spessasynth_processor.min.js", import.meta.url));
  const [banco, midi] = await Promise.all([baixar(caixa.dataset.soundfont), baixar(caixa.dataset.midi)]);
  const synth = new WorkletSynthesizer(contexto);
  synth.connect(ganho);
  await synth.soundBankManager.addSoundBank(banco, "principal");
  await synth.isReady;
  seq = new Sequencer(synth);
  seq.loadNewSongList([{ binary: midi }]);
  seq.loopCount = Infinity;
}

function mostrar() {
  botao.textContent = querTocar ? "❚❚" : "►";
  botao.setAttribute("aria-label", querTocar ? "Pausar música" : "Tocar música");
}

function prepararAudio() {
  if (contexto) return;
  contexto = new AudioContext();
  ganho = contexto.createGain();
  ganho.gain.value = nivel();
  ganho.connect(contexto.destination);
}

async function tocar() {
  querTocar = true;
  mostrar();
  prepararAudio();
  contexto.resume(); // precisa acontecer logo no clique
  aviso.textContent = seq ? "" : "carregando…";
  try {
    carregando ??= carregar();
    await carregando;
    if (!querTocar) return;
    seq.play();
    progresso.disabled = false;
    aviso.textContent = "";
  } catch (erro) {
    console.error("midi:", erro);
    carregando = undefined;
    querTocar = false;
    mostrar();
    aviso.textContent = "não consegui carregar a música";
  }
}

function pausar() {
  querTocar = false;
  seq?.pause();
  aviso.textContent = "";
  mostrar();
}

botao.addEventListener("click", () => {
  if (querTocar && contexto?.state === "running") { salvar("midi-ligado", "0"); pausar(); }
  else { salvar("midi-ligado", "1"); tocar(); }
});

volume.addEventListener("input", () => {
  if (ganho) ganho.gain.value = nivel();
  salvar("midi-volume", volume.value);
});

progresso.addEventListener("input", () => {
  if (seq?.duration) seq.currentTime = (progresso.value / 1000) * seq.duration;
});

const relogio = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
setInterval(() => {
  if (!seq?.duration) return;
  const agora = Math.min(Math.max(seq.currentTime, 0), seq.duration);
  progresso.value = Math.round((agora / seq.duration) * 1000);
  tempo.textContent = `${relogio(agora)} / ${relogio(seq.duration)}`;
}, 250);

// Se o visitante já tinha ligado a música, continua na página nova.
// Os navegadores só liberam áudio depois de um clique ou tecla, então esperamos o primeiro.
if (ler("midi-ligado") === "1") {
  const eventos = ["pointerup", "keydown"];
  const retomar = (e) => {
    if (caixa.contains(e.target)) return;
    if (e.type === "keydown" && ["Escape", "Tab", "Shift", "Control", "Alt", "Meta"].includes(e.key)) return;
    eventos.forEach((n) => document.removeEventListener(n, retomar, true));
    if (ler("midi-ligado") === "1") tocar();
  };
  prepararAudio();
  if (contexto.state === "running") {
    tocar(); // o navegador já permite tocar sozinho
  } else {
    aviso.textContent = "clique em qualquer lugar para continuar a música";
    eventos.forEach((n) => document.addEventListener(n, retomar, true));
    botao.addEventListener("click", () => eventos.forEach((n) => document.removeEventListener(n, retomar, true)), { once: true });
  }
}
