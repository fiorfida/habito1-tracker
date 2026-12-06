import { misionFamiliarInicial, revisionFamiliarCompleta, esQ2, cambiosTextoFamiliar } from "./misionFamiliar";

test("doc viejo sin misionFamiliar: no revisada, no rompe", () => {
  const mf = misionFamiliarInicial(undefined);
  expect(mf).toEqual({ revisadaConFlor: false, fecha: null, laEstamosViviendo: null, cambios: "", metaFamiliar: "" });
  expect(revisionFamiliarCompleta(undefined)).toBe(false);
  expect(revisionFamiliarCompleta(mf)).toBe(false);
});

test("completa = check + fecha", () => {
  expect(revisionFamiliarCompleta({ revisadaConFlor: true, fecha: null })).toBe(false);
  expect(revisionFamiliarCompleta({ revisadaConFlor: false, fecha: "2026-12-20" })).toBe(false);
  expect(revisionFamiliarCompleta({ revisadaConFlor: true, fecha: "2026-12-20" })).toBe(true);
});

test("solo el Q2", () => {
  expect(esQ2("2027-Q2")).toBe(true);
  ["2027-Q1", "2027-Q3", "2026-Q4", "", undefined].forEach(K => expect(esQ2(K)).toBe(false));
});

test("historial de la misión familiar", () => {
  expect(cambiosTextoFamiliar({}, "  ", "2026-12-20")).toBeNull();
  const primera = cambiosTextoFamiliar({}, "Somos un equipo", "2026-12-20");
  expect(primera).toEqual({ misionFamiliar: "Somos un equipo", misionFamiliarDesde: "2026-12-20", misionFamiliarHistorial: [] });
  expect(cambiosTextoFamiliar(primera, "Somos un equipo ", "2027-06-28")).toBeNull();
  const segunda = cambiosTextoFamiliar(primera, "Somos un equipo que se elige", "2027-06-28");
  expect(segunda.misionFamiliarHistorial).toEqual([{ texto: "Somos un equipo", desde: "2026-12-20", hasta: "2027-06-28" }]);
  expect(segunda.misionFamiliarDesde).toBe("2027-06-28");
});
