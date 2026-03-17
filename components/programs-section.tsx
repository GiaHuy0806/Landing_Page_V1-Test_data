"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { RegistrationModal } from "./registration-modal";

const programs = [
  {
    id: 1,
    title: "EXPLORER",
    subtitle: "Khám phá & Xây nền tảng",
    age: "3.5 - 6 tuổi",
    level: "Pre A1 → A1",
    gradient: "linear-gradient(135deg, #FFD166, #FFE08A)",
    hoverGradient: "linear-gradient(135deg, #F7C948, #FFD166)",
    titleColor: "#7a5a00",
    ageColor: "#8a6d1b",
    shadowColor: "rgba(255, 209, 102, 0.5)",
    emoji: "🌟",
  },
  {
    id: 2,
    title: "INNOVATOR",
    subtitle: "Sáng tạo & Tư duy",
    age: "6 - 10 tuổi",
    level: "A1 → A2",
    gradient: "linear-gradient(135deg, #F9A8C9, #FBC5D8)",
    hoverGradient: "linear-gradient(135deg, #F08CB5, #F9A8C9)",
    titleColor: "#8a2040",
    ageColor: "#9c3058",
    shadowColor: "rgba(249, 168, 201, 0.5)",
    emoji: "🚀",
  },
  {
    id: 3,
    title: "LEADER",
    subtitle: "Lãnh đạo & Tự tin",
    age: "11 - 15 tuổi",
    level: "A2 → B1",
    gradient: "linear-gradient(135deg, #3B82F6, #60A5FA)",
    hoverGradient: "linear-gradient(135deg, #2563EB, #3B82F6)",
    titleColor: "#ffffff",
    ageColor: "#1e40af",
    shadowColor: "rgba(59, 130, 246, 0.5)",
    emoji: "👑",
  },
  {
    id: 4,
    title: "IELTS ACHIEVER",
    subtitle: "Chinh phục IELTS",
    age: "Từ 15 tuổi",
    level: "B1 → C1",
    gradient: "linear-gradient(135deg, #F97316, #FB923C)",
    hoverGradient: "linear-gradient(135deg, #EA580C, #F97316)",
    titleColor: "#ffffff",
    ageColor: "#c2410c",
    shadowColor: "rgba(249, 115, 22, 0.5)",
    emoji: "🏆",
  },
  {
    id: 5,
    title: "COMMUNICATOR",
    subtitle: "Giao tiếp thực chiến",
    age: "Sinh viên + Đi làm",
    level: "All Levels",
    gradient: "linear-gradient(135deg, #1D4ED8, #3B82F6)",
    hoverGradient: "linear-gradient(135deg, #1E3A8A, #1D4ED8)",
    titleColor: "#ffffff",
    ageColor: "#1e3a8a",
    shadowColor: "rgba(29, 78, 216, 0.5)",
    emoji: "💬",
  },
];

export function ProgramsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28"
      style={{
        background:
          "linear-gradient(170deg, #FFFCF5 0%, #FFF9EE 30%, #FFFBF3 60%, #FEFDF8 100%)",
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full animate-pulse-slow"
          style={{
            background:
              "radial-gradient(circle, rgba(251, 191, 36, 0.12) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full animate-pulse-slow"
          style={{
            background:
              "radial-gradient(circle, rgba(249, 115, 22, 0.08) 0%, transparent 70%)",
            animationDelay: "3s",
          }}
        />
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #c2410c 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Floating icons background */}

<div className="absolute top-96 left-[8%] w-20 h-20 opacity-60">
  <Image
    src="/shooting-stars.png"
    alt="stars decoration"
    fill
    className="object-contain"
  />
</div>

<div className="absolute top-[5%] right-[5%] w-24 h-24 opacity-15 hidden md:block">
  <Image
    src="/cup.png"
    alt="cup decoration"
    fill
    className="object-contain"
  />
</div>


      </div>

      <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Accent line */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 sm:w-12 h-[2px] bg-gradient-to-r from-transparent to-orange-400 rounded-full" />
            <span className="text-orange-500 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
              Chương trình đào tạo
            </span>
            <div className="w-8 sm:w-12 h-[2px] bg-gradient-to-l from-transparent to-orange-400 rounded-full" />
          </div>

          {/* Title */}
          <h2 className="text-[26px] sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#20385D] leading-[1.15] tracking-tight">
            Cam kết kết quả đầu ra
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              theo từng trình độ
            </span>
          </h2>

          {/* Description */}
          <p className="text-[#8b7355] text-sm sm:text-base lg:text-lg font-medium mt-4 sm:mt-6 max-w-2xl mx-auto leading-relaxed">
            Chuẩn{" "}
            <span className="text-[#1a1a2e] font-semibold">
              CEFR & Cambridge
            </span>{" "}
            — Lộ trình rõ ràng, khoa học cho{" "}
            <span className="text-orange-600 font-semibold">mọi độ tuổi</span>
          </p>
        </div>

        {/* ===== DESKTOP LAYOUT ===== */}
        <div className="hidden lg:block">
          <div className="flex items-end gap-5 xl:gap-6">
            {/* Teacher Image */}
            <div
              className="shrink-0 relative"
              style={{
                width: "260px",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(3px)" : "translateY(40px)",
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
              }}
            >
              {/* Glow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[220px] h-[220px] bg-orange-300/20 rounded-full blur-[80px]" />

              <div className="relative w-full h-[400px] scale-110">
                <Image
                  src="/gv.png"
                  alt="Giáo viên GNP English Academy"
                  fill
                  className="-translate-y-20 object-contain object-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.12)] scale-130"
                  sizes="260px"
                  priority
                />
              </div>

              {/* Badge */}
              <div className="text-center mt-3">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[12px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md shadow-orange-500/20">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  Cambridge Certified
                </div>
              </div>
            </div>


            {/* Staircase cards */}
            <div
              className="flex items-end gap-4 xl:gap-5 flex-1"
              style={{ minHeight: "520px" }}
            >
              {/* Progress arrows */}

              {/* Connecting baseline */}
              <div className="absolute bottom-0 left-[280px] right-0 h-[2px] bg-gradient-to-r from-yellow-300 via-pink-300 via-blue-400 via-orange-400 to-blue-700 opacity-10 rounded-full" />

              {programs.map((program, index) => {
                const baseHeight = 150;
                const stepHeight = 68;
                const cardHeight = baseHeight + index * stepHeight;
                const isHovered = hoveredId === program.id;
                const delay = index * 130;

                return (
                  <div
                    key={program.id}
                    className="flex-1 flex flex-col items-center relative group"
                    style={{
                      transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                      transitionDelay: `${delay}ms`,
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? "translateY(0)"
                        : "translateY(50px)",
                    }}
                    onMouseEnter={() => setHoveredId(program.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >

  {/* ===== Icons trên đầu card ===== */}


{/* Card giữa */}
{index === 2 && (
  <div className="absolute -top-28  -translate-x-1/2 w-16 h-16 z-30 pointer-events-none opacity-70">
    <Image
      src="/rocket.png"
      alt="education"
      fill
      className="object-contain"
    />
  </div>
)}


                    
                    {/* Ambient glow */}
                    <div
                      className="absolute -inset-3 rounded-3xl blur-2xl transition-all duration-600"
                      style={{
                        background: program.shadowColor,
                        opacity: isHovered ? 0.45 : 0,
                        transform: isHovered ? "scale(1.1)" : "scale(0.8)",
                      }}
                    />

               

                    {/* Main Card — original gradient style */}
                    <div
                      className="w-full rounded-2xl relative overflow-hidden cursor-pointer"
                      style={{
                        height: `${cardHeight}px`,
                        background: isHovered
                          ? program.hoverGradient
                          : program.gradient,
                        boxShadow: isHovered
                          ? `0 25px 50px -12px ${program.shadowColor}, 0 0 0 1px rgba(255,255,255,0.2) inset`
                          : "0 10px 40px -10px rgba(0,0,0,0.08), 0 0 0 1px rgba(255,255,255,0.15) inset",
                        transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        transform: isHovered
                          ? "translateY(-8px) scale(1.03)"
                          : "translateY(0) scale(1)",
                      }}
                    >
                      
                      {/* Decorative circles */}
                      <div className="absolute inset-0 overflow-hidden">
                        <div
                          className="absolute -right-8 -top-8 w-28 h-28 rounded-full border-[6px] transition-all duration-700"
                          style={{
                            borderColor: `${program.titleColor}20`,
                            transform: isHovered
                              ? "scale(1.3) rotate(30deg)"
                              : "scale(1) rotate(0)",
                          }}
                        />
                        <div
                          className="absolute -left-6 -bottom-6 w-20 h-20 rounded-full transition-all duration-700"
                          style={{
                            background: `${program.titleColor}10`,
                            transform: isHovered ? "scale(1.5)" : "scale(1)",
                          }}
                        />
                      </div>

                      {/* Shine */}
                      <div
                        className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-300"
                        style={{
                          background:
                            "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)",
                          opacity: isHovered ? 1 : 0,
                        }}
                      />

                      {/* Content */}
                      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 py-6">
                        <h3
                          className="font-black text-base xl:text-lg text-center uppercase leading-tight tracking-wider transition-all duration-500"
                          style={{
                            color: program.titleColor,
                            textShadow:
                              program.titleColor === "#ffffff"
                                ? "0 2px 8px rgba(0,0,0,0.15)"
                                : "none",
                            transform: isHovered ? "scale(1.05)" : "scale(1)",
                          }}
                        >
                          {program.title}
                        </h3>

                      

                        {/* CTA on hover */}
                        <div
                          className="mt-4 transition-all duration-500"
                          style={{
                            opacity: isHovered ? 1 : 0,
                            transform: isHovered
                              ? "translateY(0)"
                              : "translateY(10px)",
                            pointerEvents: isHovered ? "auto" : "none",
                          }}
                        >
                          <RegistrationModal>
                            <button
                              className="cursor-pointer px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 hover:scale-105 shadow-lg"
                              style={{
                                background:
                                  program.titleColor === "#ffffff"
                                    ? "rgba(255,255,255,0.95)"
                                    : "rgba(255,255,255,0.9)",
                                color:
                                  program.titleColor === "#ffffff"
                                    ? "#1e3a8a"
                                    : program.titleColor,
                                backdropFilter: "blur(8px)",
                              }}
                            >
                              Đăng ký →
                            </button>
                          </RegistrationModal>
                        </div>
                      </div>
                    </div>

                    {/* Age label */}
                    <div
                      className="mt-4 text-center transition-all duration-500"
                      style={{
                        transform: isHovered
                          ? "translateY(-4px)"
                          : "translateY(0)",
                      }}
                    >
                      <p
                        className="text-sm font-bold transition-colors duration-300"
                        style={{
                          color: isHovered ? program.ageColor : "#8b7355",
                        }}
                      >
                        {program.age}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ===== MOBILE / TABLET LAYOUT ===== */}
        <div className="lg:hidden">
          {/* Teacher image - mobile */}
          <div
            className="relative mb-8 sm:mb-10 flex justify-center"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s ease 0.2s",
            }}
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
              {/* Background shape */}
              <div className="absolute inset-x-4 bottom-0 h-[80%] bg-gradient-to-t from-orange-100/60 to-orange-50/30 rounded-3xl" />

              <div className="relative w-full h-[240px] sm:h-[300px]">
                <Image
                  src="/gv.png"
                  alt="Giáo viên GNP English Academy"
                  fill
                  className="object-contain object-bottom drop-shadow-[0_8px_20px_rgba(0,0,0,0.1)] scale-130"
                  sizes="320px"
                />
              </div>

              {/* Badge */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[8px] font-bold px-2 py-2 rounded-full uppercase tracking-wider shadow-md">
                  <span className="w-1 h-1 bg-white rounded-full animate-pulse" />
                  Cambridge Certified
                </div>
              </div>
            </div>
          </div>

          {/* Program cards - mobile with original gradients */}
          <div className="space-y-3 sm:space-y-4">
            {programs.map((program, index) => {
              const delay = index * 80;
              const isActive = activeId === program.id;

              return (
                <div
                  key={program.id}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                    transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${delay + 300}ms`,
                  }}
                >
                  <div
                    className="relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 active:scale-[0.98]"
                    style={{
                      background: isActive
                        ? program.hoverGradient
                        : program.gradient,
                      boxShadow: isActive
                        ? `0 12px 30px -8px ${program.shadowColor}`
                        : `0 8px 24px -8px ${program.shadowColor}`,
                    }}
                    onClick={() =>
                      setActiveId(isActive ? null : program.id)
                    }
                  >
                    {/* Decorative circle */}
                    <div
                      className="absolute -right-6 -top-6 w-20 h-20 rounded-full border-[5px] opacity-20"
                      style={{ borderColor: program.titleColor }}
                    />
                    <div
                      className="absolute -left-4 -bottom-4 w-14 h-14 rounded-full opacity-10"
                      style={{ background: program.titleColor }}
                    />

                    {/* Card content */}
                    <div className="relative z-10 flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5">
                      {/* Step number */}
                      <div
                        className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-black text-sm sm:text-base shadow-inner"
                        style={{
                          background: "rgba(255,255,255,0.3)",
                          color: program.titleColor,
                          textShadow:
                            program.titleColor === "#ffffff"
                              ? "0 1px 4px rgba(0,0,0,0.2)"
                              : "none",
                        }}
                      >
                        {`0${index + 1}`}
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3
                            className="font-black text-sm sm:text-base uppercase tracking-wider truncate"
                            style={{
                              color: program.titleColor,
                              textShadow:
                                program.titleColor === "#ffffff"
                                  ? "0 1px 4px rgba(0,0,0,0.15)"
                                  : "none",
                            }}
                          >
                            {program.title}
                          </h3>
                          <span
                            className="text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full"
                            style={{
                              background: "rgba(255,255,255,0.3)",
                              color: program.titleColor,
                              textShadow:
                                program.titleColor === "#ffffff"
                                  ? "0 1px 3px rgba(0,0,0,0.2)"
                                  : "none",
                              backdropFilter: "blur(4px)",
                            }}
                          >
                            {program.level}
                          </span>
                        </div>
                        <p
                          className="text-[11px] sm:text-xs font-semibold mt-0.5 opacity-80"
                          style={{
                            color:
                              program.titleColor === "#ffffff"
                                ? "rgba(255,255,255,0.85)"
                                : program.ageColor,
                          }}
                        >
                          {program.age}
                        </p>
                      </div>

                      {/* Arrow */}
                      <div
                        className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-md"
                        style={{
                          background: "rgba(255,255,255,0.85)",
                          color:
                            program.titleColor === "#ffffff"
                              ? "#1e3a8a"
                              : program.titleColor,
                          transform: isActive
                            ? "rotate(90deg)"
                            : "rotate(0deg)",
                        }}
                      >
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Expandable content */}
                    <div
                      className="overflow-hidden transition-all duration-500 ease-in-out"
                      style={{
                        maxHeight: isActive ? "200px" : "0px",
                        opacity: isActive ? 1 : 0,
                      }}
                    >
                      <div className="px-5 sm:px-6 pb-4 sm:pb-5">
                        <div
                          className="h-[1px] mb-3"
                          style={{
                            background: `linear-gradient(to right, ${program.titleColor}40, transparent)`,
                          }}
                        />
                        <p
                          className="text-xs sm:text-sm leading-relaxed mb-3"
                          style={{
                            color:
                              program.titleColor === "#ffffff"
                                ? "rgba(255,255,255,0.9)"
                                : program.titleColor,
                          }}
                        >
                          {program.subtitle} — Chương trình được thiết kế riêng cho{" "}
                          <span className="font-bold">
                            {program.age.toLowerCase()}
                          </span>
                          , giúp học viên phát triển toàn diện kỹ năng tiếng Anh.
                        </p>
                        <RegistrationModal>
                          <button
                            className="w-full py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 active:scale-[0.97] shadow-lg"
                            style={{
                              background:
                                program.titleColor === "#ffffff"
                                  ? "rgba(255,255,255,0.95)"
                                  : "rgba(255,255,255,0.9)",
                              color:
                                program.titleColor === "#ffffff"
                                  ? "#1e3a8a"
                                  : program.titleColor,
                            }}
                          >
                            Đăng ký tư vấn miễn phí →
                          </button>
                        </RegistrationModal>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile CTA */}
          <div
            className="text-center mt-8 sm:mt-10"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(15px)",
              transition: "all 0.6s ease 1s",
            }}
          >
            <RegistrationModal>
              <button className="btn-pulse group relative px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm sm:text-base font-bold tracking-wide shadow-lg shadow-orange-500/20 active:scale-95 transition-all duration-300 overflow-hidden">
                <span className="relative z-10 text-lg">Đăng ký tư vấn miễn phí</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
            </RegistrationModal>
            <p className="text-[#8b7355] text-[11px] sm:text-xs font-medium mt-3">
              Hoàn toàn miễn phí • Không ràng buộc
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.06);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
