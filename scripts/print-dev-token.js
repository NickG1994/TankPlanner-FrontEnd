const crypto = require('crypto')
const secret = process.env.FASTAPI_SECRET || 'changeme'
const token = crypto.createHmac('sha256', secret).update('nuxt').digest('hex')
console.log(token)
