import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { secureHeaders } from 'hono/secure-headers'
import {logger} from 'hono/logger'
const app = new Hono()
app.use('*', cors())
app.use('*', secureHeaders())
app.use('*', logger())
app.get('/health', (c) => {
  return c.text('Hello Hono!')
})

export default app
