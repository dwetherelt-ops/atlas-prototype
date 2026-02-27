import type { ServiceCategory } from '@/lib/types'

const categoryStyles: Record<string, string> = {
  'Food & Nutrition': 'bg-orange-100 text-orange-700 ring-orange-200',
  'Housing & Shelter': 'bg-blue-100 text-blue-700 ring-blue-200',
  'Mental Health': 'bg-purple-100 text-purple-700 ring-purple-200',
  Healthcare: 'bg-teal-100 text-teal-700 ring-teal-200',
  'Employment & Training': 'bg-indigo-100 text-indigo-700 ring-indigo-200',
  'Legal Services': 'bg-slate-100 text-slate-700 ring-slate-200',
  'Youth Services': 'bg-pink-100 text-pink-700 ring-pink-200',
  'Senior Services': 'bg-amber-100 text-amber-700 ring-amber-200',
  'Domestic Violence': 'bg-rose-100 text-rose-700 ring-rose-200',
  'Substance Use Recovery': 'bg-violet-100 text-violet-700 ring-violet-200',
  'Child & Family': 'bg-cyan-100 text-cyan-700 ring-cyan-200',
  Transportation: 'bg-sky-100 text-sky-700 ring-sky-200',
}

interface CategoryBadgeProps {
  category: ServiceCategory
  size?: 'sm' | 'md'
}

export default function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
  const styles = categoryStyles[category] ?? 'bg-slate-100 text-slate-700 ring-slate-200'
  const sizeStyles = size === 'sm'
    ? 'text-xs px-2 py-0.5'
    : 'text-xs font-semibold px-2.5 py-1'

  return (
    <span className={`inline-flex items-center rounded-full ring-1 font-medium ${sizeStyles} ${styles}`}>
      {category}
    </span>
  )
}
