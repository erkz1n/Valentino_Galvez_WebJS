/* ================================================================
   APEX / F1 — interacción y datos
   El archivo se comparte entre todas las páginas. Cada bloque comprueba
   si su elemento existe antes de actuar para evitar errores en consola.
   ================================================================ */

document.documentElement.classList.add("js");

// Los arrays de objetos mantienen datos y presentación separados. Cada
// objeto conserva las mismas propiedades, por lo que una sola función
// puede crear todas las tarjetas o filas sin duplicar HTML.
const drivers = [
  { rank: 1, name: "Kimi Antonelli", code: "ANT", country: "Italia", team: "Mercedes", points: 402 },
  { rank: 2, name: "Max Verstappen", code: "VER", country: "Países Bajos", team: "Red Bull Racing", points: 304 },
  { rank: 3, name: "Lewis Hamilton", code: "HAM", country: "Reino Unido", team: "Ferrari", points: 267 },
  { rank: 4, name: "George Russell", code: "RUS", country: "Reino Unido", team: "Mercedes", points: 264 },
  { rank: 5, name: "Lando Norris", code: "NOR", country: "Reino Unido", team: "McLaren", points: 264 },
  { rank: 6, name: "Charles Leclerc", code: "LEC", country: "Mónaco", team: "Ferrari", points: 250 },
  { rank: 7, name: "Oscar Piastri", code: "PIA", country: "Australia", team: "McLaren", points: 167 },
  { rank: 8, name: "Isack Hadjar", code: "HAD", country: "Francia", team: "Red Bull Racing", points: 122 },
  { rank: 9, name: "Liam Lawson", code: "LAW", country: "Nueva Zelanda", team: "Racing Bulls", points: 89 },
  { rank: 10, name: "Pierre Gasly", code: "GAS", country: "Francia", team: "Alpine", points: 52 },
  { rank: 11, name: "Arvid Lindblad", code: "LIN", country: "Reino Unido", team: "Racing Bulls", points: 38 },
  { rank: 12, name: "Franco Colapinto", code: "COL", country: "Argentina", team: "Alpine", points: 35 },
  { rank: 13, name: "Oliver Bearman", code: "BEA", country: "Reino Unido", team: "Haas F1 Team", points: 23 },
  { rank: 14, name: "Gabriel Bortoleto", code: "BOR", country: "Brasil", team: "Audi", points: 14 },
  { rank: 15, name: "Nico Hülkenberg", code: "HUL", country: "Alemania", team: "Audi", points: 14 },
  { rank: 16, name: "Carlos Sainz", code: "SAI", country: "España", team: "Williams", points: 11 },
  { rank: 17, name: "Esteban Ocon", code: "OCO", country: "Francia", team: "Haas F1 Team", points: 7 },
  { rank: 18, name: "Fernando Alonso", code: "ALO", country: "España", team: "Aston Martin", points: 7 },
  { rank: 19, name: "Alexander Albon", code: "ALB", country: "Tailandia", team: "Williams", points: 5 },
  { rank: 20, name: "Yuki Tsunoda", code: "TSU", country: "Japón", team: "Racing Bulls", points: 1 },
  { rank: 21, name: "Ryo Hirakawa", code: "HIR", country: "Japón", team: "Haas F1 Team", points: 1 },
  { rank: 22, name: "Lance Stroll", code: "STR", country: "Canadá", team: "Aston Martin", points: 0 },
  { rank: 23, name: "Valtteri Bottas", code: "BOT", country: "Finlandia", team: "Cadillac", points: 0 },
  { rank: 24, name: "Sergio Pérez", code: "PER", country: "México", team: "Cadillac", points: 0 },
  { rank: 25, name: "Rafael Câmara", code: "CAM", country: "Brasil", team: "Haas F1 Team", points: 0 }
];

const teams = [
  { rank: 1, name: "Mercedes", country: "Alemania", points: 666 },
  { rank: 2, name: "Ferrari", country: "Italia", points: 517 },
  { rank: 3, name: "Red Bull Racing", country: "Austria", points: 440 },
  { rank: 4, name: "McLaren", country: "Reino Unido", points: 431 },
  { rank: 5, name: "Racing Bulls", country: "Italia", points: 114 },
  { rank: 6, name: "Alpine", country: "Francia", points: 87 },
  { rank: 7, name: "Haas F1 Team", country: "Estados Unidos", points: 31 },
  { rank: 8, name: "Audi", country: "Alemania", points: 28 },
  { rank: 9, name: "Williams", country: "Reino Unido", points: 16 },
  { rank: 10, name: "Aston Martin", country: "Reino Unido", points: 7 },
  { rank: 11, name: "Cadillac", country: "Estados Unidos", points: 0 }
];

const news = [
  { id: 1, title: "Mercedes vuelve a la cima de constructores", excerpt: "La precisión del nuevo reglamento convirtió años de reconstrucción en un noveno título mundial.", category: "Análisis", date: "09.11.26", readTime: "4 min", image: "img/news-mercedes.jpg", alt: "Monoplaza plateado en un circuito", author: "Talon-Kai Honeyman", featured: true },
  { id: 2, title: "El aire también se diseña", excerpt: "Cómo los flujos invisibles definen el comportamiento de un monoplaza moderno.", category: "Tecnología", date: "14.11.26", readTime: "6 min", image: "img/news-aero.jpg", alt: "Detalle aerodinámico de un coche de competición", author: "Samuel Girven", featured: false },
  { id: 3, title: "Antonelli: campeón antes de tiempo", excerpt: "La temporada que convirtió paciencia, control y velocidad en una nueva referencia.", category: "Paddock", date: "18.11.26", readTime: "5 min", image: "img/news-driver.jpg", alt: "Piloto preparándose en el garaje antes de una carrera", author: "Maxence Pion", featured: false },
  { id: 4, title: "Las Vegas, bajo las luces", excerpt: "Temperatura, neumáticos y confianza: tres variables para una carrera que nunca duerme.", category: "Análisis", date: "22.11.26", readTime: "3 min", image: "img/news-night.jpg", alt: "Circuito urbano iluminado durante la noche", author: "Talon-Kai Honeyman", featured: false },
  { id: 5, title: "2026: menos resistencia, más decisión", excerpt: "La aerodinámica activa cambia la forma de adelantar y también la de pensar una vuelta.", category: "Tecnología", date: "24.11.26", readTime: "7 min", image: "img/news-detail.jpg", alt: "Primer plano de un monoplaza de Fórmula", author: "Talon-Kai Honeyman", featured: false }
];

const teamColors = {
  "Mercedes": "#00a19c", "Ferrari": "#e32119", "Red Bull Racing": "#3157c8",
  "McLaren": "#ff8000", "Racing Bulls": "#6692ff", "Alpine": "#ef6eaa",
  "Haas F1 Team": "#b6babd", "Audi": "#d00028", "Williams": "#00a3e0",
  "Aston Martin": "#2d826d", "Cadillac": "#a99a73"
};

let activeNewsCategory = "Todas";
let activeStanding = "drivers";

// Devuelve un color conocido o un gris seguro. El parámetro hace que la
// función pueda reutilizarse en tarjetas, tablas y gráficos.
function getTeamColor(teamName) {
  return teamColors[teamName] || "#77746b";
}

// Lee un array de localStorage. El try/catch evita que un dato dañado
// detenga el resto de la página y devuelve un array vacío como alternativa.
function getStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.warn(`No se pudo leer ${key}:`, error);
    return [];
  }
}

function setupMenu() {
  const button = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("[data-menu]");
  if (!button || !menu) return;

  // El evento click alterna la clase visual y aria-expanded; ambos estados
  // deben coincidir para que el menú sea comprensible con lector de pantalla.
  button.addEventListener("click", () => {
    const willOpen = button.getAttribute("aria-expanded") === "false";
    button.setAttribute("aria-expanded", String(willOpen));
    button.querySelector(".sr-only").textContent = willOpen ? "Cerrar menú" : "Abrir menú";
    menu.classList.toggle("is-open", willOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      button.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    }
  });
}

// Aplica el tema y actualiza tanto el texto como aria-pressed. Recibe el
// nombre del tema y no devuelve datos porque su resultado es visual.
function applyTheme(theme) {
  const button = document.querySelector("[data-theme-button]");
  document.documentElement.dataset.theme = theme;
  if (!button) return;
  const isDark = theme === "dark";
  button.setAttribute("aria-pressed", String(isDark));
  button.querySelector(".theme-label").textContent = isDark ? "Modo día" : "Modo noche";
}

function setupTheme() {
  const button = document.querySelector("[data-theme-button]");
  const savedTheme = localStorage.getItem("apex-theme");
  const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);
  if (!button) return;

  button.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("apex-theme", nextTheme);
  });
}

// Crea el resumen de los tres primeros pilotos con createElement. Este
// enfoque cumple el requisito de generar contenido desde datos reales.
function renderPodium() {
  const container = document.querySelector("#podium-preview");
  if (!container) return;
  container.replaceChildren();

  drivers.slice(0, 3).forEach((driver) => {
    const card = document.createElement("article");
    card.className = "podium-card reveal";
    card.style.setProperty("--team-color", getTeamColor(driver.team));

    const stripe = document.createElement("span");
    stripe.className = "team-stripe";
    stripe.setAttribute("aria-hidden", "true");

    const position = document.createElement("span");
    position.className = "podium-position";
    position.textContent = String(driver.rank).padStart(2, "0");

    const name = document.createElement("div");
    name.className = "podium-name";
    const nameStrong = document.createElement("strong");
    nameStrong.textContent = driver.name;
    const team = document.createElement("span");
    team.textContent = driver.team;
    name.append(nameStrong, team);

    const points = document.createElement("div");
    points.className = "podium-points";
    const pointsStrong = document.createElement("strong");
    pointsStrong.textContent = driver.points;
    const pointsLabel = document.createElement("span");
    pointsLabel.textContent = "puntos";
    points.append(pointsStrong, pointsLabel);

    card.append(stripe, position, name, points);
    container.append(card);
  });
}

// Filtra por texto y categoría a la vez. Devuelve un nuevo array y no
// modifica news, por lo que siempre podemos recuperar todos los artículos.
function filterNews(searchTerm, category) {
  const normalizedTerm = searchTerm.trim().toLocaleLowerCase("es");
  return news.filter((article) => {
    const matchesCategory = category === "Todas" || article.category === category;
    const searchableText = `${article.title} ${article.excerpt} ${article.category}`.toLocaleLowerCase("es");
    return matchesCategory && searchableText.includes(normalizedTerm);
  });
}

function toggleFavorite(id, button) {
  const favorites = getStoredArray("apex-favorites");
  const alreadySaved = favorites.includes(id);
  const updatedFavorites = alreadySaved ? favorites.filter((favoriteId) => favoriteId !== id) : [...favorites, id];
  localStorage.setItem("apex-favorites", JSON.stringify(updatedFavorites));
  button.setAttribute("aria-pressed", String(!alreadySaved));
  button.textContent = alreadySaved ? "♡" : "♥";
  button.setAttribute("aria-label", alreadySaved ? "Guardar en favoritos" : "Quitar de favoritos");
}

// Genera una tarjeta completa por artículo. textContent se utiliza en vez
// de innerHTML para que los datos nunca se interpreten como código HTML.
function createNewsCard(article, favorites) {
  const card = document.createElement("article");
  card.className = `story-card reveal${article.featured ? " featured" : ""}`;

  const imageWrapper = document.createElement("div");
  imageWrapper.className = "story-image";
  const image = document.createElement("img");
  image.src = article.image;
  image.alt = article.alt;
  image.width = 900;
  image.height = 675;
  image.loading = "lazy";

  const favoriteButton = document.createElement("button");
  const isFavorite = favorites.includes(article.id);
  favoriteButton.className = "favorite-button";
  favoriteButton.type = "button";
  favoriteButton.textContent = isFavorite ? "♥" : "♡";
  favoriteButton.setAttribute("aria-pressed", String(isFavorite));
  favoriteButton.setAttribute("aria-label", isFavorite ? "Quitar de favoritos" : "Guardar en favoritos");
  favoriteButton.addEventListener("click", () => toggleFavorite(article.id, favoriteButton));
  imageWrapper.append(image, favoriteButton);

  const meta = document.createElement("div");
  meta.className = "story-meta";
  const category = document.createElement("span");
  category.textContent = article.category;
  const details = document.createElement("span");
  details.textContent = `${article.date} · ${article.readTime}`;
  meta.append(category, details);

  const title = document.createElement("h3");
  title.textContent = article.title;
  const excerpt = document.createElement("p");
  excerpt.textContent = article.excerpt;
  card.append(imageWrapper, meta, title, excerpt);
  return card;
}

function renderNews() {
  const grid = document.querySelector("#news-grid");
  const search = document.querySelector("#news-search");
  const message = document.querySelector("#news-message");
  if (!grid || !search || !message) return;

  const filteredNews = filterNews(search.value, activeNewsCategory);
  const favorites = getStoredArray("apex-favorites");
  grid.replaceChildren();
  message.textContent = `${filteredNews.length} ${filteredNews.length === 1 ? "historia encontrada" : "historias encontradas"}`;

  if (filteredNews.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No hay historias que coincidan. Prueba con otra búsqueda.";
    grid.append(empty);
    return;
  }

  filteredNews.forEach((article) => grid.append(createNewsCard(article, favorites)));
  observeNewReveals();
}

function setupNewsFilters() {
  const search = document.querySelector("#news-search");
  const filters = document.querySelector("#news-filters");
  if (!search || !filters) return;

  // input responde en cada cambio del buscador; click se delega al
  // contenedor para no registrar un listener distinto en cada botón.
  search.addEventListener("input", renderNews);
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeNewsCategory = button.dataset.category;
    filters.querySelectorAll("button").forEach((item) => item.classList.toggle("is-active", item === button));
    renderNews();
  });
}

function createStandingRow(item, type) {
  const card = document.createElement("article");
  card.className = "standing-row";
  const teamName = type === "drivers" ? item.team : item.name;
  card.style.setProperty("--team-color", getTeamColor(teamName));

  // Se usa un button real porque toda la tarjeta se puede pulsar. Además de
  // permitir el giro con teclado, aria-expanded comunica si el secreto está abierto.
  const toggle = document.createElement("button");
  toggle.className = "standing-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", `Revelar identidad de la posición ${item.rank}`);

  const inner = document.createElement("span");
  inner.className = "standing-inner";

  // Crea las dos caras con la misma cuadrícula para que nada cambie de lugar
  // durante el giro: delante hay una identidad oculta y detrás el dato real.
  function createFace(isSecret) {
    const face = document.createElement("span");
    face.className = `standing-face ${isSecret ? "standing-secret" : "standing-revealed"}`;

    const color = document.createElement("span");
    color.className = "standing-color";
    color.setAttribute("aria-hidden", "true");
    const rank = document.createElement("span");
    rank.className = "standing-rank";
    rank.textContent = String(item.rank).padStart(2, "0");
    const person = document.createElement("span");
    person.className = "standing-person";
    const name = document.createElement("strong");
    name.textContent = isSecret ? "IDENTIDAD CLASIFICADA" : item.name;
    const detail = document.createElement("span");
    detail.textContent = isSecret ? "Pulsa para revelar" : (type === "drivers" ? `${item.code} · ${item.country}` : item.country);
    person.append(name, detail);
    const team = document.createElement("span");
    team.className = "standing-team";
    team.textContent = isSecret ? "ACCESO RESTRINGIDO" : (type === "drivers" ? item.team : "Constructor");
    const points = document.createElement("span");
    points.className = "standing-points";
    points.textContent = isSecret ? "•••" : item.points;
    const pointsLabel = document.createElement("small");
    pointsLabel.textContent = isSecret ? "SECRET" : "PTS";
    points.append(pointsLabel);
    const marker = document.createElement("span");
    marker.className = "secret-marker";
    marker.textContent = isSecret ? "+" : "×";
    marker.setAttribute("aria-hidden", "true");
    face.append(color, rank, person, team, points, marker);
    return face;
  }

  inner.append(createFace(true), createFace(false));
  toggle.append(inner);
  toggle.addEventListener("click", () => {
    const willReveal = toggle.getAttribute("aria-expanded") === "false";
    toggle.setAttribute("aria-expanded", String(willReveal));
    toggle.setAttribute("aria-label", `${willReveal ? "Ocultar" : "Revelar"} identidad de la posición ${item.rank}`);
    card.classList.toggle("is-revealed", willReveal);
  });
  card.append(toggle);
  return card;
}

function renderStandings() {
  const body = document.querySelector("#standings-body");
  const search = document.querySelector("#standings-search");
  const count = document.querySelector("#standings-count");
  if (!body || !search || !count) return;

  const source = activeStanding === "drivers" ? drivers : teams;
  const term = search.value.trim().toLocaleLowerCase("es");
  const filtered = source.filter((item) => `${item.name} ${item.team || ""} ${item.country}`.toLocaleLowerCase("es").includes(term));
  body.replaceChildren();
  filtered.forEach((item) => body.append(createStandingRow(item, activeStanding)));
  count.textContent = `${filtered.length} resultados · datos tras Las Vegas`;
}

function setupStandings() {
  const tabs = document.querySelectorAll("[data-standing]");
  const search = document.querySelector("#standings-search");
  const panel = document.querySelector("#standings-panel");
  if (!tabs.length || !search || !panel) return;

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    activeStanding = tab.dataset.standing;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    panel.setAttribute("aria-labelledby", tab.id);
    search.placeholder = activeStanding === "drivers" ? "Buscar piloto o equipo..." : "Buscar constructor...";
    search.value = "";
    renderStandings();
    renderPointsBars();
  }));
  search.addEventListener("input", renderStandings);
  renderStandings();
}

function renderPointsBars() {
  const container = document.querySelector("#points-bars");
  if (!container) return;
  const source = activeStanding === "drivers" ? drivers.slice(0, 5) : teams.slice(0, 5);
  const maximum = Math.max(...source.map((item) => item.points));
  container.replaceChildren();
  source.forEach((item) => {
    const teamName = activeStanding === "drivers" ? item.team : item.name;
    const wrapper = document.createElement("div");
    wrapper.className = "bar-item";
    wrapper.style.setProperty("--team-color", getTeamColor(teamName));
    wrapper.style.setProperty("--bar-width", `${maximum === 0 ? 0 : (item.points / maximum) * 100}%`);
    const name = document.createElement("span");
    name.textContent = item.name;
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    track.append(fill);
    const value = document.createElement("span");
    value.className = "bar-value";
    value.textContent = item.points;
    wrapper.append(name, track, value);
    container.append(wrapper);
  });
}

// Recibe el input y el mensaje. Además de escribir el error, actualiza
// aria-invalid para que la validación no dependa únicamente del color.
function showFieldError(input, errorElement, message) {
  input.setAttribute("aria-invalid", String(Boolean(message)));
  errorElement.textContent = message;
}

// Devuelve true solo cuando todos los campos son válidos. El submit usa
// este valor para decidir si muestra el éxito o mantiene el formulario.
function validateForm(form) {
  const name = form.elements.name;
  const email = form.elements.email;
  const privacy = form.elements.privacy;
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const privacyError = document.querySelector("#privacy-error");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const nameMessage = name.value.trim().length < 2 ? "Escribe al menos 2 caracteres." : "";
  const emailMessage = !emailPattern.test(email.value.trim()) ? "Introduce un correo válido, por ejemplo nombre@email.com." : "";
  const privacyMessage = !privacy.checked ? "Debes aceptar la política para continuar." : "";
  showFieldError(name, nameError, nameMessage);
  showFieldError(email, emailError, emailMessage);
  showFieldError(privacy, privacyError, privacyMessage);
  return !nameMessage && !emailMessage && !privacyMessage;
}

function setupForm() {
  const form = document.querySelector("#newsletter-form");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.className = "form-status";
    if (!validateForm(form)) {
      status.textContent = "Revisa los campos marcados antes de continuar.";
      form.querySelector("[aria-invalid='true']")?.focus();
      return;
    }
    status.textContent = `¡Bienvenido a boxes, ${form.elements.name.value.trim()}! La suscripción de demostración se ha validado.`;
    status.classList.add("success");
    form.reset();
    form.querySelectorAll("[aria-invalid]").forEach((field) => field.setAttribute("aria-invalid", "false"));
  });

  form.addEventListener("input", (event) => {
    if (event.target.matches("input") && event.target.getAttribute("aria-invalid") === "true") validateForm(form);
  });
}

let revealObserver;
function setupRevealObserver() {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    return;
  }
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  observeNewReveals();
}

function observeNewReveals() {
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("is-visible");
  });
}

function setCurrentYear() {
  document.querySelectorAll("[data-year]").forEach((element) => { element.textContent = new Date().getFullYear(); });
}

// La inicialización se realiza al final para que la secuencia sea fácil de
// explicar: primero datos y funciones, después selección de elementos y eventos.
setupMenu();
setupTheme();
renderPodium();
setupNewsFilters();
renderNews();
setupStandings();
renderPointsBars();
setupForm();
setCurrentYear();
setupRevealObserver();
