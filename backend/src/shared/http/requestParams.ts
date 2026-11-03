/**
 * Coerce Express query/route values into plain strings for inbound adapters.
 */

export function asOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined
}

export function asRouteParam(value: string | string[] | undefined): string | undefined {
  return typeof value === 'string' ? value : undefined
}
