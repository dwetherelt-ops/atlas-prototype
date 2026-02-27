'use client'

import { Sparkles, X } from 'lucide-react'
import type { ClientContext, ClientNeed } from '@/lib/types'
import { CLIENT_NEEDS } from '@/lib/matching'
import { LANGUAGES } from '@/lib/data'

interface Props {
  context: ClientContext
  onChange: (ctx: ClientContext) => void
}

export default function ClientContextPanel({ context, onChange }: Props) {
  const contextActive = context.needs.length > 0 || context.language !== ''

  const toggleNeed = (need: ClientNeed) => {
    const next = context.needs.includes(need)
      ? context.needs.filter((n) => n !== need)
      : [...context.needs, need]
    onChange({ ...context, needs: next })
  }

  const clearContext = () => {
    onChange({ needs: [], language: '' })
  }

  return (
    <div
      className={`rounded-xl overflow-hidden border shadow-sm transition-all ${
        contextActive ? 'border-teal-300 shadow-md' : 'border-slate-200'
      }`}
    >
      {/* Header */}
      <div
        className="px-4 py-3.5"
        style={{ background: 'linear-gradient(135deg, #0b2545 0%, #0d3060 100%)' }}
      >
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-semibold text-white">AI Matching</span>
          </div>
          {contextActive && (
            <span className="inline-flex items-center text-xs font-medium bg-teal-500 text-white px-2 py-0.5 rounded-full">
              Active
            </span>
          )}
        </div>
        <p className="text-xs text-slate-300">
          {contextActive
            ? `${context.needs.length} need${context.needs.length !== 1 ? 's' : ''} · reranking results`
            : 'Select needs to personalize results'}
        </p>
      </div>

      {/* Body */}
      <div className="bg-white p-4 space-y-5">
        {/* Client Needs */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
            Client Needs
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {CLIENT_NEEDS.map(({ value, label }) => {
              const selected = context.needs.includes(value)
              return (
                <button
                  key={value}
                  onClick={() => toggleNeed(value)}
                  className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-colors ${
                    selected
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white text-slate-600 border-slate-300 hover:border-teal-400'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Language Preference */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
            Language Preference
          </h3>
          <select
            value={context.language}
            onChange={(e) => onChange({ ...context, language: e.target.value })}
            className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-700"
          >
            <option value="">Any language</option>
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        {/* Clear button */}
        {contextActive && (
          <button
            onClick={clearContext}
            className="w-full flex items-center justify-center gap-1.5 text-sm font-medium text-slate-600 border border-slate-300 rounded-lg py-2 hover:bg-slate-50 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Clear context
          </button>
        )}
      </div>
    </div>
  )
}
