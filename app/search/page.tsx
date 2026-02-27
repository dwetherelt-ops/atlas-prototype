'use client'

import { useState, useMemo, useEffect } from 'react'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { resources, categories, LANGUAGES } from '@/lib/data'
import { computeMatchScore } from '@/lib/matching'
import type { ServiceCategory, ClientContext } from '@/lib/types'
import ResourceCard from '@/components/ResourceCard'
import ClientContextPanel from '@/components/ClientContextPanel'

const SORT_OPTIONS = [
  { value: 'match',  label: 'Best Match' },
  { value: 'name',   label: 'Name (A–Z)' },
  { value: 'recent', label: 'Recently Updated' },
  { value: 'status', label: 'Accepting Clients First' },
]

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<ServiceCategory[]>([])
  const [zipCode, setZipCode] = useState('')
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [availability, setAvailability] = useState<'all' | 'active' | 'limited'>('all')
  const [sortBy, setSortBy] = useState('name')
  const [filtersOpen, setFiltersOpen] = useState(true)
  const [clientContext, setClientContext] = useState<ClientContext>({ needs: [], language: '' })

  const contextActive = clientContext.needs.length > 0 || clientContext.language !== ''

  useEffect(() => {
    setSortBy(contextActive ? 'match' : 'name')
  }, [contextActive])

  const toggleCategory = (cat: ServiceCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setZipCode('')
    setSelectedLanguages([])
    setAvailability('all')
    setQuery('')
  }

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    zipCode.trim() !== '' ||
    selectedLanguages.length > 0 ||
    availability !== 'all'

  // Filter only — no sort
  const filtered = useMemo(() => {
    let result = resources

    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.services.some((s) => s.toLowerCase().includes(q)) ||
          r.category.toLowerCase().includes(q) ||
          r.city.toLowerCase().includes(q)
      )
    }

    if (selectedCategories.length > 0) {
      result = result.filter((r) => selectedCategories.includes(r.category))
    }

    if (zipCode.trim()) {
      result = result.filter((r) => r.zip.startsWith(zipCode.trim()))
    }

    if (selectedLanguages.length > 0) {
      result = result.filter((r) => selectedLanguages.every((l) => r.languages.includes(l)))
    }

    if (availability !== 'all') {
      result = result.filter((r) => r.status === availability)
    }

    return result
  }, [query, selectedCategories, zipCode, selectedLanguages, availability])

  // Score and sort
  const scoredAndSorted = useMemo(() => {
    const scored = filtered.map((resource) => ({
      resource,
      score: computeMatchScore(resource, clientContext),
    }))

    const sorted = [...scored]
    if (sortBy === 'match') {
      sorted.sort((a, b) => b.score - a.score)
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.resource.name.localeCompare(b.resource.name))
    } else if (sortBy === 'recent') {
      sorted.sort(
        (a, b) =>
          new Date(b.resource.lastUpdated).getTime() -
          new Date(a.resource.lastUpdated).getTime()
      )
    } else if (sortBy === 'status') {
      const order = { active: 0, limited: 1, closed: 2 }
      sorted.sort((a, b) => order[a.resource.status] - order[b.resource.status])
    }

    return sorted
  }, [filtered, sortBy, clientContext])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page header + search bar */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Find Resources</h1>
        <div className="flex gap-3">
          <div className="relative flex-1 max-w-2xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, service type, or location…"
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors md:hidden"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="flex gap-7">
        {/* Sidebar */}
        <aside
          className={`w-72 flex-shrink-0 self-start sticky top-24 ${filtersOpen ? 'block' : 'hidden'} md:block`}
        >
          {/* AI Matching panel */}
          <ClientContextPanel context={clientContext} onChange={setClientContext} />

          {/* Filters panel */}
          <div className="mt-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
            {/* Sidebar header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-200">
              <span className="text-sm font-semibold text-slate-900">Filters</span>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs font-medium text-teal-600 hover:text-teal-700 transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="p-4 space-y-6 max-h-[calc(100vh-8rem)] overflow-y-auto">
              {/* Service Category */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Service Category
                </h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.name} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.name as ServiceCategory)}
                        onChange={() => toggleCategory(cat.name as ServiceCategory)}
                        className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                      />
                      <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors flex-1">
                        {cat.name}
                      </span>
                      <span className="text-xs text-slate-400">{cat.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* ZIP Code */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  ZIP Code
                </h3>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                  placeholder="e.g. 92101"
                  maxLength={5}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              {/* Language */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Language
                </h3>
                <div className="space-y-2">
                  {LANGUAGES.map((lang) => (
                    <label key={lang} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedLanguages.includes(lang)}
                        onChange={() => toggleLanguage(lang)}
                        className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                      />
                      <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">
                        {lang}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Availability
                </h3>
                <div className="space-y-2">
                  {[
                    { value: 'all', label: 'All listings' },
                    { value: 'active', label: 'Accepting clients' },
                    { value: 'limited', label: 'Limited availability' },
                  ].map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="radio"
                        name="availability"
                        value={opt.value}
                        checked={availability === opt.value}
                        onChange={() => setAvailability(opt.value as typeof availability)}
                        className="w-4 h-4 border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                      />
                      <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Results bar */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{scoredAndSorted.length}</span>{' '}
                {scoredAndSorted.length === 1 ? 'resource' : 'resources'} found
                {hasActiveFilters && (
                  <span className="text-slate-400"> · filtered</span>
                )}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-500 hidden sm:block">Sort by</label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none text-sm border border-slate-300 rounded-lg px-3 py-2 pr-8 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer text-slate-700"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active filter pills */}
          {(selectedCategories.length > 0 || selectedLanguages.length > 0 || zipCode || availability !== 'all') && (
            <div className="flex flex-wrap gap-2 mb-5">
              {selectedCategories.map((cat) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1.5 text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-1 rounded-full"
                >
                  {cat}
                  <button onClick={() => toggleCategory(cat)} className="hover:text-teal-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {zipCode && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-1 rounded-full">
                  ZIP: {zipCode}
                  <button onClick={() => setZipCode('')} className="hover:text-teal-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedLanguages.map((lang) => (
                <span
                  key={lang}
                  className="inline-flex items-center gap-1.5 text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-1 rounded-full"
                >
                  {lang}
                  <button onClick={() => toggleLanguage(lang)} className="hover:text-teal-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {availability !== 'all' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-1 rounded-full">
                  {availability === 'active' ? 'Accepting clients' : 'Limited availability'}
                  <button onClick={() => setAvailability('all')} className="hover:text-teal-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Resource grid */}
          {scoredAndSorted.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-7 h-7 text-slate-400" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-2">No results found</h3>
              <p className="text-sm text-slate-500 mb-5 max-w-sm mx-auto">
                Try adjusting your filters or search terms to find more resources.
              </p>
              <button
                onClick={clearFilters}
                className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {scoredAndSorted.map(({ resource, score }) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  matchScore={score}
                  contextActive={contextActive}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
