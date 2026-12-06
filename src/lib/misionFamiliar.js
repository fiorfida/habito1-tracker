// ─── Hábito 2 · Misión familiar (con Flor) ─────────────────────────────
// Registro de la revisión dentro del doc de cada revisión:
//   anual/{AAAA}.misionFamiliar  ·  trimestre/{AAAA}-Q2.misionFamiliar
// Docs viejos sin el campo: se leen como no revisada (no se migra nada).

export const misionFamiliarInicial = (mf) => ({
  revisadaConFlor: false, fecha: null, laEstamosViviendo: null, cambios: "", metaFamiliar: "",
  ...(mf || {}),
});

// Obligatoria: check en true y con fecha.
export const revisionFamiliarCompleta = (mf) => mf?.revisadaConFlor === true && !!mf?.fecha;

// La trimestral de mitad de año (la del Q2, a fin de junio) la revisa con Flor.
export const esQ2 = (K) => /-Q2$/.test(K || "");

// Cambios de texto de config/contenido. Si estaba vacía no deja una versión vacía en el historial.
// Devuelve null si no hay nada que guardar.
export function cambiosTextoFamiliar(cfg, nuevo, hoy) {
  const actual = (cfg?.misionFamiliar || "").trim();
  const texto = (nuevo || "").trim();
  if (!texto || texto === actual) return null;
  const historial = cfg?.misionFamiliarHistorial || [];
  return {
    misionFamiliar: texto,
    misionFamiliarDesde: hoy,
    misionFamiliarHistorial: actual ? [...historial, { texto: actual, desde: cfg?.misionFamiliarDesde || null, hasta: hoy }] : historial,
  };
}
