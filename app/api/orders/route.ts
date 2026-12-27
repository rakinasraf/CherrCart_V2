import {NextResponse} from 'next/server';import {products,zones} from '@/lib/data';import type {Product} from '@/lib/data';import {getState,putState} from '@/lib/db';import type {Coupon,Order} from '@/lib/store'
export const dynamic='force-dynamic'
const bad=(error:string,status=400)=>NextResponse.json({error},{status})
// Prices, stock and coupons are all read from the database here, never trusted from the browser.
export async function POST(r:Request){const b=await r.json(),cur=await getState();if(!cur)return bad('Server data is not ready yet. Refresh the page and try again.',503)
const d=cur.data,gone:number[]=d.gone||[],edits:Record<number,Partial<Product>>=d.edits||{},extra:Product[]=d.extra||[],all=[...products,...extra].filter(p=>!gone.includes(p.id)).map(p=>({...p,...edits[p.id]}))
if(!Array.isArray(b.items)||!b.items.length)return bad('Cart is empty.')
const items:Order['items']=[];for(const i of b.items){const p=all.find(x=>x.id===i.id),q=Math.max(1,Math.floor(+i.q||1));if(!p||p.off)return bad('A product in your cart is no longer available.');if(q>p.stock)return bad(`Only ${p.stock} left of ${p.name}.`);items.push({id:p.id,q,price:p.price,seller:p.seller})}
const code=String(b.code||'').toUpperCase(),coupons:Coupon[]=d.coupons||[],cp=code?coupons.find(c=>c.code===code):undefined
if(code&&(!cp||!cp.on||cp.used>=cp.max||cp.until<new Date().toISOString().slice(0,10)))return bad('That coupon is not valid.')
const z=zones[b.zone]||zones.Dhaka,sum=(l:Order['items'])=>l.reduce((a,i)=>a+i.q*i.price,0),sub=sum(items),disc=cp?sum(items.filter(i=>cp.seller==='ALL'||i.seller===cp.seller))*cp.pct/100:0
const orders:Order[]=d.orders||[],order:Order={id:Math.max(1000,...orders.map(o=>o.id))+1,cust:String(b.cust||''),items,total:Math.round(sub-disc+z[0]),status:'pending',at:new Date().toISOString().slice(0,16).replace('T',' '),zone:b.zone in zones?b.zone:'Dhaka',eta:z[1]}
const nEdits={...edits},nExtra=extra.map(p=>({...p}));for(const i of items){const st=all.find(p=>p.id===i.id)!.stock-i.q,x=nExtra.find(p=>p.id===i.id);if(x)x.stock=st;else nEdits[i.id]={...nEdits[i.id],stock:st}}
const state=await putState({...d,orders:[order,...orders],extra:nExtra,edits:nEdits,coupons:coupons.map(c=>c.code===code?{...c,used:c.used+1}:c)})
return NextResponse.json({order,state})}
