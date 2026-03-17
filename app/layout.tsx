import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const fontSans = Montserrat({
  subsets: ["vietnamese", "latin"],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GNP English Academy - Khai Trương Chi Nhánh Mới',
  description: 'Đăng ký khóa học tiếng Anh chuyên nghiệp. Chương trình chuẩn Cambridge, đội ngũ xuất sắc. Nhận ưu đãi khai trương lớn!',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  icons: {
    icon: [
      {
        url: "/images/gnp-logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/gnp-logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/images/gnp-logo.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/images/gnp-logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={`${fontSans.className} antialiased bg-slate-50 text-slate-800`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
