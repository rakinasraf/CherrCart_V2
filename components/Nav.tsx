'use client'
import Link from 'next/link';import {useEffect,useState} from 'react';import {useStore} from '@/lib/store'
export default function Nav(){const {user,cart,logout}=useStore(),[m,setM]=useState(false);useEffect(()=>setM(true),[])
const tog=()=>{const d=document.documentElement.classList.toggle('dark');localStorage.theme=d?'dark':'light'}
return<header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 bg-gradient-to-r from-cherry-juicy to-cherry-red px-4 py-3 text-white"><Link href="/" className="text-xl font-extrabold">🍒 CherryCart</Link>
<nav className="flex flex-1 flex-wrap gap-4 text-sm"><Link href="/">Shop</Link>{m&&user?.role==='customer'&&<><Link href="/cart">Cart ({cart.length})</Link><Link href="/orders">Orders</Link><Link href="/wishlist">Wishlist</Link><Link href="/disputes">Disputes</Link></>}{m&&user&&user.role!=='customer'&&<Link href="/dashboard">Dashboard</Link>}</nav>
{m&&(user?<button onClick={logout}>Logout ({user.name})</button>:<><Link href="/login">Login</Link> <Link href="/register">Register</Link></>)}<button onClick={tog} aria-label="Switch light or dark mode" className="rounded-full bg-cherry-leaf px-3 py-1">🌓</button></header>}
