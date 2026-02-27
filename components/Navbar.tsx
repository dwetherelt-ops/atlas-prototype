import Link from 'next/link'
import { Compass } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 bg-navy-800 rounded-lg flex items-center justify-center flex-shrink-0">
                <Compass className="w-4 h-4 text-teal-400" />
              </div>
              <div className="leading-none">
                <span className="text-[18px] font-bold text-navy-800 tracking-tight block">Atlas</span>
                <span className="text-[10px] text-slate-400 font-medium block">by NinePatch</span>
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-0.5">
              <Link
                href="/search"
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-navy-800 hover:bg-slate-50 rounded-md transition-colors"
              >
                Resources
              </Link>
              <Link
                href="#"
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-navy-800 hover:bg-slate-50 rounded-md transition-colors"
              >
                About
              </Link>
              <Link
                href="#"
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-navy-800 hover:bg-slate-50 rounded-md transition-colors"
              >
                Help
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:block text-sm font-medium text-slate-600 hover:text-navy-800 transition-colors px-2 py-1">
              Sign In
            </button>
            <Link
              href="#"
              className="inline-flex items-center text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              Add Resource
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
