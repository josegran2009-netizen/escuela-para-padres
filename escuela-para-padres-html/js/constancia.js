// Página de la constancia: pide el nombre del padre, madre o tutor y genera la constancia para imprimir o guardar en PDF.

const CAMPOS_CONSTANCIA = [
  { nombre: "nombrePadre", etiqueta: "Tu nombre completo (padre, madre o tutor)", ejemplo: "Ej. María Pérez López" },
];

// La escuela es fija: todas las constancias salen a nombre del Bachillerato 25.
const PLANTEL = "Bachillerato 25";
const DIRECTORA = "Mtra. Eréndira Lizbeth Fernández Rivera";

function formatearFecha(iso) {
  return new Date(iso).toLocaleDateString("es-MX", { day: "2-digit", month: "long", year: "numeric" });
}

function mesYAnio(iso) {
  return new Date(iso).toLocaleDateString("es-MX", { month: "long", year: "numeric" });
}

function folioDe(numero, iso) {
  const f = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `EDU-M${numero}-${f.getFullYear()}${pad(f.getMonth() + 1)}${pad(f.getDate())}`;
}

// Constancia con el formato oficial (fondo verde de la UdC, tamaño carta vertical).
// Los estilos están al final de css/estilos.css (clases que empiezan con "cst-").
function certificado(modulo, datos, aprobadoEn, porcentaje) {
  const e = escaparHtml;
  return `
    <div id="constancia-impresion" data-aparecer class="cst-hoja">
      <img src="constancia/fondo.jpg" alt="" class="cst-fondo" />

      <p class="cst-plantel">BACHILLERATO 25</p>

      <p class="cst-nombre">a ${e(datos.nombrePadre)}</p>

      <p class="cst-texto">
        por haber acreditado el Módulo ${modulo.numero} <strong>“${e(modulo.titulo)}”</strong>
        de la Escuela para Padres, Madres y Tutores EdUFamiliasUdC,
        realizado en el ${PLANTEL}, el ${formatearFecha(aprobadoEn)}.
      </p>

      <p class="cst-detalle">Calificación: ${porcentaje}% · Folio: ${folioDe(modulo.numero, aprobadoEn)}</p>

      <div class="cst-cierre">
        <p>Atentamente</p>
        <p class="cst-lema">Estudia • Lucha • Trabaja</p>
        <p>Colima, Colima, México, ${mesYAnio(aprobadoEn)}</p>
      </div>

      <div class="cst-firma">
        <p>${DIRECTORA}</p>
        <p>Directora</p>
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

        <form id="formulario" data-aparecer class="card mt-6">
          <h1 class="font-display text-2xl font-semibold text-ink">🎉 ¡Felicidades, acabaste el módulo ${modulo.numero}!</h1>
          <p class="mt-2 text-sm text-ink-muted">Escribe tu nombre tal como quieres que aparezca en tu constancia.</p>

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

    activarAparicion();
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
      <div class="mx-auto max-w-2xl">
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

    activarAparicion();
    document.getElementById("boton-editar").addEventListener("click", mostrarFormulario);
    document.getElementById("boton-imprimir").addEventListener("click", () => window.print());
  }

  mostrarFormulario();
}

document.addEventListener("DOMContentLoaded", iniciarConstancia);
