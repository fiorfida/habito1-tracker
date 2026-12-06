// ─── Revisión semanal: cálculos puros ──────────────────────────────────
// W = domingo de la semana revisada (clave de semana/{W}).
// P = W + 7 = domingo de la semana siguiente (clave de plan/{P}: metas por rol en borrador).
// Desde dic-2026 la semanal es solo reflexión: la planificación, el seguimiento y la medición
// viven en ClickUp + Google Calendar. Los campos de planificación de las semanas viejas
// (items, capacidad, agendadoPorRol, tareaClave, realizado…) se conservan y se leen en el historial.
import { addDays, dateRange, dayOfWeek, formatDate } from "./fechas";
import { ROLES, ROLES_TODOS, NIVELES_CONTROL, CONTROL_ANTERIOR, SIERRA, SEMANA_TEXTOS, PROGRAMACION } from "../content/contenido";
import { metasActivas } from "./metas";

export const PASOS = ["Reconexión", "Datos de la semana", "Reflexión", "Roles + Afilar la sierra", "Programación"];
// semana/{W}.formato = 3: la revisión usa los 5 pasos de arriba.
export const FORMATO = 3;
// Paso guardado → paso vigente. Las revisiones a medias del formato de 7 pasos se traducen.
const PASO_DESDE_7 = { 1: 1, 2: 2, 3: 3, 4: 3, 5: 4, 6: 5, 7: 5 };
export function pasoActual(rev) {
  const n = Number(rev?.paso) || 1;
  if (rev?.formato === FORMATO) return Math.min(Math.max(n, 1), PASOS.length);
  return PASO_DESDE_7[n] || 1;
}

// ─── Círculo de influencia ─────────────────────────────────────────────
// Nivel de una preocupación: el campo nuevo `nivel` o el booleano viejo `control`.
// control:false equivale a "sin"; control:true es ambiguo (directo o indirecto) y queda como "anterior".
export function nivelControl(p) {
  if (p?.nivel) return p.nivel;
  if (p?.control === false) return "sin";
  if (p?.control === true) return "anterior";
  return null;
}
export function etiquetaControl(p) {
  const n = nivelControl(p);
  if (n === "anterior") return CONTROL_ANTERIOR;
  return NIVELES_CONTROL.find(x => x.v === n)?.t || "Sin clasificar";
}
// "3 · control directo 1 · sin control 2": solo los niveles con alguna preocupación.
export function resumenNiveles(lista) {
  const n = (v) => (lista || []).filter(p => nivelControl(p) === v).length;
  const partes = [...NIVELES_CONTROL.map(x => [x.t.toLowerCase(), n(x.v)]), ["en mi control (formato anterior)", n("anterior")], ["sin clasificar", n(null)]]
    .filter(([, k]) => k > 0).map(([t, k]) => `${t} ${k}`);
  return { total: (lista || []).length, texto: partes.join(" · ") };
}

// Afilar la sierra: dimensiones con meta escrita.
export const sierraActiva = (sierra) => SIERRA.filter(d => sierra?.[d.v]?.trim()).map(d => ({ ...d, texto: sierra[d.v].trim() }));

// Check de programación (plan/{P}.programado = "si" | "no"): pendiente si respondí No,
// o si la revisión está completa con metas y todavía no respondí Sí.
export function programacionPendiente(rev, plan) {
  if (rev?.formato !== FORMATO || !plan) return false;
  if (plan.programado === "si") return false;
  if (plan.programado === "no") return true;
  const hayMetas = metasActivas(plan.metas).length > 0 || sierraActiva(plan.sierra).length > 0;
  return rev.estado === "completa" && hayMetas;
}

// "Exportar semana para Claude": texto plano con reflexión, círculo de influencia, metas por rol y sierra.
export function textoParaClaude(W, rev, plan) {
  const P = addDays(W, 7), rf = rev?.reflexion || {}, pre = rf.preocupaciones || [];
  const sierra = Object.fromEntries(sierraActiva(plan?.sierra).map(x => [x.v, x.texto]));
  const l = [
    `SEMANA DEL ${formatDate(W)} AL ${formatDate(addDays(W, 6))} — revisión semanal`,
    `Metas para la semana del ${formatDate(P)} al ${formatDate(addDays(P, 6))}`,
    "",
    "REFLEXIÓN DE LA SEMANA ANTERIOR",
    SEMANA_TEXTOS.valoresPregunta,
    rf.valores?.trim() || "—",
  ];
  if (rf.libre?.trim()) l.push(`Reflexión libre: ${rf.libre.trim()}`);
  if (rf.intencion?.trim()) l.push(`Intención para la semana siguiente: ${rf.intencion.trim()}`);
  l.push("", "CÍRCULO DE INFLUENCIA — qué me preocupó esta semana");
  l.push(...(pre.length ? pre.map(p => `- ${p.texto} (${etiquetaControl(p)})`) : ["—"]));
  l.push("", "METAS POR ROL (borrador; la ejecución vive en ClickUp)");
  l.push(...ROLES.map(r => { const m = (plan?.metas?.[r.num] || []).filter(t => t && t.trim()).map(t => t.trim()); return `${r.num} · ${r.nombre}: ${m.length ? m.join(" · ") : "—"}`; }));
  l.push("", "AFILAR LA SIERRA");
  l.push(...SIERRA.map(d => `${d.t}: ${sierra[d.v] || "—"}`));
  l.push("", `${PROGRAMACION.pregunta} ${plan?.programado === "si" ? "Sí" : plan?.programado === "no" ? "No" : "Sin responder"}`);
  return l.join("\n");
}

export const semanaPlanDe = (W) => addDays(W, 7);
export const diasDe = (inicio) => dateRange(inicio, addDays(inicio, 6));

// Revisión en formato nuevo (v2) vs. formato anterior (s1-s3 + metas).
export const esV2 = (doc) => !!doc && doc.v === 2;
export const revisionCompleta = (doc) => !!doc && (esV2(doc) ? doc.estado === "completa" : true);

// Metas previstas para la semana W: plan/{W} (nuevo) o, en el formato anterior,
// semana/{W-7}.metas (se cargaban en la revisión de la semana previa).
export function metasPrevistas(W, planLog, semanaLog) {
  const plan = planLog[W];
  if (plan?.metas) return plan.metas;
  const vieja = semanaLog[addDays(W, -7)];
  return vieja && !esV2(vieja) ? vieja.metas || null : null;
}

// Foto de la semana a partir de Noche y Mañana.
export function datosSemana(W, registros, mananaLog) {
  const dias = diasDe(W);
  const regs = dias.map(d => ({ d, r: registros[d] })).filter(x => x.r);
  const puntos = r => [r.p1, r.p2, r.p3, r.p4].filter(Boolean).length;
  const si = regs.reduce((a, x) => a + puntos(x.r), 0);
  const porDia = regs.map(x => ({
    fecha: x.d, dia: dayOfWeek(x.d), puntos: puntos(x.r),
    nota: [x.r.p1_nota, x.r.p3_nota, x.r.p4_nota].filter(Boolean).join(" · ").slice(0, 140),
  }));
  const orden = [...porDia].sort((a, b) => b.puntos - a.puntos || a.fecha.localeCompare(b.fecha));
  // Cumplimiento: lo cargado a la mañana contra lo respondido a la noche.
  const cumplimiento = (cargado, campo) => {
    const conDato = dias.filter(d => cargado(mananaLog[d]));
    const n = v => conDato.filter(d => registros[d]?.[campo] === v).length;
    return { cargados: conDato.length, si: n("si"), parcial: n("parcial"), no: n("no") };
  };
  return {
    compromisos: cumplimiento(m => !!m?.compromiso, "compromisoCumplido"),
    tareasClave: cumplimiento(m => !!m?.tareaClave?.texto, "tareaClaveHecha"),
    noches: regs.length,
    mananas: dias.filter(d => mananaLog[d]?.visto).length,
    score: regs.length ? Math.round((si / (regs.length * 4)) * 100) : null,
    proactivos: orden.filter(x => x.puntos >= 3).slice(0, 3),
    reactivos: [...orden].reverse().filter(x => x.puntos <= 2).slice(0, 3),
  };
}

// ─── Inventario ────────────────────────────────────────────────────────
// Un ítem cuenta si está planificado y no fue dividido (cuentan sus partes).
export function itemsActivos(items) {
  const conHijos = new Set(items.filter(i => i.padreId).map(i => i.padreId));
  return items.filter(i => i.estado === "planificado" && !conHijos.has(i.id));
}
export const horas = (min) => Math.round((min || 0) / 6) / 10; // 1 decimal (para inputs)
export const hs = (min) => horas(min).toLocaleString("es-AR"); // para mostrar: "7,5"

// % de tiempo por rol: lo ya agendado (Calendar) + lo planificado en el inventario.
export function tiempoPorRol(items, agendadoPorRol) {
  const min = {};
  ROLES_TODOS.forEach(r => { min[r.num] = (Number(agendadoPorRol?.[r.num]) || 0) * 60; });
  itemsActivos(items).forEach(i => { if (min[i.rol] !== undefined) min[i.rol] += i.minutos || 0; });
  const total = Object.values(min).reduce((a, b) => a + b, 0);
  return ROLES_TODOS.filter(r => !r.archivado || min[r.num]).map(r => ({ rol: r, min: min[r.num], pct: total ? Math.round(min[r.num] / total * 100) : 0 }));
}
