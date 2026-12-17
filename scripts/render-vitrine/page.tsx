// Página usada só para gerar os placeholders. Para regenerar: copie para src/app/render-vitrine/page.tsx,
// rode `npm run dev` e `python3 scripts/gerar-vitrine.py http://localhost:3000 public`, depois apague a cópia.
import { Flyer } from "@/components/Flyer";
import { CICLO, GALERIA, VIDEOS } from "@/data/vitrine";

export default function Render() {
  const itens = [...Object.values(CICLO), ...GALERIA];
  return (
    <div style={{ background: "#333", padding: 20, display: "grid", gap: 20 }}>
      {itens.map((i) => (
        <div key={i.id} data-shot={i.src} style={{ width: 1080 }}>
          <Flyer {...i.props} />
        </div>
      ))}
      {VIDEOS.map((v) => (
        <div
          key={v.id}
          data-shot={v.poster}
          style={{ width: 1080, height: 1920, background: v.cor, color: "#fff", position: "relative", overflow: "hidden", fontFamily: "var(--fonte)" }}
        >
          <span style={{ position: "absolute", width: 1400, height: 1400, right: -700, top: 300, borderRadius: "50%", border: "110px solid rgba(255,255,255,.14)" }} />
          <span style={{ position: "absolute", left: 0, right: 0, top: 960, height: 22, background: "rgba(255,255,255,.14)" }} />
          <span style={{ position: "absolute", left: 90, top: 90, width: 200, height: 200, borderRadius: "50%", background: "#3DFF7A", display: "grid", placeItems: "center" }}>
            <span style={{ width: 0, height: 0, marginLeft: 18, borderLeft: "64px solid #000", borderTop: "40px solid transparent", borderBottom: "40px solid transparent" }} />
          </span>
          <p style={{ position: "absolute", left: 90, right: 90, bottom: 120, fontSize: 205, lineHeight: 0.84, fontWeight: 900, fontStretch: "62%", letterSpacing: "-0.03em" }}>{v.titulo}</p>
        </div>
      ))}
    </div>
  );
}
