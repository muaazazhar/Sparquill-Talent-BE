/**
 * Seed-safe constants (kept under prisma/ so Docker images that
 * only ship prisma/ + dist/ can run seeds without src/).
 */
export const DEFAULT_ATS_STAGES = [
  { name: 'Applied', slug: 'applied', order: 1, color: '#35B38F', isDefault: true },
  { name: 'Screening', slug: 'screening', order: 2, color: '#8B5CF6' },
  { name: 'Interview', slug: 'interview', order: 3, color: '#B7791F' },
  { name: 'Technical', slug: 'technical', order: 4, color: '#C8372D' },
  { name: 'Offer', slug: 'offer', order: 5, color: '#2E8540' },
  { name: 'Hired', slug: 'hired', order: 6, color: '#059669', isTerminal: true },
] as const;
