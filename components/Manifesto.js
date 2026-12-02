"use client";
import { useRef, useState } from "react";

export default function Manifesto({ text, stickers }) {
  const stage = useRef(null);
  const drag = useRef(null);
  const [pos, setPos] = useState(() => stickers.map((_, i) => ({ x: 4 + ((i * 23) % 70), y: 8 + ((i * 31) % 60), r: ((i * 7) % 13) - 6 })));

  function down(e, i) {
    const el = e.currentTarget.getBoundingClientRect();
    drag.current = { i, dx: e.clientX - el.left, dy: e.clientY - el.top };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    const d = drag.current;
    if (!d) return;
    const r = stage.current.getBoundingClientRect();
    const x = Math.min(85, Math.max(0, ((e.clientX - d.dx - r.left) / r.width) * 100));
    const y = Math.min(80, Math.max(0, ((e.clientY - d.dy - r.top) / r.height) * 100));
    setPos((p) => p.map((s, j) => (j === d.i ? { ...s, x, y } : s)));
  }

  return (
    <div>
      <p className="manifesto">{text}</p>
      <div className="stage" ref={stage} onPointerMove={move} onPointerUp={() => (drag.current = null)}>
        {stickers.map((s, i) => (
          <div key={i} className={`sticker s${i % 4}`} onPointerDown={(e) => down(e, i)}
            style={{ left: `${pos[i]?.x ?? 0}%`, top: `${pos[i]?.y ?? 0}%`, transform: `rotate(${pos[i]?.r ?? 0}deg)` }}>{s.text}</div>
        ))}
        <em>Seret stikernya sesukamu.</em>
      </div>
    </div>
  );
}
