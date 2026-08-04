import { neon, NeonQueryFunction } from '@neondatabase/serverless'

let _sql: NeonQueryFunction<false, false> | null = null

function getSql(): NeonQueryFunction<false, false> {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      'DATABASE_URL is not configured. Create a Neon project at console.neon.tech and set DATABASE_URL in .env.local. See .env.example for instructions.'
    )
  }
  if (!_sql) _sql = neon(process.env.DATABASE_URL)
  return _sql
}

export const sql: NeonQueryFunction<false, false> = new Proxy(
  function () {} as unknown as NeonQueryFunction<false, false>,
  {
    apply(_target, _thisArg, args) {
      return (getSql() as Function)(...args)
    },
    get(_target, prop) {
      return Reflect.get(getSql(), prop)
    },
  }
)
