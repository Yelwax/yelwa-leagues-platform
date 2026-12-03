import { createClient } from '@/lib/supabase/server'

const allowed = ['stage_selected', 'brochure_viewed', 'how_it_works_viewed']
const stages = ['idea', 'started', 'running', 'stuck', 'scale']
const done = () => new Response(null, { status: 204 })

export async function POST(request: Request) {
  let b: Record<string, unknown>
  try { b = await request.json() } catch { return done() }
  const name = String(b.name ?? '')
  if (!allowed.includes(name)) return done()
  const stage = stages.includes(String(b.stage)) ? String(b.stage) : null
  const path = String(b.path ?? '').split('?')[0].slice(0, 100) || null
  const source = String(b.source ?? '').toLowerCase().replace(/[^a-z0-9.-]/g, '').slice(0, 100) || null
  const supabase = await createClient()
  await supabase.from('analytics_events').insert({ name, path, source, stage })
  return done()
}
