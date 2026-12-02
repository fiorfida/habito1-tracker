// Hábito 2 · Autoexamen de centros. Componente controlado: lo usan el paso "Centro"
// de la revisión trimestral y la card fuera de ventana (Periódica → Trimestral).
import { useState } from "react";
import { C, card, inp, btnPrimario } from "../theme";
import { SLabel, FechaInput } from "./ui";
import {
  FACTORES, CENTROS, PRINCIPIOS, CIERRE_DECISION, ESTADOS_DECISION, CENTROS_TEXTOS as T,
  MAX_CENTROS_ACTIVOS, MAX_DECISIONES,
} from "../content/contenido";
import { formatDate, todayBsAs } from "../lib/fechas";
import { nombreTrimestre } from "../lib/periodos";
import { nuevoId } from "../lib/datos";
import { nuevaDecision, decisionValida, examenCompleto } from "../lib/centros";

const area = { ...inp, resize:"vertical", fontSize:13, lineHeight:1.5 };
const sub = { fontSize:12, color:C.textMuted, marginBottom:10, lineHeight:1.5 };
const pregunta = { fontSize:14, fontWeight:500, color:C.textPrimary, margin:"10px 0 6px", lineHeight:1.5 };
const etiqueta = { fontSize:12, fontWeight:600, color:C.textSecond, margin:"8px 0 4px" };
const chip = (activo) => ({
  padding:"6px 12px", borderRadius:8, border:`1px solid ${activo?C.navy:C.border}`, cursor:"pointer",
  background:activo?C.celestePale:C.surfaceAlt, color:activo?C.navy:C.textMuted, fontSize:12, fontWeight:600, fontFamily:"inherit",
});
const Aviso = ({children}) => <div style={{fontSize:12,color:C.warn,background:C.warnBg,borderRadius:8,padding:"8px 10px",marginTop:8}}>{children}</div>;
const Vacio = ({children}) => <div style={{fontSize:12,color:C.textMuted,fontStyle:"italic",background:C.surfaceAlt,borderRadius:8,padding:"8px 10px"}}>{children}</div>;
const nombreCentro = (v) => CENTROS.find(c=>c.v===v)?.t || v;
export const textoEstado = (v) => ESTADOS_DECISION.find(e=>e.v===v)?.t || "—";

export default function AutoexamenCentros({K, examen, setExamen, anterior, datos}){
  const set = (c) => setExamen(e=>({...e, ...c}));
  return (
    <>
      <div style={sub}>{T.intro}{examen.lineaBase && <> · <strong style={{color:C.navy}}>{T.lineaBase} ({formatDate(examen.fecha)})</strong></>}</div>
      <Cierre examen={examen} set={set} anterior={anterior}/>
      <Factores examen={examen} setExamen={setExamen} anterior={anterior}/>
      <Datos datos={datos}/>
      <LecturaCentros examen={examen} set={set}/>
      <div style={card}>
        <SLabel>{T.anclaTitulo}</SLabel>
        <div style={{...sub,fontStyle:"italic"}}>{T.anclaAyuda}</div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {PRINCIPIOS.map(p=><button key={p} onClick={()=>set({principioAncla:examen.principioAncla===p?"":p})} style={chip(examen.principioAncla===p)}>{p}</button>)}
        </div>
      </div>
      <div style={card}>
        <SLabel>{T.conclusionTitulo}</SLabel>
        <textarea value={examen.conclusion} onChange={e=>set({conclusion:e.target.value})} rows={4} placeholder={T.conclusionPlaceholder} style={area}/>
      </div>
      <Decisiones examen={examen} set={set}/>
    </>
  );
}

// a) Cierre del trimestre anterior
function Cierre({examen, set, anterior}){
  const previas = anterior?.doc?.decisiones || [];
  const cambiar = (id, c) => set({cierreAnterior: examen.cierreAnterior.map(x=>x.decisionId===id?{...x,...c}:x)});
  return (
    <div style={card}>
      <SLabel>{T.cierreTitulo}{anterior && ` · ${nombreTrimestre(anterior.K)}`}</SLabel>
      {examen.cierreAnterior.length===0 ? <Vacio>{T.sinAnterior}</Vacio> : examen.cierreAnterior.map(c=>{
        const d = previas.find(x=>x.id===c.decisionId);
        return (
          <div key={c.decisionId} style={{padding:"8px 0",borderTop:`1px solid ${C.border}`}}>
            <div style={{fontSize:13,fontWeight:600,color:C.navy,marginBottom:2}}>{d?.texto || "—"}</div>
            {d?.comoSeQueLaCumpli && <div style={{fontSize:11,color:C.textMuted,marginBottom:6}}>Cómo sé: {d.comoSeQueLaCumpli}{d.estado?` · última semanal: ${textoEstado(d.estado)}`:""}</div>}
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {CIERRE_DECISION.map(o=><button key={o.v} onClick={()=>cambiar(c.decisionId,{estado:c.estado===o.v?null:o.v})} style={chip(c.estado===o.v)}>{o.t}</button>)}
            </div>
            <input value={c.queCambio||""} onChange={e=>cambiar(c.decisionId,{queCambio:e.target.value})} placeholder={T.queCambio} style={{...inp,fontSize:12,marginTop:6}}/>
          </div>
        );
      })}
    </div>
  );
}

// b) Los 4 factores
function Factores({examen, setExamen, anterior}){
  const cambiar = (id, c) => setExamen(e=>({...e, factores:{...e.factores, [id]:{...e.factores[id], ...c}}}));
  return (
    <div style={card}>
      <SLabel>{T.factoresTitulo}</SLabel>
      {FACTORES.map((f,i)=>{
        const v = examen.factores[f.id] || {}, prev = anterior?.doc?.factores?.[f.id];
        return (
          <div key={f.id} style={{padding:"10px 0",borderTop:i?`1px solid ${C.border}`:"none"}}>
            <div style={{fontSize:15,fontWeight:700,color:C.navy}}>{f.titulo}</div>
            <div style={{fontSize:12,color:C.textMuted,lineHeight:1.5}}>{f.definicion}</div>
            {prev?.respuesta && (
              <div style={{fontSize:11,color:C.textSecond,background:C.surfaceAlt,borderRadius:8,padding:"6px 10px",marginTop:6,lineHeight:1.5}}>
                <strong>{T.anterior} ({nombreTrimestre(anterior.K)}):</strong> {prev.respuesta}{prev.situacion && <span style={{color:C.textMuted}}> · {prev.situacion}</span>}
              </div>
            )}
            <div style={pregunta}>{f.pregunta}</div>
            <div style={etiqueta}>{T.respuesta}</div>
            <textarea value={v.respuesta||""} onChange={e=>cambiar(f.id,{respuesta:e.target.value})} rows={2} style={area}/>
            <div style={etiqueta}>{T.situacion}</div>
            <textarea value={v.situacion||""} onChange={e=>cambiar(f.id,{situacion:e.target.value})} rows={2} style={area}/>
          </div>
        );
      })}
    </div>
  );
}

// c) Datos automáticos del trimestre
function Datos({datos:d}){
  const Bloque = ({t, children}) => (
    <div style={{background:C.surfaceAlt,borderRadius:8,padding:"10px 12px"}}>
      <div style={{fontSize:12,fontWeight:700,color:C.textSecond,marginBottom:6}}>{t}</div>{children}
    </div>
  );
  const Fila = ({a, b}) => <div style={{display:"flex",justifyContent:"space-between",gap:8,fontSize:12,padding:"2px 0"}}><span style={{color:C.textPrimary}}>{a}</span><strong style={{color:C.navy,flexShrink:0}}>{b}</strong></div>;
  const nada = (t) => <div style={{fontSize:12,color:C.textMuted,fontStyle:"italic"}}>{t}</div>;
  const Rachas = ({x, t}) => (
    <div style={{marginTop:4}}>
      <Fila a={t} b={`${x.total} días`}/>
      {x.rachas.map(r=><div key={r.desde} style={{fontSize:12,color:C.no,fontWeight:600,paddingLeft:8}}>▲ {formatDate(r.desde).slice(0,5)} al {formatDate(r.hasta).slice(0,5)} ({r.n} días seguidos)</div>)}
    </div>
  );
  return (
    <div style={card}>
      <SLabel>{T.datosTitulo}</SLabel>
      <div style={sub}>{d.diasEvaluados ? `Del ${formatDate(d.desde)} al ${formatDate(d.hasta)} · solo lectura, del tracker.` : "Todavía no hay días cerrados en este trimestre."}</div>
      <div className="grid-2">
        <Bloque t={`Tiempo por rol (planes semanales: ${d.semanasConPlan})`}>
          {d.roles.length ? d.roles.map(r=><Fila key={r.num} a={r.nombre} b={`${r.pct}%`}/>) : nada("Sin planes semanales en el trimestre.")}
        </Bloque>
        <Bloque t={`Salidas ante pedidos (${d.totalPedidos})`}>
          {d.totalPedidos ? d.salidas.map(s=><Fila key={s.v} a={s.t} b={`${s.n} · ${s.pct}%`}/>) : nada("Sin pedidos registrados.")}
        </Bloque>
        <Bloque t={`Mi fin para hoy (${d.fin.dias} días)`}>
          {d.fin.dias ? <>
            {d.fin.roles.map(r=><Fila key={r.num} a={r.nombre} b={`${r.n} · ${r.pct}%`}/>)}
            <div style={{fontSize:12,color:C.textSecond,marginTop:6}}>
              Vivido: <strong style={{color:C.yes}}>Sí {d.fin.vivido.pctSi}%</strong> · <strong style={{color:C.warn}}>A medias {d.fin.vivido.pctParcial}%</strong> · <strong style={{color:C.no}}>No {d.fin.vivido.pctNo}%</strong>
              {d.fin.vivido.sinDato>0 && <span style={{color:C.textMuted}}> · {d.fin.vivido.sinDato} sin respuesta</span>}
            </div>
          </> : nada("Sin fines definidos en el trimestre.")}
        </Bloque>
        <Bloque t="Días sin registro">
          <Rachas x={d.sinRegistro.manana} t="Mañana"/>
          <Rachas x={d.sinRegistro.noche} t="Noche"/>
          {(d.sinRegistro.manana.rachas.length+d.sinRegistro.noche.rachas.length)>0 && <div style={{fontSize:11,color:C.textMuted,marginTop:4}}>▲ = 2 o más días seguidos: los picos donde el sistema colapsa.</div>}
        </Bloque>
      </div>
    </div>
  );
}

// d) Lectura de centros
function LecturaCentros({examen, set}){
  const [aviso, setAviso] = useState(false);
  const activos = examen.centros || [];
  const alternar = (v) => {
    if (activos.some(c=>c.centro===v)) { setAviso(false); return set({centros:activos.filter(c=>c.centro!==v)}); }
    if (activos.length>=MAX_CENTROS_ACTIVOS) return setAviso(true);
    set({centros:[...activos, {centro:v, situacion:""}]});
  };
  const deseado = CENTROS.find(c=>c.deseado);
  return (
    <div style={card}>
      <SLabel>{T.centrosTitulo}</SLabel>
      <div style={sub}>{T.centrosAyuda}</div>
      <div style={{fontSize:13,color:C.yes,background:C.yesBg,borderRadius:8,padding:"8px 10px",marginBottom:10}}>
        <strong>★ {deseado.t}</strong> · {deseado.linea}
      </div>
      {CENTROS.filter(c=>!c.deseado).map(c=>{
        const a = activos.find(x=>x.centro===c.v);
        return (
          <div key={c.v} style={{padding:"6px 0",borderTop:`1px solid ${C.border}`}}>
            <label style={{display:"flex",gap:10,alignItems:"flex-start",cursor:"pointer"}}>
              <input type="checkbox" checked={!!a} onChange={()=>alternar(c.v)} style={{marginTop:3,width:18,height:18,flexShrink:0}}/>
              <span style={{fontSize:13,color:C.textPrimary,lineHeight:1.4}}><strong style={{color:a?C.navy:C.textPrimary}}>{c.t}</strong> <span style={{color:C.textMuted}}>· {c.linea}</span></span>
            </label>
            {a && <input value={a.situacion} onChange={e=>set({centros:activos.map(x=>x.centro===c.v?{...x,situacion:e.target.value}:x)})}
              placeholder="Situación concreta en que aparece" style={{...inp,fontSize:12,marginTop:6}}/>}
          </div>
        );
      })}
      {aviso && <Aviso>{T.centrosMax}</Aviso>}
    </div>
  );
}

// g) Decisiones (1 a 2)
function Decisiones({examen, set}){
  const [aviso, setAviso] = useState(false);
  const ds = examen.decisiones || [];
  const cambiar = (id, c) => set({decisiones:ds.map(d=>d.id===id?{...d,...c}:d)});
  const agregar = () => { if (ds.length>=MAX_DECISIONES) return setAviso(true); set({decisiones:[...ds, nuevaDecision(nuevoId())]}); };
  const completo = examenCompleto(examen);
  return (
    <div style={{...card,borderLeft:`4px solid ${completo?C.yes:C.gold}`}}>
      <SLabel>{T.decisionesTitulo}</SLabel>
      <div style={sub}>{T.decisionesAyuda}</div>
      {ds.map((d,i)=>(
        <div key={d.id} style={{padding:"10px 0",borderTop:`1px solid ${C.border}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:12,fontWeight:700,color:decisionValida(d)?C.yes:C.textSecond}}>{decisionValida(d)?"✓ ":""}Decisión {i+1}</span>
            <button onClick={()=>{ setAviso(false); set({decisiones:ds.filter(x=>x.id!==d.id)}); }} style={{background:"none",border:"none",color:C.textMuted,cursor:"pointer",fontSize:13}} aria-label="Quitar decisión">✕</button>
          </div>
          <textarea value={d.texto} onChange={e=>cambiar(d.id,{texto:e.target.value})} rows={3} placeholder={T.textoPlaceholder} style={{...area,marginTop:4}}/>
          <div style={etiqueta}>{T.comoSe}</div>
          <input value={d.comoSeQueLaCumpli} onChange={e=>cambiar(d.id,{comoSeQueLaCumpli:e.target.value})} style={{...inp,fontSize:13}}/>
          <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",marginTop:8}}>
            <span style={{fontSize:12,color:C.textSecond}}>Fecha</span>
            <FechaInput value={d.fecha||""} onChange={v=>cambiar(d.id,{fecha:v||null})} style={{...inp,fontSize:13,width:130}}/>
          </div>
          <label style={{display:"flex",gap:8,alignItems:"center",marginTop:8,fontSize:13,color:C.textPrimary,cursor:"pointer"}}>
            <input type="checkbox" checked={d.enMiCirculo!==false} onChange={e=>cambiar(d.id,{enMiCirculo:e.target.checked})} style={{width:18,height:18}}/>{T.enMiCirculo}
          </label>
          {d.enMiCirculo===false && <Aviso>{T.avisoCirculo}</Aviso>}
          {d.estado && d.estado!=="pendiente" && <div style={{fontSize:11,color:C.textMuted,marginTop:6}}>Estado (semanal): {textoEstado(d.estado)}</div>}
        </div>
      ))}
      <button onClick={agregar} style={{...btnPrimario,background:C.surfaceAlt,color:C.navy,fontSize:13,padding:10,marginTop:8}}>{T.agregar}</button>
      {aviso && <Aviso>{T.avisoTercera}</Aviso>}
      {!completo && <div style={{fontSize:12,color:C.warn,marginTop:8}}>{T.avisoIncompleto}</div>}
    </div>
  );
}

// Resumen de solo lectura (Salida de la trimestral).
export function ResumenDecisiones({examen}){
  const ds = (examen?.decisiones || []).filter(d=>d.texto?.trim());
  return (
    <div style={{...card,borderLeft:`4px solid ${C.gold}`}}>
      <SLabel>{T.salidaTitulo}</SLabel>
      {ds.length===0 ? <Vacio>{T.avisoIncompleto}</Vacio> : ds.map((d,i)=>(
        <div key={d.id} style={{padding:"6px 0",borderTop:i?`1px solid ${C.border}`:"none"}}>
          <div style={{fontSize:13,fontWeight:600,color:C.navy}}>{i+1}. {d.texto}</div>
          <div style={{fontSize:12,color:C.textSecond}}>Cómo sé: {d.comoSeQueLaCumpli||"—"} · {d.fecha?formatDate(d.fecha):T.sinFecha}{d.enMiCirculo===false?" · ⚠ fuera de mi círculo":""}</div>
        </div>
      ))}
      {examen?.principioAncla && <div style={{fontSize:12,color:C.textSecond,marginTop:8}}>Principio ancla: <strong style={{color:C.navy}}>{examen.principioAncla}</strong></div>}
      {(examen?.centros||[]).length>0 && <div style={{fontSize:12,color:C.textSecond,marginTop:4}}>Centros activos: {examen.centros.map(c=>nombreCentro(c.centro)).join(", ")}</div>}
    </div>
  );
}

// Card fuera de ventana: el examen abierto, con su propio botón de guardar.
export function AutoexamenSuelto({K, examenIni, anterior, datos, onGuardar}){
  const [abierto, setAbierto] = useState(false);
  const [examen, setExamen] = useState(examenIni);
  const [estado, setEstado] = useState(null);
  const guardar = async () => {
    setEstado("guardando");
    const ok = await onGuardar(K, {...examen, ts:todayBsAs()});
    setEstado(ok ? "ok" : "error");
  };
  return (
    <div style={{marginBottom:20}}>
      <div style={{...card,borderLeft:`4px solid ${C.gold}`,display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"}}>
        <div>
          <div style={{fontSize:14,fontWeight:600,color:C.navy}}>🎯 Autoexamen de centros · {nombreTrimestre(K)}</div>
          <div style={{fontSize:12,color:C.textMuted}}>
            {examen.lineaBase ? `${T.lineaBase} · ${formatDate(examen.fecha)}` : formatDate(examen.fecha)}
            {" · "}{examenCompleto(examen) ? `${examen.decisiones.filter(decisionValida).length} decisión(es)` : "sin decisiones"}
          </div>
        </div>
        <button onClick={()=>setAbierto(a=>!a)} style={{...btnPrimario,width:"auto",padding:"8px 14px",fontSize:13,background:abierto?C.surfaceAlt:C.navy,color:abierto?C.textSecond:C.white}}>{abierto?"Cerrar":"Abrir"}</button>
      </div>
      {abierto && <>
        <AutoexamenCentros K={K} examen={examen} setExamen={(fn)=>{ setEstado(null); setExamen(fn); }} anterior={anterior} datos={datos}/>
        <button onClick={guardar} style={btnPrimario}>{estado==="guardando"?"Guardando…":"Guardar autoexamen"}</button>
        {estado==="ok" && <div style={{fontSize:12,color:C.yes,marginTop:8}}>✓ Autoexamen guardado.</div>}
        {estado==="error" && <div style={{fontSize:12,color:C.no,marginTop:8}}>No llegó a la nube: quedó en la cola de pendientes.</div>}
      </>}
    </div>
  );
}
