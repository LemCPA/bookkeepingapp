/**
 * Owner / staff accounts that always have full access, whatever their plan or trial.
 * Set OWNER_EMAILS in Vercel as a comma-separated list, e.g. "ted@lemcpa.ca".
 * Server-side only.
 */
export function isOwnerEmail(email?: string | null): boolean {
  if (!email) return false
  const list = (process.env.OWNER_EMAILS || '')
    .split(',')
    .map(e => e.trim().toLowerCase())
    .filter(Boolean)
  return list.includes(email.trim().toLowerCase())
}
