import { useState } from "react";
import { C, card, inp, btnPrimario } from "../theme";
import { SLabel, FechaInput } from "./ui";
import { MISION_FAMILIAR, MISION_FAMILIAR_TEXTOS as T, VIVIENDO } from "../content/contenido";
import { formatDate, todayBsAs } from "../lib/fechas";
import { misionFamiliarInicial, cambiosTextoFamiliar } from "../lib/misionFamiliar";

// Hábito 2 · card "👨‍👩‍👧 Misión familiar (con Flor)".
//  modo="revision": texto + edición con historial + preguntas + check obligatorio (anual y trimestral Q2).
//  modo="lectura":  solo el texto vigente, plegado (resto de los trimestres y la Mañana).
// valor/onChange: el registro `misionFamiliar` del doc de la revisión.
const area = { ...inp, resize:"vertical", fontSize:13, lineHeight:1.5 };
const campo = { ...inp, fontSize:13, padding:"8px 10px" };
const pregunta = { fontSize:13, fontWeight:500, color:C.textPrimary, margin:"12px 0 6px", lineHeight:1.5 };
const btnLink = { background:"none", border:"none", color:C.celeste, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit", padding:0 };
const COLORES = { si:[C.yes, C.yesBg], a_medias:[C.warn, C.warnBg], no:[C.no, C.noBg] };

function Texto({ texto }){
  return <div style={{fontSize:13,color:C.textSecond,lineHeight:1.6,whiteSpace:"pre-line"}}>{texto}</div>;
}
function LinkGuia(){
  return <a href={T.guiaUrl} target="_blank" rel="noopener noreferrer" style={{...btnLink,textDecoration:"none"}}>{T.guiaLink} ↗</a>;
}

export default function MisionFamiliar({ modo="lectura", valor, onChange, contenidoCfg, onGuardarContenido, ocultarSiVacia, error }){
  const texto = MISION_FAMILIAR;
  if (modo !== "revision") {
    if (!texto && ocultarSiVacia) return null;
    return (
      <div style={card}>
        <details>
          <summary style={{fontSize:13,fontWeight:700,color:C.navy,cursor:"pointer"}}>{T.titulo}</summary>
          <div style={{marginTop:10}}>
            {texto ? <Texto texto={texto}/> : <div style={{fontSize:13,color:C.textMuted}}>{T.vacia} <LinkGuia/></div>}
          </div>
        </details>
      </div>
    );
  }
  return <Revision texto={texto} valor={valor} onChange={onChange} contenidoCfg={contenidoCfg} onGuardarContenido={onGuardarContenido} error={error}/>;
}

function Revision({ texto, valor, onChange, contenidoCfg, onGuardarContenido, error }){
  const mf = misionFamiliarInicial(valor);
  const set = (c) => onChange({ ...mf, ...c });
  const [editando, setEditando] = useState(false);
  const [borrador, setBorrador] = useState("");
  const [aviso, setAviso] = useState(null);
  const historial = contenidoCfg?.misionFamiliarHistorial || [];

  const guardarTexto = async () => {
    const cambios = cambiosTextoFamiliar(contenidoCfg, borrador, todayBsAs());
    if (!cambios) { setEditando(false); return; }
    const ok = await onGuardarContenido(cambios);
    if (ok !== false) { setEditando(false); setAviso(T.guardada); }
  };
  const marcar = (si) => set({ revisadaConFlor: si, fecha: si ? (mf.fecha || todayBsAs()) : null });

  return (
    <div style={{...card, borderLeft:`4px solid ${error?C.no:C.celeste}`}}>
      <SLabel>{T.titulo}</SLabel>
      {!editando ? <>
        {texto ? <Texto texto={texto}/> : <div style={{fontSize:13,color:C.textMuted,fontStyle:"italic"}}>{T.vacia}</div>}
        <div style={{display:"flex",gap:16,flexWrap:"wrap",marginTop:8}}>
          <button onClick={()=>{ setBorrador(texto); setEditando(true); setAviso(null); }} style={btnLink}>{texto?T.editar:T.escribir}</button>
          <LinkGuia/>
        </div>
      </> : <>
        <textarea value={borrador} onChange={e=>setBorrador(e.target.value)} rows={10} style={area}/>
        <div style={{display:"flex",gap:10,marginTop:8,alignItems:"center",flexWrap:"wrap"}}>
          <button onClick={guardarTexto} style={{...btnPrimario,width:"auto",padding:"8px 16px",fontSize:13}}>{T.guardarTexto}</button>
          <button onClick={()=>setEditando(false)} style={{...btnLink,color:C.textMuted}}>{T.cancelar}</button>
        </div>
        {texto && <div style={{fontSize:11,color:C.textMuted,marginTop:6}}>{T.historialNota}</div>}
      </>}
      {aviso && <div style={{fontSize:12,color:C.yes,marginTop:6}}>{aviso}</div>}
      {historial.length>0 && <details style={{marginTop:8}}><summary style={{fontSize:12,color:C.celeste,cursor:"pointer"}}>{T.versiones} ({historial.length})</summary>
        {[...historial].reverse().map((h,k)=><div key={k} style={{fontSize:12,color:C.textSecond,whiteSpace:"pre-line",padding:"8px 0",borderTop:`1px solid ${C.border}`}}><strong>{T.hasta} {formatDate(h.hasta)}</strong>{"\n"}{h.texto}</div>)}
      </details>}

      <div style={pregunta}>{T.laEstamosViviendo}</div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {VIVIENDO.map(o=>{ const on = mf.laEstamosViviendo===o.v, [c,bg] = COLORES[o.v]; return (
          <button key={o.v} onClick={()=>set({laEstamosViviendo:on?null:o.v})} style={{padding:"6px 14px",borderRadius:8,border:`1px solid ${on?c:C.border}`,cursor:"pointer",
            background:on?bg:C.surfaceAlt,color:on?c:C.textMuted,fontSize:13,fontWeight:600,fontFamily:"inherit"}}>{o.t}</button>
        ); })}
      </div>
      <div style={pregunta}>{T.cambios}</div>
      <textarea value={mf.cambios} onChange={e=>set({cambios:e.target.value})} rows={2} placeholder={T.cambiosPlaceholder} style={area}/>
      <div style={pregunta}>{T.meta}</div>
      <input value={mf.metaFamiliar} onChange={e=>set({metaFamiliar:e.target.value})} placeholder={T.metaPlaceholder} style={campo}/>

      <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",marginTop:14,padding:"10px 12px",borderRadius:8,
        background:mf.revisadaConFlor?C.yesBg:C.surfaceAlt, border:`1px solid ${error?C.no:mf.revisadaConFlor?C.yes:C.border}`}}>
        <label style={{display:"flex",gap:8,alignItems:"center",fontSize:14,fontWeight:700,color:mf.revisadaConFlor?C.yes:C.textPrimary,cursor:"pointer",flex:"1 1 180px"}}>
          <input type="checkbox" checked={mf.revisadaConFlor} onChange={e=>marcar(e.target.checked)} style={{width:18,height:18}}/>{T.check}
        </label>
        {mf.revisadaConFlor && (
          <label style={{display:"flex",gap:6,alignItems:"center",fontSize:12,color:C.textSecond}}>
            {T.fecha}
            <FechaInput value={mf.fecha||""} onChange={v=>set({fecha:v||null})} style={{...campo,width:120}}/>
          </label>
        )}
      </div>
      {error && <div style={{fontSize:13,color:C.no,marginTop:8}}>{error}</div>}
      <div style={{fontSize:11,color:C.textMuted,marginTop:8,fontStyle:"italic"}}>{T.ayuda}</div>
    </div>
  );
}
