import {
  examenAnterior, examenVigente, examenCompleto, decisionesActivas, decisionVencida,
  registrarSemana, examenInicial, rachas, datosTrimestre,
} from "./centros";
import { LINEA_BASE_2026Q4 } from "../content/contenido";

const log = { "2026-Q4": LINEA_BASE_2026Q4, "2027-Q2": { decisiones: [] } };

test("examen anterior y vigente", () => {
  expect(examenAnterior("2027-Q1", log).K).toBe("2026-Q4");
  expect(examenAnterior("2026-Q4", log)).toBeNull();
  expect(examenVigente(log, "2027-Q1").K).toBe("2026-Q4");
  expect(examenVigente(log, "2027-Q2").K).toBe("2027-Q2");
  expect(examenVigente({}, "2027-Q1")).toBeNull();
});

test("completo: al menos 1 decisión con texto y cómo sé", () => {
  expect(examenCompleto(LINEA_BASE_2026Q4)).toBe(true);
  expect(examenCompleto({ decisiones: [{ texto: "x", comoSeQueLaCumpli: " " }] })).toBe(false);
  expect(examenCompleto({})).toBe(false);
});

test("activas excluye hechas y descartadas; vencida", () => {
  const doc = { decisiones: [{ texto: "a", estado: "pendiente" }, { texto: "b", estado: "hecha" }, { texto: "c", estado: "descartada" }, { texto: "d", estado: "en_curso" }] };
  expect(decisionesActivas(doc).map(d => d.texto)).toEqual(["a", "d"]);
  expect(decisionVencida({ fecha: "2026-12-01" }, "2026-12-02")).toBe(true);
  expect(decisionVencida({ fecha: "2026-12-02" }, "2026-12-02")).toBe(false);
  expect(decisionVencida({ fecha: null }, "2026-12-02")).toBe(false);
});

test("registrarSemana reemplaza la entrada de la misma semana", () => {
  let d = { id: "x", estado: "pendiente", historial: [] };
  d = registrarSemana(d, "2026-11-29", "en_curso", "arranqué");
  d = registrarSemana(d, "2026-11-29", "en_curso", "arranqué bien");
  d = registrarSemana(d, "2026-12-06", "hecha", "");
  expect(d.estado).toBe("hecha");
  expect(d.historial).toEqual([
    { semana: "2026-11-29", estado: "en_curso", nota: "arranqué bien" },
    { semana: "2026-12-06", estado: "hecha", nota: "" },
  ]);
});

test("examenInicial arma el cierre con las decisiones anteriores", () => {
  const e = examenInicial("2027-Q1", null, { K: "2026-Q4", doc: LINEA_BASE_2026Q4 }, "2027-03-25");
  expect(e.cierreAnterior.map(c => c.decisionId)).toEqual(["lb2026q4-1", "lb2026q4-2"]);
  expect(e.factores.poder).toEqual({ respuesta: "", situacion: "" });
  const e2 = examenInicial("2027-Q1", { cierreAnterior: [{ decisionId: "lb2026q4-2", estado: "hecha", queCambio: "ok" }] }, { K: "2026-Q4", doc: LINEA_BASE_2026Q4 }, "2027-03-25");
  expect(e2.cierreAnterior[1]).toEqual({ decisionId: "lb2026q4-2", estado: "hecha", queCambio: "ok" });
  expect(examenInicial("2026-Q4", null, null, "2026-12-02").cierreAnterior).toEqual([]);
});

test("rachas de 2 o más días seguidos", () => {
  expect(rachas(["2026-11-23", "2026-11-24", "2026-11-25", "2026-11-27", "2026-11-30", "2026-12-01"])).toEqual([
    { desde: "2026-11-23", hasta: "2026-11-25", n: 3 },
    { desde: "2026-11-30", hasta: "2026-12-01", n: 2 },
  ]);
  expect(rachas([])).toEqual([]);
});

test("datosTrimestre: salidas, fin, sin registro y tiempo por rol", () => {
  const registros = {
    "2027-01-01": { habito2: { pedidos: [{ pedido: "a", salida: "si_elegido" }, { pedido: "b", salida: "no_amable" }] }, fin: { cumplido: "si" } },
    "2027-01-02": { habito2: { pedidos: [{ pedido: "c", salida: "si_pero" }] }, fin: { cumplido: "parcial" } },
    "2027-01-05": {},
  };
  const mananaLog = {
    "2027-01-01": { visto: true, fin: { rol: "6", principio: "Libertad" }, tareaClave: { texto: "t" } },
    "2027-01-02": { visto: true, fin: { rol: "6", principio: "Libertad" }, tareaClave: { texto: "t" } },
    "2027-01-05": { visto: true, fin: { rol: "1", principio: "Libertad" }, tareaClave: { texto: "t" } },
  };
  const planLog = {
    "2027-01-03": { items: [{ id: "1", rol: "6", minutos: 120, estado: "planificado" }], agendadoPorRol: { "1": 1 } },
  };
  const d = datosTrimestre("2027-Q1", "2027-01-07", { registros, mananaLog, planLog });
  expect(d.desde).toBe("2027-01-01");
  expect(d.hasta).toBe("2027-01-06");
  expect(d.totalPedidos).toBe(3);
  expect(d.salidas.map(s => s.n)).toEqual([1, 1, 1]);
  expect(d.fin.dias).toBe(3);
  expect(d.fin.roles[0]).toMatchObject({ num: "6", n: 2 });
  expect(d.fin.vivido).toMatchObject({ si: 1, parcial: 1, no: 0, sinDato: 1, conRespuesta: 2, pctSi: 50 });
  expect(d.sinRegistro.noche).toEqual({ total: 3, rachas: [{ desde: "2027-01-03", hasta: "2027-01-04", n: 2 }] });
  expect(d.sinRegistro.manana.total).toBe(3);
  expect(d.roles).toEqual([
    expect.objectContaining({ num: "6", min: 120, pct: 67 }),
    expect.objectContaining({ num: "1", min: 60, pct: 33 }),
  ]);
});

// ─── Exportación a Drive ───────────────────────────────────────────────
import { armarDocumento, unidadesDe, unidadesDelRango } from "./exportar";

const base = { registros: {}, mananaLog: {}, semanaLog: {}, planLog: {}, mensualLog: {}, trimestreLog: {}, planTrim: {}, anualLog: {}, objetivos: {}, habitos: {} };

test("export: el T4 sin revisión trimestral se exporta igual con el autoexamen", () => {
  const dec1 = { ...LINEA_BASE_2026Q4.decisiones[0], estado: "en_curso", historial: [{ semana: "2026-11-29", estado: "en_curso", nota: "Pedida la reunión" }] };
  const centrosLog = { "2026-Q4": { ...LINEA_BASE_2026Q4, decisiones: [dec1, LINEA_BASE_2026Q4.decisiones[1]] } };
  expect(unidadesDe("centros", "2026-Q4")).toEqual(["trimestre:2026-Q4"]);
  expect(unidadesDelRango("2026-10-01", "2026-12-31", { ...base, centrosLog })).toContain("trimestre:2026-Q4");
  const doc = armarDocumento("trimestre:2026-Q4", { ...base, centrosLog }, "2026-12-05", "F");
  expect(doc.nombre).toBe("2026-T4 · Revisión trimestral T4 2026");
  expect(doc.html).toContain("AUTOEXAMEN DE CENTROS");
  expect(doc.html).toContain("línea de base");
  expect(doc.html).toContain("Poder: Limitado por energía");
  expect(doc.html).toContain("Trabajo: Se activa en los picos");
  expect(doc.html).toContain("Principio ancla: Hacerme cargo de lo que depende de mí");
  expect(doc.html).toContain("estado: En curso · historial: sem 29/11 En curso (Pedida la reunión)");
  expect(doc.html).not.toContain("MISIÓN Y VISIÓN");
  expect(armarDocumento("trimestre:2026-Q3", { ...base, centrosLog }, "2026-12-05", "F")).toBeNull();
});

test("export: cierre de las decisiones del trimestre anterior", () => {
  const centrosLog = {
    "2026-Q4": LINEA_BASE_2026Q4,
    "2027-Q1": { trimestre: "2027-Q1", fecha: "2027-03-25", cierreAnterior: [{ decisionId: "lb2026q4-1", estado: "hecha", queCambio: "Acordamos 3 prioridades" }], decisiones: [] },
  };
  const trimestreLog = { "2027-Q1": { v: 2, estado: "completa", mision: {}, vision: {} } };
  const doc = armarDocumento("trimestre:2027-Q1", { ...base, trimestreLog, centrosLog }, "2027-03-25", "F");
  expect(doc.html).toContain("Cierre de las decisiones de T4 2026");
  expect(doc.html).toContain("Conversación de transparencia con mi jefe: mostrar mi carga real y acordar prioridades (si entra algo, qué baja). → ✅ Hecha — Acordamos 3 prioridades");
  expect(doc.html).toContain("MISIÓN Y VISIÓN");
});
