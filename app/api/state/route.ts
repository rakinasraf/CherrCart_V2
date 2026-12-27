import {NextResponse} from 'next/server';import {getState,putState} from '@/lib/db'
export const dynamic='force-dynamic'
export async function GET(){return NextResponse.json(await getState())}
export async function PUT(r:Request){const b=await r.json();if(!b?.data||typeof b.data!=='object')return NextResponse.json({error:'Bad state'},{status:400});return NextResponse.json(await putState(b.data))}
