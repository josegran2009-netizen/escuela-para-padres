// Funciones que usan todas las páginas.

// Evita que un texto escrito por el usuario se interprete como HTML.
function escaparHtml(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Número de módulo que viene en la dirección: modulo.html?n=2 → 2
function numeroDeLaUrl() {
  return Number(new URLSearchParams(window.location.search).get("n"));
}

function buscarModulo(numero) {
  return MODULOS.find((m) => m.numero === numero) || null;
}

function ponerTitulo(texto) {
  const titulo = document.getElementById("titulo-pagina");
  if (titulo) titulo.textContent = texto;
}

// Menú lateral en celular: abrir y cerrar.
function configurarMenuLateral() {
  const menu = document.getElementById("menu-lateral");
  const fondo = document.getElementById("menu-fondo");
  if (!menu || !fondo) return;

  function abrir() {
    menu.classList.remove("-translate-x-full");
    menu.classList.add("translate-x-0");
    fondo.classList.remove("hidden");
  }
  function cerrar() {
    menu.classList.remove("translate-x-0");
    menu.classList.add("-translate-x-full");
    fondo.classList.add("hidden");
  }

  document.getElementById("boton-abrir-menu")?.addEventListener("click", abrir);
  document.getElementById("boton-cerrar-menu")?.addEventListener("click", cerrar);
  fondo.addEventListener("click", cerrar);
  menu.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", cerrar));
}

// Menú de la portada en celular.
function configurarMenuPortada() {
  const boton = document.getElementById("boton-menu-portada");
  const menu = document.getElementById("menu-portada");
  if (!boton || !menu) return;
  boton.addEventListener("click", () => menu.classList.toggle("hidden"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.add("hidden")));
}

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuLateral();
  configurarMenuPortada();
  document.querySelectorAll("[data-anio]").forEach((el) => (el.textContent = new Date().getFullYear()));
});
