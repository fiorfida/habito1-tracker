// Copiar texto al portapapeles (con alternativa para navegadores sin Clipboard API).
export async function copiar(texto){
  try { await navigator.clipboard.writeText(texto); return true; } catch {}
  try {
    const t = document.createElement("textarea"); t.value = texto; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select(); const ok = document.execCommand("copy"); t.remove(); return ok;
  } catch { return false; }
}
