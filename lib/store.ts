'use client'
import {useEffect,useState} from 'react';import {create} from 'zustand';import {persist} from 'zustand/middleware';import type {Product} from './data'
export type Item={id:number;q:number;price:number;seller:string}
export type Order={id:number;cust?:string;items:Item[];total:number;status:string;at:string;zone:string;eta:number;agent?:string;fail?:string}
export type User={name:string;email:string;pw:string;role:string;on:boolean}
export type Review={id:number;pid:number;user:string;r:number;t:string;re?:string}
export type Ret={id:number;oid:number;user:string;seller:string;reason:string;st:string;note?:string}
export type Disp={id:number;oid:number;user:string;seller:string;text:string;st:string;note?:string}
export type Coupon={code:string;pct:number;seller:string;on:boolean;max:number;used:number;until:string}
const U=(name:string,role:string,email=`${role}@cherry.com`):User=>({name,email,pw:'cherry123',role,on:true})
const nid=(a:{id:number}[],m=0)=>Math.max(m,...a.map(x=>x.id))+1
type S={user:{name:string;role:string}|null;users:User[];cart:{id:number;q:number}[];wish:number[];orders:Order[];sellers:{name:string;ok:boolean}[];extra:Product[];edits:Record<number,Partial<Product>>;gone:number[];coupons:Coupon[];reviews:Review[];returns:Ret[];disputes:Disp[]
login:(u:{name:string;role:string})=>void;logout:()=>void;reg:(u:User)=>void;addAgent:(n:string,e:string)=>void;togUser:(e:string)=>void
add:(id:number)=>void;qty:(id:number,d:number)=>void;wl:(id:number)=>void;place:(o:Order)=>void;setStatus:(id:number,st:string,agent?:string,fail?:string)=>void;approve:(n:string)=>void
saveProduct:(p:Partial<Product>)=>void;delProduct:(id:number)=>void;addCoupon:(c:Coupon)=>void;togCoupon:(c:string)=>void
saveReview:(pid:number,user:string,r:number,t:string)=>void;delReview:(id:number)=>void;replyReview:(id:number,re:string)=>void
addRet:(r:Omit<Ret,'id'|'st'>)=>void;setRet:(id:number,st:string,note:string)=>void;addDisp:(d:Omit<Disp,'id'|'st'>)=>void;resDisp:(id:number,note:string)=>void}
export const useStore=create<S>()(persist((set)=>({user:null,cart:[],wish:[],orders:[],extra:[],edits:{},gone:[],coupons:[{code:'HUB15',pct:15,seller:'Cherry Hub',on:true,max:100,used:0,until:'2030-12-31'},{code:'CHERRY10',pct:10,seller:'ALL',on:true,max:500,used:0,until:'2030-12-31'},{code:'JUICY20',pct:20,seller:'ALL',on:true,max:100,used:0,until:'2030-12-31'}],reviews:[],returns:[],disputes:[],
users:[U('Rafi','customer'),U('Cherry Hub','seller'),U('Dhaka Dispatch','delivery'),U('Admin','admin'),U('Karim','agent'),U('Rahim','agent','rahim@cherry.com'),U('Sumi','agent','sumi@cherry.com')],
sellers:['Cherry Hub','Time Zone','Beat Box','Gamer Zone'].map(name=>({name,ok:true})).concat([{name:'New Vendor',ok:false}]),
login:user=>set({user}),logout:()=>set({user:null,cart:[]}),
reg:u=>set(s=>({users:[...s.users,u],sellers:u.role==='seller'?[...s.sellers,{name:u.name,ok:false}]:s.sellers})),
addAgent:(name,email)=>set(s=>({users:[...s.users,{...U(name,'agent',email)}]})),togUser:e=>set(s=>({users:s.users.map(x=>x.email===e?{...x,on:!x.on}:x)})),
add:id=>set(s=>({cart:s.cart.some(c=>c.id===id)?s.cart.map(c=>c.id===id?{...c,q:c.q+1}:c):[...s.cart,{id,q:1}]})),
qty:(id,d)=>set(s=>({cart:s.cart.map(c=>c.id===id?{...c,q:c.q+d}:c).filter(c=>c.q>0)})),
wl:id=>set(s=>({wish:s.wish.includes(id)?s.wish.filter(x=>x!==id):[...s.wish,id]})),
place:o=>set(s=>({orders:[o,...s.orders],cart:[]})),
setStatus:(id,st,agent,fail)=>set(s=>{const o0=s.orders.find(o=>o.id===id),back=st==='cancelled'&&!!o0&&o0.status!=='cancelled',edits={...s.edits};if(back)o0!.items.forEach(i=>{if(edits[i.id]?.stock!=null)edits[i.id]={...edits[i.id],stock:edits[i.id].stock!+i.q}});return{edits,extra:back?s.extra.map(p=>({...p,stock:p.stock+(o0!.items.find(i=>i.id===p.id)?.q||0)})):s.extra,orders:s.orders.map(o=>o.id===id?{...o,status:st,agent:agent??o.agent,fail:fail??o.fail}:o)}}),
approve:n=>set(s=>({sellers:s.sellers.map(x=>x.name===n?{...x,ok:!x.ok}:x)})),
saveProduct:p=>set(s=>{if(!p.id){const id=nid(s.extra,100);return{extra:[...s.extra,{rating:4,desc:'',img:'/placeholder.svg',...p,id} as Product]}}
return s.extra.some(x=>x.id===p.id)?{extra:s.extra.map(x=>x.id===p.id?{...x,...p}:x)}:{edits:{...s.edits,[p.id]:{...s.edits[p.id],...p}}}}),
delProduct:id=>set(s=>({extra:s.extra.filter(x=>x.id!==id),gone:[...s.gone,id]})),
addCoupon:c=>set(s=>({coupons:[...s.coupons,c]})),togCoupon:c=>set(s=>({coupons:s.coupons.map(x=>x.code===c?{...x,on:!x.on}:x)})),
saveReview:(pid,user,r,t)=>set(s=>{const e=s.reviews.find(x=>x.pid===pid&&x.user===user);return{reviews:e?s.reviews.map(x=>x===e?{...x,r,t}:x):[...s.reviews,{id:nid(s.reviews),pid,user,r,t}]}}),
delReview:id=>set(s=>({reviews:s.reviews.filter(x=>x.id!==id)})),replyReview:(id,re)=>set(s=>({reviews:s.reviews.map(x=>x.id===id?{...x,re}:x)})),
addRet:r=>set(s=>({returns:[...s.returns,{...r,id:nid(s.returns),st:'pending'}],orders:s.orders.map(o=>o.id===r.oid?{...o,status:'return_requested'}:o)})),
setRet:(id,st,note)=>set(s=>{const r=s.returns.find(x=>x.id===id)!;return{returns:s.returns.map(x=>x.id===id?{...x,st,note}:x),orders:s.orders.map(o=>o.id===r.oid?{...o,status:st==='approved'?'returned':'delivered'}:o)}}),
addDisp:d=>set(s=>({disputes:[...s.disputes,{...d,id:nid(s.disputes),st:'open'}]})),resDisp:(id,note)=>set(s=>({disputes:s.disputes.map(x=>x.id===id?{...x,st:'resolved',note}:x)}))}),{name:'cherrycart4'}))
export const merge=(api:Product[],s:{extra:Product[];edits:Record<number,Partial<Product>>;gone:number[]})=>[...api,...s.extra].filter(p=>!s.gone.includes(p.id)).map(p=>({...p,...s.edits[p.id]}))
export function useProducts(){const s=useStore(),[a,setA]=useState<Product[]>([]);useEffect(()=>{fetch('/api/products').then(r=>r.json()).then(setA)},[]);return merge(a,s)}
export const avg=(rv:Review[],pid:number,d:number)=>{const x=rv.filter(r=>r.pid===pid);return x.length?+(x.reduce((a,r)=>a+r.r,0)/x.length).toFixed(1):d}

export const SHARED=['users','sellers','extra','edits','gone','coupons','reviews','returns','disputes','orders'] as const
export const sync={rev:0,apply:false}
export const take=(n:{rev:number;data:object})=>{sync.apply=true;sync.rev=n.rev;useStore.setState(n.data);sync.apply=false}
