// Progreso guardado en el navegador de cada persona (sin base de datos).
const CLAVE_PROGRESO = "edufamilias-progreso";
const CLAVE_DATOS = "edufamilias-datos-constancia";

function leerAlmacen(clave, valorPorDefecto) {
  try {
    const crudo = window.localStorage.getItem(clave);
    return crudo ? JSON.parse(crudo) : valorPorDefecto;
  } catch {
    return valorPorDefecto;
  }
}

function escribirAlmacen(clave, valor) {
  try {
    window.localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Si el navegador bloquea el almacenamiento, el sitio sigue funcionando.
  }
}

function leerProgreso() {
  return leerAlmacen(CLAVE_PROGRESO, {});
}

function datosModulo(numero) {
  return leerProgreso()[numero] ?? null;
}

function seccionesCompletadas(numero) {
  return leerProgreso()[numero]?.secciones ?? [];
}

function completarSeccion(numero, orden) {
  const progreso = leerProgreso();
  const actual = progreso[numero] ?? { secciones: [], aprobado: false };
  if (!actual.secciones.includes(orden)) actual.secciones.push(orden);
  progreso[numero] = actual;
  escribirAlmacen(CLAVE_PROGRESO, progreso);
}

function moduloAprobado(numero) {
  return Boolean(leerProgreso()[numero]?.aprobado);
}

function registrarExamen(numero, porcentaje, aprobado) {
  const progreso = leerProgreso();
  const actual = progreso[numero] ?? { secciones: [], aprobado: false };
  actual.mejorPorcentaje = Math.max(actual.mejorPorcentaje ?? 0, porcentaje);
  actual.intentos = (actual.intentos ?? 0) + 1;
  if (aprobado && !actual.aprobado) {
    actual.aprobado = true;
    actual.fechaAprobacion = new Date().toISOString();
  }
  progreso[numero] = actual;
  escribirAlmacen(CLAVE_PROGRESO, progreso);
}

function obtenerDatosConstancia() {
  return leerAlmacen(CLAVE_DATOS, { nombrePadre: "", nombreHijo: "", plantel: "", semestre: "" });
}

function guardarDatosConstancia(datos) {
  escribirAlmacen(CLAVE_DATOS, datos);
}
