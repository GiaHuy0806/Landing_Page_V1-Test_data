"use client";

import React from "react";
import { RegistrationModal } from "./registration-modal";
import { Button } from "./ui/button";
import { Gift, Star, Sparkles, Trophy, Award, Medal } from "lucide-react";
import Image from "next/image";

export function PromotionsSection() {
  const prizes = [
    {
      icon: <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-500" />,
      title: "Giải Đặc Biệt",
      desc: "iPhone 17 Pro Max 256GB",
      isSpecial: true,
    },
    {
      icon: <Award className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400" />,
      title: "Giải Nhất",
      desc: 'iPad Air 7 M3 11" 2025 Wifi 128GB',
    },
    {
      icon: <Medal className="w-6 h-6 sm:w-8 sm:h-8 text-slate-400" />,
      title: "Giải Nhì",
      desc: "Tai nghe Apple AirPods 4",
    },
    {
      icon: <Gift className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600" />,
      title: "Giải Ba",
      desc: "03 tháng Cambridge / 02 tháng IELTS",
    },
  ];

  return (
    <section id="promotions" className="relative overflow-hidden bg-[#ea580c]">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-yellow-400/10 rounded-full blur-[100px]" />
      </div>

      {/* Header section - compact */}
      <div className="relative z-10 pt-12 sm:pt-16 pb-6 sm:pb-8">
        <div className="max-w-5xl mx-auto px-4 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#1a365d] text-white font-black px-5 py-1.5 rounded-full text-[10px] sm:text-xs mb-4 uppercase tracking-[0.2em] shadow-lg">
           
            Sự kiện đặc biệt
          </div>

          {/* Title - more compact */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight uppercase mb-2">
            GNP{" "}
            <span className="text-[#1a365d] bg-white/90 px-3 py-0.5 rounded-lg inline-block shadow-md">
              KHAI TRƯƠNG
            </span>
          </h2>
          <p className="text-lg sm:text-2xl font-bold text-white/90 uppercase tracking-wider mb-4">
            Chi nhánh mới
          </p>

          {/* Address */}
          <div className="inline-flex items-center gap-2 text-white/80 text-xs sm:text-sm bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
            <span>📍</span>
            <p className="font-medium">
              145 Nguyễn Văn Thương, P. Thạnh Mỹ Tây, TP. HCM
            </p>
          </div>
        </div>
      </div>

      {/* Banner - tighter */}
   <div className="relative w-full max-w-6xl mx-auto px-0 sm:px-4 pb-4 sm:pb-6">
  <div className="relative w-full h-[180px] sm:h-[380px] lg:h-[450px] overflow-hidden sm:rounded-2xl sm:shadow-2xl sm:shadow-black/30">

    <Image
      src="/banner.jpg"
      alt="Banner Khai Trương"
      fill
      priority
      className="object-contain md:object-cover"
    />

    {/* Gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#ea580c]/80 via-transparent to-transparent" />

  </div>
</div>

      {/* CTA + Perks bar */}
      <div className="relative z-10 pb-12 sm:pb-16 pt-4 sm:pt-6">
        <div className="max-w-4xl mx-auto px-4">
          {/* Perks row */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6">
            {[
              { emoji: "✔️", text: "Giảm đến 25% học phí" },
              { emoji: "✔️", text: "100% nhận quà khi quay" },
              { emoji: "✔️", text: "01 tháng học miễn phí" },
            ].map((perk, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm rounded-full px-4 py-2 text-white"
              >
                <span className="text-sm sm:text-base">{perk.emoji}</span>
                <span className="text-[11px] sm:text-sm font-bold">
                  {perk.text}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <RegistrationModal>
              <Button className="btn-pulse bg-[#1a365d] hover:bg-[#0f172a] text-white font-black px-8 sm:px-10 py-4 sm:py-7 rounded-full uppercase tracking-widest shadow-xl text-sm sm:text-xl transition-all hover:scale-105 active:scale-95 border-2 border-white/10 cursor-pointer">
                Nhận ưu đãi ngay
              </Button>
            </RegistrationModal>
          
          </div>
        </div>
      </div>
    </section>
  );
}
