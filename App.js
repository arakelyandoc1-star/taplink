
import React, { useState } from "react";

// ⚙️ Ссылки
const LINKS = {
  whatsappPatients: "https://wa.me/79524122309", // WhatsApp для пациентов
  freeTelegramColleagues: "https://t.me/arakelyanartur1", // бесплатный ТГ канал для коллег
  courseDM: "https://t.me/DrArakelyan", // ссылка на переписку в ТГ
};

const VIDEOS = [
  { title: "Реставрации по 1 классу", price: "900 ₽", href: LINKS.courseDM },
  { title: "Рентген диагностика в терапии", price: "900 ₽", href: LINKS.courseDM },
  { title: "Анестезия", price: "690 ₽", href: LINKS.courseDM },
  { title: "Коффердам", price: "790 ₽", href: LINKS.courseDM },
  { title: "Пришеечные дефекты", price: "690 ₽", href: LINKS.courseDM },
  { title: "Контактный пункт", price: "900 ₽", href: LINKS.courseDM },
];

export default function TaplinkArakelyan() {
  const [tab, setTab] = useState("patients");

  return (
    <div className="min-h-screen w-full text-neutral-100 relative overflow-hidden bg-neutral-900">
      {/* 🎬 Новый фон */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "url('https://i.postimg.cc/fR93Pc9D/IMG-2438.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(8px) brightness(0.7)",
          transform: "scale(1.05)",
        }}
      />
      {/* Лёгкое затемнение сверху */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950/80 via-neutral-900/60 to-transparent" />

      <main className="mx-auto max-w-xl px-5 py-10">
        {/* Профиль */}
        <section className="flex flex-col items-center text-center gap-4">
          <div className="relative w-28 h-28 rounded-full overflow-hidden shadow-xl bg-neutral-800 flex items-center justify-center">
            {/* Белое мягкое свечение */}
            <div className="absolute inset-0 rounded-full ring-[2px] ring-white/70 blur-[1.5px] shadow-[0_0_12px_rgba(255,255,255,0.4)]"></div>
            <img
              src="https://i.postimg.cc/cCy1wwrG/IMG-8281.avif"
              alt="Артур Аракелян"
              className="w-full h-full object-cover object-center scale-110 rounded-full"
              style={{ objectPosition: "center 35%" }}
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
            Артур Аракелян
          </h1>
          <p className="text-sm text-neutral-200 max-w-prose leading-relaxed drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
            Я — врач стоматолог. Лечу и обучаю.
          </p>
          <blockquote className="text-[10px] text-neutral-300 italic max-w-prose drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
            «Совершенство не в том, чтобы знать всё — а в том, чтобы оставаться
            учеником, даже когда тебя называют учителем.»
          </blockquote>
        </section>

        {/* Переключатель */}
        <div className="mt-8 grid grid-cols-2 gap-2 bg-white/10 p-1 rounded-xl backdrop-blur-sm">
          <button
            onClick={() => setTab("patients")}
            className={
              "py-2 rounded-lg text-sm font-medium transition shadow-sm " +
              (tab === "patients"
                ? "bg-white text-neutral-900"
                : "bg-transparent text-neutral-200 hover:bg-white/10")
            }
          >
            Для пациентов
          </button>
          <button
            onClick={() => setTab("colleagues")}
            className={
              "py-2 rounded-lg text-sm font-medium transition shadow-sm " +
              (tab === "colleagues"
                ? "bg-white text-neutral-900"
                : "bg-transparent text-neutral-200 hover:bg-white/10")
            }
          >
            Для коллег
          </button>
        </div>

        {tab === "patients" ? <Patients /> : <Colleagues />}

        <footer className="mt-10 text-center text-[11px] text-neutral-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
          © {new Date().getFullYear()} Артур Аракелян. Все права защищены.
        </footer>
      </main>
    </div>
  );
}

function Patients() {
  return (
    <section className="mt-6 flex flex-col gap-3">
      <SmartLink href={LINKS.whatsappPatients}>WhatsApp (для пациентов)</SmartLink>
    </section>
  );
}

function Colleagues() {
  return (
    <section className="mt-6 flex flex-col gap-3">
      <SmartLink href={LINKS.freeTelegramColleagues}>
        Бесплатный Telegram для коллег
      </SmartLink>
      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-4">Видеоуроки</h2>
        <div className="flex flex-col gap-3">
          {VIDEOS.map((v) => (
            <a
              key={v.title}
              href={v.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl bg-white/10 hover:bg-white/20 transition p-4 border border-white/10 shadow-sm backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-neutral-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                    {v.title}
                  </p>
                  <p className="text-xs text-neutral-300 mt-1">
                    Нажмите, чтобы написать Артуру в Telegram
                  </p>
                </div>
                <div className="text-sm px-3 py-1 rounded-lg bg-white text-neutral-900 shadow">
                  {v.price}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmartLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full inline-flex items-center justify-between gap-3 rounded-2xl px-4 py-3 bg-white text-neutral-900 hover:opacity-90 transition shadow-md backdrop-blur-sm"
    >
      <span className="text-sm font-medium">{children}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 opacity-70"
      >
        <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3z"></path>
        <path d="M5 5h5V3H3v7h2V5z"></path>
      </svg>
    </a>
  );
}
