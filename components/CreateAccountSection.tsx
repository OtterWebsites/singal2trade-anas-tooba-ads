"use client";

import React from "react";

const TELEGRAM_LINK = "https://t.me/+Y3qwjWwr-PhhMzIy";

const benefits = [
  "Free access to our educational trading community",
  "Weekly economic analysis and price action breakdowns",
  "Chart analysis and technical analysis resources",
  "Free access to a 5-hour trading education course",
  "A large community of learners from around the world",
];

export default function CreateAccountSection() {
  return (
    <section className="w-full bg-white" id="services">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage: "radial-gradient(rgba(0,0,0,0.10) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <div className="relative p-8 sm:p-12">
            {/* TOP: Educational CTA banner */}
            <div className="mx-auto w-full max-w-3xl">
              <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-emerald-50 px-6 py-5 shadow-sm">
                <div className="absolute -left-10 -top-10 h-24 w-24 rounded-full bg-emerald-200/30 blur-2xl" />
                <div className="absolute -right-10 -bottom-10 h-24 w-24 rounded-full bg-sky-200/30 blur-2xl" />

                <p className="relative text-center text-sm font-semibold leading-snug text-gray-900 sm:text-base">
                  JOIN OUR{" "}
                  <span className="text-emerald-700">FREE EDUCATIONAL COMMUNITY</span> —{" "}
                  <span className="underline decoration-emerald-300 underline-offset-4">
                    ACCESS ECONOMIC ANALYSIS &amp; CHART BREAKDOWNS
                  </span>{" "}
                  EVERY WEEK
                </p>

                <div className="relative mt-4 flex items-center justify-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
                    <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Free community — join now
                  </div>
                </div>

                <p className="relative mt-3 text-center text-xs text-gray-600">
                  Educational platform. No financial advice. For learning purposes only.
                </p>
              </div>
            </div>

            <div className="h-10" />

            {/* BOTTOM: Benefits + CTA */}
            <div className="grid items-start gap-12 lg:grid-cols-2">
              {/* Left: benefits */}
              <div className="flex h-full items-start">
                <div className="w-full max-w-lg space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
                    ✓ 100% Free access
                  </div>

                  <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    What you get for free
                  </h2>

                  <ul className="space-y-5 pt-4">
                    {benefits.map((text, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200">
                          ✓
                        </span>
                        <p className="text-base leading-relaxed text-gray-700">{text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Telegram CTA */}
              <div className="flex h-full items-start justify-center lg:justify-end">
                <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    Join Our Community
                  </h3>

                  <div className="mt-6 flex flex-col gap-4">
                    <a
                      href={TELEGRAM_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-emerald-500 text-base font-semibold text-white shadow-[0_12px_30px_rgba(16,185,129,0.35)] transition hover:brightness-105 active:scale-[0.99]"
                    >
                      Join Free on Telegram
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M10 17l5-5-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </a>

                    <p className="text-center text-xs leading-relaxed text-gray-500">
                      Free educational community. Economic analysis &amp; chart breakdowns every week.
                    </p>

                    <p className="text-center text-[11px] leading-relaxed text-gray-400">
                      Signal2Trade is an educational platform. Content is for informational purposes only and does not constitute financial advice.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
