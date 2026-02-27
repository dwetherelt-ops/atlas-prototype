'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, CheckCircle2, Copy, ExternalLink, Clock, Tag, Building2 } from 'lucide-react'
import type { Resource } from '@/lib/types'

function generateTrackingId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let suffix = ''
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)]
  }
  return `NP-2026-${suffix}`
}

interface Props {
  resource: Resource
  onClose: () => void
}

export default function ReferralModal({ resource, onClose }: Props) {
  const [step, setStep] = useState<'connecting' | 'created'>('connecting')
  const [trackingId] = useState(generateTrackingId)
  const [copied, setCopied] = useState(false)
  const [mounted, setMounted] = useState(false)

  const timestamp = useState(() =>
    new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  )[0]

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => setStep('created'), 1600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const copyId = () => {
    navigator.clipboard.writeText(trackingId).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!mounted) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg, #0b2545 0%, #0d3060 55%, #0f3d70 100%)' }}
        >
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-white font-bold text-[15px] tracking-tight">NinePatch</span>
              <span className="text-[11px] font-semibold text-teal-300 bg-teal-900/40 px-2 py-0.5 rounded-full border border-teal-600/40">
                Referral System
              </span>
            </div>
            <p className="text-xs text-slate-400">Integrated care coordination platform</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              Live
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors p-0.5"
              aria-label="Close"
            >
              <X className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          {step === 'connecting' ? (
            /* ── Connecting state ── */
            <div className="flex flex-col items-center py-8 gap-5">
              <div className="relative w-16 h-16">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
                {/* Spinning arc */}
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-teal-500 animate-spin" />
                {/* Inner dot */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-teal-500/30 animate-pulse" />
                </div>
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-semibold text-slate-800">Creating referral…</p>
                <p className="text-xs text-slate-500">Connecting to NinePatch Referral System</p>
              </div>
              {/* Progress steps */}
              <div className="w-full space-y-2">
                {[
                  'Authenticating with NinePatch',
                  'Verifying resource availability',
                  'Generating tracking record',
                ].map((label, i) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <div
                      className="w-4 h-4 rounded-full border-2 border-teal-300 border-t-teal-600 animate-spin flex-shrink-0"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                    <span className="text-xs text-slate-500">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* ── Created state ── */
            <>
              {/* Success banner */}
              <div className="flex items-center gap-3 mb-5 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-emerald-800">Referral created successfully</p>
                  <p className="text-xs text-emerald-600">Notification sent to {resource.name}</p>
                </div>
              </div>

              {/* Tracking ID */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Tracking ID
                  </span>
                  <button
                    onClick={copyId}
                    className="flex items-center gap-1 text-xs font-medium text-teal-600 hover:text-teal-700 transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="font-mono text-lg font-bold text-slate-900 tracking-[0.15em]">
                  {trackingId}
                </p>
              </div>

              {/* Referral details */}
              <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 mb-5">
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    Status
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Pending Acceptance
                  </span>
                </div>
                <div className="flex items-start justify-between px-4 py-2.5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Building2 className="w-3 h-3 text-slate-400" />
                    Resource
                  </span>
                  <span className="text-xs font-medium text-slate-800 text-right max-w-[55%] leading-snug">
                    {resource.name}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Tag className="w-3 h-3 text-slate-400" />
                    Category
                  </span>
                  <span className="text-xs text-slate-700">{resource.category}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="w-3 h-3 text-slate-400" />
                    Created
                  </span>
                  <span className="text-xs text-slate-700">{timestamp}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2.5">
                <button
                  onClick={onClose}
                  className="flex-1 text-sm font-medium text-slate-700 border border-slate-300 rounded-xl py-2.5 hover:bg-slate-50 transition-colors"
                >
                  Done
                </button>
                <button
                  className="flex-1 flex items-center justify-center gap-1.5 text-sm font-semibold text-white rounded-xl py-2.5 hover:opacity-90 transition-opacity"
                  style={{ background: 'linear-gradient(135deg, #0b2545, #0d3060)' }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View in NinePatch
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}
