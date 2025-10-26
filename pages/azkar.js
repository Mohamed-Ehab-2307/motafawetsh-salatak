// pages/azkar.js
import React, { useState } from "react";
import Link from "next/link";
import styles from "../styles/azkar.module.css";
import { azkar } from "../data/azkar";

export default function AzkarPage() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [query, setQuery] = useState("");

  const sections = azkar || [];

  const displayedItems =
    selectedIndex !== null
      ? sections[selectedIndex].items.filter(
          (it) =>
            it.text.includes(query) ||
            (it.tags && it.tags.join(" ").includes(query))
        )
      : [];

  return (
    <div
      className={styles.page}
      style={{
        backgroundColor: "#f7f8f4",
        minHeight: "100vh",
        fontFamily: "Tajawal, sans-serif",
        padding: "30px 16px",
        textAlign: "center",
        direction: "rtl",
      }}
    >
      <h1
        className={styles.title}
        style={{
          color: "#00695c",
          fontSize: "2.2rem",
          marginBottom: 20,
        }}
      >
        🕊️ أذكـارك اليومية
      </h1>

      {selectedIndex === null ? (
        <>
          <div
            className={styles.buttonContainer}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "18px",
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            {sections.map((s, idx) => (
              <button
                key={idx}
                className={styles.categoryButton}
                onClick={() => {
                  setSelectedIndex(idx);
                  setQuery("");
                }}
                style={{
                  backgroundColor: "#00796b",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  fontWeight: 600,
                  boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
                  transition: "transform 0.2s ease",
                }}
              >
                {s.title}
              </button>
            ))}
          </div>

          <div style={{ marginTop: 26 }}>
            <Link
              href="/"
              style={{
                display: "inline-block",
                backgroundColor: "#ffb300",
                color: "white",
                padding: "12px 26px",
                borderRadius: "12px",
                textDecoration: "none",
                boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
                fontWeight: 600,
              }}
            >
              🏠 الصفحة الرئيسية
            </Link>
          </div>
        </>
      ) : (
        <div
          className={styles.sectionWrap}
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
          }}
        >
          <div className={styles.sectionHeader}>
            <h2 style={{ color: "#00695c" }}>
              {sections[selectedIndex].title}
            </h2>
            <input
              type="text"
              placeholder="ابحث داخل هذا القسم..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.searchInput}
              style={{
                width: "100%",
                marginTop: 10,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "1rem",
              }}
            />
          </div>

          <div
            className={styles.cards}
            style={{
              marginTop: 18,
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {displayedItems.length === 0 && (
              <div style={{ color: "#777", marginTop: 10 }}>لا توجد نتائج.</div>
            )}
            {displayedItems.map((item, i) => (
              <div
                key={i}
                className={styles.card}
                style={{
                  backgroundColor: "#f0fefc",
                  borderRadius: "12px",
                  padding: "14px 18px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.04)",
                  textAlign: "center",
                }}
              >
                <p
                  className={styles.cardText}
                  style={{
                    color: "#333",
                    fontSize: "1.05rem",
                    lineHeight: "1.6",
                  }}
                >
                  {item.text}
                </p>
                {item.repeat && (
                  <p
                    className={styles.repeat}
                    style={{ color: "#009688", marginTop: "6px" }}
                  >
                    🔁 التكرار: {item.repeat} مرة
                    {item.repeat > 1 ? "ات" : ""}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div
            className={styles.actions}
            style={{
              marginTop: 24,
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <button
              className={styles.backButton}
              onClick={() => {
                setSelectedIndex(null);
                setQuery("");
              }}
              style={{
                backgroundColor: "#00796b",
                color: "white",
                padding: "12px 26px",
                borderRadius: "12px",
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
                boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
              }}
            >
              ← رجوع إلى القائمة
            </button>

            <Link
              href="/"
              style={{
                backgroundColor: "#ffb300",
                color: "white",
                padding: "12px 26px",
                borderRadius: "12px",
                textDecoration: "none",
                boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
                fontWeight: 600,
              }}
            >
              🏠 الصفحة الرئيسية
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
