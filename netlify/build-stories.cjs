const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "historias/index.html");
const target = process.argv[2] || source;
const original = fs.readFileSync(source, "utf8");
// The deploy workspace can be assembled more than once.
if (original.includes('class="journal-intro"')) {
  if (target !== source) fs.copyFileSync(source, target);
  return;
}
const airport = fs.readFileSync(path.join(root, "traslados-ezeiza/index.html"), "utf8");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");

function required(markup, pattern) {
  const match = markup.match(pattern);
  if (!match) throw new Error("Missing layout element: " + pattern);
  return match[0];
}

const header = required(airport, /<header class="rt-header">[\s\S]*?<\/header>/);
const footer = required(airport, /<footer class="site-footer"[\s\S]*?<\/footer>/);
const contact = required(home, /<a class="wa-float"[^>]*>[\s\S]*?<\/a>/).replace(" data-whatsapp-quote", "");
const index = required(original, /<ul class="listado-historias">[\s\S]*?<\/ul>/);
const tagManager = required(original, /<noscript>[\s\S]*?<\/noscript>/);
const storyBlocks = /<span class="hist-pusher" id="([^"]+)"><\/span>[\s\S]*?<h2>([\s\S]*?)<\/h2>\s*<p>([\s\S]*?)<\/p>\s*<button/g;
const articles = [];
let story;
while ((story = storyBlocks.exec(original)) !== null) {
  const [, id, title, body] = story;
  const lines = body.replace(/<span id="dots\d+">[\s\S]*?<\/span>|<!--[\s\S]*?-->|<\/?span[^>]*>/g, "")
    .split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const paragraphs = [];
  for (let i = 0; i < lines.length; i += 3) {
    paragraphs.push("<p>" + lines.slice(i, i + 3).join(" ") + "</p>");
  }
  articles.push(`<article class="story" id="${id}" tabindex="-1"><h2>${title}</h2>
${paragraphs.join("\n")}
<a href="#menu-historias">Volver al índice ↑</a></article>`);
}
if (!articles.length || articles.length !== (index.match(/href="#/g) || []).length) {
  throw new Error("Every entry in the stories index must have an article.");
}
const head = required(original, /^[\s\S]*?(?=<!-- Bootstrap CSS -->)/);
const page = `${head}
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&amp;display=swap">
  <link rel="stylesheet" href="/public/css/editorial.css">
  <link rel="stylesheet" href="/public/css/historias.css">
  <link rel="icon" href="/public/imgs/jeep.ico">
  <script src="/js/contacto.js" defer></script>
  <script src="/js/historias.js" defer></script>
</head>
<body class="rt-page historias-page">
${tagManager}
${header}
<main>
  <nav class="crumb" aria-label="Ruta de navegación"><a href="/">Inicio</a> / Historias</nav>
  <section class="journal-intro">
    <div><p class="eyebrow">Buenos Aires · Desde 2018</p><h1>Historias <em>de ruta</em></h1>
    <p>Rufino cuenta los encuentros, las despedidas y las conversaciones que recuerda de sus viajes.</p>
    <a class="rt-button" href="#menu-historias">Elegir un relato</a></div>
    <figure><img src="/public/imgs/profile.webp" alt="Rufino al volante" width="1280" height="1280"></figure>
  </section>
  <section id="historia-empresa" class="hist-origins"><h2>Cómo empezó Rufo Transfers</h2>
    <p>Rufino empezó a hacer traslados privados en 2018. En 2020 se consolidaron los viajes a los aeropuertos, los traslados de trabajo y los recorridos de media distancia. Estas historias nacieron de los encuentros con sus pasajeros.</p></section>
  <div class="journal">
    <nav id="menu-historias" aria-label="Índice de historias"><h2>Índice de historias</h2>${index}</nav>
    <div class="stories">${articles.join("\n")}</div>
  </div>
</main>
${footer}
${contact}
</body></html>`;
fs.writeFileSync(target, page);
console.log("Built stories page with " + articles.length + " stories.");
