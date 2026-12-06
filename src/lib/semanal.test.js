import { pasoActual, FORMATO, nivelControl, etiquetaControl, resumenNiveles, sierraActiva, programacionPendiente, textoParaClaude } from "./semanal";

test("pasoActual: formato nuevo se respeta; revisiones a medias de 7 pasos se traducen", () => {
  expect(pasoActual(undefined)).toBe(1);
  expect(pasoActual({ formato: FORMATO, paso: 4 })).toBe(4);
  expect(pasoActual({ formato: FORMATO, paso: 9 })).toBe(5);
  expect([1, 2, 3, 4, 5, 6, 7].map(paso => pasoActual({ v: 2, paso }))).toEqual([1, 2, 3, 3, 4, 5, 5]);
});

test("nivelControl: campo nuevo y mapeo al leer del booleano viejo", () => {
  expect(nivelControl({ nivel: "indirecto", control: true })).toBe("indirecto");
  expect(nivelControl({ control: false })).toBe("sin");
  expect(nivelControl({ control: true })).toBe("anterior");
  expect(nivelControl({ control: null })).toBeNull();
  expect(etiquetaControl({ nivel: "directo" })).toBe("Control directo");
  expect(etiquetaControl({ control: false })).toBe("Sin control");
  expect(etiquetaControl({ control: true })).toBe("En mi control (formato anterior)");
  expect(etiquetaControl({})).toBe("Sin clasificar");
});

test("resumenNiveles: solo los niveles presentes", () => {
  const r = resumenNiveles([{ nivel: "directo" }, { nivel: "directo" }, { control: false }, { control: true }, {}]);
  expect(r.total).toBe(5);
  expect(r.texto).toBe("control directo 2 · sin control 1 · en mi control (formato anterior) 1 · sin clasificar 1");
  expect(resumenNiveles(undefined)).toEqual({ total: 0, texto: "" });
});

test("sierraActiva: dimensiones con meta escrita, en orden", () => {
  expect(sierraActiva({ espiritual: " Meditar ", fisica: "Correr 3 veces", mental: "  " }).map(x => [x.v, x.texto]))
    .toEqual([["fisica", "Correr 3 veces"], ["espiritual", "Meditar"]]);
  expect(sierraActiva(undefined)).toEqual([]);
});

test("programacionPendiente: No siempre; sin responder solo con la revisión completa y metas", () => {
  const rev = { formato: FORMATO, estado: "completa" };
  const metas = { "1": ["Entrenar", "", ""] };
  expect(programacionPendiente(rev, { metas, programado: "si" })).toBe(false);
  expect(programacionPendiente({ ...rev, estado: "borrador" }, { metas, programado: "no" })).toBe(true);
  expect(programacionPendiente(rev, { metas })).toBe(true);
  expect(programacionPendiente({ ...rev, estado: "borrador" }, { metas })).toBe(false);
  expect(programacionPendiente(rev, { metas: {} })).toBe(false);
  expect(programacionPendiente(rev, { sierra: { mental: "Leer" } })).toBe(true);
  // Semanas del formato anterior: nunca.
  expect(programacionPendiente({ v: 2, estado: "completa" }, { metas })).toBe(false);
  expect(programacionPendiente(rev, undefined)).toBe(false);
});

test("textoParaClaude: texto plano con todas las secciones", () => {
  const rev = { reflexion: { valores: "Bastante, salvo el miércoles.", libre: "", intencion: "Cenar sin pantallas",
    preocupaciones: [{ texto: "Entrega del informe", nivel: "directo" }, { texto: "Lluvia del sábado", control: false }] } };
  const plan = { metas: { "1": ["Entrenar 3 veces", "", ""], "6": ["Cerrar presupuesto", "Feedback a Mati", ""] },
    sierra: { fisica: "Correr", espiritual: "" }, programado: "no" };
  const t = textoParaClaude("2026-11-29", rev, plan);
  expect(t).toContain("SEMANA DEL 29/11/2026 AL 05/12/2026");
  expect(t).toContain("Metas para la semana del 06/12/2026 al 12/12/2026");
  expect(t).toContain("Bastante, salvo el miércoles.");
  expect(t).toContain("Intención para la semana siguiente: Cenar sin pantallas");
  expect(t).not.toContain("Reflexión libre:");
  expect(t).toContain("- Entrega del informe (Control directo)");
  expect(t).toContain("- Lluvia del sábado (Sin control)");
  expect(t).toContain("1 · Facundo: Entrenar 3 veces");
  expect(t).toContain("Cerrar presupuesto · Feedback a Mati");
  expect(t).toContain("2 · Papá de Francesca: —");
  expect(t).toContain("Física: Correr");
  expect(t).toContain("Espiritual: —");
  expect(t).toMatch(/Google Calendar\? No$/);
  expect(t).not.toMatch(/<[a-z]/); // sin HTML
});

test("textoParaClaude: revisión vacía no rompe", () => {
  const t = textoParaClaude("2026-11-29", undefined, undefined);
  expect(t).toContain("CÍRCULO DE INFLUENCIA");
  expect(t).toMatch(/Sin responder$/);
});
