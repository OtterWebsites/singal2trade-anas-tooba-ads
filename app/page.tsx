import React from 'react'
import Hero from "@/components/hero";
import CreateAccountSection from "@/components/CreateAccountSection";
import {TestimonialsSection} from "@/components/testimonials-section";
import MemberInterviewsSection from "@/components/MemberInterviewsSection";
import GlobalStudentsVideos from "@/components/GlobalStudentsVideos";

const TELEGRAM_LINK = "https://t.me/+Y3qwjWwr-PhhMzIy";

const page = () => {
  return (
    <div>
      <Hero />
      <CreateAccountSection />

      {/* About S2T — clear business info for Taboola compliance */}
      <section id="about" className="w-full bg-gray-50 py-14">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            About Signal2Trade (S2T)
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-32 bg-emerald-500" />
          <p className="mt-6 text-base leading-relaxed text-gray-700">
            Signal2Trade (S2T) is a free educational platform dedicated to trading education,
            chart analysis, and technical analysis. We provide weekly economic analysis,
            educational resources, and a supportive community for people who want to
            learn about financial instruments and price action.
          </p>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            Our platform is operated by <strong>Funding Umbrella Holdings Ltd.</strong>,
            registered at 10 Manoel Street, Castries, Saint Lucia
            (Incorporation Number: 2024-00336). We are not a broker and do not provide
            financial advice. All content is for educational and informational purposes only.
          </p>
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(16,185,129,0.3)] transition hover:brightness-110"
          >
            Join Our Free Community
          </a>
        </div>
      </section>

      <TestimonialsSection />
      <MemberInterviewsSection />
      <GlobalStudentsVideos />
    </div>
  )
}

export default page
