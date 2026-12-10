// Configuración general del sitio.

// Porcentaje mínimo para aprobar un examen (0.8 = 80%).
const PORCENTAJE_APROBACION = 0.8;
const PORCENTAJE_APROBACION_TEXTO = "80%";

// Google Form donde la escuela registra la constancia. Pega aquí el enlace
// del formulario (el que termina en /viewform). Mientras esté vacío, el botón no aparece.
const GOOGLE_FORM_URL = "";

// Identificador de cada campo del Google Form (en el enlace prellenado aparecen como "entry.XXXXX").
// Si los llenas, el formulario se abre con los datos ya escritos.
const CAMPOS_FORMULARIO = {
  nombrePadre: "",
  nombreHijo: "",
  plantel: "",
  semestre: "",
  modulo: "",
};

function construirUrlFormulario(datos, numeroModulo, titulo) {
  if (!GOOGLE_FORM_URL) return "";
  const valores = {
    nombrePadre: datos.nombrePadre,
    nombreHijo: datos.nombreHijo,
    plantel: datos.plantel,
    semestre: datos.semestre,
    modulo: `Módulo ${numeroModulo}: ${titulo}`,
  };
  const params = new URLSearchParams();
  for (const [campo, entry] of Object.entries(CAMPOS_FORMULARIO)) {
    if (entry) params.set(entry, valores[campo]);
  }
  const query = params.toString();
  if (!query) return GOOGLE_FORM_URL;
  const separador = GOOGLE_FORM_URL.includes("?") ? "&" : "?";
  return `${GOOGLE_FORM_URL}${separador}usp=pp_url&${query}`;
}
