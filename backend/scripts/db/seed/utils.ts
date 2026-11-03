const FIRST_NAMES = [
  'Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn',
  'Sam', 'Jamie', 'Cameron', 'Drew', 'Harper', 'Reese', 'Skyler', 'Parker',
  'Blake', 'Finley', 'Hayden', 'Rowan',
]

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Wilson', 'Anderson', 'Thomas', 'Taylor',
  'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
]

export function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T
}

/** Random calendar date between `yearsBack` ago and now. */
export function randomDateWithinYears(yearsBack: number): Date {
  const now = Date.now()
  const past = now - yearsBack * 365 * 24 * 60 * 60 * 1000
  return new Date(past + Math.random() * (now - past))
}

export function buildUserName(): string {
  return `${pickRandom(FIRST_NAMES)} ${pickRandom(LAST_NAMES)}`
}

/** Fake service id in the form `svc-1000` … `svc-9999`. */
export function buildServiceId(): string {
  return `svc-${Math.floor(Math.random() * 9000 + 1000)}`
}

/** Price between 10.00 and 500.00 (2 decimal places). */
export function buildPrice(): number {
  return Number((Math.random() * 490 + 10).toFixed(2))
}
