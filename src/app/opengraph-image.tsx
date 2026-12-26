import { ImageResponse } from "next/og";

export const alt = "Kavindi & Dineth — Wedding Invitation · Yapahuwa, Maho";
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
          backgroundColor: "#DDD5C7",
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
            backgroundColor: "#F6F2E8",
            border: "4px solid #B48A3C",
            borderRadius: "18px",
            padding: "48px",
            color: "#242220",
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#856120",
              marginBottom: 18,
            }}
          >
            WEDDING INVITATION · YAPAHUWA, MAHO
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "#242220",
            }}
          >
            Kavindi &amp; Dineth
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 30,
              color: "#4E4943",
            }}
          >
            Saturday, 14 August 2027 · Poruwa at 9:42 AM
          </div>
          <div
            style={{
              marginTop: 26,
              padding: "10px 30px",
              borderRadius: 999,
              border: "2px solid #B48A3C",
              color: "#856120",
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.14em",
            }}
          >
            HOTEL YAPAHUWA PARADISE · TAP TO OPEN
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
