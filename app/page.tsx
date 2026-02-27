import Link from 'next/link'
import {
  Search,
  ArrowRight,
  UtensilsCrossed,
  Home,
  Brain,
  Stethoscope,
  Briefcase,
  Scale,
  Users,
  UserCheck,
  Shield,
  HeartHandshake,
  Baby,
  Car,
  TrendingUp,
  MapPin,
  Globe2,
} from 'lucide-react'
import { resources, categories } from '@/lib/data'
import ResourceCard from '@/components/ResourceCard'

const categoryIcons: Record<string, React.ElementType> = {
  'Food & Nutrition': UtensilsCrossed,
  'Housing & Shelter': Home,
  'Mental Health': Brain,
  Healthcare: Stethoscope,
  'Employment & Training': Briefcase,
  'Legal Services': Scale,
  'Youth Services': Users,
  'Senior Services': UserCheck,
  'Domestic Violence': Shield,
  'Substance Use Recovery': HeartHandshake,
  'Child & Family': Baby,
  Transportation: Car,
}

const categoryColorMap: Record<string, { bg: string; icon: string; hover: string }> = {
  'Food & Nutrition': { bg: 'bg-orange-50', icon: 'text-orange-600', hover: 'hover:bg-orange-100/70' },
  'Housing & Shelter': { bg: 'bg-blue-50', icon: 'text-blue-600', hover: 'hover:bg-blue-100/70' },
  'Mental Health': { bg: 'bg-purple-50', icon: 'text-purple-600', hover: 'hover:bg-purple-100/70' },
  Healthcare: { bg: 'bg-teal-50', icon: 'text-teal-600', hover: 'hover:bg-teal-100/70' },
  'Employment & Training': { bg: 'bg-indigo-50', icon: 'text-indigo-600', hover: 'hover:bg-indigo-100/70' },
  'Legal Services': { bg: 'bg-slate-100', icon: 'text-slate-600', hover: 'hover:bg-slate-200/70' },
  'Youth Services': { bg: 'bg-pink-50', icon: 'text-pink-600', hover: 'hover:bg-pink-100/70' },
  'Senior Services': { bg: 'bg-amber-50', icon: 'text-amber-600', hover: 'hover:bg-amber-100/70' },
  'Domestic Violence': { bg: 'bg-rose-50', icon: 'text-rose-600', hover: 'hover:bg-rose-100/70' },
  'Substance Use Recovery': { bg: 'bg-violet-50', icon: 'text-violet-600', hover: 'hover:bg-violet-100/70' },
  'Child & Family': { bg: 'bg-cyan-50', icon: 'text-cyan-600', hover: 'hover:bg-cyan-100/70' },
  Transportation: { bg: 'bg-sky-50', icon: 'text-sky-600', hover: 'hover:bg-sky-100/70' },
}

const featuredResources = resources.filter((r) => r.featured).slice(0, 3)

export default function DashboardPage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0b2545 0%, #0d3060 55%, #0f3d70 100%)' }}
      >
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 text-teal-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
              San Diego County
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
              San Diego&apos;s Community{' '}
              <span className="text-teal-400">Resource Directory</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Connect clients to food, housing, healthcare, mental health services, and more — searchable
              by service type, location, and language.
            </p>

            {/* Search bar */}
            <form action="/search" method="get" className="flex gap-2 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search resources, organizations, or services…"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm shadow-lg"
                />
              </div>
              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-lg text-sm whitespace-nowrap"
              >
                Search
              </button>
            </form>

            {/* Quick links */}
            <div className="flex flex-wrap gap-2 mt-5">
              <span className="text-xs text-slate-400 self-center mr-1">Quick:</span>
              {['Food & Nutrition', 'Housing & Shelter', 'Mental Health', 'Healthcare'].map((cat) => (
                <Link
                  key={cat}
                  href={`/search?category=${encodeURIComponent(cat)}`}
                  className="text-xs bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white px-3 py-1.5 rounded-full transition-colors border border-white/10"
                >
                  {cat}
                </Link>
              ))}
              <Link
                href="/search"
                className="text-xs text-teal-400 hover:text-teal-300 px-2 py-1.5 flex items-center gap-1 transition-colors"
              >
                More <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
            {[
              { value: '847', label: 'Community Resources', icon: TrendingUp },
              { value: '12', label: 'Service Categories', icon: Briefcase },
              { value: '42', label: 'ZIP Codes Covered', icon: MapPin },
              { value: '8', label: 'Languages Supported', icon: Globe2 },
            ].map(({ value, label, icon: Icon }) => (
              <div key={label} className="py-8 px-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Icon className="w-4 h-4 text-teal-600" />
                  <span className="text-2xl md:text-3xl font-bold text-navy-800">{value}</span>
                </div>
                <p className="text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Browse by Category</h2>
            <p className="text-slate-500 mt-1 text-sm">Find services organized by area of need</p>
          </div>
          <Link
            href="/search"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.name]
            const colors = categoryColorMap[cat.name]
            return (
              <Link
                key={cat.name}
                href={`/search?category=${encodeURIComponent(cat.name)}`}
                className={`group bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-md transition-all duration-150 ${colors?.hover ?? ''}`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3.5 ${colors?.bg ?? 'bg-slate-100'}`}
                >
                  {Icon && <Icon className={`w-5 h-5 ${colors?.icon ?? 'text-slate-600'}`} />}
                </div>
                <h3 className="font-semibold text-slate-900 text-sm leading-snug mb-1">{cat.name}</h3>
                <p className="text-xs text-slate-400 mb-3">
                  {cat.count.toLocaleString()} resources
                </p>
                <div className="flex items-center text-teal-600 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Browse <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Resources */}
      <section className="bg-slate-100/60 border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Featured Resources</h2>
              <p className="text-slate-500 mt-1 text-sm">
                Frequently accessed organizations with verified information
              </p>
            </div>
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
            >
              All resources <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {featuredResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          className="rounded-2xl px-8 py-12 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0b2545 0%, #0d3060 100%)' }}
        >
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Know a resource that should be listed?
            </h2>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">
              Help us keep Atlas accurate and comprehensive. Add a new organization or suggest an update
              to an existing listing.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
              >
                Add a Resource
              </Link>
              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm border border-white/20"
              >
                Suggest an Edit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
