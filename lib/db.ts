import {neon} from '@neondatabase/serverless'
export type Shared=Record<string,any>
type St={rev:number;data:Shared}
const url=process.env.DATABASE_URL,sql=url?neon(url):null,g=globalThis as unknown as {__mem?:St|null}
export async function getState():Promise<St|null>{if(!sql)return g.__mem??null;await sql`create table if not exists kv(k text primary key, v jsonb not null)`;const r=await sql`select v from kv where k='state'`;return (r[0]?.v as St)??null}
export async function putState(data:Shared):Promise<St>{const cur=await getState(),n={rev:(cur?.rev??0)+1,data};if(!sql)g.__mem=n;else await sql`insert into kv(k,v) values('state',${JSON.stringify(n)}::jsonb) on conflict(k) do update set v=excluded.v`;return n}
