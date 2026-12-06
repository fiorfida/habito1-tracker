import { useState, useEffect, useRef } from "react";
import { C, card, inp, btnPrimario } from "../theme";
import { SLabel, SalidaChip, COLOR_SALIDA } from "../components/ui";
import { MISION, VISION_ALT, ROLES, SALIDAS, SALIDAS_SEMANA, ESTADOS_DECISION, CENTROS_TEXTOS, SEMANA_TEXTOS,
  NIVELES_CONTROL, CONTROL_ANTERIOR, SIERRA, PROGRAMACION } from "../content/contenido";
import { examenVigente, decisionesActivas, decisionVencida, registrarSemana } from "../lib/centros";
import { salidasSemana } from "../lib/habito2";
import { formatDate, dayOfWeek, todayBsAs, addDays } from "../lib/fechas";
import { trimestreDe, nombreTrimestre } from "../lib/periodos";
import { mergeMetas } from "../lib/metas";
import { nuevoId } from "../lib/datos";
import { PASOS, FORMATO, pasoActual, diasDe, datosSemana, nivelControl, textoParaClaude } from "../lib/semanal";
import { copiar } from "../lib/portapapeles";

// ─── Piezas chicas ─────────────────────────────────────────────────────
const chip = (activo, color=C.navy, bg=C.celestePale) => ({
  padding:"6px 12px", borderRadius:8, border:`1px solid ${activo?color:C.border}`, cursor:"pointer",
  background:activo?bg:C.surfaceAlt, color:activo?color:C.textMuted, fontSize:12, fontWeight:600, fontFamily:"inherit",
});
const btnLink = { background:"none", border:"none", color:C.celeste, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit", padding:0 };
const sub = { fontSize:12, color:C.textMuted, marginBottom:10 };
function Pendiente({children}){
  return <div style={{fontSize:12,color:C.textMuted,fontStyle:"italic",background:C.surfaceAlt,borderRadius:8,padding:"8px 10px"}}>{children}</div>;
}
function Opciones({valor, opciones, onChange}){
  return (
    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
      {opciones.map(o=>(
        <button key={o.v} onClick={()=>onChange(valor===o.v?null:o.v)} style={chip(valor===o.v,o.color,o.bg)}>{o.t}</button>
      ))}
    </div>
  );
}

const OPCIONES_CONTROL = NIVELES_CONTROL.map(x=>({...x, ...{
  directo:{color:C.yes, bg:C.yesBg}, indirecto:{color:C.celeste, bg:C.celestePale}, sin:{color:C.textSecond, bg:C.surfaceAlt},
}[x.v]}));

// semana/{W}: revisión. Los campos de semanas viejas (realizado, datos…) se conservan tal cual.
function revInicial(doc){
  const base = doc?.v===2 ? doc : {};
  return {
    v:2, estado:"borrador", minutos:0,
    ...base,
    reflexion:{ valores:"", preocupaciones:[], libre:"", intencion:"", ...(base.reflexion||{}) },
    formato:FORMATO, paso:pasoActual(base),
  };
}
// plan/{P}: metas por rol + Afilar la sierra (borrador; la ejecución vive en ClickUp).
// Los campos de planificación de planes viejos (items, capacidad…) se conservan sin tocar.
function planInicial(doc, W){
  return { semanaRevisada:W, ...(doc||{}), metas:mergeMetas(doc?.metas),
    sierra:{ ...Object.fromEntries(SIERRA.map(d=>[d.v,""])), ...(doc?.sierra||{}) } };
}

// ─── Asistente ─────────────────────────────────────────────────────────
export default function RevisionSemanal(props){
  const { W, P, revDoc, planDoc, registros, mananaLog, todos, onGuardar, planTrim, objetivos, relatoAnio,
    centrosLog, onGuardarCentros } = props;
  const [rev, setRev]   = useState(()=>revInicial(revDoc));
  const [plan, setPlan] = useState(()=>planInicial(planDoc, W));
  // Hábito 2 · decisiones del autoexamen de centros vigente. Solo se registran las que se tocaron.
  const vigente = examenVigente(centrosLog, trimestreDe(todayBsAs()));
  const [seguimiento, setSeguimiento] = useState({}); // {decisionId: {estado, nota}}
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const t0 = useRef(Date.now());
  const [, tick] = useState(0);
  useEffect(()=>{ const id=setInterval(()=>tick(n=>n+1),30000); return ()=>clearInterval(id); },[]);

  const paso = rev.paso || 1;
  const minutosTotales = (rev.minutos||0) + Math.floor((Date.now()-t0.current)/60000);
  const setRefl = (c) => setRev(r=>({...r, reflexion:{...r.reflexion, ...c}}));

  const guardar = async (cambiosRev={}) => {
    setGuardando(true);
    const ahora = Date.now();
    const nuevoRev = { ...rev, ...cambiosRev,
      minutos:(rev.minutos||0)+Math.round((ahora-t0.current)/60000),
      datos: datosSemana(W, registros, mananaLog), ts:todayBsAs() };
    t0.current = ahora;
    setRev(nuevoRev);
    const pedidos = [onGuardar(nuevoRev, plan)];
    if (vigente && Object.keys(seguimiento).length) {
      const decisiones = (vigente.doc.decisiones||[]).map(d=>{
        const s = seguimiento[d.id];
        return s ? registrarSemana(d, W, s.estado, s.nota) : d;
      });
      pedidos.push(onGuardarCentros(vigente.K, {...vigente.doc, decisiones}));
      setSeguimiento({});
    }
    const ok = (await Promise.all(pedidos)).every(Boolean);
    setGuardando(false);
    return ok;
  };

  const irA = async (n) => {
    await guardar({ paso:n });
    window.scrollTo(0,0);
  };
  const finalizar = async () => {
    if (await guardar({ estado:"completa", paso:PASOS.length })) { setAviso("✓ Revisión completa."); }
  };

  const ctx = { W, P, rev, setRev, setRefl, plan, setPlan, registros, todos, planTrim, objetivos,
    vigente, seguimiento, setSeguimiento };

  return (
    <div>
      <div style={{...card,padding:"12px 16px",marginBottom:16}}>
        <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6,fontSize:12,color:C.textSecond}}>
          <span>Revisión {formatDate(W)} al {formatDate(diasDe(W)[6])} · Metas {formatDate(P)} al {formatDate(diasDe(P)[6])}</span>
          <span>⏱ {minutosTotales} min{rev.estado==="completa"?" · ✓ completa":""}</span>
        </div>
        <div style={{display:"flex",gap:4,marginTop:10}}>
          {PASOS.map((t,i)=>(
            <button key={i} onClick={()=>irA(i+1)} title={t} style={{flex:1,height:28,borderRadius:6,border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:12,fontWeight:700,
              background:i+1===paso?C.navy:i+1<paso?C.celestePale:C.surfaceAlt,color:i+1===paso?C.white:i+1<paso?C.navy:C.textMuted}}>{i+1}</button>
          ))}
        </div>
      </div>

      <div style={{fontSize:20,fontFamily:"'Playfair Display',serif",color:C.navy,margin:"4px 0 14px"}}>{paso}. {PASOS[paso-1]}</div>

      {paso===1 && <Paso1 relato={relatoAnio} score={datosSemana(W, registros, mananaLog).score}/>}
      {paso===2 && <Paso2 {...ctx} mananaLog={mananaLog}/>}
      {paso===3 && <Reflexion {...ctx}/>}
      {paso===4 && <Roles {...ctx}/>}
      {paso===5 && <Programacion {...ctx} onFinalizar={finalizar} aviso={aviso} guardando={guardando}/>}

      <div style={{display:"flex",gap:8,marginTop:16,flexWrap:"wrap"}}>
        {paso>1 && <button onClick={()=>irA(paso-1)} style={{...btnPrimario,flex:"1 1 120px",background:C.surfaceAlt,color:C.textSecond}}>← Anterior</button>}
        <button onClick={async()=>{ if(await guardar()) setAviso("✓ Guardado. Podés retomar cuando quieras."); }}
          style={{...btnPrimario,flex:"1 1 120px",background:C.surface,color:C.navy,border:`1px solid ${C.border}`}}>{guardando?"Guardando…":"Guardar"}</button>
        {paso<PASOS.length && <button onClick={()=>irA(paso+1)} style={{...btnPrimario,flex:"1 1 120px"}}>Siguiente →</button>}
      </div>
      {aviso && paso<PASOS.length && <div style={{fontSize:12,color:C.yes,marginTop:8}}>{aviso}</div>}
    </div>
  );
}

// ─── 1. Reconexión ─────────────────────────────────────────────────────
// Si la semana vino baja (score < 60%), se suma el relato del día a fin de año.
export const UMBRAL_SEMANA_BAJA = 60;
function Paso1({relato, score}){
  return (
    <>
      <div style={sub}>Lectura breve antes de mirar números.</div>
      {relato && score!==null && score<UMBRAL_SEMANA_BAJA && (
        <div style={{...card,background:C.goldBg,border:`1px solid ${C.gold}`}}>
          <SLabel>✦ Un día a fin de año, si cumplo lo que me propuse</SLabel>
          <div style={{fontSize:14,color:C.textSecond,lineHeight:1.7,whiteSpace:"pre-line"}}>{relato}</div>
        </div>
      )}
      <div style={card}>
        <SLabel>✦ Misión personal</SLabel>
        <div style={{fontSize:14,color:C.textSecond,lineHeight:1.7,whiteSpace:"pre-line"}}>{MISION}</div>
      </div>
      <div style={card}>
        <SLabel>✦ Visión personal — 5 años</SLabel>
        <img src={`${process.env.PUBLIC_URL}/vision.webp`} alt={VISION_ALT} style={{width:"100%",height:"auto",display:"block",borderRadius:8}}/>
      </div>
    </>
  );
}

// ─── 2. Datos de la semana ─────────────────────────────────────────────
function Paso2({W, registros, mananaLog}){
  const d = datosSemana(W, registros, mananaLog);
  const Metrica = ({t,v}) => (
    <div style={{flex:"1 1 90px",background:C.surfaceAlt,borderRadius:8,padding:"10px 12px"}}>
      <div style={{fontSize:11,color:C.textMuted}}>{t}</div>
      <div style={{fontSize:22,fontWeight:700,color:C.navy}}>{v}</div>
    </div>
  );
  const Dia = ({x, bueno}) => (
    <div style={{padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
      <span style={{fontSize:12,fontWeight:700,padding:"2px 8px",borderRadius:12,background:bueno?C.yesBg:C.noBg,color:bueno?C.yes:C.no}}>{x.dia} {formatDate(x.fecha)} · {x.puntos}/4</span>
      {x.nota && <div style={{fontSize:12,color:C.textSecond,marginTop:4}}>{x.nota}</div>}
    </div>
  );
  return (
    <>
      <div style={card}>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <Metrica t="Noches registradas" v={`${d.noches}/7`}/>
          <Metrica t="Score (H1 + H2)" v={d.score===null?"—":`${d.score}%`}/>
          <Metrica t="Mañanas" v={`${d.mananas}/7`}/>
        </div>
      </div>
      <div className="grid-2">
        <div style={card}>
          <SLabel>Días más proactivos</SLabel>
          {d.proactivos.length ? d.proactivos.map(x=><Dia key={x.fecha} x={x} bueno/>) : <Pendiente>Sin días con 3/4 o más.</Pendiente>}
        </div>
        <div style={card}>
          <SLabel>Días más reactivos</SLabel>
          {d.reactivos.length ? d.reactivos.map(x=><Dia key={x.fecha} x={x}/>) : <Pendiente>Sin días con 2/4 o menos.</Pendiente>}
        </div>
      </div>
      <div style={card}>
        <SLabel>Compromisos diarios y tarea clave</SLabel>
        {[["Compromisos de la mañana", d.compromisos], ["Tarea más importante del día", d.tareasClave]].map(([t,c])=>(
          <div key={t} style={{display:"flex",justifyContent:"space-between",gap:8,flexWrap:"wrap",fontSize:13,color:C.textSecond,padding:"6px 0"}}>
            <span>{t}</span>
            {c.cargados===0 ? <span style={{color:C.textMuted,fontStyle:"italic"}}>Sin cargar esta semana</span> : (
              <span>
                {c.cargados} cargados · <strong style={{color:C.yes}}>{c.si} sí</strong> · <strong style={{color:C.warn}}>{c.parcial} parcial</strong> · <strong style={{color:C.no}}>{c.no} no</strong>
                {c.cargados-c.si-c.parcial-c.no>0 && <span style={{color:C.textMuted}}> · {c.cargados-c.si-c.parcial-c.no} sin responder</span>}
              </span>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
// Acciones del plan trimestral previstas para una semana.
function accionesDeSemana(semana, planTrim){
  const K = trimestreDe(addDays(semana, 6));
  const plan = planTrim?.[K];
  const acciones = (plan?.objetivos||[]).flatMap(o=>(o.acciones||[]).filter(a=>a.semana===semana&&a.texto).map(a=>({...a, rol:o.rol, objetivo:o.texto})));
  return { K, plan, acciones };
}

// Insumos de un rol para elegir sus metas: acciones trimestrales de la semana
// y objetivos anuales, con los plazos de los próximos 30 días resaltados.
function InsumosRol({rol, semana, planTrim, objetivos}){
  const { acciones } = accionesDeSemana(semana, planTrim);
  const delRol = acciones.filter(a=>a.rol===rol);
  const anio = Number(addDays(semana, 6).slice(0,4));
  const limite = addDays(semana, 37);
  const anuales = Object.values(objetivos||{}).filter(o=>o.rol===rol && o.anio===anio && !o.archivado && o.estado!=="cumplido");
  if (!delRol.length && !anuales.length) return <div style={{fontSize:11,color:C.textMuted,marginBottom:6}}>Sin acciones trimestrales ni objetivos anuales para este rol.</div>;
  return (
    <div style={{fontSize:12,color:C.textSecond,background:C.surfaceAlt,borderRadius:8,padding:"6px 8px",marginBottom:8}}>
      {delRol.map(a=><div key={a.id}>▸ {a.texto} <span style={{color:C.textMuted}}>(acción trimestral)</span></div>)}
      {anuales.map((o,k)=>{ const cerca = o.plazo && o.plazo<=limite; return (
        <div key={k} style={{color:cerca?C.warn:C.textSecond}}>◎ {o.titulo}{o.plazo?` · plazo ${formatDate(o.plazo)}`:""}{cerca?" · se acerca":""}</div>
      ); })}
    </div>
  );
}

// ─── 3. Reflexión ──────────────────────────────────────────────────────
function Reflexion({W, registros, rev, setRev, setRefl, vigente, seguimiento, setSeguimiento}){
  const [nueva, setNueva] = useState("");
  const pre = rev.reflexion.preocupaciones || [];
  const agregar = () => { if(!nueva.trim()) return; setRefl({preocupaciones:[...pre, {id:nuevoId(), texto:nueva.trim(), nivel:null}]}); setNueva(""); };
  return (
    <>
      <div style={{...card,borderLeft:`4px solid ${C.navy}`}}>
        <SLabel>{SEMANA_TEXTOS.valoresTitulo}</SLabel>
        <div style={{fontSize:14,fontWeight:600,color:C.textPrimary,lineHeight:1.5,marginBottom:8}}>{SEMANA_TEXTOS.valoresPregunta}</div>
        <textarea value={rev.reflexion.valores||""} onChange={e=>setRefl({valores:e.target.value})} placeholder={SEMANA_TEXTOS.valoresPlaceholder}
          rows={5} style={{...inp,resize:"vertical",fontSize:13,lineHeight:1.5}}/>
      </div>
      <div style={card}>
        <SLabel>Círculo de influencia — qué me preocupó esta semana</SLabel>
        {pre.map(p=>{
          const n = nivelControl(p);
          return (
            <div key={p.id} style={{padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
              <div style={{display:"flex",justifyContent:"space-between",gap:8}}>
                <span style={{fontSize:13,color:C.textPrimary}}>{p.texto}</span>
                <button onClick={()=>setRefl({preocupaciones:pre.filter(x=>x.id!==p.id)})} style={{...btnLink,color:C.textMuted}} aria-label="Quitar">✕</button>
              </div>
              <div style={{marginTop:6}}>
                <Opciones valor={n==="anterior"?null:n} opciones={OPCIONES_CONTROL}
                  onChange={v=>setRefl({preocupaciones:pre.map(x=>x.id===p.id?{...x, nivel:v, control:null}:x)})}/>
              </div>
              {n==="anterior" && <div style={{fontSize:11,color:C.textMuted,marginTop:4}}>Antes: {CONTROL_ANTERIOR}. Elegí el nivel nuevo si querés reclasificarla.</div>}
            </div>
          );
        })}
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <input value={nueva} onChange={e=>setNueva(e.target.value)} onKeyDown={e=>e.key==="Enter"&&agregar()} placeholder="Algo que me preocupó" style={{...inp,fontSize:13}}/>
          <button onClick={agregar} style={{...btnPrimario,width:"auto",padding:"10px 16px",fontSize:13}}>Agregar</button>
        </div>
      </div>
      <SalidasDeLaSemana W={W} registros={registros} rev={rev} setRev={setRev}/>
      <DecisionesTrimestre W={W} vigente={vigente} seguimiento={seguimiento} setSeguimiento={setSeguimiento}/>
      <div style={card}>
        <SLabel>Reflexión libre</SLabel>
        <textarea value={rev.reflexion.libre} onChange={e=>setRefl({libre:e.target.value})} rows={5} style={{...inp,resize:"vertical",fontSize:13,lineHeight:1.5}}/>
      </div>
      <div style={card}>
        <SLabel>Intención concreta para la semana siguiente</SLabel>
        <input value={rev.reflexion.intencion} onChange={e=>setRefl({intencion:e.target.value})} placeholder="Una línea" style={{...inp,fontSize:13}}/>
      </div>
    </>
  );
}

// Hábito 2 · seguimiento de las decisiones del autoexamen de centros vigente (centros/{K}).
// Lista las activas y las que ya se registraron esta semana (para poder corregirlas).
// Al guardar la revisión: estado + {semana:W, estado, nota} en el historial de cada una tocada.
function DecisionesTrimestre({W, vigente, seguimiento, setSeguimiento}){
  if (!vigente) return null;
  const hoy = todayBsAs();
  const activas = new Set(decisionesActivas(vigente.doc).map(d=>d.id));
  const lista = (vigente.doc.decisiones||[]).filter(d=>d.texto?.trim() && (activas.has(d.id) || (d.historial||[]).some(h=>h.semana===W)));
  if (!lista.length) return null;
  const T = CENTROS_TEXTOS;
  return (
    <div style={{...card,borderLeft:`4px solid ${C.navy}`}}>
      <SLabel>{T.semanaTitulo} · {nombreTrimestre(vigente.K)}</SLabel>
      {lista.map(d=>{
        const deSemana = (d.historial||[]).find(h=>h.semana===W);
        const s = seguimiento[d.id] || { estado: deSemana?.estado || d.estado || "pendiente", nota: deSemana?.nota || "" };
        const cambiar = (c) => setSeguimiento(x=>({...x, [d.id]:{...s, ...c}}));
        const vencida = decisionVencida(d, hoy) && !["hecha","descartada"].includes(s.estado);
        return (
          <div key={d.id} style={{padding:"10px 0",borderTop:`1px solid ${C.border}`}}>
            <div style={{fontSize:13,fontWeight:600,color:C.navy,lineHeight:1.4}}>{d.texto}</div>
            <div style={{fontSize:12,marginTop:2,color:vencida?C.warn:C.textMuted,fontWeight:vencida?700:400}}>
              {d.fecha ? `${formatDate(d.fecha)}${vencida?` · ${T.vencida}`:""}` : T.sinFecha}
              {d.comoSeQueLaCumpli && <span style={{color:C.textMuted,fontWeight:400}}> · Cómo sé: {d.comoSeQueLaCumpli}</span>}
            </div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:8}}>
              {ESTADOS_DECISION.map(o=><button key={o.v} onClick={()=>cambiar({estado:o.v})} style={chip(s.estado===o.v)}>{o.t}</button>)}
            </div>
            <input value={s.nota} onChange={e=>cambiar({nota:e.target.value})} placeholder={T.semanaNota} style={{...inp,fontSize:12,marginTop:6}}/>
          </div>
        );
      })}
    </div>
  );
}

// Hábito 2 · qué salida predominó ante los pedidos de la semana W.
// La reflexión se guarda en semana/{W}.habito2.reflexionSalidas.
function SalidasDeLaSemana({W, registros, rev, setRev}){
  const s = salidasSemana(W, registros);
  const nombres = s.predominantes.map(v=>SALIDAS.find(x=>x.v===v)?.t).join(", ").replace(/, ([^,]*)$/," y $1");
  const conCheckin = s.diasConPedidos + s.diasSinPedidos + s.diasSinRegistro;
  return (
    <div style={{...card,borderLeft:`4px solid ${C.gold}`}}>
      <SLabel>{SALIDAS_SEMANA.titulo}</SLabel>
      {s.total>0 && (<>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:12}}>
          {s.filas.map(f=>{
            const top = s.predominantes.includes(f.v), col = COLOR_SALIDA[f.v];
            return (
              <div key={f.v} style={{flex:"1 1 0",minWidth:0,borderRadius:8,padding:"10px 8px",background:top?col.bg:C.surfaceAlt,border:`2px solid ${top?col.fg:"transparent"}`}}>
                <div style={{fontSize:12,color:top?col.fg:C.textMuted,fontWeight:600}}>{f.t}</div>
                <div style={{fontSize:22,fontWeight:700,color:top?col.fg:C.navy}}>{f.n}</div>
                <div style={{fontSize:13,fontWeight:600,color:top?col.fg:C.textSecond}}>{f.pct}%</div>
              </div>
            );
          })}
        </div>
        <div style={{fontSize:14,color:C.textPrimary,marginBottom:10}}>
          {s.predominantes.length>1 ? "Empate entre " : "Predominó "}<strong style={{color:C.navy}}>{nombres}</strong> ({s.total} {s.total===1?"pedido":"pedidos"}).
        </div>
      </>)}
      <div style={{fontSize:12,color:C.textSecond,marginBottom:10}}>
        {conCheckin===0 ? "Sin noches registradas esta semana." :
          `Noches registradas: ${conCheckin} · con pedidos ${s.diasConPedidos} · "sin pedidos relevantes" ${s.diasSinPedidos} · sin registro de pedidos ${s.diasSinRegistro}`}
      </div>
      {s.mensaje && <div style={{fontSize:14,fontStyle:"italic",color:C.warn,background:C.warnBg,borderRadius:8,padding:"10px 12px",marginBottom:12}}>{s.mensaje}</div>}
      {s.total>0 && (
        <details style={{marginBottom:12}}>
          <summary style={{fontSize:12,color:C.celeste,cursor:"pointer",fontWeight:600}}>Pedidos de la semana ({s.total})</summary>
          <div style={{marginTop:8}}>
            {s.lista.map((p,i)=>(
              <div key={i} style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",padding:"6px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{fontSize:12,fontWeight:700,color:C.textMuted,minWidth:72}}>{dayOfWeek(p.fecha)} {formatDate(p.fecha).slice(0,5)}</span>
                <span style={{fontSize:13,color:C.textPrimary,flex:"1 1 140px"}}>{p.pedido}</span>
                <SalidaChip salida={p.salida} chico/>
              </div>
            ))}
          </div>
        </details>
      )}
      <div style={{fontSize:13,fontWeight:600,color:C.textPrimary,marginBottom:6}}>{SALIDAS_SEMANA.reflexion}</div>
      <textarea value={rev.habito2?.reflexionSalidas||""} onChange={e=>setRev(r=>({...r, habito2:{...(r.habito2||{}), reflexionSalidas:e.target.value}}))}
        placeholder={SALIDAS_SEMANA.reflexionPlaceholder} rows={3} style={{...inp,resize:"vertical",fontSize:13,lineHeight:1.5}}/>
    </div>
  );
}

// ─── 4. Roles + Afilar la sierra ───────────────────────────────────────
// Borrador de metas por rol y por dimensión para la semana P: la ejecución vive en ClickUp.
function Roles({P, plan, setPlan, todos, planTrim, objetivos}){
  const setMeta = (num, idx, v) => setPlan(p=>({...p, metas:{...p.metas, [num]:p.metas[num].map((x,i)=>i===idx?v:x)}}));
  const abiertos = Object.values(todos||{}).filter(t=>t.estado==="abierto");
  return (
    <>
      <div style={sub}>¿Qué necesita este rol de mí esta semana para avanzar hacia su imagen de destino? 2-3 metas por rol. Es un borrador: la ejecución vive en ClickUp.</div>
      <div className="roles-grid">
        {ROLES.map(r=>{
          const pendientes = abiertos.filter(t=>t.rol===r.num);
          return (
            <div key={r.num} style={card}>
              <div style={{fontSize:14,fontWeight:600,color:C.textPrimary,marginBottom:8}}>{r.num} · {r.nombre}</div>
              <InsumosRol rol={r.num} semana={P} planTrim={planTrim} objetivos={objetivos}/>
              {pendientes.length>0 && (
                <div style={{fontSize:12,color:C.textSecond,marginBottom:8}}>
                  {pendientes.map((t,k)=><div key={k}>☐ {t.texto} <span style={{color:C.textMuted}}>(pendiente)</span></div>)}
                </div>
              )}
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {[0,1,2].map(idx=>(
                  <input key={idx} value={plan.metas[r.num][idx]} onChange={e=>setMeta(r.num,idx,e.target.value)}
                    placeholder={idx<2?`Meta ${idx+1}`:"Meta 3 (opcional)"} style={{...inp,fontSize:13,padding:"8px 10px"}}/>
                ))}
              </div>
            </div>
          );
        })}
        <div style={{...card,borderLeft:`4px solid ${C.gold}`}}>
          <div style={{fontSize:14,fontWeight:600,color:C.textPrimary,marginBottom:4}}>9 · Afilar la sierra</div>
          <div style={{fontSize:11,color:C.textMuted,marginBottom:8}}>Una meta opcional por dimensión.</div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {SIERRA.map(d=>(
              <label key={d.v} style={{fontSize:12,color:C.textSecond}}>{d.t}
                <input value={plan.sierra?.[d.v]||""} onChange={e=>setPlan(p=>({...p, sierra:{...p.sierra, [d.v]:e.target.value}}))}
                  placeholder="Opcional" style={{...inp,fontSize:13,padding:"8px 10px",marginTop:2}}/>
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// ─── 5. Programación ───────────────────────────────────────────────────
// Check plan/{P}.programado ("si" | "no") + exportar la semana para Claude.
function Programacion({W, rev, plan, setPlan, onFinalizar, aviso, guardando}){
  const [copiado, setCopiado] = useState(null);
  const exportar = async () => setCopiado(await copiar(textoParaClaude(W, rev, plan)) ? "✓ Copiado al portapapeles" : "No se pudo copiar");
  const SI_NO = [{v:"si",t:"Sí",color:C.yes,bg:C.yesBg},{v:"no",t:"No",color:C.no,bg:C.noBg}];
  return (
    <>
      <div style={{...card, border:`1px solid ${plan.programado==="no"?C.warn:C.border}`, background:plan.programado==="no"?C.warnBg:C.surface}}>
        <SLabel>Check de programación</SLabel>
        <div style={{fontSize:14,fontWeight:600,color:C.textPrimary,lineHeight:1.5,marginBottom:10}}>{PROGRAMACION.pregunta}</div>
        <Opciones valor={plan.programado||null} opciones={SI_NO} onChange={v=>setPlan(p=>({...p, programado:v}))}/>
        {plan.programado==="no" && <div style={{fontSize:12,color:C.warn,marginTop:8}}>Queda como pendiente visible arriba de la semanal hasta que lo marques en Sí.</div>}
      </div>
      <div style={card}>
        <SLabel>Exportar para Claude</SLabel>
        <div style={sub}>Copia en texto plano: semana, reflexión, preocupaciones con su clasificación, metas por rol y Afilar la sierra.</div>
        <button onClick={exportar} style={{...btnPrimario,width:"auto",padding:"10px 16px",fontSize:13}}>Exportar semana para Claude</button>
        {copiado && <span style={{fontSize:12,color:copiado.startsWith("✓")?C.yes:C.no,marginLeft:10}}>{copiado}</span>}
      </div>
      <button onClick={onFinalizar} style={{...btnPrimario,background:rev.estado==="completa"?C.yes:C.navy}}>
        {guardando?"Guardando…":rev.estado==="completa"?"✓ Revisión completa · guardar cambios":"Finalizar revisión"}
      </button>
      {aviso && <div style={{fontSize:12,color:C.yes,marginTop:8}}>{aviso}</div>}
    </>
  );
}
