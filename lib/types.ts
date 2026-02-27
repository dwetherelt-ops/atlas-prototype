export type ResourceStatus = 'active' | 'limited' | 'closed'

export type ClientNeed =
  | 'housing_instability' | 'food_insecurity' | 'mental_health'
  | 'domestic_violence'   | 'employment'      | 'healthcare'
  | 'legal_aid'           | 'youth_services'  | 'senior_services'
  | 'substance_use'       | 'child_family'

export interface ClientContext {
  needs: ClientNeed[]
  language: string
}

export type CapacityStatus = 'available' | 'limited' | 'at-capacity'

export interface NetworkIntelligence {
  acceptanceRate: number
  avgResponseTime: string
  capacityStatus: CapacityStatus
  baseMatchScore: number
  alignedNeeds: ClientNeed[]
}

export type ServiceCategory =
  | 'Food & Nutrition'
  | 'Housing & Shelter'
  | 'Mental Health'
  | 'Healthcare'
  | 'Employment & Training'
  | 'Legal Services'
  | 'Youth Services'
  | 'Senior Services'
  | 'Domestic Violence'
  | 'Substance Use Recovery'
  | 'Child & Family'
  | 'Transportation'

export interface WeeklyHours {
  monday?: string
  tuesday?: string
  wednesday?: string
  thursday?: string
  friday?: string
  saturday?: string
  sunday?: string
  notes?: string
}

export interface Resource {
  id: string
  name: string
  category: ServiceCategory
  subcategory: string
  description: string
  shortDescription: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  website: string
  email: string
  hours: WeeklyHours
  languages: string[]
  services: string[]
  eligibility: string
  applicationProcess: string
  fees: string
  status: ResourceStatus
  tags: string[]
  lastUpdated: string
  featured: boolean
  coordinates: { lat: number; lng: number }
  intelligence: NetworkIntelligence
}
