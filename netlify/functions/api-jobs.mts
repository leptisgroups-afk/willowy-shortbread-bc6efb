import type { Config } from '@netlify/functions'
import { getUser } from '@netlify/identity'
import { db } from '../../db/index.js'
import { jobs } from '../../db/schema.js'
import { eq, asc } from 'drizzle-orm'

async function requireAdmin() {
  const user = await getUser()
  if (!user) return null
  const roles: string[] = user.app_metadata?.roles ?? []
  if (!roles.includes('admin')) return null
  return user
}

export default async (req: Request) => {
  if (req.method === 'GET') {
    const allJobs = await db.select().from(jobs).orderBy(asc(jobs.displayOrder), asc(jobs.createdAt))
    return Response.json(allJobs)
  }

  if (req.method === 'POST') {
    const admin = await requireAdmin()
    if (!admin) return new Response('Unauthorized', { status: 401 })

    const body = await req.json()
    const { title, department, type, location, description, skills, isActive, displayOrder } = body

    const [job] = await db.insert(jobs).values({
      title,
      department,
      type: type ?? 'Full-Time',
      location,
      description,
      skills: skills ?? [],
      isActive: isActive ?? true,
      displayOrder: displayOrder ?? 0,
    }).returning()

    return Response.json(job, { status: 201 })
  }

  return new Response('Method not allowed', { status: 405 })
}

export const config: Config = {
  path: '/api/jobs',
}
