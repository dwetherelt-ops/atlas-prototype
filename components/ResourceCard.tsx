'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Phone, Clock, ArrowRight, Globe, CheckCircle2, Zap, UserPlus } from 'lucide-react'
import type { Resource } from '@/lib/types'
import CategoryBadge from './CategoryBadge'
import ReferralModal from './ReferralModal'

const statusConfig = {
  active: { label: 'Accepting Clients', dot: 'bg-emerald-500', text: 'text-emerald-700' },
  limited: { label: 'Limited Availability', dot: 'bg-amber-500', text: 'text-amber-700' },
  closed: { label: 'Temporarily Closed', dot: 'bg-slate-400', text: 'text-slate-500' },
}

const capacityConfig = {
  available:     { dot: 'bg-emerald-500', text: 'text-emerald-700', label: 'Available' },
  limited:       { dot: 'bg-amber-500',   text: 'text-amber-700',   label: 'Limited' },
  'at-capacity': { dot: 'bg-rose-500',    text: 'text-rose-700',    label: 'At Capacity' },
}

interface ResourceCardProps {
  resource: Resource
  matchScore?: number
  contextActive?: boolean
}

export default function ResourceCard({ resource, matchScore, contextActive }: ResourceCardProps) {
  const [showReferral, setShowReferral] = useState(false)

  const status = statusConfig[resource.status]
  const todayHours = resource.hours.monday ?? 'Call for hours'
  const intel = resource.intelligence
  const capacity = capacityConfig[intel.capacityStatus]

  const score = matchScore ?? intel.baseMatchScore
  const scoreStyle = contextActive
    ? score >= 75
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : score >= 55
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-rose-50 text-rose-700 border-rose-200'
    : 'bg-slate-100 text-slate-500 border-slate-200'
  const scoreLabel = contextActive ? `${score}% match` : `${score} · Network score`

  return (
    <>
      <Link href={`/resources/${resource.id}`} className="group block">
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-md transition-all duration-150 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 text-[15px] leading-snug group-hover:text-navy-700 transition-colors line-clamp-2">
                {resource.name}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full border ${scoreStyle}`}>
                {scoreLabel}
              </span>
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${status.text}`}>
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${status.dot}`} />
                {status.label}
              </span>
            </div>
          </div>

          {/* Category */}
          <div className="mb-3">
            <CategoryBadge category={resource.category} size="sm" />
          </div>

          {/* Description */}
          <p className="text-sm text-slate-500 line-clamp-2 mb-4 leading-relaxed flex-1">
            {resource.shortDescription}
          </p>

          {/* Meta */}
          <div className="space-y-1.5 mb-4">
            <div className="flex items-start gap-2 text-sm text-slate-600">
              <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
              <span className="truncate">
                {resource.address}, {resource.city}, CA {resource.zip}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Phone className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
              <span>{resource.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
              <span>Mon: {todayHours}</span>
            </div>
          </div>

          {/* Services */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {resource.services.slice(0, 3).map((service) => (
              <span
                key={service}
                className="inline-block text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full"
              >
                {service}
              </span>
            ))}
            {resource.services.length > 3 && (
              <span className="inline-block text-xs text-slate-400 px-1 py-0.5">
                +{resource.services.length - 3} more
              </span>
            )}
          </div>

          {/* Network Intelligence row */}
          <div className="flex items-center gap-3 py-2.5 px-3 bg-slate-50 rounded-lg mb-3 text-xs">
            <span className="inline-flex items-center gap-1 text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
              {intel.acceptanceRate}% accepted
            </span>
            <span className="inline-flex items-center gap-1 text-slate-600">
              <Zap className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              {intel.avgResponseTime}
            </span>
            <span className={`inline-flex items-center gap-1 font-medium ${capacity.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${capacity.dot}`} />
              {capacity.label}
            </span>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs text-slate-500">{resource.languages.slice(0, 2).join(', ')}</span>
              {resource.languages.length > 2 && (
                <span className="text-xs text-slate-400">+{resource.languages.length - 2}</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setShowReferral(true)
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 px-2.5 py-1 rounded-full transition-colors"
              >
                <UserPlus className="w-3 h-3" />
                Refer Client
              </button>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 group-hover:text-teal-700 transition-colors">
                View details
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </Link>

      {showReferral && (
        <ReferralModal resource={resource} onClose={() => setShowReferral(false)} />
      )}
    </>
  )
}
