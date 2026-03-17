'use client'

import { Button } from '@/components/ui/button'
import { RegistrationModal } from './registration-modal'
import Image from 'next/image'

const feedbacks = [
  {
    id: 1,
    name: "Tiên Sang",
    date: "23-05-2025",
    text: "Ngày tôi nhận chứng chỉ TOEIC với số điểm là 600 . Đối với nhiều người là không cao , nhưng với tôi là cả 1 sự nỗ lực . Qua đây , tôi xin chân thành cám ơn Trung tâm đào tạo Anh ngữ GNP! GNP là 1 môi trường học tiếng anh chuyên nghiệp , thân thiện và luôn đổi mới . Giáo viên nhiệt tình, kiến thức và kỹ năng cao",
    months: "5",
    score: "600",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ch%E1%BB%A9ng%20ch%E1%BB%89%20c%E1%BB%B1c%20pro-9I8HAoYgSKa4JTBoXz6LVSkiG7ozoe.jpg"
  },
  {
    id: 2,
    name: "Nguyen Vo Thuy Anh",
    date: "10-10-2025",
    text: "Sau 1 tgian ôn thi tại trung tâm (cụ thể là hơn 5 tháng) mình đã đạt được kết quả như mong đợi. Cảm ơn các ac tư vấn viên thân thiện + và các gv luyện đề nhiệt tình tại trung tâm GNP. Chúc các bn thấy post này sắp tới thi đạt đc target nhé.",
    months: "5",
    score: "800",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ch%E1%BB%A9ng%20ch%E1%BB%89%20c%E1%BB%B1c%20pro-9I8HAoYgSKa4JTBoXz6LVSkiG7ozoe.jpg"
  },
  {
    id: 3,
    name: "Phuong Nguyen",
    date: "15-09-2025",
    text: "Đây là kết quả mình đạt được sau 3 tháng luyện đề cùng thầy Huy tại GNP. Mức độ mục tiêu chỉ trên 700 thôi nhưng được hẳn nhiều đây luôn. Mình thực sự bất ngờ vì khóa luyện giải đề mà trung tâm luyện rất là sát với bài thi.",
    months: "3",
    score: "895",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ch%E1%BB%A9ng%20ch%E1%BB%89%20c%E1%BB%B1c%20pro-9I8HAoYgSKa4JTBoXz6LVSkiG7ozoe.jpg"
  }
]

export function CoursesSection() {
  return (
    <section id="courses" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#ea580c] to-[#f97316] relative overflow-hidden">
      {/* Decorative background blocks */}
      <div className="absolute top-0 left-0 w-full h-64 bg-white/10" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 20%, 0 100%)' }} />
      <div className="absolute top-0 left-0 w-1/3 h-64 bg-white/5" style={{ clipPath: 'polygon(0 0, 100% 0, 0 80%)' }} />
      <div className="absolute bottom-0 right-0 w-[60%] h-48 bg-[#c2410c]/40" style={{ clipPath: 'polygon(100% 100%, 0 100%, 100% 0)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight uppercase tracking-wide drop-shadow-md">
            GNP ENGLISH ACADEMY <br className="hidden sm:block" />
CHINH PHỤC TIẾNG ANH – TỰ TIN HỘI NHẬP
          </h2>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-8 mb-16 md:overflow-x-visible md:pb-0 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}>
          {feedbacks.map((feedback, idx) => (
            <div
              key={feedback.id}
              className="bg-white rounded-[2rem] p-3 sm:p-4 shadow-2xl relative min-w-[85vw] md:min-w-0 w-full h-[550px] lg:h-[520px] mx-auto flex flex-col transition-transform hover:scale-105 duration-300 animate-fade-in-up snap-start shrink-0 md:shrink"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="border-[2px] sm:border-[3px] border-[#f97316] rounded-[1.5rem] relative h-full flex flex-col pt-5 pb-3 px-4 sm:px-5">

                {/* Title */}
                <h3 className="text-center text-xl sm:text-2xl font-black text-[#f97316] tracking-widest mb-3">FEEDBACK</h3>

                {/* Content wrapper */}
                <div className="pr-6 sm:pr-8 flex-grow flex flex-col overflow-hidden relative">
                  <div className="flex items-center gap-2 mb-3 shrink-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden flex items-center justify-center text-white font-bold text-xs">
                      {feedback.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#1d2129] leading-tight">{feedback.name}</div>
                      <div className="text-[9px] sm:text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                        {feedback.date}
                        <span className="w-2 h-2 rounded-full border border-gray-400 opacity-50 flex items-center justify-center text-[5px]">👥</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] sm:text-[11.5px] text-gray-800 mb-3 overflow-y-auto whitespace-pre-wrap shrink-0 max-h-[140px] pr-1 font-medium leading-relaxed">
                    {feedback.text}
                  </p>
                  <div className="relative w-full flex-grow bg-gray-100 rounded-lg border border-gray-200 mt-auto overflow-hidden min-h-[140px] shadow-sm">
                    <Image src={feedback.image} fill className="object-cover" alt="Certificate" />
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t-[2px] sm:border-t-[3px] border-[#1a365d] pt-3 mt-4 shrink-0 pr-6 sm:pr-8">
                  <div className="text-center text-[#1a365d] font-black text-[10px] sm:text-[12px] leading-tight mb-2">
                    <p>CHINH PHỤC TIẾNG ANH NGAY HÔM NAY</p>
                    <p>NHẬN NGAY ƯU ĐÃI KHỦNG</p>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-[#1a365d] text-[10px] sm:text-xs font-bold mb-3">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                    <span>www.gnpenglish.edu.vn</span>
                  </div>
                  <div className="flex justify-between items-center text-[#1a365d] px-2">
                    <div className="flex gap-4">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 rotate-45 transform origin-center" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                    </div>
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
                  </div>
                </div>

                {/* Overlays */}
                {/* Top Left Star */}
                <div className="absolute top-[-16px] left-[-16px] bg-white p-1 rounded-full text-[#f97316] z-10 w-8 h-8 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" /></svg>
                </div>


                {/* Right Edge Breaker */}
                <div className="absolute right-[-2px] sm:right-[-3px] top-[15%] bottom-[5%] w-[4px] sm:w-[6px] bg-white z-10" />

                {/* Right Edge Badges */}
                <div className="absolute right-[-14px] sm:right-[-16px] top-1/2 transform -translate-y-1/2 flex flex-col items-center gap-1.5 sm:gap-2 z-20 w-8 sm:w-10">
                  <div className="bg-white py-1 flex flex-col items-center">
                    <div style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }} className="text-black font-black text-[13px] sm:text-[15px] tracking-widest leading-none py-1">
                      SAU {feedback.months} THÁNG
                    </div>
                  </div>
                  <div className="bg-[#f97316] text-white font-bold text-[9px] sm:text-[10px] rounded-full py-0.5 px-2 w-max mt-1 border-2 border-white shadow-sm">TOEIC</div>
                  <div className="bg-[#ffb800] text-[#1a365d] font-black justify-center items-center flex text-sm sm:text-lg rounded-full w-9 h-9 sm:w-12 sm:h-12 border-[2px] sm:border-[3px] border-white shadow-md z-30 leading-none">{feedback.score}</div>
                  <div className="bg-[#1a365d] text-white font-bold text-[9px] sm:text-[10px] rounded-full py-0.5 px-2 w-max border-2 border-white shadow-sm">GNP</div>
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <RegistrationModal>
            <Button className="btn-pulse bg-[#1a365d] hover:bg-[#0f172a] text-white py-6 sm:py-8 px-12 sm:px-20 text-xl sm:text-2xl font-black rounded-full uppercase shadow-xl shadow-black/60 border-2 border-white/20 transition-transform active:scale-95 hover:scale-105 tracking-widest cursor-pointer">
              ĐĂNG KÝ NGAY
            </Button>
          </RegistrationModal>
        </div>
      </div>
    </section>
  )
}
