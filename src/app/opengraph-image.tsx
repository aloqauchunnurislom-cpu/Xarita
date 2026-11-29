import { ImageResponse } from "next/og";
import { t } from "@/i18n";

export const alt = t.site.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Light-theme line colours (globals.css --l0…--l4); this image is rendered once, outside any theme.
const LINES = ["#d52b1e", "#c77700", "#0b7a3a", "#1565c0", "#7b3fa0"];
const CODES = ["A1", "A2", "B1"];
// The route's corners, as on the home page diagram (octilinear), scaled into the right half.
const PTS: [number, number][] = [
  [650, 470],
  [800, 470],
  [880, 390],
  [1010, 390],
  [1080, 320],
  [1080, 150],
];

/** The sharing picture: paper, the route map and the name — the site's own design, no photos. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f5f1", position: "relative", fontFamily: "sans-serif" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 38 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 32} 0 V630`} stroke="#e6e4dc" strokeWidth="1" />
          ))}
          {Array.from({ length: 20 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 32} H1200`} stroke="#e6e4dc" strokeWidth="1" />
          ))}
          {PTS.slice(0, -1).map((a, i) => {
            const b = PTS[i + 1];
            return <path key={i} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={LINES[i]} strokeWidth="20" strokeLinecap="round" />;
          })}
          {PTS.slice(1, -1).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 1 || i === 3 ? 22 : 15} fill="#ffffff" stroke="#16181d" strokeWidth="7" />
          ))}
          <rect x={PTS[0][0] - 6} y={PTS[0][1] - 30} width="12" height="60" rx="6" fill="#16181d" />
          <rect x={PTS[5][0] - 30} y={PTS[5][1] - 6} width="60" height="12" rx="6" fill="#16181d" />
          {PTS.slice(0, -1).map((a, i) => {
            const b = PTS[i + 1];
            const mx = (a[0] + b[0]) / 2;
            const my = (a[1] + b[1]) / 2;
            return <circle key={`s${i}`} cx={mx} cy={my} r="11" fill="#ffffff" stroke={LINES[i]} strokeWidth="6" />;
          })}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 64px", position: "relative", width: 620 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 22, height: 22, borderRadius: 11, background: "#d52b1e" }} />
            <div style={{ display: "flex", width: 22, height: 22, borderRadius: 11, background: "#1565c0" }} />
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 8, color: "#16181d" }}>XARITA</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 52, fontSize: 64, lineHeight: 1.1, color: "#16181d", letterSpacing: -1.5 }}>
            <span>Ingliz tili —</span>
            <span>bitta aniq marshrut</span>
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 28, color: "#464b55" }}>A1 dan B1 gacha · shartlari bilan chizilgan xarita · bepul</div>
          <div style={{ display: "flex", gap: 12, marginTop: 44 }}>
            {CODES.map((c, i) => (
              <div
                key={c}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  background: LINES[i],
                  color: i === 1 ? "#16181d" : "#ffffff",
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
