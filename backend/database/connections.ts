import { drizzle } from 'drizzle-orm/d1';
import { D1Database, Request } from '@cloudflare/workers-types';

export interface Env {
  prod_poem: D1Database;
}
export default {
  async fetch(request: Request, env: Env) {
    const db = drizzle(env.prod_poem);
  },
};
