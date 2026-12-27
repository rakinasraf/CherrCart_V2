'use client'
import {useEffect} from 'react';import {useStore,SHARED,sync,take} from '@/lib/store'
export default function Sync(){useEffect(()=>{let t:ReturnType<typeof setTimeout>
const pick=()=>Object.fromEntries(SHARED.map(k=>[k,(useStore.getState() as Record<string,unknown>)[k]]))
const push=async()=>{try{const n=await(await fetch('/api/state',{method:'PUT',body:JSON.stringify({data:pick()})})).json();sync.rev=n.rev}catch{}}
const pull=async()=>{try{const n=await(await fetch('/api/state',{cache:'no-store'})).json();if(!n)return push();if(n.rev>sync.rev)take(n)}catch{}}
pull();const iv=setInterval(pull,4000)
const un=useStore.subscribe((s,p)=>{if(sync.apply)return;if(SHARED.some(k=>(s as Record<string,unknown>)[k]!==(p as Record<string,unknown>)[k])){clearTimeout(t);t=setTimeout(push,400)}})
return()=>{clearInterval(iv);un();clearTimeout(t)}},[]);return null}
