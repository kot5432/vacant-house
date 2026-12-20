import type { OfficialSourceCatalog } from './officialSourceTypes'

/**
 * Bundled at build time. E maintains the actual source review records.
 * Add entries only after the relevant reviews; no unverified example is published.
 */
export const officialSourceCatalog: OfficialSourceCatalog = {
  catalogVersion: '1',
  buildId: 'initial',
  sources: [],
}
