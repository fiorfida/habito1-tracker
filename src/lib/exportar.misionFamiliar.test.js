import { armarDocumento } from "./exportar";
import { aplicarContenido } from "../content/contenido";

const base = { registros:{}, mananaLog:{}, semanaLog:{}, planLog:{}, mensualLog:{}, planTrim:{}, objetivos:{}, habitos:{}, centrosLog:{}, trimestreLog:{}, anualLog:{} };
const mf = { revisadaConFlor:true, fecha:"2027-06-28", laEstamosViviendo:"a_medias", cambios:"Más cenas sin pantallas", metaFamiliar:"Viaje los tres en octubre" };

afterEach(() => aplicarContenido(null));

test("anual: texto vigente y registro de la revisión", () => {
  aplicarContenido({ misionFamiliar:"Somos un equipo que se elige." });
  const d = { ...base, anualLog:{ 2026:{ v:2, partes:{}, misionFamiliar:mf } } };
  const { html } = armarDocumento("anual:2026", d, "2026-12-20", "");
  expect(html).toContain("MISIÓN FAMILIAR (CON FLOR)");
  expect(html).toContain("Somos un equipo que se elige.");
  expect(html).toContain("Revisada con Flor: Sí · 28/06/2027");
  expect(html).toContain("¿La estamos viviendo?: A medias");
  expect(html).toContain("Más cenas sin pantallas");
  expect(html).toContain("Viaje los tres en octubre");
});

test("anual vieja sin misionFamiliar: no rompe", () => {
  const d = { ...base, anualLog:{ 2025:{ v:2, partes:{} } } };
  const { html } = armarDocumento("anual:2025", d, "2026-12-20", "");
  expect(html).toContain("Todavía no la escribieron.");
  expect(html).toContain("Revisada con Flor: No");
});

test("trimestral: solo el Q2 lleva la misión familiar", () => {
  const d = { ...base, trimestreLog:{ "2027-Q2":{ v:2, misionFamiliar:mf }, "2027-Q1":{ v:2 } } };
  expect(armarDocumento("trimestre:2027-Q2", d, "2027-06-30", "").html).toContain("MISIÓN FAMILIAR (CON FLOR)");
  expect(armarDocumento("trimestre:2027-Q1", d, "2027-03-31", "").html).not.toContain("MISIÓN FAMILIAR");
});
