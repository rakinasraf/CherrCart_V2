import {NextResponse} from 'next/server';import {getState} from '@/lib/db';import type {Coupon} from '@/lib/store'
export const dynamic='force-dynamic'
export async function POST(r:Request){const {code=''}=await r.json(),c=String(code).trim().toUpperCase(),cur=await getState(),cp=(cur?.data.coupons as Coupon[]|undefined)?.find(x=>x.code===c),no=(reason:string)=>NextResponse.json({valid:false,reason})
if(!cp)return no('Coupon not found.');if(!cp.on)return no('This coupon is turned off.');if(cp.used>=cp.max)return no('This coupon has reached its usage limit.');if(cp.until<new Date().toISOString().slice(0,10))return no('This coupon has expired.')
return NextResponse.json({valid:true,code:c,pct:cp.pct,seller:cp.seller})}
