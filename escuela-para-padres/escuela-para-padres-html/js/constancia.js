// Página de la constancia: pide los datos y genera el certificado para imprimir o guardar en PDF.

const CAMPOS_CONSTANCIA = [
  { nombre: "nombrePadre", etiqueta: "Tu nombre completo (padre, madre o tutor)", ejemplo: "Ej. María Pérez López" },
  { nombre: "nombreHijo", etiqueta: "Nombre completo de tu hijo o hija", ejemplo: "Ej. Juan Pérez Ruiz" },
  { nombre: "plantel", etiqueta: "Nombre del plantel", ejemplo: "Ej. Bachillerato 25" },
  { nombre: "semestre", etiqueta: "Semestre que cursa tu hijo o hija", ejemplo: "Ej. Tercero" },
];

const AZUL = "#15297F";
const DORADO = "#E9BD25";

function formatearFecha(iso) {
  return new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
}

function folioDe(numero, iso) {
  const f = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `EDU-M${numero}-${f.getFullYear()}${pad(f.getMonth() + 1)}${pad(f.getDate())}`;
}

// Curvas azul y dorado, como en el diseño de referencia.
function adornos() {
  return `
    <svg viewBox="0 0 1000 707" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <path d="M0 0 H250 C160 40 70 120 0 230 Z" fill="${AZUL}" />
      <path d="M0 150 C30 185 40 235 0 292 Z" fill="${DORADO}" />
      <path d="M880 0 H975 V228 L928 188 L880 232 Z" fill="${DORADO}" />
      <path d="M940 0 H1000 V470 C930 560 860 650 800 707 H740 C830 540 900 260 940 0 Z" fill="${AZUL}" />
      <path d="M1000 470 V540 C920 600 800 660 680 707 H620 C740 620 880 560 1000 470 Z" fill="${DORADO}" />
    </svg>`;
}

function certificado(modulo, datos, aprobadoEn, porcentaje) {
  const e = escaparHtml;
  return `
    <div id="constancia-impresion"
      class="relative mx-auto aspect-[1.414] w-full overflow-hidden rounded-[2.5%] bg-white text-center shadow-lg ring-1 ring-border [container-type:inline-size]">
      ${adornos()}

      <img src="logo/ucol.svg" alt="Universidad de Colima"
        class="absolute left-[71%] top-[27%] w-[12%] rounded-full bg-white object-contain p-[1cqw] shadow-sm" />

      <div class="absolute inset-0 flex flex-col items-center justify-center px-[14%] py-[3%]">
        <h1 class="text-[8cqw] font-black leading-none tracking-tight text-black" style="font-family: 'Nunito', sans-serif">CERTIFICADO</h1>
        <p class="mt-[0.8cqw] text-[3.6cqw] font-bold tracking-[0.06em] text-black">DE RECONOCIMIENTO</p>

        <p class="mt-[3cqw] text-[2.1cqw] font-medium tracking-[0.25em] text-black">OTORGADO A:</p>
        <p class="mt-[0.5cqw] leading-tight text-black" style="font-family: 'Great Vibes', cursive; font-size: 6.2cqw">${e(datos.nombrePadre)}</p>
        <div class="mt-[0.5cqw] h-[0.25cqw] w-[50%] bg-black"></div>

        <p class="mt-[2.6cqw] w-[70%] text-[2.1cqw] leading-snug text-black">
          Por haber completado satisfactoriamente el Módulo ${modulo.numero}, “${e(modulo.titulo)}”, de la Escuela para Padres,
          Madres y Tutores, como madre, padre o tutor de <span class="font-bold">${e(datos.nombreHijo)}</span>, estudiante del
          plantel <span class="font-bold">${e(datos.plantel)}</span>, cursando el semestre <span class="font-bold">${e(datos.semestre)}</span>.
        </p>

        <p class="mt-[3cqw] text-[1.5cqw] text-gray-600">
          Fecha de emisión: ${formatearFecha(aprobadoEn)} · Calificación: ${porcentaje}% · Folio: ${folioDe(modulo.numero, aprobadoEn)}
        </p>
        <p class="mt-[0.6cqw] text-[1.5cqw] font-semibold text-gray-600">EdUFamiliasUdC · Bachillerato 25 · Universidad de Colima</p>
      </div>
    </div>`;
}

function iniciarConstancia() {
  const modulo = buscarModulo(numeroDeLaUrl());
  if (!modulo) {
    window.location.replace("panel.html");
    return;
  }
  if (!moduloAprobado(modulo.numero)) {
    window.location.replace(`modulo.html?n=${modulo.numero}`);
    return;
  }

  ponerTitulo(`Constancia · Módulo ${modulo.numero}`);
  const contenido = document.getElementById("contenido");
  const dato = datosModulo(modulo.numero);
  let datos = obtenerDatosConstancia();

  const listo = () => CAMPOS_CONSTANCIA.every((c) => String(datos[c.nombre] ?? "").trim());

  function mostrarFormulario() {
    contenido.innerHTML = `
      <div class="mx-auto max-w-3xl">
        <a href="panel.html" class="text-sm font-medium text-accent hover:underline">← Volver a mis módulos</a>

        <form id="formulario" class="card mt-6">
          <h1 class="font-display text-2xl font-semibold text-ink">🎉 ¡Felicidades, acabaste el módulo ${modulo.numero}!</h1>
          <p class="mt-2 text-sm text-ink-muted">Llena estos datos para generar tu constancia. Aparecerán en el documento.</p>

          <div class="mt-6 space-y-4">
            ${CAMPOS_CONSTANCIA.map(
              (c) => `
              <label class="block">
                <span class="text-sm font-medium text-ink">${c.etiqueta}</span>
                <input name="${c.nombre}" value="${escaparHtml(datos[c.nombre] ?? "")}" placeholder="${c.ejemplo}" required class="input-field mt-1.5" />
              </label>`
            ).join("")}
          </div>

          <button id="boton-generar" type="submit" ${listo() ? "" : "disabled"} class="btn-primary mt-8 w-full">Generar mi constancia</button>
        </form>
      </div>`;

    const formulario = document.getElementById("formulario");
    formulario.addEventListener("input", (e) => {
      datos = { ...datos, [e.target.name]: e.target.value };
      document.getElementById("boton-generar").disabled = !listo();
    });
    formulario.addEventListener("submit", (e) => {
      e.preventDefault();
      guardarDatosConstancia(datos);
      mostrarConstancia();
      window.scrollTo(0, 0);
    });
  }

  function mostrarConstancia() {
    const urlFormulario = construirUrlFormulario(datos, modulo.numero, modulo.titulo);
    contenido.innerHTML = `
      <div class="mx-auto max-w-3xl">
        <a href="panel.html" class="text-sm font-medium text-accent hover:underline">← Volver a mis módulos</a>

        <div class="mt-6">
          <div class="mb-5 flex flex-col gap-3 sm:flex-row sm:justify-between print:hidden">
            <button id="boton-editar" class="btn-secondary px-5 py-2.5 text-sm">Editar datos</button>
            <button id="boton-imprimir" class="btn-primary px-5 py-2.5 text-sm">Imprimir o guardar en PDF</button>
          </div>

          ${certificado(modulo, datos, dato.fechaAprobacion, dato.mejorPorcentaje)}

          ${
            urlFormulario
              ? `<a href="${escaparHtml(urlFormulario)}" target="_blank" rel="noopener noreferrer" class="btn-secondary mt-6 w-full print:hidden">
                  Registrar en el formulario de la escuela
                </a>`
              : ""
          }
        </div>
      </div>`;

    document.getElementById("boton-editar").addEventListener("click", mostrarFormulario);
    document.getElementById("boton-imprimir").addEventListener("click", () => window.print());
  }

  mostrarFormulario();
}

document.addEventListener("DOMContentLoaded", iniciarConstancia);
