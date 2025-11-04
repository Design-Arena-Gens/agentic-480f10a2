import Link from "next/link";

export default function Page() {
  const imageUrl = "/api/image?w=1600&h=900";
  return (
    <main style={{
      minHeight: "100svh",
      display: "grid",
      placeItems: "center",
      padding: "24px"
    }}>
      <div style={{ maxWidth: 960, width: "100%" }}>
        <h1 style={{ fontSize: 36, margin: 0, lineHeight: 1.25 }}>Rewa Rabbits ? Grocery Delivery</h1>
        <p style={{ opacity: 0.85, marginTop: 8 }}>Brand image preview and download. Website: <a href="https://www.rearabbits.com" target="_blank" rel="noreferrer" style={{ color: "#7dd3fc" }}>www.rearabbits.com</a></p>

        <div style={{
          marginTop: 20,
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        }}>
          <img src={imageUrl} alt="Rewa Rabbits Grocery Delivery Image" style={{ width: "100%", height: "auto", display: "block" }} />
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
          <a href={imageUrl} download="rewa-rabbits-image.png" style={buttonStyle}>Download PNG</a>
          <a href="/rewa-rabbits-image.svg" download style={buttonStyleAlt}>Download SVG</a>
          <Link href="/api/image?w=1200&h=630" style={buttonStyle}>Open 1200?630</Link>
        </div>
      </div>
    </main>
  );
}

const buttonStyle: React.CSSProperties = {
  background: "linear-gradient(135deg,#22d3ee,#60a5fa)",
  color: "#0b1220",
  fontWeight: 700,
  textDecoration: "none",
  padding: "10px 14px",
  borderRadius: 10,
  display: "inline-block",
};

const buttonStyleAlt: React.CSSProperties = {
  background: "#111827",
  color: "#e5e7eb",
  fontWeight: 600,
  textDecoration: "none",
  padding: "10px 14px",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 10,
  display: "inline-block",
};
