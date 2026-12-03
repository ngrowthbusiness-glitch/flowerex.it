"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/constants";
import { COPY, type Copy, type Lang, type Step, type StepKind } from "./content";
import s from "./WeddingBoard.module.css";

const KIND: Record<StepKind, string> = {
  list: s.kList,
  meet: s.kMeet,
  quote: s.kQuote,
  preorder: s.kPreorder,
  order: s.kOrder,
  arrive: s.kArrive,
  delivery: s.kDelivery,
  event: s.kEvent,
};

const STORAGE_KEY = "flowerex-villa-teloni-2027-needs";

function dayOf(iso: string) {
  return Number(iso.slice(8, 10));
}

// Tiene insieme gli intervalli numerici («23-30», «2:45-3:00», «50-60») cosi' non vanno a capo sul trattino.
const RANGE = /(\d[\d:]*-\d[\d:]*)/;

function Keep({ text }: { text: string }) {
  const parts = text.split(RANGE);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <span key={i} className={s.nowrap}>{p}</span> : p))}
    </>
  );
}

export default function WeddingBoard({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    // il resto del sito e' in italiano: uscendo dalla pagina si rimette com'era
    return () => {
      document.documentElement.lang = "it";
    };
  }, [t.htmlLang]);

  function changeLang(next: Lang) {
    setLang(next);
    try {
      const url = new URL(window.location.href);
      if (next === "it") url.searchParams.set("lang", "it");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url);
    } catch {
      /* la lingua cambia comunque */
    }
  }

  const before = t.steps.slice(0, 3);
  const july = t.steps.slice(3);

  return (
    <div className={s.root}>
      <TopBar t={t} lang={lang} onLang={changeLang} />
      <main>
        <Hero t={t} />
        <Rule t={t} />
        <Board t={t} before={before} july={july} />
        <Needs t={t} />
        <Knows t={t} />
        <Meet t={t} />
      </main>
      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footerInner}`}>
          <span>{t.footer}</span>
          <span>{CONTACT.address}</span>
          <span>{t.vat} {CONTACT.vatId}</span>
          <Link href="/">flowerex.it</Link>
        </div>
      </footer>
    </div>
  );
}

/* ── Barra in alto ─────────────────────────────────────────── */

function TopBar({ t, lang, onLang }: { t: Copy; lang: Lang; onLang: (l: Lang) => void }) {
  return (
    <header className={s.top}>
      <div className={`${s.wrap} ${s.topInner}`}>
        <Link href="/" className={s.brand} aria-label="Flowerex">
          <Image src="/logo-flowerex.png" alt="" width={36} height={36} priority />
          <span>Flowerex</span>
        </Link>
        <div className={s.topActions}>
          <div className={s.lang} role="group" aria-label={t.switchLabel}>
            {(["en", "it"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                className={lang === l ? s.langOn : undefined}
                onClick={() => onLang(l)}
              >
                {l === "en" ? "English" : "Italiano"}
              </button>
            ))}
          </div>
          <button type="button" className={s.print} onClick={() => window.print()} title={t.print}>
            <Icon name="printer" />
            <span className={s.srOnly}>{t.print}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

/* ── Testata, regola d'oro, timeline (fedele alla pagina /consegne) ── */

function Hero({ t }: { t: Copy }) {
  return (
    <section className={`${s.wrap} ${s.heroA} animate-fade-up`}>
      <div className={s.pill}>{t.eyebrow}</div>
      <h1 className={s.h1}>
        {t.title[0]}
        <span className={s.accent}>{t.title[1]}</span>
        {t.title[2]}
      </h1>
      <div className={s.divider} />
      <p className={s.intro}>
        {t.intro} {t.facts}
      </p>
    </section>
  );
}

function Rule({ t }: { t: Copy }) {
  return (
    <div className={`${s.wrap} animate-fade-up delay-1`}>
      <div className={s.ruleA}>
        <span className={s.ruleIcon}>
          <Icon name="clock" />
        </span>
        <p>
          <strong>{t.rule.title}</strong> {t.rule.body}
        </p>
      </div>
    </div>
  );
}

function Board({ t, before, july }: { t: Copy; before: Step[]; july: Step[] }) {
  return (
    <section className={`${s.wrap} ${s.boardA} animate-fade-up delay-2`}>
      <div className={s.cardA}>
        <h2 className={s.cardTitle}>
          <span className={s.bar} />
          {t.boardTitle}
        </h2>

        <div className={s.phase}>{t.phaseBefore}</div>
        <ol className={`${s.rail} ${s.rail3}`}>
          {before.map((st, i) => (
            <RailItem key={st.kind} st={st} now={i === 0 ? t.nowLabel : undefined} />
          ))}
        </ol>

        <div className={s.gap} aria-hidden="true" />

        <div className={s.phase}>{t.phaseJuly}</div>
        <ol className={`${s.rail} ${s.rail5}`}>
          {july.map((st) => (
            <RailItem key={st.kind} st={st} />
          ))}
        </ol>

        <p className={s.villaNote}>
          <Icon name="home" />
          {t.villaNote}
        </p>
      </div>
    </section>
  );
}

function RailItem({ st, now }: { st: Step; now?: string }) {
  const isNow = Boolean(now);
  return (
    <li className={`${s.railItem} ${KIND[st.kind]} ${isNow ? s.isNow : ""}`}>
      <div className={s.dot} aria-hidden="true">
        {isNow ? <span className={s.dotCore} /> : dayOf(st.iso)}
      </div>
      <div className={s.railText}>
        {now && <span className={s.nowTag}>{now}</span>}
        <div className={s.when}><Keep text={st.when} /></div>
        <h3 className={s.stepTitle}>{st.title}</h3>
        <p className={s.stepBody}><Keep text={st.body} /></p>
      </div>
    </li>
  );
}

/* ── Sezioni comuni ────────────────────────────────────────── */

function Needs({ t }: { t: Copy }) {
  const [done, setDone] = useState<boolean[]>(() => t.needs.map(() => false));

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved)) setDone((prev) => prev.map((_, i) => saved[i] === true));
      }
    } catch {
      /* senza memoria locale la lista parte vuota */
    }
  }, []);

  function toggle(i: number) {
    setDone((prev) => {
      const next = prev.map((v, j) => (j === i ? !v : v));
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignorato */
      }
      return next;
    });
  }

  return (
    <section className={`${s.wrap} ${s.needs}`}>
      <div className={s.needsHead}>
        <h2 className={s.h2}>{t.needTitle}</h2>
        <p className={s.needsIntro}>{t.needIntro}</p>
      </div>
      <ul className={s.needList}>
        {t.needs.map((n, i) => (
          <li key={i} className={`${s.need} ${done[i] ? s.needDone : ""}`}>
            <label className={s.needLabel} title={t.doneLabel}>
              <input type="checkbox" className={s.check} checked={done[i]} onChange={() => toggle(i)} />
              <span className={s.checkBox} aria-hidden="true">
                <Icon name="check" />
              </span>
              <span className={s.needText}>
                <strong>{n.what}</strong>
                <span>{n.detail}</span>
              </span>
            </label>
            <span className={s.by}>
              <Icon name="calendar" />
              <Keep text={n.by} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Knows({ t }: { t: Copy }) {
  return (
    <section className={`${s.wrap} ${s.knows}`}>
      <h2 className={s.h2}>{t.knowTitle}</h2>
      <div className={s.knowGrid}>
        {t.knows.map((k, i) => (
          <article key={i} className={s.know}>
            <h3>{k.title}</h3>
            <p><Keep text={k.body} /></p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Meet({ t }: { t: Copy }) {
  const wa = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(t.waText)}`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t.mailSubject)}`;
  return (
    <section className={`${s.wrap} ${s.meet}`}>
      <div className={s.meetCard}>
        <div className={s.meetInfo}>
          <div className={s.tile} aria-hidden="true">
            <span className={s.tileMonth}>{t.meetTile.month}</span>
            <span className={s.tileDay}>11</span>
            <span className={s.tileWd}>{t.meetTile.weekday}</span>
          </div>
          <h2 className={s.h2}>{t.meetTitle}</h2>
          <p className={s.meetWhen}><Keep text={t.meetWhen} /></p>
          <p className={s.meetBody}>{t.meetBody}</p>
          <address className={s.address}>
            <Icon name="pin" />
            Flowerex, {CONTACT.address}
          </address>
          <div className={s.actions}>
            <a className={s.btnWa} href={wa} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />
              {t.whatsapp} {CONTACT.phone}
            </a>
            <a className={s.btnGhost} href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="pin" />
              {t.maps}
            </a>
            <a className={s.btnGhost} href={mail}>
              <Icon name="mail" />
              {CONTACT.email}
            </a>
          </div>
          <p className={s.fallback}>{t.meetFallback}</p>
        </div>
        <div className={s.map}>
          <iframe src={CONTACT.mapsEmbed} title="Flowerex, Agugliano (AN)" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

/* ── Icone (tracciati Lucide, licenza ISC; WhatsApp: glifo del marchio) ── */

type IconName = "printer" | "pin" | "mail" | "calendar" | "check" | "clock" | "home" | "whatsapp";

function Icon({ name }: { name: IconName }) {
  if (name === "whatsapp") {
    return (
      <svg className={s.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    );
  }
  const paths: Record<Exclude<IconName, "whatsapp">, React.ReactNode> = {
    printer: (
      <>
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
        <rect x="6" y="14" width="12" height="8" rx="1" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    mail: (
      <>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    ),
    calendar: (
      <>
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
      </>
    ),
    check: <path d="M20 6 9 17l-5-5" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    home: (
      <>
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </>
    ),
  };
  return (
    <svg
      className={s.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
