'use client'
import dynamic from 'next/dynamic';import {useState} from 'react';import {motion} from 'framer-motion';
import {useProducts,useStore} from '@/lib/store';import Card from '@/components/Card'
const Hero3D=dynamic(()=>import('@/components/Hero3D'),{ssr:false})
export default function Home(){const [f,setF]=useState({q:'',cat:'',max:''}),s=useStore(),all=useProducts()
const ok=(n:string)=>s.sellers.find(x=>x.name===n)?.ok,list=all.filter(p=>!p.off&&ok(p.seller)&&p.name.toLowerCase().includes(f.q.toLowerCase())&&(!f.cat||p.cat===f.cat)&&p.price<=(+f.max||1e9))
return<><section className="relative h-72 bg-gradient-to-b from-cherry-juicy/25 to-transparent"><div className="absolute inset-0"><Hero3D/></div><div className="pointer-events-none relative p-8"><motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="max-w-md text-4xl font-extrabold text-cherry-juicy dark:text-rose-300">Fresh picks from every vendor</motion.h1><p className="mt-2">20 gadgets · one cart · many shops</p></div></section>
<div className="mx-auto max-w-6xl p-4"><div className="mb-4 flex flex-wrap gap-2"><input className="inp" placeholder="Search products" value={f.q} onChange={e=>setF({...f,q:e.target.value})}/><select className="inp dark:bg-[#2a1119]" value={f.cat} onChange={e=>setF({...f,cat:e.target.value})}><option value="">All categories</option>{['Watches','Headphones','Speakers','Mouse'].map(c=><option key={c}>{c}</option>)}</select><input className="inp w-32" type="number" placeholder="Max price" value={f.max} onChange={e=>setF({...f,max:e.target.value})}/></div>
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map((p,i)=><Card key={p.id} p={p} i={i}/>)}</div>{!list.length&&<p className="opacity-70">No products match.</p>}</div></>}
