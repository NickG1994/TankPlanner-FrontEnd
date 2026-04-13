import { promises as fs } from 'fs'
import type { H3Event } from 'h3'
import { readBody, getRequestHeader, sendError } from 'h3'
import crypto from 'crypto'

export default defineEventHandler(async (event: H3Event) => {
  const body = await readBody(event)
  const auth = getRequestHeader(event, 'authorization') || ''
  const token = auth.replace(/^Bearer\s+/i, '')

  // Simple HMAC check for a development token: token must be HMAC(secret, 'nuxt')
  const config = useRuntimeConfig()
  const secret = config.fastapiSecret || 'changeme'
  const expected = crypto.createHmac('sha256', secret).update('nuxt').digest('hex')

  if (!token || token !== expected) {
    return sendError(event, createError({ statusCode: 401, statusMessage: 'Unauthorized' }))
  }

  // Basic payload validation: expect science_name and common_name at minimum
  if (!body || !body.science_name) {
    return sendError(event, createError({ statusCode: 400, statusMessage: 'Invalid payload' }))
  }

  // persist to temp file for demo purposes
  const out = {
    received_at: new Date().toISOString(),
    payload: body
  }

  const path = './.data'
  await fs.mkdir(path, { recursive: true })
  await fs.writeFile(`${path}/${body.science_name.replace(/[^a-z0-9_-]/gi, '_')}.json`, JSON.stringify(out, null, 2), 'utf8')

  return {
    ok: true,
    message: 'Species received',
    id: body.science_name
  }
})
