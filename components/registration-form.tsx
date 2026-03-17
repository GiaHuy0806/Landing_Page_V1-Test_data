'use client'

import React, { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"

const centers = [
  '33B Trần Bình Trọng, P. Bình Lợi Trung, TP. HCM',
  '46A Trần Bình Trọng, P. Bình Lợi Trung, TP. HCM',
  '145 Nguyễn Văn Thương, P. Thạnh Mỹ Tây, TP. HCM',
  '134 Nơ Trang Long, P. Bình Thạnh, TP. HCM'
]

const coursesList = [
  'EXPLORER (3.5 - 6 tuổi)',
  'INNOVATOR (6 - 10 tuổi)',
  'LEADER (11 - 15 tuổi)',
  'IELTS ACHIEVER (Từ 15 tuổi)',
  'COMMUNICATOR (Sinh viên + Đi làm)'
]

const DEADLINE = new Date(2026, 4, 31, 23, 59, 59) // May 31, 2026, 23:59:59

export function RegistrationForm({ isModal = false }: { isModal?: boolean }) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    center: '',
    goal: '',
  })
  const [loading, setLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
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
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [timeOffset])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      // TODO: Thay thế SCRIPT_URL bằng URL của Web App sau khi Deploy trên Google Apps Script
      const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbweq4kdWozpPh-w-aBczh7JEBoZ_PNl3eESVTwtRM1ZVlpSeI1oArZujXmodbj2f-6oLg/exec'

      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Sử dụng no-cors để gửi dữ liệu đi mà không bị chặn bởi CORS policy
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          hoten: formData.name,
          sdt: formData.phone,
          email: formData.email,
          coso: formData.center,
          khoahoc: formData.goal, // Khớp với key data.khoahoc trên App script
        }),
      })

      toast({
        title: "Đăng ký thành công!",
        description: "GNP sẽ liên hệ với bạn trong vòng 24h tới.",
      })
      setFormData({ name: '', phone: '', email: '', center: '', goal: '' })
    } catch (error) {
      console.error('Error submitting form to Google Sheets:', error)
      toast({
        title: "Có lỗi xảy ra",
        description: "Vui lòng thử lại sau.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`bg-white/95 rounded-[2rem] p-6 sm:p-8 lg:p-10 w-full max-w-[450px] shadow-2xl relative border-[3px] border-orange-400 overflow-hidden mx-auto ${isModal ? 'shadow-none border-0' : ''}`}>
      <div className="text-center mb-6 relative z-10">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a365d] mb-3 uppercase tracking-wide">
          ĐĂNG KÝ TƯ VẤN <br /> MIỄN PHÍ
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 font-medium whitespace-pre-line hidden md:block">
          *Chúng tôi sẽ liên hệ với bạn sớm nhất có thể.{"\n"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 mb-8 relative z-10">
        <Input
          name="name"
          placeholder="Họ và tên"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full bg-slate-50 border border-slate-200 text-gray-900 placeholder:text-gray-500 rounded-md h-12 focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:ring-orange-400 font-medium font-sans px-4"
        />
        <Input
          name="phone"
          type="tel"
          placeholder="Số điện thoại"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full bg-slate-50 border border-slate-200 text-gray-900 placeholder:text-gray-500 rounded-md h-12 focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:ring-orange-400 font-medium font-sans px-4"
        />
        <Input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full bg-slate-50 border border-slate-200 text-gray-900 placeholder:text-gray-500 rounded-md h-12 focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:ring-orange-400 font-medium font-sans px-4"
        />

        <Select value={formData.center} onValueChange={(value) => handleSelectChange('center', value)}>
          <SelectTrigger className="w-full bg-slate-50 border border-slate-200 text-gray-900 h-11 sm:h-12 rounded-md focus:ring-2 focus:ring-offset-0 focus:ring-orange-400 font-medium font-sans px-4 text-xs sm:text-sm">
            <SelectValue placeholder="Cơ sở muốn theo học" />
          </SelectTrigger>

          <SelectContent>
            {centers.map((center) => (
              <SelectItem
                key={center}
                value={center}
                className="focus:bg-orange-100 focus:text-orange-600 data-[state=checked]:bg-orange-100 data-[state=checked]:text-orange-600"
              >
                {center}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={formData.goal} onValueChange={(value) => handleSelectChange('goal', value)}>
          <SelectTrigger className="w-full bg-slate-50 border border-slate-200 text-gray-900 h-11 sm:h-12 rounded-md focus:ring-2 focus:ring-offset-0 focus:ring-orange-400 font-medium font-sans px-4 text-left text-xs sm:text-sm">
            <SelectValue placeholder="Các khóa học muốn đăng ký" />
          </SelectTrigger>

          <SelectContent>
            {coursesList.map((courseOption) => (
              <SelectItem
                key={courseOption}
                value={courseOption}
                className="focus:bg-orange-100 focus:text-orange-600 data-[state=checked]:bg-orange-100 data-[state=checked]:text-orange-600"
              >
                {courseOption}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="pt-3">
          <Button
            type="submit"
            disabled={loading}
            className="cursor-pointer w-full bg-gradient-to-b from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-6 text-xl sm:text-2xl font-black rounded-full uppercase shadow-[0_4px_15px_rgba(255,165,0,0.5)] border-2 border-orange-400 transition-transform active:scale-95"
          >
            {loading ? 'ĐANG GỬI...' : 'ĐĂNG KÝ NGAY'}
          </Button>
        </div>
      </form>

      <div className="text-center pt-2 md:pt-5 border-t border-slate-200 mt-2 relative z-10">
        <p className="text-[#1a365d] font-bold mb-3 text-sm sm:text-[15px]">
          Nhanh tay lên! Ưu đãi chỉ còn kéo dài trong
        </p>
        <div className="flex justify-center gap-2 sm:gap-3">
          {[
            { label: 'Ngày', value: timeLeft.days },
            { label: 'Giờ', value: timeLeft.hours },
            { label: 'Phút', value: timeLeft.minutes },
            { label: 'Giây', value: timeLeft.seconds }
          ].map((unit, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="bg-orange-500 text-white rounded w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center font-bold text-xl sm:text-2xl shadow-inner border-[2px] border-orange-600">
                {String(unit.value).padStart(2, '0')}
              </div>
              <span className="text-gray-600 font-bold text-[10px] sm:text-xs mt-1 uppercase tracking-wider">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
