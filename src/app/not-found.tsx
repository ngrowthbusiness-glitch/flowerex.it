import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Il layout radice non ha piu' navbar e footer (stanno in (site)/layout.tsx):
// la 404 li rimette, cosi' un link sbagliato resta dentro il sito.
// Stili in linea: il reset di globals.css batte le utility di Tailwind.

export default function NotFound() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main style={{ flex: 1 }}>
        <section
          style={{
            maxWidth: 640,
            margin: "0 auto",
            padding: "112px 16px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.12em", color: "#A8441B" }}>404</p>
          <h1 style={{ marginTop: 12, fontSize: 32, fontWeight: 800, lineHeight: 1.15 }}>Questa pagina non esiste</h1>
          <p style={{ marginTop: 12, color: "var(--text-secondary)" }}>
            Il link potrebbe essere sbagliato o la pagina è stata spostata.
          </p>
          <Link
            href="/"
            style={{
              marginTop: 32,
              display: "inline-flex",
              alignItems: "center",
              minHeight: 48,
              padding: "0 24px",
              borderRadius: 12,
              background: "var(--orange)",
              color: "#fff",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Torna alla home
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
