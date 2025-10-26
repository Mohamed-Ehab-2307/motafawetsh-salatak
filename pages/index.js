// pages/index.js
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [today, setToday] = useState({ hijri: "", gregorian: "" });
  const [locationName, setLocationName] = useState("Bilqas, Egypt");

  const formatTime12 = (time24) => {
    if (!time24) return "—";
    const m = time24.match(/(\d{1,2}):(\d{2})/);
    if (!m) return time24;
    let hour = parseInt(m[1], 10);
    const minute = m[2];
    const suffix = hour >= 12 ? "م" : "ص";
    const hour12 = ((hour + 11) % 12) + 1;
    return `${hour12}:${minute} ${suffix}`;
  };

  useEffect(() => {
    async function fetchTimes(lat, lon, city, country) {
      try {
        const url = city
          ? `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=5`
          : `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=5`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.data) {
          setPrayerTimes(data.data.timings);
          const hij = data.data.date.hijri;
          const gr = data.data.date.gregorian;
          setToday({
            hijri: `${hij.day} ${hij.month.ar} ${hij.year} هـ`,
            gregorian: `${gr.weekday.en || gr.weekday.ar || ""}، ${gr.date}`,
          });
        }
      } catch (err) {
        console.error("fetch error", err);
      }
    }

    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLocationName("موقعك الحالي");
          fetchTimes(latitude, longitude, null, null);
        },
        () => {
          setLocationName("Bilqas, Egypt");
          fetchTimes(null, null, "Bilqas", "Egypt");
        },
        { maximumAge: 1000 * 60 * 60 }
      );
    } else {
      setLocationName("Bilqas, Egypt");
      fetchTimes(null, null, "Bilqas", "Egypt");
    }
  }, []);

  const prayers = [
    { key: "Fajr", label: "الفجر" },
    { key: "Sunrise", label: "الشروق" },
    { key: "Dhuhr", label: "الظهر" },
    { key: "Asr", label: "العصر" },
    { key: "Maghrib", label: "المغرب" },
    { key: "Isha", label: "العشاء" },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f7f8f4",
        fontFamily: "Tajawal, sans-serif",
        minHeight: "100vh",
        padding: "36px 16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        direction: "rtl",
      }}
    >
      <h1 style={{ color: "#00695c", fontSize: "2.4rem", margin: 0 }}>
        🕌 متفوتش صلاتك
      </h1>
      <p style={{ marginTop: "6px", color: "#0b6b5b", fontWeight: 600 }}>
        اذكر ربك وارتاح قلبك
      </p>

      <div style={{ marginTop: 18, maxWidth: 820, width: "100%", textAlign: "center" }}>
        <h3 style={{ marginBottom: 6, color: "#333" }}>
          {locationName} — مواعيد اليوم
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 16,
            marginTop: 12,
            alignItems: "center",
            justifyItems: "center",
          }}
        >
          {prayers.map((p) => (
            <div
              key={p.key}
              style={{
                background: "#ffffff",
                borderRadius: 12,
                padding: "14px 18px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                width: "100%",
                maxWidth: 240,
                transition: "transform 0.2s ease",
              }}
            >
              <div style={{ fontSize: 14, color: "#00796b", fontWeight: 700 }}>
                {p.label}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 18,
                  color: "#222",
                  fontWeight: 700,
                }}
              >
                {prayerTimes ? formatTime12(prayerTimes[p.key]) : "تحميل..."}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 18 }}>
          <div style={{ color: "#555", lineHeight: 1.4 }}>
            {today.hijri ? (
              <div style={{ fontWeight: 700, color: "#00695c" }}>
                {today.hijri}
              </div>
            ) : null}
            <div style={{ marginTop: 6 }}>
              {today.gregorian || "تحميل التاريخ..."}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/azkar"
            style={{
              backgroundColor: "#00796b",
              color: "white",
              padding: "12px 26px",
              borderRadius: 12,
              textDecoration: "none",
              boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
              fontWeight: 600,
              display: "inline-block",
            }}
          >
            📖 صفحة الأذكار
          </Link>

          <button
            onClick={() => location.reload()}
            style={{
              backgroundColor: "#ffb300",
              color: "white",
              padding: "12px 26px",
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
              fontWeight: 600,
            }}
          >
            🔄 تحديث المواعيد
          </button>
        </div>
      </div>
    </div>
  );
}
