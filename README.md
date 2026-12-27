# 🍒 CherryCart – Multi-vendor marketplace (Next.js)
Stack: Next.js 14 · React · TypeScript · Tailwind · Framer Motion · React Three Fiber · Node route handlers (REST) · Vercel.
Run: `npm install && npm run dev` → http://localhost:3000
Demo logins (password `cherry123`): customer@ · seller@ · delivery@ · agent@ · admin@ + cherry.com
REST: GET /api/products?q=&cat=&max= · POST /api/coupons · POST /api/orders
Deploy: push to GitHub → vercel.com → Import repo → Deploy.
Product photos load from loremflickr keyword URLs; replace `img` in lib/data.ts with your own files in /public if you want exact photos.

## Database (Neon Postgres)
All shared data (users, products, orders, coupons, reviews, returns, disputes) is saved in one Postgres table via `/api/state`.
1. Vercel project → Storage → add **Neon Postgres** (or create a free DB at neon.tech).
2. Make sure the env var `DATABASE_URL` is set in Vercel (Settings → Environment Variables), then redeploy. The table is created automatically.
3. Local dev: copy `.env.example` to `.env.local` and paste the same URL. Without `DATABASE_URL` the server keeps data in memory only (fine for local testing, not for Vercel).
Orders are validated on the server: prices, stock, coupon validity (active, max uses, valid-until) all come from the database.

## Product images
The 20 product photos are included in `public/products/` (`1.jpg` … `20.jpg`). To change one, replace the file with the same name. Missing images fall back to a cherry placeholder.
