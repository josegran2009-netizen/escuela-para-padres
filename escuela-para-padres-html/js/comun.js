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

// Animación al bajar: todo lo que tenga data-aparecer se muestra cuando entra en pantalla.
// Las páginas que dibujan contenido con JavaScript la llaman otra vez después de dibujar.
let observadorAparicion = null;

function activarAparicion() {
  const elementos = document.querySelectorAll("[data-aparecer]:not(.aparecio)");

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("aparecio"));
    return;
  }

  if (!observadorAparicion) {
    observadorAparicion = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("aparecio");
            observadorAparicion.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
  }
  elementos.forEach((el) => observadorAparicion.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuLateral();
  configurarMenuPortada();
  activarAparicion();
  document.querySelectorAll("[data-anio]").forEach((el) => (el.textContent = new Date().getFullYear()));
});
