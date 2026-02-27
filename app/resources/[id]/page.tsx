import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  MapPin,
  Phone,
  Globe,
  Mail,
  Clock,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  XCircle,
  CalendarDays,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'
import { getResourceById, getRelatedResources } from '@/lib/data'
import CategoryBadge from '@/components/CategoryBadge'

const statusConfig = {
  active: {
    label: 'Accepting Clients',
    icon: CheckCircle2,
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
  },
  limited: {
    label: 'Limited Availability',
    icon: AlertCircle,
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
  closed: {
    label: 'Temporarily Closed',
    icon: XCircle,
    bg: 'bg-slate-100',
    text: 'text-slate-500',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
  },
}

const DAYS: [keyof import('@/lib/types').WeeklyHours, string][] = [
  ['monday', 'Monday'],
  ['tuesday', 'Tuesday'],
  ['wednesday', 'Wednesday'],
  ['thursday', 'Thursday'],
  ['friday', 'Friday'],
  ['saturday', 'Saturday'],
  ['sunday', 'Sunday'],
]

export default async function ResourceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const resource = getResourceById(id)
  if (!resource) notFound()

  const related = getRelatedResources(resource)
  const status = statusConfig[resource.status]
  const StatusIcon = status.icon

  const formattedDate = new Date(resource.lastUpdated).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-slate-900 transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <Link href="/search" className="hover:text-slate-900 transition-colors">
          Resources
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <Link
          href={`/search?category=${encodeURIComponent(resource.category)}`}
          className="hover:text-slate-900 transition-colors"
        >
          {resource.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-slate-700 font-medium truncate max-w-xs">{resource.name}</span>
      </nav>

      {/* Back */}
      <Link
        href="/search"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to results
      </Link>

      {/* Resource header */}
      <div className="bg-white border border-slate-200 rounded-xl px-6 py-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <CategoryBadge category={resource.category} />
              <span className="text-slate-300">·</span>
              <span className="text-sm text-slate-500">{resource.subcategory}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight mb-2">
              {resource.name}
            </h1>
            <div className="flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="w-4 h-4 text-slate-400" />
              {resource.city}, CA {resource.zip}
            </div>
          </div>
          <div className="flex-shrink-0">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold ${status.bg} ${status.text} ${status.border}`}
            >
              <span className={`w-2 h-2 rounded-full ${status.dot}`} />
              {status.label}
            </div>
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 mb-4">About This Organization</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{resource.description}</p>
          </div>

          {/* Services Offered */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 mb-4">Services Offered</h2>
            <ul className="space-y-2.5">
              {resource.services.map((service) => (
                <li key={service} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                  </div>
                  <span className="text-sm text-slate-700">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Eligibility */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">Eligibility Requirements</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{resource.eligibility}</p>
          </div>

          {/* How to Apply */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">How to Access Services</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">{resource.applicationProcess}</p>
            <div className="flex items-start gap-2 text-sm">
              <span className="font-semibold text-slate-700 flex-shrink-0">Cost:</span>
              <span className="text-slate-600">{resource.fees}</span>
            </div>
          </div>

          {/* Languages */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 mb-4">Languages Supported</h2>
            <div className="flex flex-wrap gap-2">
              {resource.languages.map((lang) => (
                <span
                  key={lang}
                  className="inline-flex items-center text-sm bg-navy-50 text-navy-700 border border-navy-100 px-3 py-1.5 rounded-full font-medium"
                  style={{ backgroundColor: '#eef2f7', color: '#153f6b', borderColor: '#cdd9e7' }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Tags */}
          {resource.tags.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-base font-bold text-slate-900 mb-4">Keywords</h2>
              <div className="flex flex-wrap gap-2">
                {resource.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-full transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-5">
          {/* Contact Information */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-bold text-slate-900 mb-4">Contact Information</h2>
            <div className="space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium mb-0.5">Address</p>
                  <p className="text-sm text-slate-800 leading-snug">
                    {resource.address}
                    <br />
                    {resource.city}, {resource.state} {resource.zip}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium mb-0.5">Phone</p>
                  <a
                    href={`tel:${resource.phone.replace(/\D/g, '')}`}
                    className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
                  >
                    {resource.phone}
                  </a>
                </div>
              </div>
              {resource.email && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-0.5">Email</p>
                    <a
                      href={`mailto:${resource.email}`}
                      className="text-sm text-teal-600 hover:text-teal-700 transition-colors break-all"
                    >
                      {resource.email}
                    </a>
                  </div>
                </div>
              )}
              {resource.website && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-0.5">Website</p>
                    <a
                      href={resource.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-teal-600 hover:text-teal-700 transition-colors inline-flex items-center gap-1"
                    >
                      Visit website
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Hours */}
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-slate-500" />
              <h2 className="text-sm font-bold text-slate-900">Hours of Operation</h2>
            </div>
            <div className="space-y-2">
              {DAYS.map(([key, label]) => {
                const hours = resource.hours[key]
                if (!hours) return null
                const isClosed = hours.toLowerCase() === 'closed'
                return (
                  <div key={key} className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 w-24 flex-shrink-0">{label}</span>
                    <span className={`font-medium text-right ${isClosed ? 'text-slate-400' : 'text-slate-800'}`}>
                      {hours}
                    </span>
                  </div>
                )
              })}
            </div>
            {resource.hours.notes && (
              <p className="mt-4 text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                {resource.hours.notes}
              </p>
            )}
          </div>

          {/* Map placeholder */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="h-40 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-400 font-medium">Map view coming soon</p>
              </div>
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, #94a3b8 0px, #94a3b8 1px, transparent 1px, transparent 10px)',
                }}
              />
            </div>
            <div className="p-4">
              <p className="text-xs text-slate-500 mb-2.5">
                {resource.address}, {resource.city}, CA {resource.zip}
              </p>
              <a
                href={`https://maps.google.com?q=${encodeURIComponent(`${resource.address} ${resource.city} CA ${resource.zip}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors"
              >
                Get directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Last updated */}
          <div className="flex items-center gap-2 text-xs text-slate-400 px-1">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Last verified {formattedDate}</span>
          </div>

          {/* Related Resources */}
          {related.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-sm font-bold text-slate-900 mb-4">Similar Resources</h2>
              <div className="space-y-3">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/resources/${r.id}`}
                    className="flex items-start gap-3 group"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 group-hover:text-teal-600 transition-colors line-clamp-1">
                        {r.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{r.city}, CA</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0 mt-0.5 group-hover:text-teal-500 transition-colors" />
                  </Link>
                ))}
              </div>
              <Link
                href={`/search?category=${encodeURIComponent(resource.category)}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors mt-4"
              >
                All {resource.category} resources
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Report issue */}
          <div className="text-center">
            <button className="text-xs text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-2">
              Suggest a correction
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
