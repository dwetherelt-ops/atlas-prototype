import type { ClientContext, ClientNeed, Resource } from './types'

export const CLIENT_NEEDS: { value: ClientNeed; label: string }[] = [
  { value: 'housing_instability', label: 'Housing Instability' },
  { value: 'food_insecurity',     label: 'Food Insecurity' },
  { value: 'mental_health',       label: 'Mental Health' },
  { value: 'domestic_violence',   label: 'Domestic Violence' },
  { value: 'employment',          label: 'Employment' },
  { value: 'healthcare',          label: 'Healthcare' },
  { value: 'legal_aid',           label: 'Legal Aid' },
  { value: 'youth_services',      label: 'Youth Services' },
  { value: 'senior_services',     label: 'Senior Services' },
  { value: 'substance_use',       label: 'Substance Use' },
  { value: 'child_family',        label: 'Child & Family' },
]

export function computeMatchScore(resource: Resource, context: ClientContext): number {
  const base = resource.intelligence.baseMatchScore

  if (context.needs.length === 0 && context.language === '') {
    return base
  }

  let score = base

  if (context.needs.length > 0) {
    const matched = context.needs.filter((n) =>
      resource.intelligence.alignedNeeds.includes(n)
    )
    if (matched.length === 0) {
      score = Math.round(base * 0.52)
    } else {
      score = base + Math.round((matched.length / context.needs.length) * 15)
    }
  }

  if (context.language !== '' && context.language !== 'English') {
    if (resource.languages.includes(context.language)) {
      score += 6
    } else {
      score -= 12
    }
  }

  const capacity = resource.intelligence.capacityStatus
  if (capacity === 'limited') score -= 5
  if (capacity === 'at-capacity') score -= 15

  return Math.min(99, Math.max(4, score))
}
