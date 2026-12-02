// Hábito 2 · Autoexamen de centros (revisión trimestral).
// Modelo: centros/{K} (K = trimestre revisado, "AAAA-QN"), separado de trimestre/{K}:
//   { trimestre, fecha, lineaBase, cierreAnterior:[{decisionId, estado, queCambio}],
//     factores:{seguridad|guia|sabiduria|poder:{respuesta, situacion}},
//     centros:[{centro, situacion}] (máx 3), principioAncla, conclusion,
//     decisiones:[{id, texto, fecha, comoSeQueLaCumpli, enMiCirculo, estado, historial:[{semana, estado, nota}]}] (1 a 2) }
// Los trimestres sin centros/{K} se leen como "sin examen" y nada se migra.
import { FACTORES, ROLES_TODOS, nombreRol, SALIDAS } from "../content/contenido";
import { addDays, dateRange } from "./fechas";
import { partesTrimestre, semanasDelTrimestre } from "./periodos";
import { tiempoPorRol } from "./semanal";
import { pedidosDe } from "./habito2";
import { finDefinido } from "./fin";

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const claves = (centrosLog) => Object.keys(centrosLog || {}).filter(k => /^\d{4}-Q[1-4]$/.test(k)).sort();

// Examen inmediatamente anterior a K (clave más alta menor que K).
export function examenAnterior(K, centrosLog) {
  const k = claves(centrosLog).filter(x => x < K).pop();
  return k ? { K: k, doc: centrosLog[k] } : null;
}
// Examen vigente: el más reciente cuya clave no supera el trimestre actual.
export function examenVigente(centrosLog, trimestreHoy) {
  const k = claves(centrosLog).filter(x => x <= trimestreHoy).pop();
  return k ? { K: k, doc: centrosLog[k] } : null;
}

export const decisionValida = (d) => !!(d?.texto?.trim() && d?.comoSeQueLaCumpli?.trim());
export const examenCompleto = (doc) => (doc?.decisiones || []).some(decisionValida);
export const decisionesActivas = (doc) =>
  (doc?.decisiones || []).filter(d => d?.texto?.trim() && !["hecha", "descartada"].includes(d.estado));
export const decisionVencida = (d, hoy) => !!(d?.fecha && d.fecha < hoy);

// Estado de la semana W: reemplaza la entrada de esa semana (no duplica si se guarda dos veces).
export function registrarSemana(dec, W, estado, nota) {
  const historial = [...(dec.historial || []).filter(h => h.semana !== W), { semana: W, estado, nota: nota || "" }]
    .sort((a, b) => a.semana.localeCompare(b.semana));
  return { ...dec, estado, historial };
}

export const nuevaDecision = (id) => ({ id, texto: "", fecha: null, comoSeQueLaCumpli: "", enMiCirculo: true, estado: "pendiente", historial: [] });

// Doc completo con todos los campos (lo guardado pisa los valores por defecto).
// El cierre lista siempre las decisiones del examen anterior, conservando lo ya cargado.
export function examenInicial(K, doc, anterior, hoy) {
  const factores = Object.fromEntries(FACTORES.map(f => [f.id, { respuesta: "", situacion: "", ...(doc?.factores?.[f.id] || {}) }]));
  const previas = (anterior?.doc?.decisiones || []).filter(d => d?.texto?.trim());
  const guardado = doc?.cierreAnterior || [];
  const cierreAnterior = previas.map(d => ({ decisionId: d.id, estado: null, queCambio: "", ...(guardado.find(c => c.decisionId === d.id) || {}) }));
  return {
    trimestre: K, fecha: hoy, lineaBase: false, centros: [], principioAncla: "", conclusion: "", decisiones: [],
    ...(doc || {}), factores, cierreAnterior,
  };
}

// Racha = días seguidos sin registro. Devuelve las de 2 o más días.
export function rachas(dias) {
  const out = [];
  let ini = null, prev = null;
  [...dias].sort().forEach(d => {
    if (prev && addDays(prev, 1) === d) { prev = d; return; }
    if (ini) out.push({ desde: ini, hasta: prev, n: dateRange(ini, prev).length });
    ini = d; prev = d;
  });
  if (ini) out.push({ desde: ini, hasta: prev, n: dateRange(ini, prev).length });
  return out.filter(r => r.n >= 2);
}

// Datos automáticos del trimestre K (solo lectura).
// Días: desde el primer registro (los anteriores no cuentan); hoy no cuenta hasta que termina.
export function datosTrimestre(K, hoy, { registros = {}, mananaLog = {}, planLog = {} }) {
  const { inicio, fin } = partesTrimestre(K);
  const primer = [...Object.keys(registros), ...Object.keys(mananaLog)].sort()[0] || hoy;
  const desde = inicio < primer ? primer : inicio;
  const ayer = addDays(hoy, -1);
  const hasta = fin < ayer ? fin : ayer;
  const dias = hasta < desde ? [] : dateRange(desde, hasta);

  // % de tiempo por rol: suma de los planes semanales del trimestre (planificado + agendado).
  const min = {};
  const planes = semanasDelTrimestre(K).map(P => planLog[P]).filter(Boolean);
  planes.forEach(pl => tiempoPorRol(pl.items || [], pl.agendadoPorRol).forEach(x => { min[x.rol.num] = (min[x.rol.num] || 0) + x.min; }));
  const totalMin = Object.values(min).reduce((a, b) => a + b, 0);
  const orden = (num) => { const i = ROLES_TODOS.findIndex(r => r.num === num); return i < 0 ? 99 : i; };
  const roles = Object.entries(min).filter(([, m]) => m > 0)
    .map(([num, m]) => ({ num, nombre: nombreRol(num), min: m, pct: pct(m, totalMin) }))
    .sort((a, b) => b.min - a.min || orden(a.num) - orden(b.num));

  // Salidas ante pedidos (incluye hoy si ya está registrado).
  const conHoy = fin < hoy ? fin : hoy;
  const diasPedidos = conHoy < inicio ? [] : dateRange(inicio, conHoy);
  const conteo = Object.fromEntries(SALIDAS.map(s => [s.v, 0]));
  diasPedidos.forEach(d => pedidosDe(registros[d]).forEach(p => { conteo[p.salida]++; }));
  const totalPedidos = Object.values(conteo).reduce((a, b) => a + b, 0);
  const salidas = SALIDAS.map(s => ({ ...s, n: conteo[s.v], pct: pct(conteo[s.v], totalPedidos) }));

  // "Mi fin para hoy": rol priorizado y si se vivió.
  const porRol = {};
  const vivido = { si: 0, parcial: 0, no: 0, sinDato: 0 };
  diasPedidos.forEach(d => {
    const m = mananaLog[d];
    if (!finDefinido(m)) return;
    porRol[m.fin.rol] = (porRol[m.fin.rol] || 0) + 1;
    const c = registros[d]?.fin?.cumplido;
    vivido[["si", "parcial", "no"].includes(c) ? c : "sinDato"]++;
  });
  const diasFin = Object.values(porRol).reduce((a, b) => a + b, 0);
  const conRespuesta = vivido.si + vivido.parcial + vivido.no;
  const fin_ = {
    dias: diasFin,
    roles: Object.entries(porRol).map(([num, n]) => ({ num, nombre: nombreRol(num), n, pct: pct(n, diasFin) }))
      .sort((a, b) => b.n - a.n || orden(a.num) - orden(b.num)),
    vivido: { ...vivido, conRespuesta, pctSi: pct(vivido.si, conRespuesta), pctParcial: pct(vivido.parcial, conRespuesta), pctNo: pct(vivido.no, conRespuesta) },
  };

  // Días sin registro y rachas de 2+ (los "picos" donde el sistema colapsa).
  const sinManana = dias.filter(d => !mananaLog[d]?.visto);
  const sinNoche = dias.filter(d => !registros[d]);
  return {
    desde, hasta, diasEvaluados: dias.length,
    roles, semanasConPlan: planes.length,
    salidas, totalPedidos,
    fin: fin_,
    sinRegistro: {
      manana: { total: sinManana.length, rachas: rachas(sinManana) },
      noche: { total: sinNoche.length, rachas: rachas(sinNoche) },
    },
  };
}
