import {NextResponse} from 'next/server';import {products} from '@/lib/data'
export const GET=(r:Request)=>{const u=new URL(r.url).searchParams,q=(u.get('q')||'').toLowerCase(),c=u.get('cat'),m=+(u.get('max')||1e9);return NextResponse.json(products.filter(p=>p.name.toLowerCase().includes(q)&&(!c||p.cat===c)&&p.price<=m))}
