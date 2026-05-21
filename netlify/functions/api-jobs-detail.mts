import type { Config, Context } from '@netlify/functions'
import { getUser } from '@netlify/identity'
import { db } from '../../db/index.js'
import { jobs } from '../../db/schema.js'
import { eq } from 'drizzle-orm'

async function requireAdmin() {
  const user = await getUser()
  if (!user) return null
  const roles: string[] = user.app_metadata?.roles ?? []
  if (!roles.includes('admin')) return null
  return user
}

export default async (req: Request, context: Context) => {
  const id = parseInt(context.params.id)
  if (isNaN(id)) return new Response('Invalid ID', { status: 400 })

  if (req.method === 'GET') {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id))
    if (!job) return new Response('Not found', { status: 404 })
    return Response.json(job)
  }

  const admin = await requireAdmin()
  if (!admin) return new Response('Unauthorized', { status: 401 })

  if (req.method === 'PUT') {
    const body = await req.json()
    const { title, department, type, location, description, skills, isActive, displayOrder } = body

    const [updated] = await db
      .update(jobs)
      .set({
        title,
        department,
        type,
        location,
        description,
        skills,
        isActive,
        displayOrder,
        updatedAt: new Date(),
      })
      .where(eq(jobs.id, id))
      .returning()

    if (!updated) return new Response('Not found', { status: 404 })
    return Response.json(updated)
  }

  if (req.method === 'DELETE') {
    const [deleted] = await db.delete(jobs).where(eq(jobs.id, id)).returning()
    if (!deleted) return new Response('Not found', { status: 404 })
    return new Response(null, { status: 204 })
  }

  return new Response('Method not allowed', { status: 405 })
}

export const config: Config = {
  path: '/api/jobs/:id',
}
