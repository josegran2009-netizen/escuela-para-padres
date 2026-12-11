// Página del examen de un módulo.

function tarjetaPregunta(pregunta, indice, total, seleccionada, resultado, animar) {
  // "resultado" solo existe después de enviar el examen: { esCorrecta, respuestaCorrecta }
  const opciones = pregunta.opciones
    .map((opcion, i) => {
      const estaElegida = seleccionada === i;
      let estilo = "border-border bg-bg hover:border-accent";

      if (resultado) {
        if (i === resultado.respuestaCorrecta) estilo = "border-success bg-success-bg";
        else if (estaElegida && !resultado.esCorrecta) estilo = "border-danger bg-danger-bg";
        else estilo = "border-border bg-bg opacity-60";
      } else if (estaElegida) {
        estilo = "border-accent bg-primary-50";
      }

      const marcada = estaElegida || (resultado && i === resultado.respuestaCorrecta);
      return `
        <button type="button" data-pregunta="${indice}" data-opcion="${i}" ${resultado ? "disabled" : ""}
          class="flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm text-ink transition-colors ${estilo}">
          <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold ${
            marcada ? "border-accent bg-accent text-bg" : "border-border text-ink-muted"
          }">${String.fromCharCode(65 + i)}</span>
          ${escaparHtml(opcion)}
        </button>`;
    })
    .join("");

  return `
    <div ${animar ? "data-aparecer" : ""} class="card">
      <p class="text-xs font-medium text-ink-muted">Pregunta ${indice + 1} de ${total}</p>
      <h3 class="mt-2 font-display text-lg font-semibold text-ink">${escaparHtml(pregunta.texto)}</h3>
      <div class="mt-4 space-y-2.5">${opciones}</div>
    </div>`;
}

function tarjetaResultado(resultado, numero) {
  const { correctas, total, porcentaje, aprobado } = resultado;
  return `
    <div data-aparecer class="card text-center">
      <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 ${aprobado ? "border-success text-success" : "border-danger text-danger"}">
        <svg viewBox="0 0 24 24" class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2">
          ${
            aprobado
              ? `<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />`
              : `<path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6 6 18" />`
          }
        </svg>
      </div>

      <p class="mt-4 font-display text-3xl font-semibold text-ink">${correctas}/${total}</p>
      <p class="mt-1 font-display text-xl font-semibold text-ink">${porcentaje}%</p>

      ${
        aprobado
          ? `<p class="mt-4 font-display text-2xl font-semibold text-success">🎉 ¡Felicidades, acabaste el módulo ${numero}!</p>
             <p class="mt-2 text-sm text-ink-muted">Ahora descarga tu constancia como evidencia de que lo terminaste.</p>`
          : `<p class="mt-3 inline-block rounded-md border border-danger bg-danger-bg px-3 py-1 text-sm font-semibold text-danger">❌ Módulo no aprobado</p>
             <p class="mt-4 text-sm text-ink-muted">Se necesita ${PORCENTAJE_APROBACION_TEXTO} o más para aprobar. Puedes volver a intentarlo cuando quieras.</p>`
      }

      <div class="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        ${
          aprobado
            ? `<a href="constancia.html?n=${numero}" class="btn-primary">Obtener mi constancia</a>`
            : `<button id="boton-reintentar" class="btn-primary">Volver a intentar</button>`
        }
        <a href="panel.html" class="btn-secondary">Volver a mis módulos</a>
      </div>
    </div>`;
}

function iniciarExamen() {
  const contenido = document.getElementById("contenido");
  const modulo = buscarModulo(numeroDeLaUrl());

  if (!modulo) {
    ponerTitulo("Examen");
    contenido.innerHTML = `
      <div class="card mx-auto max-w-xl text-center">
        <h2 class="font-display text-xl font-semibold text-ink">Ese módulo no existe</h2>
        <a href="panel.html" class="btn-secondary mt-6 inline-block px-6 py-2.5 text-sm">Volver a mis módulos</a>
      </div>`;
    return;
  }

  ponerTitulo(`Examen · Módulo ${modulo.numero}`);

  if (seccionesCompletadas(modulo.numero).length < modulo.secciones.length) {
    contenido.innerHTML = `
      <div class="card mx-auto max-w-2xl text-center">
        <h2 class="font-display text-xl font-semibold text-ink">Primero termina el módulo</h2>
        <p class="mt-2 text-sm text-ink-muted">Para presentar el examen necesitas leer las ${modulo.secciones.length} secciones.</p>
        <a href="modulo.html?n=${modulo.numero}" class="btn-primary mt-6 inline-block px-6 py-2.5 text-sm">Ir al módulo</a>
      </div>`;
    return;
  }

  const preguntas = modulo.preguntas;
  let respuestas = {};
  let resultado = null;
  let primeraVez = true;

  function mostrar() {
    const animar = primeraVez;
    primeraVez = false;
    const todasContestadas = preguntas.every((_, i) => respuestas[i] !== undefined);

    contenido.innerHTML = `
      <div class="mx-auto max-w-2xl">
        <a href="modulo.html?n=${modulo.numero}" class="text-sm font-medium text-accent hover:underline">← Volver al módulo</a>

        <h1 ${animar ? "data-aparecer" : ""} class="mt-4 font-display text-2xl font-semibold text-ink">Examen: ${escaparHtml(modulo.titulo)}</h1>
        <p class="mt-1 text-sm text-ink-muted">
          ${resultado ? "Revisa tus respuestas a continuación." : `Responde las ${preguntas.length} preguntas. Necesitas ${PORCENTAJE_APROBACION_TEXTO} para aprobar.`}
        </p>

        <div id="preguntas" class="mt-6 space-y-5">
          ${preguntas.map((p, i) => tarjetaPregunta(p, i, preguntas.length, respuestas[i], resultado ? resultado.detalle[i] : null, animar)).join("")}
        </div>

        ${
          resultado
            ? `<div class="mt-6">${tarjetaResultado(resultado, modulo.numero)}</div>`
            : `<button id="boton-enviar" ${todasContestadas ? "" : "disabled"} class="btn-primary mt-6 w-full">
                ${todasContestadas ? "Enviar examen" : "Responde todas las preguntas"}
              </button>`
        }
      </div>`;

    document.getElementById("preguntas").addEventListener("click", (e) => {
      const boton = e.target.closest("[data-opcion]");
      if (!boton || resultado) return;
      respuestas[Number(boton.dataset.pregunta)] = Number(boton.dataset.opcion);
      const scroll = window.scrollY;
      mostrar();
      window.scrollTo(0, scroll);
    });

    activarAparicion();
    document.getElementById("boton-enviar")?.addEventListener("click", enviar);
    document.getElementById("boton-reintentar")?.addEventListener("click", () => {
      respuestas = {};
      resultado = null;
      primeraVez = true;
      mostrar();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function enviar() {
    const detalle = preguntas.map((p, i) => ({
      esCorrecta: respuestas[i] === p.respuestaCorrecta,
      respuestaCorrecta: p.respuestaCorrecta,
    }));
    const correctas = detalle.filter((d) => d.esCorrecta).length;
    const total = preguntas.length;
    const porcentaje = Math.round((correctas / total) * 100);
    const aprobado = porcentaje / 100 >= PORCENTAJE_APROBACION;
    registrarExamen(modulo.numero, porcentaje, aprobado);
    resultado = { correctas, total, porcentaje, aprobado, detalle };
    const scroll = window.scrollY;
    mostrar();
    window.scrollTo(0, scroll);
  }

  mostrar();
}

document.addEventListener("DOMContentLoaded", iniciarExamen);
