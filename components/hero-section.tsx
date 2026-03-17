"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { RegistrationForm } from "./registration-form";
import { RegistrationModal } from "./registration-modal";

export function HeroSection() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navigation Bar - Sticky on scroll */}
      <nav
        className={`w-full z-50 transition-all duration-500 ${scrolled
            ? "fixed top-0 bg-[#0a192f]/95 backdrop-blur-xl shadow-2xl shadow-black/20 py-0"
            : "absolute top-0 py-0"
          }`}
        style={{
          background: scrolled
            ? undefined
            : "linear-gradient(90deg, #0a192f 0%, #112240 50%, #0a192f 100%)",
        }}
      >
        {/* Orange accent line at top */}
        <div
          className={`w-full bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 transition-all duration-300 ${scrolled ? "h-[2px]" : "h-[3px]"}`}
        />

        <div
          className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 flex flex-nowrap justify-between items-center transition-all duration-300 ${scrolled ? "py-2 sm:py-2.5" : "py-2.5 sm:py-3.5"}`}
        >
          {/* Logo */}
          <a href="#" className="shrink-0 flex items-center group">
            <div
              className={`relative transition-all duration-300 ${scrolled ? "w-8 h-8 sm:w-9 sm:h-9" : "w-9 h-9 sm:w-12 sm:h-12"}`}
            >
              <Image
                src="images/gnp-logo.png"
                alt="GNP English Academy"
                fill
                className="object-contain rounded-md"
                sizes="48px"
              />
            </div>
          </a>

          {/* Nav links */}
          <div className="flex flex-nowrap items-center gap-1 sm:gap-1 lg:gap-3 text-white/80 font-semibold text-[10px] sm:text-sm lg:text-[15px] overflow-x-auto no-scrollbar">
            {[
              { href: "#promotions", label: "Ưu đãi" },
              { href: "#programs", label: "Khóa học" },
              { href: "#benefits", label: "Đội ngũ GV" },
              { href: "#courses", label: "Đánh giá", hide: true },
              { href: "#contact", label: "Liên hệ", hide: true },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-2.5 py-2 sm:px-3 sm:py-2 rounded-lg transition-all duration-300 hover:text-orange-400 hover:bg-white/5 whitespace-nowrap group ${link.hide ? "hidden sm:block" : "block"}`}
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-amber-400 rounded-full transition-all duration-300 group-hover:w-3/4" />
              </a>
            ))}
          </div>

          {/* CTA button */}
          <div className="shrink-0 ml-1 sm:ml-0">
            <RegistrationModal>
              <Button
                className={`cursor-pointer bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-black tracking-tight sm:tracking-wide rounded-full h-auto shadow-lg shadow-orange-500/25 border border-orange-400/20 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/40 active:scale-95 uppercase ${scrolled ? "px-3 py-1.5 sm:px-6 sm:py-2 text-[9px] sm:text-sm" : "px-3.5 py-2 md:px-6 text-[10px] sm:text-sm"}`}
              >
                Đăng ký
              </Button>
            </RegistrationModal>
          </div>
        </div>
      </nav>

      <section className="relative min-h-screen pt-20 sm:pt-12 overflow-hidden bg-gradient-to-br from-[#ff8c42] via-[#f97316] to-[#ea580c]">
        {/* Background shape fade from left */}
        <div
          className="absolute top-0 left-0 w-full sm:w-[65%] h-full"
          style={{
            clipPath: "polygon(0 0, 100% 0, 75% 100%, 0 100%)",
            background:
              "linear-gradient(135deg,#ffb347 0%,#ff7a18 50%,rgba(249,115,22,0) 100%)",
          }}
        />
        {/* Extra glow */}
        <div className="absolute -bottom-32 left-0 w-[400px] sm:w-[600px] h-[300px] sm:h-[400px] bg-orange-300/30 blur-[100px] sm:blur-[140px] rounded-full" />

        {/* Empty div for legacy */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden"></div>

        {/* Decorative floating stars & sparkles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Stars - hidden on very small screens to reduce clutter */}
          <svg
            className="absolute top-[8%] left-[8%] w-4 h-4 sm:w-7 sm:h-7 text-white/30 animate-twinkle-hero"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 7.5H22l-6 4.5 2.5 7.5L12 17l-6.5 4.5L8 14 2 9.5h7.5z" />
          </svg>
          <svg
            className="absolute top-[15%] right-[12%] w-3 h-3 sm:w-6 sm:h-6 text-yellow-200/40 animate-twinkle-hero"
            style={{ animationDelay: "1s" }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 7.5H22l-6 4.5 2.5 7.5L12 17l-6.5 4.5L8 14 2 9.5h7.5z" />
          </svg>
          <svg
            className="hidden sm:block absolute top-[55%] left-[3%] w-5 h-5 text-white/20 animate-twinkle-hero"
            style={{ animationDelay: "2s" }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 7.5H22l-6 4.5 2.5 7.5L12 17l-6.5 4.5L8 14 2 9.5h7.5z" />
          </svg>
          <svg
            className="hidden sm:block absolute bottom-[25%] right-[5%] w-5 h-5 text-yellow-300/25 animate-twinkle-hero"
            style={{ animationDelay: "3s" }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 7.5H22l-6 4.5 2.5 7.5L12 17l-6.5 4.5L8 14 2 9.5h7.5z" />
          </svg>
          <svg
            className="hidden sm:block absolute top-[35%] left-[45%] w-3 h-3 text-white/15 animate-twinkle-hero"
            style={{ animationDelay: "1.5s" }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 7.5H22l-6 4.5 2.5 7.5L12 17l-6.5 4.5L8 14 2 9.5h7.5z" />
          </svg>

          {/* Small sparkle dots */}
          <div className="absolute top-[20%] left-[25%] w-1.5 h-1.5 bg-white/30 rounded-full animate-float-dot" />
          <div
            className="hidden sm:block absolute top-[65%] right-[20%] w-2 h-2 bg-yellow-200/25 rounded-full animate-float-dot"
            style={{ animationDelay: "1.5s" }}
          />
          <div
            className="hidden sm:block absolute top-[45%] left-[60%] w-1 h-1 bg-white/25 rounded-full animate-float-dot"
            style={{ animationDelay: "3s" }}
          />
          <div
            className="hidden sm:block absolute bottom-[35%] left-[15%] w-1.5 h-1.5 bg-yellow-300/20 rounded-full animate-float-dot"
            style={{ animationDelay: "2s" }}
          />

          {/* Soft light blobs */}
          <div className="absolute top-[10%] right-[25%] w-28 sm:w-40 h-28 sm:h-40 bg-yellow-400/8 rounded-full blur-[40px] sm:blur-[60px]" />
          <div className="hidden sm:block absolute bottom-[20%] left-[10%] w-52 h-52 bg-white/5 rounded-full blur-[80px]" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 px-4 sm:px-6 lg:px-8 py-6 sm:py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="text-white flex flex-col items-center lg:items-start text-center lg:text-left relative w-full sm:mt-4 sm:mt-0 ">
              {/* Stylized marketing title */}
              <div className="relative mb-6 sm:mb-6 lg:mb-8 flex items-center justify-center lg:justify-start gap-3 sm:gap-4 lg:gap-8">
                {/* LEFT TEXT */}
                <div className="flex flex-col items-end text-right leading-tight ">
                  <span className="text-xl sm:text-3xl md:text-4xl font-bold text-white uppercase font-extrabold">
                    CHỨNG CHỈ
                  </span>

                  <span className="text-xl sm:text-3xl md:text-4xl font-bold text-white uppercase font-extrabold">
                    CỰC
                  </span>

                  <span className="text-xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] uppercase mt-4 sm:mt-6 font-extrabold">
                    ƯU ĐÃI
                  </span>

                  <span className="text-xl sm:text-3xl md:text-4xl font-bold text-[#1a365d] uppercase font-extrabold">
                    CỰC
                  </span>
                </div>

                {/* RIGHT TEXT */}
                <div className="flex flex-col leading-none">
                  {/* PRO */}
                  <div className="relative">
                    <h1 className="text-7xl sm:text-8xl md:text-[6.5rem] lg:text-[7.5rem] font-black italic text-white drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)] tracking-wide">
                      PRO
                    </h1>

                    {/* underline vàng */}
                    <div className="absolute left-2 sm:left-3 bottom-0 w-24 sm:w-52 h-[4px] sm:h-[6px] bg-yellow-400 rounded-full rotate-[-3deg] shadow-md" />
                  </div>

                  <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-black italic text-[#1a365d] mt-2 sm:mt-4 drop-shadow-lg">
                    MAX
                  </h1>
                  {/* underline xanh */}
                  <div className="absolute left-[55%] sm:left-58 bottom-0 w-24 sm:w-36 h-[4px] sm:h-[6px] bg-[#1a365d] rounded-full rotate-[-4deg] shadow-md" />
                </div>
              </div>

              {/* Teacher Image Container - optimized for mobile */}
              <div className="relative inline-block mb-6 sm:mb-10 lg:mb-16 lg:ml-12 lg:mt-6 w-full max-w-[320px] sm:max-w-[450px] md:max-w-[500px] lg:max-w-[600px] aspect-square mx-auto scale-112 sm:scale-100">
                <div className="relative w-full h-full z-10 mx-auto">
                  {/* Glowing background effect */}
                  <div className="absolute inset-0 bg-blue-500 rounded-full blur-[40px] sm:blur-[90px] opacity-40 animate-pulse-glow" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-500 rounded-full blur-[50px] sm:blur-[120px] opacity-30" />

                  {/* The circular frame */}
                  <div className="absolute inset-0 bg-white rounded-full border-[3px] sm:border-[6px] border-[#f97316] shadow-[0_8px_16px_rgba(0,0,0,0.3)] sm:shadow-[0_20px_40px_rgba(0,0,0,0.5)] overflow-hidden scale-95">
                    <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-orange-50/50" />
                  </div>

                  {/* Megaphone icon - smaller on mobile */}
                  <div
                    className="absolute top-[1%] -right-[2%] sm:-top-[12%] sm:-right-[15%] z-30 w-[35%] h-[35%] sm:w-[50%] sm:h-[50%] animate-bounce"
                    style={{ animationDuration: "4s" }}
                  >
                    <div className="relative w-full h-full transform -rotate-12 drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] sm:drop-shadow-[0_25px_25px_rgba(0,0,0,0.5)]">
                      <Image
                        src="/megaphone_icon.png"
                        alt="Megaphone"
                        fill
                        sizes="(max-width: 768px) 30vw, 400px"
                        quality={100}
                        className="object-contain"
                      />

                      {/* Sound waves */}
                      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 border-t-2 sm:border-t-8 border-r-2 sm:border-r-8 border-white/80 rounded-tr-full transform rotate-12 opacity-0 animate-[ping_2s_infinite]" />
                      <div className="hidden sm:block absolute -top-1/3 -right-1/3 w-3/4 h-3/4 border-t-4 border-r-4 border-white/50 rounded-tr-full transform rotate-12 opacity-0 animate-[ping_2s_infinite_0.5s]" />
                    </div>
                  </div>

                  {/* Teacher image */}
                  <Image
                    src="/img_banner.png"
                    alt="Giáo viên GNP"
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    quality={100}
                    className="object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)] sm:drop-shadow-[0_15px_25px_rgba(0,0,0,0.4)] z-10 translate-y-[8%] sm:translate-y-[3%]"
                    priority
                  />

                  {/* Spark Effects */}
                  <div className="absolute -top-[5%] -left-[8%] sm:-left-[8%] z-20 transform -rotate-12 w-[15%] sm:w-[20%] h-[15%] sm:h-[20%] drop-shadow-md sm:drop-shadow-xl animate-pulse">
                    <Image
                      src="/spark_effect_clean.png"
                      alt="Sparkle"
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div className="hidden sm:block absolute bottom-[15%] -right-[10%] z-20 transform rotate-12 w-[15%] h-[15%] drop-shadow-xl animate-[pulse_1.5s_infinite]">
                    <Image
                      src="/spark_effect_clean.png"
                      alt="Sparkle"
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Decorative elements - hidden on mobile */}
                  <div
                    className="hidden sm:block absolute top-1/4 -right-[10%] z-0 w-[15%] h-[15%] bg-orange-500 rounded-full shadow-lg animate-bounce"
                    style={{ animationDuration: "3.5s" }}
                  />
                  <div
                    className="hidden sm:block absolute bottom-1/4 -left-[15%] z-0 w-[12%] h-[12%] bg-yellow-400 rounded-full shadow-lg animate-bounce"
                    style={{ animationDuration: "4.5s" }}
                  />

                  {/* Floating particles - hidden on mobile */}
                  <div className="hidden sm:block absolute top-[15%] -left-[10%] w-[4%] h-[4%] bg-yellow-300 rounded-sm transform rotate-45 animate-spin-slow" />
                  <div className="hidden sm:block absolute top-[80%] right-[0%] w-[3%] h-[3%] bg-orange-400 rounded-full animate-ping" />
                  <div className="hidden sm:block absolute top-[5%] right-[20%] w-[3.5%] h-[3.5%] bg-white/60 rounded-full blur-[2px] animate-pulse" />
                </div>
              </div>

              {/* Feature list - enlarged and prominent */}
             <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base lg:text-xl font-bold mt-12 sm:mt-8 text-left max-w-lg lg:ml-12 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] list-none px-1 sm:px-0 text-white">
                <li className="flex items-start gap-2 sm:gap-4">
                  <span className="text-base sm:text-xl md:text-2xl leading-none text-[#ffdb00] mt-0.5 sm:mt-1 shrink-0">
                    +
                  </span>
                  <span className="leading-snug">
                    Bứt phá Tiếng Anh &quot;từ ZERO đến HERO&quot;
                  </span>
                </li>
                <li className="flex items-start gap-3 sm:gap-5">
                  <span className="text-xl sm:text-2xl md:text-3xl leading-none text-[#ffdb00] mt-0.5 sm:mt-1 shrink-0">
                    +
                  </span>
                  <span className="leading-snug">
                    Ôn luyện &quot;tất tần tật&quot; kiến thức trọng tâm
                  </span>
                </li>
                <li className="flex items-start gap-2 sm:gap-4">
                  <span className="text-base sm:text-xl md:text-2xl leading-none text-[#ffdb00] mt-0.5 sm:mt-1 shrink-0">
                    +
                  </span>
                  <span className="leading-snug">
                    Lộ trình ngắn gọn, cá nhân hóa, hiệu quả ngay
                  </span>
                </li>
              </ul>
            </div>

            {/* Right Content - Form */}
            <div className="flex justify-center lg:justify-end animate-fade-in-up mt-6 sm:mt-12 lg:mt-0 relative z-20">
              <RegistrationForm />
            </div>
          </div>
        </div>

        {/* Wave divider at bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full block"
            preserveAspectRatio="none"
            style={{ height: "60px" }}
          >
            {/* Layer 1 */}
            <path
              d="M0 80C200 40 400 100 600 70C800 40 1000 90 1200 60C1350 40 1420 55 1440 50V120H0V80Z"
              fill="#ea580c"
              opacity="0.3"
            />
            {/* Layer 2 */}
            <path
              d="M0 90C240 60 480 110 720 80C960 50 1200 100 1440 70V120H0V90Z"
              fill="#ea580c"
              opacity="0.5"
            />
            {/* Layer 3 */}
            <path
              d="M0 100C360 75 720 115 1080 90C1260 78 1380 85 1440 80V120H0V100Z"
              fill="#ea580c"
            />
          </svg>
        </div>
      </section>

      <style jsx>{`
        @keyframes twinkle-hero {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(0.8) rotate(0deg);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.2) rotate(15deg);
          }
        }
        .animate-twinkle-hero {
          animation: twinkle-hero 3s ease-in-out infinite;
        }
        @keyframes float-dot {
          0%,
          100% {
            transform: translateY(0);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-10px);
            opacity: 0.6;
          }
        }
        .animate-float-dot {
          animation: float-dot 4s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
