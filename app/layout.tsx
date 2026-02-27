import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Atlas — Community Resource Directory',
  description:
    'Find food, housing, healthcare, mental health, and other community services across San Diego County. Powered by NinePatch.',
  keywords: ['community resources', 'San Diego', 'social services', 'food bank', 'housing', 'mental health'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-slate-50 text-slate-900 min-h-screen">
        <Navbar />
        <main>{children}</main>
        <footer className="mt-24 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-base font-bold text-navy-800">Atlas</span>
                  <span className="text-xs text-slate-400 font-medium">by NinePatch</span>
                </div>
                <p className="text-sm text-slate-500 max-w-sm">
                  A community resource directory connecting San Diego residents to the services they need.
                </p>
              </div>
              <div className="flex items-center gap-6 text-sm text-slate-500">
                <a href="#" className="hover:text-slate-900 transition-colors">About</a>
                <a href="#" className="hover:text-slate-900 transition-colors">Add a Resource</a>
                <a href="#" className="hover:text-slate-900 transition-colors">Help</a>
                <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <p className="text-xs text-slate-400">
                © 2024 NinePatch. Resource data updated regularly. Always confirm details directly with providers.
              </p>
              <span className="text-xs text-slate-400">San Diego County, CA</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
