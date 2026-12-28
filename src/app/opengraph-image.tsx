import { ImageResponse } from "next/og";

export const alt = "Thenuki & Nipuna — Wedding Invitation · Dambokka, Kurunegala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#CFC0A0",
          padding: "42px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#EAE0C6",
            border: "4px solid #A68232",
            borderRadius: "18px",
            padding: "48px",
            color: "#2F2417",
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#7D5E1E",
              marginBottom: 18,
            }}
          >
            WEDDING INVITATION · DAMBOKKA, KURUNEGALA
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "#7D5E1E",
            }}
          >
            Thenuki &amp; Nipuna
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 30,
              color: "#3F3220",
            }}
          >
            Monday, 11 January 2027 · Poruwa at 9:25 AM
          </div>
          <div
            style={{
              marginTop: 26,
              padding: "10px 30px",
              borderRadius: 999,
              border: "2px solid #A68232",
              color: "#7D5E1E",
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.14em",
            }}
          >
            ASLIYA GOLDEN CASSANDRA · TAP TO OPEN
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
