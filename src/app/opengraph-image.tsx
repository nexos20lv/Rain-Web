import { ImageResponse } from "next/og";

export const alt = "Rain — Minimalist desktop music player for Windows";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b0d10",
          backgroundImage:
            "radial-gradient(circle at 50% -10%, rgba(184, 205, 228, 0.22), transparent 58%)",
          padding: "56px 64px",
          color: "#f2f4f7",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#111419",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="#b8cde4"
            >
              <g transform="rotate(14 12 12)">
                <rect x="2.2" y="8.6" width="2.7" height="5.6" rx="1.35" />
                <rect x="6.4" y="5.8" width="2.7" height="10.8" rx="1.35" />
                <rect x="10.6" y="2.4" width="2.7" height="19.2" rx="1.35" />
                <rect x="14.8" y="6.8" width="2.7" height="10.8" rx="1.35" />
                <rect x="19.0" y="9.8" width="2.7" height="5.6" rx="1.35" />
              </g>
            </svg>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              Rain
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              backgroundColor: "#111419",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              fontSize: "18px",
              color: "#9aa3b2",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: "#b8cde4",
              }}
            />
            <span>Windows 10 / 11 · Open Source</span>
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>A desktop music player</span>
            <span style={{ color: "#9aa3b2" }}>built for listening.</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#9aa3b2",
              maxWidth: "820px",
            }}
          >
            Synced lyrics, 10-band equalizer, lossless FLAC/ALAC/WAV playback, and a
            fullscreen 3D stage. Zero ads, zero accounts.
          </div>
        </div>

        {/* Bottom feature pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Synced Lyrics", "10-Band EQ", "Lossless", "4 Themes"].map((label) => (
              <div
                key={label}
                style={{
                  padding: "8px 16px",
                  borderRadius: "999px",
                  backgroundColor: "#111419",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  fontSize: "17px",
                  color: "#b8cde4",
                }}
              >
                {label}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "18px",
              color: "#5f6878",
            }}
          >
            github.com/neizsql/rain
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
