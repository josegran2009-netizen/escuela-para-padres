// Página "Mis módulos": progreso general y tarjetas de los 4 módulos.

const INSIGNIAS = {
  APROBADO: { texto: "Completado", clase: "bg-success text-bg" },
  DISPONIBLE: { texto: "En progreso", clase: "bg-warm text-bg" },
};

function progresoCircular(porcentaje, tamano) {
  const grosor = 7;
  const radio = (tamano - grosor) / 2;
  const circunferencia = 2 * Math.PI * radio;
  const desfase = circunferencia - (porcentaje / 100) * circunferencia;
  return `
    <div class="relative" style="width: ${tamano}px; height: ${tamano}px">
      <svg width="${tamano}" height="${tamano}" class="-rotate-90">
        <circle cx="${tamano / 2}" cy="${tamano / 2}" r="${radio}" fill="none" stroke="#E4E7EC" stroke-width="${grosor}" />
        <circle cx="${tamano / 2}" cy="${tamano / 2}" r="${radio}" fill="none" stroke="#99A759" stroke-width="${grosor}"
          stroke-linecap="round" stroke-dasharray="${circunferencia}" stroke-dashoffset="${desfase}" class="transition-all duration-500" />
      </svg>
      <span class="absolute inset-0 flex items-center justify-center font-display text-base font-semibold text-ink">${porcentaje}%</span>
    </div>`;
}

function tarjetaEstadistica({ etiqueta, valor, detalle = "", detalleClase = "", icono = "", iconoBg = "", retraso = 0 }) {
  return `
    <div data-aparecer style="--retraso: ${retraso}ms" class="card flex flex-col justify-between gap-3 !p-4 sm:!p-5">
      <div class="flex items-start justify-between gap-2">
        <p class="text-xs font-medium text-ink-muted sm:text-sm">${etiqueta}</p>
        ${icono ? `<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconoBg}">${icono}</span>` : ""}
      </div>
      <div>
        <div class="font-display text-xl font-semibold text-ink sm:text-2xl">${valor}</div>
        ${detalle ? `<p class="mt-1 text-xs font-medium ${detalleClase}">${detalle}</p>` : ""}
      </div>
    </div>`;
}

function tarjetaModulo(m, i) {
  const insignia = INSIGNIAS[m.estadoVisual];
  const porcentaje = m.estadoVisual === "APROBADO" ? 100 : m.porcentajeSecciones;

  let textoBoton = porcentaje > 0 ? "Continuar módulo" : "Comenzar módulo";
  if (m.estadoVisual === "APROBADO") textoBoton = "Repasar módulo";

  return `
    <div data-tarjeta-modulo data-aparecer style="--retraso: ${(i % 2) * 150}ms" class="card relative overflow-hidden !p-0 shadow-sm">
      <div class="relative">
        <img src="modulos/modulo${m.numero}.jpg" alt="${escaparHtml(m.titulo)}" class="h-48 w-full object-cover" loading="lazy" />
        <span class="absolute left-3 top-3 rounded-md border border-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${insignia.clase}">
          ${insignia.texto}
        </span>
      </div>

      <div class="p-5">
        <div class="flex items-center gap-2">
          <span class="flex h-7 w-7 items-center justify-center rounded-full bg-udc text-xs font-bold text-white">${m.numero}</span>
          <h3 class="font-display text-base font-semibold text-ink">${escaparHtml(m.titulo)}</h3>
        </div>
        <p class="mt-2 line-clamp-2 text-sm text-ink-muted">${escaparHtml(m.descripcion)}</p>

        <div class="mt-4">
          <div class="flex items-center justify-between text-xs text-ink-muted">
            <span>${m.totalSecciones} secciones</span>
            <span class="font-medium text-ink">${porcentaje}%</span>
          </div>
          <div class="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-border">
            <div class="h-full rounded-full ${m.estadoVisual === "APROBADO" ? "bg-success" : "bg-accent"}" style="width: ${porcentaje}%"></div>
          </div>
        </div>

        <div class="mt-4 flex items-center justify-between">
          ${typeof m.calificacion === "number" ? `<span class="text-sm font-semibold text-success">Calificación: ${m.calificacion}%</span>` : "<span></span>"}
          <a href="modulo.html?n=${m.numero}" class="rounded-lg border border-accent/40 bg-primary-50 px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-bg">
            ${textoBoton}
          </a>
        </div>
      </div>
    </div>`;
}

function mostrarPanel() {
  const modulos = MODULOS.map((m) => {
    const dato = datosModulo(m.numero);
    const hechas = seccionesCompletadas(m.numero).length;
    const aprobado = Boolean(dato?.aprobado);
    return {
      numero: m.numero,
      titulo: m.titulo,
      descripcion: m.descripcion,
      totalSecciones: m.secciones.length,
      porcentajeSecciones: Math.round((hechas / m.secciones.length) * 100),
      aprobado,
      estadoVisual: aprobado ? "APROBADO" : "DISPONIBLE",
      calificacion: dato?.mejorPorcentaje ?? null,
    };
  });

  const aprobados = modulos.filter((m) => m.aprobado).length;
  const progresoGeneral = Math.round((aprobados / modulos.length) * 100);
  const moduloActual = modulos.find((m) => !m.aprobado);
  const calificaciones = modulos.map((m) => m.calificacion).filter((c) => typeof c === "number");
  const promedio = calificaciones.length ? Math.round(calificaciones.reduce((a, b) => a + b, 0) / calificaciones.length) : null;

  const iconoPalomita = `<svg viewBox="0 0 24 24" class="h-5 w-5 text-success" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>`;
  const iconoReloj = `<svg viewBox="0 0 24 24" class="h-5 w-5 text-warm" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2" /><circle cx="12" cy="12" r="9" /></svg>`;
  const iconoEstrella = `<svg viewBox="0 0 24 24" class="h-5 w-5 text-accent" fill="currentColor"><path d="M12 2 9.5 8.5 3 9.3l5 4.4L6.5 20 12 16.5 17.5 20 16 13.7l5-4.4-6.5-.8L12 2Z" /></svg>`;

  document.getElementById("contenido").innerHTML = `
    <div data-aparecer class="relative overflow-hidden rounded-card border border-border">
      <img src="dashboard/banner.jpg" alt="" class="absolute inset-0 h-full w-full object-cover object-[50%_60%]" />
      <div class="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/30"></div>
      <div class="relative p-6 sm:p-8 md:py-10">
        <p class="text-sm font-medium text-white/90">¡Bienvenido! 👋</p>
        <h2 class="mt-1 font-display text-3xl font-semibold text-white drop-shadow">Bienvenido a EdUFamiliasUdC</h2>
        <p class="mt-2 max-w-md text-white/90">Un espacio para aprender, crecer y fortalecer a nuestras familias.</p>
      </div>
    </div>

    <div class="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      ${tarjetaEstadistica({ etiqueta: "Tu progreso general", valor: progresoCircular(progresoGeneral, 72), retraso: 0 })}
      ${tarjetaEstadistica({ etiqueta: "Módulos completados", valor: `${aprobados} de ${modulos.length}`, icono: iconoPalomita, iconoBg: "bg-success-bg", retraso: 100 })}
      ${tarjetaEstadistica({
        etiqueta: "Módulo actual",
        valor: moduloActual ? `Módulo ${moduloActual.numero}` : "—",
        detalle: moduloActual ? "En progreso" : "¡Terminaste todos!",
        detalleClase: "text-warm",
        icono: iconoReloj,
        iconoBg: "bg-warm-bg",
        retraso: 200,
      })}
      ${tarjetaEstadistica({
        etiqueta: "Promedio general",
        valor: promedio != null ? `${promedio}%` : "—",
        detalle: promedio != null ? (promedio >= 80 ? "Excelente" : "En progreso") : "",
        detalleClase: "text-accent",
        icono: iconoEstrella,
        iconoBg: "bg-primary-50",
        retraso: 300,
      })}
    </div>

    <div data-aparecer class="mt-12 text-center">
      <h2 id="modulos" class="font-display text-2xl font-semibold text-ink">Mis módulos</h2>
      <p class="mt-1 text-sm text-ink-muted">Sigue el camino: completa cada módulo para avanzar al siguiente.</p>
    </div>
    <div id="camino" class="relative mx-auto mt-8 max-w-5xl pb-4">
      <svg id="camino-svg" class="pointer-events-none absolute left-0 top-0 overflow-visible" aria-hidden="true"></svg>
      <div id="camino-tarjetas" class="relative grid gap-16 sm:grid-cols-2 sm:gap-x-20 sm:gap-y-24">
        ${modulos.map(tarjetaModulo).join("")}
      </div>
    </div>`;

  dibujarCamino(modulos);
  new ResizeObserver(() => dibujarCamino(modulos)).observe(document.getElementById("camino-tarjetas"));
  activarAparicion();
}

// Dibuja el caminito que une las tarjetas en orden (1 → 2 → 3 → 4).
// El tramo que sale de un módulo aprobado se pinta del verde de la UdC.
function dibujarCamino(modulos) {
  const contenedor = document.getElementById("camino-tarjetas");
  const svg = document.getElementById("camino-svg");
  if (!contenedor || !svg) return;

  const tarjetas = [...contenedor.querySelectorAll("[data-tarjeta-modulo]")];
  const puntos = tarjetas.map((t) => ({
    x: t.offsetLeft + t.offsetWidth / 2,
    y: t.offsetTop + t.offsetHeight / 2,
    arriba: t.offsetTop,
    abajo: t.offsetTop + t.offsetHeight,
  }));

  const ancho = contenedor.offsetWidth;
  const alto = contenedor.offsetHeight;
  svg.setAttribute("width", ancho);
  svg.setAttribute("height", alto);
  svg.setAttribute("viewBox", `0 0 ${ancho} ${alto}`);

  const tramos = [];
  for (let i = 0; i < puntos.length - 1; i++) {
    const a = puntos[i];
    const b = puntos[i + 1];
    let d;
    if (Math.abs(a.y - b.y) < 5 || Math.abs(a.x - b.x) < 5) {
      d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
    } else {
      // Baja desde la tarjeta, cruza por el espacio entre filas y entra a la siguiente.
      const medio = (a.abajo + b.arriba) / 2;
      const radio = Math.min(48, Math.abs(b.x - a.x) / 2, (b.arriba - a.abajo) / 2);
      const dir = b.x < a.x ? -1 : 1;
      d = `M ${a.x} ${a.y} L ${a.x} ${medio - radio} Q ${a.x} ${medio} ${a.x + dir * radio} ${medio}
           L ${b.x - dir * radio} ${medio} Q ${b.x} ${medio} ${b.x} ${medio + radio} L ${b.x} ${b.y}`;
    }
    tramos.push({ d, recorrido: modulos[i].aprobado });
  }

  svg.innerHTML = tramos
    .map(
      (t) => `
      <path d="${t.d}" fill="none" stroke="${t.recorrido ? "#AAB45E" : "#E3E8C6"}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
      <path d="${t.d}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round" />`
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", mostrarPanel);
