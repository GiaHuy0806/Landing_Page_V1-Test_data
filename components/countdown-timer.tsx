'use client'

import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const DEADLINE = new Date(2026, 4, 31, 23, 59, 59) // May 31, 2026, 23:59:59

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [timeOffset, setTimeOffset] = useState<number>(0)

  useEffect(() => {
    const fetchServerTime = async () => {
      try {
        const response = await fetch('/api/time')
        if (!response.ok) throw new Error('API request failed')
        const data = await response.json()
        const serverTime = data.timestamp
        const localTime = Date.now()
        setTimeOffset(serverTime - localTime)
      } catch (error) {
        console.error('Failed to fetch server time, falling back to local time:', error)
      }
    }

    fetchServerTime()
  }, [])

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now() + timeOffset
      const difference = DEADLINE.getTime() - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      } else {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [timeOffset])

  const TimeUnit = ({ label, value }: { label: string; value: number }) => (
    <div className="flex flex-col items-center group">
      <div className="bg-gradient-to-br from-orange-600 to-orange-500 text-white rounded-lg p-4 sm:p-6 min-w-16 sm:min-w-20 shadow-lg shadow-orange-500/40 group-hover:shadow-orange-500/60 group-hover:scale-110 transition-all duration-300 animate-pulse-glow">
        <p className="text-2xl sm:text-3xl font-bold text-center font-mono">
          {String(value).padStart(2, '0')}
        </p>
      </div>
      <p className="text-xs sm:text-sm font-bold text-orange-700 mt-3 uppercase tracking-widest">{label}</p>
    </div>
  )

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 animate-gradient-shift bg-gradient-to-r from-orange-50 via-white to-blue-50" style={{backgroundSize: '200% 200%'}} />
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}} />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Badge className="mb-4 animate-scale-in bg-gradient-to-r from-orange-100 to-orange-50 text-orange-700 hover:from-orange-200 hover:to-orange-100 border border-orange-200 shadow-md shadow-orange-200/50">
          ✨ ƯU ĐÃI KHAI TRƯƠNG SIÊU HẤP DẪN ✨
        </Badge>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
          Giảm Đến <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-500">25% Học Phí</span> + Quà Tặng Giá Trị
        </h2>
        <p className="text-lg text-gray-700 mb-12 font-semibold animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          Thời gian áp dụng: Đến hết ngày 31/05/2026
        </p>

        <div className="flex justify-center gap-4 sm:gap-6 mb-8 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
          <TimeUnit label="Ngày" value={timeLeft.days} />
          <TimeUnit label="Giờ" value={timeLeft.hours} />
          <TimeUnit label="Phút" value={timeLeft.minutes} />
          <TimeUnit label="Giây" value={timeLeft.seconds} />
        </div>

        <div className="bg-white rounded-lg p-8 border-2 border-orange-400 inline-block shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-500 animate-fade-in-up hover:scale-105" style={{animationDelay: '0.4s'}}>
          <p className="text-gray-900 font-bold mb-6 text-lg">
            🎁 Các Ưu Đãi Chính:
          </p>
          <ul className="space-y-4 text-left max-w-md">
            <li className="text-gray-700 flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
              <span className="text-orange-600 font-bold text-xl group-hover:scale-125 transition-transform duration-300">💥</span>
              <span>Giảm đến 25% học phí khi đăng ký từ 6 tháng</span>
            </li>
            <li className="text-gray-700 flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
              <span className="text-orange-600 font-bold text-xl group-hover:scale-125 transition-transform duration-300">🎡</span>
              <span>Tặng 01 lượt quay may mắn - 100% có quà</span>
            </li>
            <li className="text-gray-700 flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
              <span className="text-orange-600 font-bold text-xl group-hover:scale-125 transition-transform duration-300">📚</span>
              <span>Miễn phí test trình độ & tư vấn lộ trình</span>
            </li>
            <li className="text-gray-700 flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
              <span className="text-orange-600 font-bold text-xl group-hover:scale-125 transition-transform duration-300">🏆</span>
              <span>Cơ hội giành giải từ iPhone 17 Pro Max đến quà tặng khác</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
