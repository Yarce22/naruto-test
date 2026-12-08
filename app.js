"use strict";

// ---------- Data ----------
const CHARACTERS = {
  naruto: {
    name: "Naruto", emoji: "🍜", color: "#A84A0C",
    desc: "Nunca te rindes y contagias tu energía a todos. Crees en las personas incluso cuando nadie más lo hace, y conviertes cada caída en impulso.",
    traits: ["Perseverancia", "Optimismo", "Empatía"],
    strengths: ["Te levantas rápido después de un fracaso.", "Motivas a otros con tu ejemplo.", "Confías en las personas y eso las hace crecer."],
    growth: ["Actuar antes de pensar bajo presión.", "Buscar demasiado la aprobación de los demás."],
    reflection: "Antes de lanzarte a resolver algo hoy, tómate un minuto para preguntarte: ¿cuál es el primer paso más inteligente, no solo el más rápido?",
  },
  sasuke: {
    name: "Sasuke", emoji: "⚡", color: "#2B2D5C",
    desc: "Eres determinado, independiente y muy exigente contigo. Cuando te pones una meta vas por ella sin distracciones, aunque te cueste pedir ayuda.",
    traits: ["Determinación", "Independencia", "Autoexigencia"],
    strengths: ["Te enfocas en tus metas sin distraerte.", "Aprendes rápido y apuntas alto.", "Eres leal a quienes se ganan tu confianza."],
    growth: ["Pedir ayuda sin sentirlo como una debilidad.", "No aislarte cuando algo te duele o te frustra."],
    reflection: "Elige una meta en la que estés trabajando y comparte una parte con alguien de confianza. Hacerlo en equipo no te quita mérito.",
  },
  sakura: {
    name: "Sakura", emoji: "🌸", color: "#A3365F",
    desc: "Combinas inteligencia y fuerza de carácter. Te preparas a fondo, cuidas a los tuyos y cuando llega el momento demuestras de lo que eres capaz.",
    traits: ["Inteligencia", "Fuerza de carácter", "Cuidado de los demás"],
    strengths: ["Te preparas a fondo antes de actuar.", "Combinas cabeza y corazón al decidir.", "Creces mucho cuando alguien te reta."],
    growth: ["Compararte con otros y dudar de tu propio avance.", "Exigirte de más hasta agotarte."],
    reflection: "Al final del día, anota una cosa que hiciste bien. Reconocer tu progreso también es parte de entrenar.",
  },
  kakashi: {
    name: "Kakashi", emoji: "📖", color: "#4A5560",
    desc: "Mantienes la calma cuando todo se complica. Aprendes observando, guías sin imponerte y detrás de tu aire relajado hay alguien muy leal y atento.",
    traits: ["Calma", "Observación", "Lealtad"],
    strengths: ["Mantienes la cabeza fría en momentos de presión.", "Guías a otros sin imponerte.", "Aprendes de la experiencia, incluso de la difícil."],
    growth: ["Postergar lo que no te apetece hacer.", "Guardarte lo que sientes detrás de una actitud relajada."],
    reflection: "Identifica una tarea que llevas días aplazando y dale solo 15 minutos hoy. Empezar pesa menos que seguir pensándolo.",
  },
  hinata: {
    name: "Hinata", emoji: "🌙", color: "#5B4A8A",
    desc: "Eres amable, constante y más valiente de lo que crees. Escuchas antes de hablar y tu fuerza crece en silencio, paso a paso.",
    traits: ["Amabilidad", "Constancia", "Valentía silenciosa"],
    strengths: ["Sabes escuchar de verdad.", "Eres constante aunque nadie te esté mirando.", "Proteges a los tuyos cuando más importa."],
    growth: ["Expresar tu opinión aunque te dé miedo.", "Confiar en tu valor sin esperar que otros lo validen."],
    reflection: "Hoy, en una conversación, di en voz alta algo que normalmente te guardarías. Tu voz también suma.",
  },
  shikamaru: {
    name: "Shikamaru", emoji: "☁️", color: "#3E5641",
    desc: "Eres un estratega nato. Prefieres la tranquilidad, pero cuando hay un problema lo resuelves pensando diez jugadas por delante.",
    traits: ["Pensamiento estratégico", "Calma", "Sentido práctico"],
    strengths: ["Ves el problema completo antes de actuar.", "Encuentras soluciones eficientes.", "Mantienes al grupo en calma con tu lógica."],
    growth: ["Evitar el esfuerzo cuando algo te parece un fastidio.", "Quedarte en el análisis sin pasar a la acción."],
    reflection: "Cuando algo te dé pereza hoy, piensa en a quién ayuda que lo hagas. A veces el mejor plan es simplemente empezar.",
  },
};

// Each option adds 1 point to every character listed in `pts`.
const QUESTIONS = [
  {
    q: "Tu equipo tiene un problema serio. ¿Qué haces?",
    options: [
      { text: "Me lanzo a resolverlo, ya veremos sobre la marcha.", pts: ["naruto"] },
      { text: "Analizo todas las opciones y propongo un plan.", pts: ["shikamaru", "kakashi"] },
      { text: "Lo resuelvo yo solo, así es más rápido.", pts: ["sasuke"] },
      { text: "Me aseguro de que todos estén bien primero.", pts: ["hinata", "sakura"] },
    ],
  },
  {
    q: "¿Qué valoras más en un amigo?",
    options: [
      { text: "Que nunca se rinda conmigo.", pts: ["naruto"] },
      { text: "Que sea leal sin necesidad de decirlo.", pts: ["kakashi", "sasuke"] },
      { text: "Que me escuche de verdad.", pts: ["hinata"] },
      { text: "Que me rete a ser mejor.", pts: ["sakura", "sasuke"] },
    ],
  },
  {
    q: "¿Cómo aprendes algo nuevo?",
    options: [
      { text: "Practico una y otra vez hasta que me sale, cueste lo que cueste.", pts: ["naruto", "hinata"] },
      { text: "Busco al mejor en el tema y me propongo superarlo.", pts: ["sasuke"] },
      { text: "Estudio la teoría a fondo antes de practicar.", pts: ["sakura"] },
      { text: "Observo cómo lo hacen otros y lo adapto a mi estilo.", pts: ["kakashi"] },
    ],
  },
  {
    q: "Tienes una tarde libre. ¿Qué eliges?",
    options: [
      { text: "Salir a comer con amigos.", pts: ["naruto"] },
      { text: "Mirar las nubes sin hacer nada.", pts: ["shikamaru"] },
      { text: "Leer mi libro favorito por décima vez.", pts: ["kakashi"] },
      { text: "Entrenar o avanzar en mis metas.", pts: ["sasuke", "sakura"] },
    ],
  },
  {
    q: "En una discusión, tú…",
    options: [
      { text: "Digo lo que pienso, en voz alta.", pts: ["naruto", "sakura"] },
      { text: "Me callo y me alejo.", pts: ["sasuke"] },
      { text: "Busco la solución que menos complique las cosas.", pts: ["shikamaru"] },
      { text: "Escucho y hablo solo cuando tengo algo claro.", pts: ["hinata"] },
    ],
  },
  {
    q: "¿Qué te motiva de verdad?",
    options: [
      { text: "Que me reconozcan y crean en mí.", pts: ["naruto"] },
      { text: "Cumplir un objetivo personal.", pts: ["sasuke"] },
      { text: "Proteger a las personas que quiero.", pts: ["hinata", "kakashi"] },
      { text: "Demostrar que puedo con todo.", pts: ["sakura"] },
    ],
  },
  {
    q: "Te toca liderar un grupo. ¿Cómo lo haces?",
    options: [
      { text: "Con el ejemplo y mucho entusiasmo.", pts: ["naruto"] },
      { text: "Con un plan claro y bien pensado.", pts: ["shikamaru"] },
      { text: "Dejo que cada uno descubra su camino, y guío desde atrás.", pts: ["kakashi"] },
      { text: "Organizo todo al detalle.", pts: ["sakura"] },
    ],
  },
  {
    q: "¿Qué frase te define mejor?",
    options: [
      { text: "«Nunca retrocedo en mi palabra.»", pts: ["naruto", "hinata"] },
      { text: "«Qué fastidio… pero lo haré.»", pts: ["shikamaru"] },
      { text: "«Llego tarde, pero llego.»", pts: ["kakashi"] },
      { text: "«Voy a ser más fuerte, cueste lo que cueste.»", pts: ["sasuke", "sakura"] },
    ],
  },
];

const STORAGE_KEY = "naruto-test:last-result";

// ---------- Scoring (pure) ----------
// answers: array of option indexes, one per answered question.
function computeResult(answers, questions = QUESTIONS) {
  const scores = {};
  const reachedAt = {};
  Object.keys(CHARACTERS).forEach((id) => { scores[id] = 0; reachedAt[id] = Infinity; });

  let total = 0;
  answers.forEach((optIndex, qIndex) => {
    questions[qIndex].options[optIndex].pts.forEach((id) => {
      scores[id] += 1;
      reachedAt[id] = qIndex; // when this character reached its current score
      total += 1;
    });
  });

  // Highest score wins; on a tie, whoever reached that score first.
  const ranking = Object.keys(scores).sort(
    (a, b) => scores[b] - scores[a] || reachedAt[a] - reachedAt[b]
  );

  return {
    winner: ranking[0],
    top: ranking.slice(0, 3).map((id) => ({
      id,
      percent: total ? Math.round((scores[id] / total) * 100) : 0,
    })),
  };
}

// ---------- UI ----------
function initApp() {
  const $ = (id) => document.getElementById(id);
  const screens = { start: $("screen-start"), question: $("screen-question"), result: $("screen-result") };
  const answers = [];
  let current = 0;

  function show(name, focusEl) {
    Object.entries(screens).forEach(([key, el]) => { el.hidden = key !== name; });
    window.scrollTo(0, 0);
    focusEl.focus();
  }

  function readLastResult() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } // storage may be blocked
  }

  function renderStart() {
    const last = readLastResult();
    $("last-result").hidden = !CHARACTERS[last];
    if (CHARACTERS[last]) $("last-result-name").textContent = CHARACTERS[last].name;
    show("start", screens.start.querySelector(".title"));
  }

  function renderQuestion() {
    const { q, options } = QUESTIONS[current];
    const label = `Pregunta ${current + 1} de ${QUESTIONS.length}`;

    $("counter").textContent = label;
    $("progress").setAttribute("aria-valuenow", current + 1);
    $("progress").setAttribute("aria-label", label);
    $("progress-fill").style.width = `${((current + 1) / QUESTIONS.length) * 100}%`;
    $("question-title").textContent = q;

    const list = $("options");
    list.replaceChildren(...options.map((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.setAttribute("aria-pressed", String(answers[current] === i));
      btn.innerHTML = `<span class="option__letter" aria-hidden="true">${"ABCD"[i]}</span><span></span>`;
      btn.lastChild.textContent = opt.text;
      btn.addEventListener("click", () => choose(i, btn));
      return btn;
    }));

    const wrap = $("question");
    wrap.classList.remove("is-entering");
    void wrap.offsetWidth; // restart the slide animation
    wrap.classList.add("is-entering");

    show("question", $("question-title"));
  }

  let advancing = false;
  function choose(i, btn) {
    if (advancing) return;
    advancing = true;
    answers[current] = i;
    answers.length = current + 1; // drop answers after this one if the user went back
    $("options").querySelectorAll(".option").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

    // Short pause so the selected state is visible before moving on.
    setTimeout(() => {
      advancing = false;
      if (current < QUESTIONS.length - 1) {
        current += 1;
        renderQuestion();
      } else {
        renderResult();
      }
    }, 280);
  }

  function renderResult() {
    const { winner, top } = computeResult(answers);
    const char = CHARACTERS[winner];
    try { localStorage.setItem(STORAGE_KEY, winner); } catch { /* storage may be blocked */ }

    screens.result.style.setProperty("--char", char.color);
    $("result-emoji").textContent = char.emoji;
    $("result-name").textContent = char.name;
    $("result-desc").textContent = char.desc;
    const toItems = (list) => list.map((text) => Object.assign(document.createElement("li"), { textContent: text }));
    $("profile-traits").replaceChildren(...toItems(char.traits));
    $("profile-strengths").replaceChildren(...toItems(char.strengths));
    $("profile-growth").replaceChildren(...toItems(char.growth));
    $("profile-reflection").textContent = char.reflection;
    $("affinity").replaceChildren(...top.map(({ id, percent }) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div class="affinity__row"><span></span><span>${percent}%</span></div>
        <div class="affinity__bar" aria-hidden="true"><div class="affinity__fill"></div></div>`;
      li.querySelector(".affinity__row span").textContent = CHARACTERS[id].name;
      const fill = li.querySelector(".affinity__fill");
      fill.style.width = `${percent}%`;
      fill.style.background = CHARACTERS[id].color;
      return li;
    }));

    show("result", $("result-name"));
  }

  $("btn-start").addEventListener("click", () => {
    current = 0;
    answers.length = 0;
    renderQuestion();
  });

  $("btn-back").addEventListener("click", () => {
    if (advancing) return;
    if (current === 0) return renderStart();
    current -= 1;
    renderQuestion();
  });

  $("btn-restart").addEventListener("click", renderStart);

  renderStart();
}

if (typeof document !== "undefined") initApp();
if (typeof module !== "undefined") module.exports = { computeResult, QUESTIONS, CHARACTERS };
