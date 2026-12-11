// Página de un módulo: muestra sus secciones una por una.

function tarjetaNoExiste() {
  return `
    <div class="card mx-auto max-w-xl text-center">
      <h2 class="font-display text-xl font-semibold text-ink">Ese módulo no existe</h2>
      <a href="panel.html" class="btn-secondary mt-6 inline-block px-6 py-2.5 text-sm">Volver a mis módulos</a>
    </div>`;
}

function miniPregunta(check, seleccion) {
  if (!check) return "";
  const contestada = seleccion !== null;
  const acerto = seleccion === check.correcta;

  const opciones = check.opciones
    .map((opcion, i) => {
      const elegida = seleccion === i;
      let estilo = "border-border bg-bg hover:border-accent";
      if (contestada && elegida) estilo = acerto ? "border-success bg-success-bg" : "border-danger bg-danger-bg";
      else if (contestada && i === check.correcta) estilo = "border-success bg-success-bg";
      return `
        <button data-mini="${i}" ${contestada ? "disabled" : ""}
          class="w-full rounded-lg border px-4 py-2.5 text-left text-sm text-ink transition-colors ${estilo}">
          ${escaparHtml(opcion)}
        </button>`;
    })
    .join("");

  return `
    <div class="mt-6 rounded-xl border border-accent/30 bg-accent/5 p-5">
      <p class="text-xs font-semibold uppercase tracking-wide text-accent">✏️ Comprueba lo que aprendiste</p>
      <p class="mt-2 font-medium text-ink">${escaparHtml(check.pregunta)}</p>
      <div class="mt-3 space-y-2">${opciones}</div>
      ${
        contestada
          ? `<p class="mt-3 text-sm font-medium ${acerto ? "text-success" : "text-danger"}">${
              acerto ? "¡Correcto! Vas muy bien." : "No es esa, pero no pasa nada — sigue leyendo con calma."
            }</p>`
          : ""
      }
    </div>`;
}

function vistaSeccion(seccion, indice, total) {
  const avance = ((indice + 1) / total) * 100;
  return `
    <div class="card">
      <div class="mb-5">
        <div class="flex items-center justify-between text-xs font-medium text-ink-muted">
          <span>Sección ${indice + 1} de ${total}</span>
          <span>${Math.round(avance)}%</span>
        </div>
        <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-border">
          <div class="h-full rounded-full bg-accent transition-all duration-300" style="width: ${avance}%"></div>
        </div>
      </div>

      <div class="mb-6 flex h-32 items-center justify-center rounded-xl border border-border bg-primary-50">
        <svg viewBox="0 0 48 48" class="h-12 w-12 text-accent">
          <path fill="currentColor" d="M24 4 6 12v8c0 11 7.5 19.4 18 22 10.5-2.6 18-11 18-22v-8L24 4Zm0 5.2 13 5.6v6.6c0 8.7-5.6 15.2-13 17.5-7.4-2.3-13-8.8-13-17.5v-6.6l13-5.6Z" />
        </svg>
      </div>

      <h2 class="font-display text-2xl font-semibold text-ink">${escaparHtml(seccion.titulo)}</h2>
      <p class="mt-4 whitespace-pre-line leading-relaxed text-ink-muted">${escaparHtml(seccion.contenido)}</p>

      ${
        seccion.tip
          ? `<div class="mt-6 rounded-xl border border-primary-50 bg-primary-50 p-5">
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-light">💡 Tip práctico</p>
              <p class="mt-2 text-sm text-ink">${escaparHtml(seccion.tip)}</p>
            </div>`
          : ""
      }

      ${
        seccion.preguntaReflexion
          ? `<div class="mt-6 rounded-xl border border-border bg-bg p-5">
              <p class="text-xs font-semibold uppercase tracking-wide text-ink-muted">🤔 Para reflexionar</p>
              <p class="mt-2 text-sm font-medium text-ink">${escaparHtml(seccion.preguntaReflexion)}</p>
              <textarea placeholder="Escribe aquí si quieres anotar tu reflexión (solo para ti, no se guarda ni se envía)."
                rows="2" class="input-field mt-3 resize-none text-sm"></textarea>
            </div>`
          : ""
      }

      <div id="mini-pregunta">${miniPregunta(seccion.checkRapido, null)}</div>
    </div>`;
}

function iniciarModulo() {
  const contenido = document.getElementById("contenido");
  const modulo = buscarModulo(numeroDeLaUrl());

  if (!modulo) {
    ponerTitulo("Módulo");
    contenido.innerHTML = tarjetaNoExiste();
    return;
  }

  ponerTitulo(`Módulo ${modulo.numero}`);
  const total = modulo.secciones.length;
  const hechas = seccionesCompletadas(modulo.numero);
  const pendiente = modulo.secciones.findIndex((s) => !hechas.includes(s.orden));
  let indice = pendiente === -1 ? 0 : pendiente;

  function mostrar() {
    const seccion = modulo.secciones[indice];
    const esUltima = indice === total - 1;

    contenido.innerHTML = `
      <div class="mx-auto max-w-3xl">
        <a href="panel.html" class="text-sm font-medium text-accent hover:underline">← Volver a mis módulos</a>

        <div data-aparecer>
          <h1 class="mt-4 font-display text-3xl font-semibold text-ink">Módulo ${modulo.numero}: ${escaparHtml(modulo.titulo)}</h1>
          <p class="mt-1 text-ink-muted">${escaparHtml(modulo.descripcion)}</p>
        </div>

        <div data-aparecer style="--retraso: 100ms" class="mt-6">${vistaSeccion(seccion, indice, total)}</div>

        <div data-aparecer class="mt-6 flex items-center justify-between">
          <button id="boton-anterior" ${indice === 0 ? "disabled" : ""} class="btn-secondary px-6 py-2.5 text-sm disabled:opacity-40">
            Anterior
          </button>
          <button id="boton-siguiente" class="btn-primary px-6 py-2.5 text-sm">
            ${esUltima ? "Ir al examen" : "Siguiente"}
          </button>
        </div>
      </div>`;

    document.getElementById("mini-pregunta").addEventListener("click", (e) => {
      const boton = e.target.closest("[data-mini]");
      if (!boton || boton.disabled) return;
      document.getElementById("mini-pregunta").innerHTML = miniPregunta(seccion.checkRapido, Number(boton.dataset.mini));
    });

    activarAparicion();

    document.getElementById("boton-anterior").addEventListener("click", () => {
      indice = Math.max(0, indice - 1);
      mostrar();
      window.scrollTo(0, 0);
    });

    document.getElementById("boton-siguiente").addEventListener("click", () => {
      completarSeccion(modulo.numero, seccion.orden);
      if (esUltima) {
        window.location.href = `examen.html?n=${modulo.numero}`;
      } else {
        indice += 1;
        mostrar();
        window.scrollTo(0, 0);
      }
    });
  }

  mostrar();
}

document.addEventListener("DOMContentLoaded", iniciarModulo);
