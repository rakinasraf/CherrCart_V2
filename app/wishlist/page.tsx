'use client'
import {useEffect,useState} from 'react';import Card from '@/components/Card';import {useProducts,useStore} from '@/lib/store'
export default function Wish(){const s=useStore(),P=useProducts(),[m,setM]=useState(false);useEffect(()=>setM(true),[]);if(!m)return null
return<div className="mx-auto max-w-6xl p-4"><h2 className="mb-3 text-2xl font-bold text-cherry-juicy dark:text-rose-300">Wishlist</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.filter(p=>s.wish.includes(p.id)).map((p,i)=><Card key={p.id} p={p} i={i}/>)}</div>{!s.wish.length&&<p>Tap ♡ on a product to save it here.</p>}</div>}
