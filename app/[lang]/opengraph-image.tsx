import { ImageResponse } from "next/og";
import { profile as profileData } from "@/data/profile";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getContent } from "@/lib/content";

export const alt = `${profileData.name}, AI / Data Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { profile } = getContent(hasLocale(lang) ? lang : defaultLocale);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#fff1e5",
        color: "#1a1817",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#b42d19" }}>
        <div style={{ width: 12, height: 12, background: "#b42d19", borderRadius: 0 }} />
        {profile.role}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>{profile.firstName.toUpperCase()}</div>
        <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95, color: "#5e5650" }}>
          {profile.lastName.toUpperCase()}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#5e5650" }}>
        <span>{profile.tagline}</span>
        <span style={{ color: "#1a1817" }}>{profile.location}</span>
      </div>
    </div>,
    size,
  );
}
