export type ServiceLevel = 'basic' | 'premium' | 'elite'

export type User = {
  id: string
  name: string
  registrationDate: string
  country: string
  serviceLevel: ServiceLevel
}
