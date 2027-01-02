"use strict";
// Maqueta sin persistencia, servicios ni acceso al sistema de archivos.
const view = document.querySelector("#view");
const bar = document.querySelector("#bar");
const modal = document.querySelector("#modal");
const safe = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const btn = (go, text, ico = "", style = "", props = "") =>
  `<button type="button" data-go="${go}" class="${style}" ${props}>${ico ? icon(ico, 19) : ""}${text}</button>`;
Object.assign(paths, {
  home: "M3 10 12 2l9 8v11h-6v-7H9v7H3Z",
  cap: "m1 9 11-5 11 5-11 5ZM5 11v5q7 6 14 0v-5M22 10v7",
  layers: "m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  lab: "M8 3h8M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8",
  upload: "M12 16V3m-6 6 6-6 6 6M3 15v6h18v-6",
  library: "M3 4v16h4V4ZM10 4v16h4V4Zm7 0 4 15",
});
const kinds = ["Curso", "Proyecto", "Disciplina", "Investigación"];
const demoTitle = "Campo y potencial eléctrico";
const sources = [
  [
    "sheet",
    "Potencial y campo eléctrico",
    "Artículo · p. 4, ec. 2",
    "En electrostática, el campo depende de cómo varía el potencial en el entorno del punto.",
    "Eₓ = −dV/dx",
  ],
  [
    "grid",
    "Clase 04 · Equipotenciales",
    "Diapositiva 12 de 18",
    "En este ejemplo unidimensional el potencial es constante en todo el intervalo.",
    "V(x) = 0  ⇒  Eₓ = 0",
  ],
  [
    "pen",
    "Apuntes del martes",
    "Foto · hoja 2, zona B",
    "En el origen, V vale cero. ¿También se anula el campo?",
    "V(x) = ax,  a > 0",
  ],
  [
    "code",
    "campo.py",
    "Código · líneas 7–8",
    "Componente del campo para una pendiente positiva. Código sin ejecutar.",
    "a = 2   # V/m\nEx = -a",
  ],
];
const findings = [
  [
    "Un punto y todo un intervalo",
    "En la diapositiva V vale cero en todo un tramo. En tu apunte V(x) = ax, con a positivo. Las dos gráficas pasan por el origen.",
    "¿Tienen la misma pendiente en ese punto?",
    [1, 2],
    "Compara V(0) con V(h) en cada gráfica, tomando h pequeño y positivo.",
  ],
  [
    "Un paso que falta",
    "El programa usa el negativo de la pendiente. El desarrollo en el apunte pasa del potencial al resultado sin explicar por qué.",
    "¿Qué relación conecta la pendiente de V con la dirección del campo?",
    [0, 3],
    "Compara el signo de la derivada con el sentido en que disminuye V.",
  ],
  [
    "El orden de la explicación",
    "Si comienzas con el código, «−a» aparece antes de que hayas definido la pendiente. Es una elección de exposición.",
    "Si quitas el programa, ¿puedes justificar el signo a partir de la gráfica?",
    [3, 0],
    "Puedes empezar por la gráfica o presentar el programa como una predicción y justificarla después.",
  ],
];
const plans = [
  [
    "Desde la pregunta",
    "Compara situaciones antes de formular la regla.",
    "¿Qué ocurre cuando V vale cero?\nDos rectas que pasan por el origen\nDel cambio de potencial al campo\nComprobación con el código",
  ],
  [
    "Desde el modelo",
    "Presenta las condiciones antes de aplicar la ecuación.",
    "Condiciones del modelo electrostático\nPendiente y componente del campo\nPotencial constante frente a valor puntual\nPredicción y contraste con el código",
  ],
  ["Mi organización", "Escribe un título por línea o empieza sin índice.", ""],
];
const state = () => ({
  page: "home",
  name: "",
  type: "",
  space: "",
  question: "",
  firstThought: "",
  linked: false,
  code: true,
  sample: false,
  sign: "",
  format: 0,
  finding: 0,
  decisions: [],
  hint: false,
  plan: 0,
  alternatives: plans.map((p) => p[2]),
  withoutCode: plans.map((p) => p[2].split("\n").slice(0, 3).join("\n")),
  draft: "",
  outline: "",
  from: "materials",
});
let s = state();
const options = () => (s.code ? s.alternatives : s.withoutCode);
const hasBook = () => Boolean(s.name);
const theme = () => document.documentElement.dataset.theme;
const label = () => safe(s.name || s.space || "Lectura temporal");
const tile = (ico, color = "") =>
  `<span class="tile ${color}">${icon(ico, 25)}</span>`;
const close = () => modal.close();
function dialog(title, content) {
  modal.innerHTML = `<div class="dialog-head between"><h2 id="dialogTitle">${title}</h2>${btn("close", "", "close", "plain", 'aria-label="Cerrar"')}</div><div class="dialog-body">${content}</div>`;
  if (!modal.open) modal.showModal();
}
function header() {
  const mode = theme() === "dark" ? "claro" : "oscuro";
  bar.innerHTML = `<button class="brand" data-go="home" aria-label="U-MindFlow · Inicio">${mark()}U-MindFlow</button>
    <nav class="row">${btn("home", "Inicio", "home", "", s.page === "home" ? 'aria-current="page"' : "")}
    ${hasBook() ? btn("write", "Mi cuaderno", "book", "", s.page === "write" ? 'aria-current="page"' : "") : ""}</nav>
    <div class="action">${btn("theme", "", mode === "claro" ? "sun" : "moon", "plain", `aria-label="Tema ${mode}" title="Tema ${mode}"`)}
    ${hasBook() ? btn("materials", "Materiales", "attach", ["materials", "review", "audit", "structure"].includes(s.page) ? "subtle" : "outline") : btn("new", "Nuevo cuaderno", "plus", "outline")}</div>`;
}
function go(page) {
  if (modal.open) close();
  if (page === "home" && s.page !== "home" && hasBook()) s.from = s.page;
  s.page = page;
  header();
  view.innerHTML = {
    home,
    materials,
    review,
    audit,
    structure,
    write,
    question,
    space,
  }[page]();
  view.querySelector("h1")?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function bookArt() {
  // Un cuaderno abierto y una familia de curvas con nodos en los extremos.
  return `<svg class="art" aria-hidden="true" viewBox="0 0 500 250" fill="none">
  <defs>
    <linearGradient id="flow"><stop stop-color="#7363eb"/><stop offset=".45" stop-color="#a589ff"/><stop offset="1" stop-color="#45c9c3"/></linearGradient>
    <linearGradient id="page" x2="0.6" y2="1"><stop stop-color="#958cff" stop-opacity=".18"/><stop offset="1" stop-color="#655be8" stop-opacity=".68"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="#8173fd" stop-opacity=".35"/><stop offset="1" stop-color="#8a75ff" stop-opacity="0"/></radialGradient>
    <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="var(--dot)"/></pattern>
  </defs>
  <ellipse cx="247" cy="132" rx="249" ry="121" fill="url(#glow)"/>
  <ellipse cx="247" cy="120" rx="223" ry="110" fill="url(#dots)" opacity=".45"/>
  <g transform="translate(1 2) rotate(-7 250 174)">
    ${repeat(4, (i) => `<path transform="translate(0 ${(3 - i) * 5})" d="M75 169 134 88Q215 90 251 133Q290 88 360 89L419 169Q316 165 248 224Q180 168 75 169Z" stroke="var(--mesh)" stroke-width="1.3" fill="var(--surface)"/>`)}
    <path d="M76 169 134 88Q215 90 251 133Q290 88 360 89L419 169Q316 165 248 224Q180 168 76 169Z" fill="url(#page)"/>
    <path d="m251 132-3 92" stroke="#c4c3ff" stroke-width="1.6"/>
    ${repeat(5, (i) => `<path d="M${145 - 7 * i} ${107 + 11 * i}q60 7 ${89 + i * 6} ${36 + 2 * i} M268 ${143 + 13 * i}q40 -30 ${82 + i * 6} ${-35 - 2 * i}" stroke="var(--mesh)" stroke-width="1.5"/>`)}
    <path d="m332 179 17-5 17 30-13-3-5 10Z" fill="#61d9c7"/>
  </g>
  <g stroke="url(#flow)" stroke-width="1.35">${repeat(23, (i) => `<path opacity="${0.38 + i / 43}" d="M13 ${123 - i * 0.9} C 85 ${224 - i * 6.8},127 ${-86 + i * 6.5},215 ${78 + i * 2.2} S 357 ${-31 + i * 3},485 ${85 + i * 1.8}"/>`)}</g>
  ${[
    [38, 152],
    [79, 60],
    [127, 85],
    [193, 31],
    [218, 101],
    [284, 43],
    [324, 96],
    [360, 38],
    [413, 55],
    [439, 158],
    [463, 113],
    [111, 205],
  ]
    .map(
      ([x, y], i) =>
        `<g transform="translate(${x} ${y})" fill="${i % 2 ? "var(--mesh)" : "#4cc6be"}"><circle r="8" opacity=".15"/>${i % 3 ? '<circle r="3.3"/>' : '<path d="M0-8Q0 0 8 0Q0 0 0 8Q0 0-8 0Q0 0 0-8"/>'}</g>`,
    )
    .join("")}</svg>`;
}
function home() {
  return `<div class="hero"><p>Te damos la bienvenida a U-MindFlow</p><h1 tabindex="-1">¿Qué quieres<br>entender hoy?</h1>${bookArt()}</div>
    <form class="composer" id="ask"><label for="idea">Tu pregunta o idea</label>
    <textarea id="idea" rows="2" maxlength="600">${safe(s.question)}</textarea>
    <div class="between"><span class="row">${icon("shield")} Solo en este equipo</span><button class="primary">Explorar ${icon("next")}</button></div></form>
    <div class="quick">
    <button class="card" data-go="preview">${tile("sheet", "teal")}<span><strong>Abrir material</strong><small>Lee antes de decidir si lo guardas.</small></span>${icon("right")}</button>
    <button class="card" data-go="createSpace">${tile("layers")}<span><strong>Crear espacio</strong><small>Curso, proyecto, disciplina o investigación.</small></span>${icon("right")}</button></div>
    <h2 class="example">${hasBook() ? "Retomar el estudio" : "Explora un ejemplo"}</h2>
    <button class="sample" data-go="${hasBook() ? "resume" : "example"}"><svg class="trace" viewBox="0 0 84 51" aria-hidden="true"><rect width="84" height="51" fill="#262448"/><path d="M42 3v45M3 25h77" stroke="#726b9f"/><path d="M6 43 78 7" stroke="#b8adff" stroke-width="2"/><path d="M5 25h74" stroke="#6acbbb" stroke-width="2"/><circle cx="42" cy="25" r="3" fill="white"/></svg>
    <span><strong>${hasBook() ? label() : "¿Puede haber campo eléctrico si el potencial es cero?"}</strong><small>${hasBook() ? "Continuar en esta sesión" : "Electrostática · Artículo, diapositivas, apuntes a mano y código"}</small></span>${icon("next")}</button>`;
}
function create(spaceMode) {
  const name = spaceMode ? "espacio" : "cuaderno";
  dialog(
    "Crear " + name,
    `<form id="${spaceMode ? "spaceForm" : "bookForm"}">
    ${spaceMode ? `<fieldset><legend>Tipo de espacio</legend><div class="types">${kinds.map((k, i) => `<label><input type="radio" name="kind" value="${k}" ${i === 0 ? "checked" : ""}>${icon(["cap", "layers", "mentor", "lab"][i], 23)}${k}</label>`).join("")}</div></fieldset>` : ""}
    <label class="field">Nombre del ${name}<input id="name" autocomplete="off" required maxlength="150" autofocus></label>
    ${spaceMode ? `<label class="tick"><input type="checkbox" checked id="pair">Crear también un cuaderno con este nombre</label>` : `<p>${s.space ? "En " + safe(s.space) : "Puedes organizarlo después."}</p>`}
    <div class="action">${btn("close", "Cancelar", "", "outline")}<button class="primary">Crear ${name}</button></div></form>`,
  );
}
function stage(
  title,
  subtitle = "",
  back = "home",
  text = "Inicio",
  showName = true,
) {
  return `<div class="stage"><div class="row">${btn(back, text, "back", "plain")}${showName ? `<div class="eyebrow">${icon("book")}${s.type ? s.type + " · " : ""}${label()}</div>` : ""}</div><h1 tabindex="-1">${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ""}</div>`;
}
function space() {
  return (
    stage(
      "Tu espacio está listo",
      "Puedes crear un cuaderno ahora o cuando lo necesites.",
    ) +
    `<div class="space">${btn("new", "Crear cuaderno", "plus", "primary")}</div>`
  );
}
function question() {
  return `<div class="stage">${btn("home", "Inicio", "back", "plain")}<p class="eyebrow">Pregunta abierta</p><h1 tabindex="-1">${safe(s.question)}</h1></div>
  <div class="split"><div class="editor"><label for="thought">Mi primera explicación</label><textarea id="thought">${safe(s.firstThought)}</textarea></div>
  <aside class="card"><h2>${icon("mentor")} Pensar con el mentor</h2><p>¿Qué observación te ayudaría a distinguir entre dos respuestas posibles?</p><p class="info">Pista de ejemplo. No se ha enviado tu pregunta.</p>
    <div class="space">${btn("preview", "Abrir material", "sheet", "outline")}${hasBook() ? btn("write", "Ir al cuaderno", "book", "primary") : btn("new", "Crear cuaderno", "book", "primary")}</div></aside></div>`;
}

function file(i) {
  const [ico, title, where] = sources[i];
  return `<button class="file" data-go="ref${i}">${tile(ico, i === 2 ? "teal" : "")}<div>${title}<small>${where}</small></div>${i === 2 ? `<span class="${s.sign ? "ok" : "warn"}">${s.sign ? "Revisado" : "1 duda"}</span>` : icon("right")}</button>`;
}
function sourceBody(i, excerpt = false, allowOpen = true) {
  const [, title, where, detail, formula] = sources[i];
  return `<div class="source"><strong>${title}</strong><small>${where}</small>
  ${i === 2 && !excerpt ? handwriting() : ""}<p>${detail}</p>${i === 3 ? `<pre><code>${formula}</code></pre>` : `<div class="eq">${formula}</div>`}${excerpt && allowOpen ? btn("ref" + i, "Ver original", "sheet", "ref") : ""}</div>`;
}
function preview() {
  dialog(
    "Abrir material",
    `<p>Lectura temporal de un artículo de ejemplo. Aún no está vinculado a tu cuaderno.</p>${sourceBody(0)}
  <div class="action">${btn("close", "Cerrar")}${btn("askMaterial", "Preguntar", "chat", "outline")}${btn("linkOne", "Vincular al cuaderno", "attach", "primary")}</div>`,
  );
}
function materials() {
  const count = s.sample ? 4 : s.linked ? 1 : 0;
  return (
    stage(
      "¿Con qué vas a estudiar?",
      "Estos materiales quedan como referencia. Tú decides qué incorporar al texto.",
    ) +
    `<div class="split"><section class="card">
  <div class="between"><h2>Materiales ${count ? "· " + count : ""}</h2>${count ? btn("add", "Añadir", "plus", "subtle") : ""}</div>
  ${
    count
      ? repeat(count, file)
      : `<div class="drop space">${tile("upload")}<h2>Adjunta tus fuentes</h2>
    <p>Artículos, diapositivas, apuntes a mano, código y otros recursos de clase.</p>
    ${btn("add", "Añadir materiales", "attach", "primary")}</div>`
  }
  ${count === 1 ? `<div class="space">${btn("load", "Añadir el resto del ejemplo", "plus", "outline")}</div>` : ""}
  <small class="row info">${icon("shield")} Privados en este equipo</small>
  </section>
  <aside class="stack"><div class="card">
  <div class="row">${tile("mentor")}<h2>Estudiar con el mentor</h2></div>
  ${
    s.sample
      ? `<p>${s.sign ? "Ya revisaste el signo del apunte. Puedes examinar los argumentos o preparar tu propia estructura." : "Hay un signo dudoso en tu apunte. Puedes comprobarlo antes de contrastar las fuentes."}</p>
  <div class="space">${btn("review", s.sign ? "Ver transcripción" : "Revisar apunte", "pen", s.sign ? "outline" : "primary")}
    ${btn("scope", "Contrastar fuentes", "compare", s.sign ? "primary" : "outline")}</div>`
      : `<p>Busca pasos omitidos, compara versiones y decide en qué orden explicar las ideas.</p>
    <div class="space">${btn("load", "Probar con cuatro materiales", "play", "subtle")}</div>`
  }
  </div><button class="option" data-go="manual">${icon("list", 23)}<span><strong>Organizar por mi cuenta</strong><small>Esboza un índice o deja una pregunta abierta.</small></span></button></aside></div>
  <div class="between bottom"><span class="muted">Puedes volver a Materiales en cualquier momento.</span>${btn("write", "Ir al cuaderno", "next", "outline")}</div>`
  );
}
function handwriting() {
  return `<div class="note"><svg viewBox="0 0 370 140" role="img" aria-label="Ejemplo manuscrito con V de x igual a a por x, a mayor que cero y un signo dudoso delante de a en el campo">
    <g transform="rotate(-3 175 68)" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M28 19q2 18 11 41q12-19 23-45M78 19q-21 24-10 48M77 35l15 17M92 33 75 56M103 21q9 19-5 42M124 39l22-2m-23 11 21-3M190 38q-12-13-20 7t20-6q-6 20 6 12M202 36l14 16m2-18-18 21M259 38q-12-13-19 7t19-6q-6 20 6 12M276 35l18 8-20 11M321 32q-6-8-13 9t7 12q8-6 6-21"/>
    <path d="m58 82-30 3-5 37 33-5m-28-15 20-4M60 111l12 14M74 110l-16 17M91 99l22-2m-24 11 22-3M179 96q-12-13-19 7t19-6q-6 20 6 12M128 102l20-2"/>
    <path d="M138 89l-1 21" opacity=".21"/><rect x="119" y="79" width="38" height="42" rx="6" fill="#efa83a" fill-opacity=".18" stroke="#bc7713" stroke-width="1.4"/>
    <path d="M275 123V75m-22 31 82-2M247 126l75-45m-9 0 9 0-2 8" stroke-width="2"/>
  </g></svg></div>`;
}
function review() {
  const sign = s.sign || "?";
  const notation = [
    `$ V(x) = a x, quad a > 0 $\n$ E_x = ${sign} a $`,
    `\\[ V(x) = ax, \\quad a > 0 \\]\n\\[ E_x = ${sign} a \\]`,
    `$$V(x) = ax, \\quad a > 0$$\n\n$$E_x = ${sign} a$$`,
  ];
  return (
    stage(
      "¿Qué signo escribiste?",
      "Confirma lo que aparece en la foto. Después puedes discutir si el razonamiento es correcto.",
      "materials",
      "Materiales",
    ) +
    `<div class="split"><section class="card"><div class="between"><h2>Original</h2><small>Hoja 2 · Zona B</small></div>${handwriting()}
  <p>El trazo vertical es tenue. Si no puedes distinguirlo, deja la duda abierta.</p>
  <div class="space">${["−", "+", "Sin resolver"].map((t, i) => btn("sign" + i, t, "", "outline", `aria-pressed="${s.sign === ["-", "+", ""][i]}"`)).join("")}</div></section>
  <section class="card"><h2>Transcripción</h2><div class="eq">V(x) = ax,  a &gt; 0<br>Eₓ = ${sign === "-" ? "−" : sign}a</div>
  <div class="segment">${["Typst", "LaTeX", "Markdown"].map((f, i) => btn("format" + i, f, "", "", `aria-pressed="${i === s.format}"`)).join("")}</div>
  <div class="source"><code>${safe(notation[s.format])}</code></div><small class="info">${s.sign ? "Lectura confirmada en la maqueta. La foto se conserva." : "Borrador · El signo pendiente queda fuera del análisis."}</small></section></div>
  <div class="between bottom">${btn("write", "Ir al cuaderno", "book", "outline")}${btn("scope", "Contrastar fuentes", "compare", "primary")}</div>`
  );
}
function scope() {
  dialog(
    "¿Qué revisará el mentor?",
    `<p>Puedes consultar cada pasaje y dejar el código fuera de la revisión.</p>
    ${repeat(4, (i) => `<details class="source"><summary>${sources[i][2]}</summary>${sourceBody(i, true, false)}</details>`)}
    <label class="tick"><input id="code" type="checkbox" ${s.code ? "checked" : ""}>Incluir las líneas 7 y 8 de campo.py</label>
    <p class="info">Quedan fuera los demás cuadernos, los archivos completos y ${s.sign ? "la foto original. Se usa la transcripción «Eₓ = " + (s.sign === "-" ? "−" : "+") + "a»." : "la foto original con su signo dudoso."}</p>
    <p class="info">Recorrido simulado. No se conecta con un proveedor ni genera consumo.</p><div class="action">${btn("close", "Cancelar")}${btn("audit", "Ver revisión de ejemplo", "mentor", "primary")}</div>`,
  );
}
function audit() {
  const [title, detail, why, refs, hint] = findings[s.finding];
  const mismatch = s.sign === "+" && s.finding === 1;
  return (
    stage(
      "Poner a prueba la explicación",
      s.code
        ? "Cuatro fragmentos de ejemplo. Las observaciones se quedan aquí hasta que decidas qué hacer."
        : "Tres fragmentos. Has excluido el código. Solo se muestra la observación independiente del programa.",
      "materials",
      "Materiales",
    ) +
    `<div class="split"><section class="card excerpts"><h2>Compara los fragmentos</h2>${refs.map((i) => sourceBody(i, true)).join("")}
  ${s.finding === 1 ? `<div class="source"><strong>Apunte · Zona B</strong>${s.sign ? "Eₓ = " + (s.sign === "-" ? "−" : "+") + "a" : "Signo sin resolver"}</div>` : ""}</section>
  <aside class="stack"><div class="card"><div class="eyebrow">${icon("mentor", 22)} Mentor · Observación ${s.finding + 1} de ${s.code ? 3 : 1}</div>
    <h2>${title}</h2><p>${detail}</p>${mismatch ? '<p class="warn">El signo confirmado difiere del código. Comprueba el eje elegido antes de corregirlo.</p>' : ""}
    <div class="source"><strong>${why}</strong>${s.hint ? `<p>${hint}</p>` : btn("hint", "Solo una pista", "light", "ref")}</div>
    <div class="space">${btn("keep", "Guardar duda", "bookmark", "subtle")}${btn("reject", "Descartar")}</div>
    ${s.decisions[s.finding] ? `<p role="status" class="ok">${s.decisions[s.finding]}</p>` : ""}
  </div>
  <div class="between">${btn("prev", "Anterior", "left", "plain", s.finding === 0 ? "disabled" : "")}${btn("next", "Siguiente", "right", "plain", !s.code || s.finding === 2 ? "disabled" : "")}</div></aside></div>
  <div class="between bottom">${btn("write", "Ir al cuaderno", "book", "outline")}${btn("structure", "Comparar estructuras", "list", "primary")}</div>`
  );
}
function structure() {
  return (
    stage(
      "¿En qué orden lo explicarías?",
      s.sample
        ? "Cada propuesta organiza las mismas fuentes con un propósito distinto. Cambia los títulos o prueba tu propia secuencia."
        : "Puedes escribir un título por línea o dejarlo para después.",
      "materials",
      "Materiales",
    ) +
    `<div class="split"><section class="stack">${plans.map(([title, desc], i) => (s.sample || i === 2 ? `<button class="option" data-go="plan${i}" aria-pressed="${s.plan === i}">${tile(["chat", "layers", "pen"][i])}<span><strong>${title}</strong><small>${desc}</small></span></button>` : "")).join("")}
  <div class="source"><strong>Prueba a intercambiar dos apartados</strong><p>¿Qué idea tendrías que explicar antes? ¿Cambiarías el orden para preparar una práctica en lugar de una clase?</p></div></section>
  <section class="card"><label for="outline"><strong>Índice propuesto</strong></label><textarea class="edit" rows="7" id="outline">${safe(options()[s.plan])}</textarea>
  <small>${s.outline ? "Reemplazará el índice del borrador. Tu explicación se conserva." : "Solo pasarán al borrador los títulos que dejes aquí."}</small></section></div>
  <div class="between bottom">${btn("write", "Continuar sin aplicar", "book", "outline")}${btn("apply", "Usar en mi borrador", "check", "primary")}</div>`
  );
}
function write() {
  const doubts = findings.filter((_, i) => s.decisions[i] === "Duda guardada");
  return (
    stage(label(), "", "materials", "Volver a materiales", false) +
    `<div class="split"><section class="editor"><small>Borrador · Visual</small>
    ${s.outline
      .split("\n")
      .filter(Boolean)
      .map((t) => `<h2>${safe(t)}</h2>`)
      .join("")}
    <div class="space"><label for="think">Mi explicación</label></div><textarea id="think">${safe(s.draft)}</textarea></section>
    <aside class="stack"><div class="card"><div class="between"><h2>Materiales</h2>${btn("materials", "Gestionar", "attach", "subtle")}</div>
    ${s.sample ? repeat(4, file) : s.linked ? file(0) : "<p>Sin referencias adjuntas.</p>"}
    ${s.sample ? btn("scope", "Revisar con el mentor", "mentor", "ref") : ""}</div>
    ${s.question.trim() ? `<div class="card"><h2>Pregunta abierta</h2><p>${safe(s.question)}</p>${btn("question", "Volver a mi explicación", "back", "ref")}</div>` : ""}
    ${doubts.length ? `<div class="card"><h2>Dudas abiertas</h2>${doubts.map((f) => `<p>${f[2]}</p>`).join("")}</div>` : ""}</aside></div>`
  );
}

function refresh(action) {
  go(s.page);
  view.querySelector(`[data-go="${action}"]`)?.focus({ preventScroll: true });
}
document.addEventListener("input", (e) => {
  switch (e.target.id) {
    case "idea":
      s.question = e.target.value;
      break;
    case "thought":
      s.firstThought = e.target.value;
      break;
    case "think":
      s.draft = e.target.value;
      break;
    case "outline":
      options()[s.plan] = e.target.value;
      break;
    case "name":
      e.target.setCustomValidity("");
      break;
  }
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "ask") {
    if (s.question.trim()) go("question");
    else document.querySelector("#idea").focus();
    return;
  }
  const name = modal.querySelector("#name");
  if (!name.value.trim()) {
    name.setCustomValidity("Escribe un nombre.");
    name.reportValidity();
    return;
  }
  if (e.target.id === "spaceForm") {
    s.space = name.value.trim();
    s.type = e.target.elements.kind.value;
    if (!e.target.elements.pair.checked) return go("space");
  }
  s.name = name.value.trim();
  go("materials");
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    const { left, right, top, bottom } = modal.getBoundingClientRect();
    if (
      e.clientX < left ||
      e.clientX > right ||
      e.clientY < top ||
      e.clientY > bottom
    )
      close();
  }
});
document.addEventListener("click", (e) => {
  const button = e.target.closest("button[data-go]");
  if (!button) return;
  const op = button.dataset.go;
  const i = Number(op.at(-1));
  if (op.startsWith("ref") && Number.isInteger(i)) {
    dialog(
      "Referencia de ejemplo",
      sourceBody(i) +
        `<div class="action">${btn("close", "Volver", "", "outline")}${i === 2 ? btn("review", "Revisar transcripción", "pen", "primary") : ""}</div>`,
    );
    return;
  }
  if (op.startsWith("plan")) {
    s.plan = i;
    return refresh(op);
  }
  if (op.startsWith("format")) {
    s.format = i;
    return refresh(op);
  }
  if (op.startsWith("sign")) {
    s.sign = ["-", "+", ""][i];
    return refresh(op);
  }
  switch (op) {
    case "theme":
      document.documentElement.dataset.theme =
        theme() === "dark" ? "light" : "dark";
      header();
      bar.querySelector("[data-go=theme]").focus({ preventScroll: true });
      break;
    case "reset":
      s = state();
      go("home");
      break;
    case "close":
      close();
      break;
    case "resume":
      go(s.from);
      break;
    case "new":
      create(false);
      break;
    case "createSpace":
      if (hasBook())
        dialog(
          "Probar otro recorrido",
          `<p>Esta maqueta explora un solo cuaderno a la vez. Reinicia para probar la creación de un espacio.</p><div class="action">${btn("close", "Volver")}${btn("reset", "Reiniciar", "undo", "outline")}</div>`,
        );
      else create(true);
      break;
    case "preview":
      preview();
      break;
    case "askMaterial":
      close();
      dialog(
        "Preguntar sobre el artículo",
        `<p>${sources[0][2]}</p><div class="source">¿Puede haber campo eléctrico si el potencial es cero?</div><p>El artículo habla de variación. ¿Qué sabrías si conocieras el potencial solo en un punto?</p><small class="info">Respuesta simulada. El artículo sigue en lectura temporal.</small><div class="action">${btn("preview", "Volver al artículo", "back", "outline")}</div>`,
      );
      break;
    case "linkOne":
      s.linked = true;
      if (!hasBook()) {
        s.name = demoTitle;
        s.from = "materials";
      }
      go("materials");
      break;
    case "example":
      s.name = demoTitle;
      s.type = "";
      s.space = "";
      s.sample = true;
      go("materials");
      break;
    case "load":
      s.sample = true;
      go("materials");
      break;
    case "add":
      dialog(
        "Añadir materiales",
        `<p>Explora la propuesta con un conjunto de estudio preparado. No hace falta elegir archivos personales.</p>
      ${repeat(4, (i) => `<div class="file">${tile(sources[i][0])}<div>${sources[i][1]}<small>${sources[i][2]}</small></div></div>`)}
      <div class="action">${btn("close", "Cancelar")}${s.sample ? btn("review", "Revisar apunte", "pen", "primary") : btn("load", "Usar estos materiales", "attach", "primary")}</div>`,
      );
      break;
    case "scope":
      scope();
      break;
    case "audit":
      s.code = modal.querySelector("#code").checked;
      s.finding = 0;
      s.hint = false;
      go("audit");
      break;
    case "prev":
    case "next":
      s.finding += op === "prev" ? -1 : 1;
      s.hint = false;
      go("audit");
      break;
    case "keep":
    case "reject":
      s.decisions[s.finding] =
        op === "keep" ? "Duda guardada" : "Observación descartada";
      refresh(op);
      break;
    case "hint":
      s.hint = true;
      go("audit");
      break;
    case "manual":
      s.plan = 2;
      go("structure");
      break;
    case "apply":
      s.outline = options()[s.plan].trim();
      go("write");
      break;
    default:
      go(op);
  }
});
go("home");
