import type { Config } from '@netlify/functions'
import { getUser } from '@netlify/identity'
import { db } from '../../db/index.js'
import { offers } from '../../db/schema.js'
import { asc } from 'drizzle-orm'

async function requireAdmin() {
  const user = await getUser()
  if (!user) return null
  const roles: string[] = user.app_metadata?.roles ?? []
  if (!roles.includes('admin')) return null
  return user
}

export default async (req: Request) => {
  if (req.method === 'GET') {
    const allOffers = await db.select().from(offers).orderBy(asc(offers.displayOrder), asc(offers.createdAt))
    return Response.json(allOffers)
  }

  if (req.method === 'POST') {
    const admin = await requireAdmin()
    if (!admin) return new Response('Unauthorized', { status: 401 })

    const body = await req.json()
    const { title, subtitle, description, icon, color, features, isActive, displayOrder } = body

    const [offer] = await db.insert(offers).values({
      title,
      subtitle: subtitle ?? '',
      description,
      icon: icon ?? '',
      color: color ?? '#194a9a',
      features: features ?? [],
      isActive: isActive ?? true,
      displayOrder: displayOrder ?? 0,
    }).returning()

    return Response.json(offer, { status: 201 })
  }

  return new Response('Method not allowed', { status: 405 })
}

export const config: Config = {
  path: '/api/offers',
}
