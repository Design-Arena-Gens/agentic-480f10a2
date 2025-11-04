import { ImageResponse } from "next/server";

export const runtime = "edge";

function toInt(value: string | null, fallback: number): number {
  if (!value) return fallback;
  const n = parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const width = toInt(searchParams.get("w"), 1600);
  const height = toInt(searchParams.get("h"), 900);

  const bg = (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background:
          "radial-gradient(1200px 800px at 20% 20%, #0ea5e9 0%, transparent 60%), radial-gradient(1000px 700px at 80% 80%, #a78bfa 0%, transparent 60%), #0b1220",
        color: "#e6e8ee",
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
      }}
    >
      {/* Accent blobs */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          background: "radial-gradient(600px 600px at 15% 75%, #22d3ee, transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          background: "radial-gradient(800px 800px at 85% 25%, #60a5fa, transparent)",
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 48,
          padding: 80,
        }}
      >
        {/* Left: Icon grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {['??', '??', '??', '??', '??', '??', '??', '??', '??'].map((e, i) => (
            <div
              key={i}
              style={{
                width: 140,
                height: 140,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 24,
                background: "rgba(255,255,255,0.06)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
              }}
            >
              <div style={{ fontSize: 80 }}>{e}</div>
            </div>
          ))}
        </div>

        {/* Right: Brand and tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              background: "rgba(255,255,255,0.08)",
              padding: "8px 14px",
              borderRadius: 9999,
              border: "1px solid rgba(255,255,255,0.12)",
              width: "fit-content",
            }}
          >
            <span style={{ fontSize: 22, opacity: 0.9 }}>Fast, Fresh, Friendly</span>
          </div>

          <h1 style={{ fontSize: 120, margin: "18px 0 6px 0", lineHeight: 1 }}>Rewa Rabbits</h1>
          <p style={{ fontSize: 44, margin: 0, opacity: 0.9 }}>Grocery Delivery</p>

          <div style={{ height: 18 }} />

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 30, opacity: 0.95 }}>www.rearabbits.com</span>
          </div>

          <div style={{ height: 24 }} />

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "linear-gradient(135deg,#22d3ee,#60a5fa)",
              color: "#0b1220",
              padding: "12px 16px",
              borderRadius: 12,
            }}
          >
            <span style={{ fontSize: 28, fontWeight: 800 }}>Order Now</span>
            <span style={{ fontSize: 28 }}>?</span>
          </div>
        </div>
      </div>
    </div>
  );

  return new (ImageResponse as any)(bg as any, { width, height });
}
