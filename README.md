# VANTREX — Supabase + Vercel

A dark glassmorphism digital-products storefront. Customers can browse without signing in, add products to a cart, and submit Facebook contact details plus an optional promo code. Admins sign in with Supabase Auth to manage products, promo codes, and order statuses.

## 1. Requirements
- Supabase project
- Vercel account
- GitHub repository
- Node.js 20+ for local development (optional)

## 2. Configure Supabase
1. Open your Supabase project.
2. Go to **SQL Editor → New query**.
3. Open `supabase/schema.sql` from this project, copy all SQL, paste it into SQL Editor, and click **Run**.
4. Go to **Authentication → Users → Add user**. Create the admin email and password. Confirm the user if Supabase asks.
5. Copy that user's UUID from Authentication → Users.
6. In SQL Editor run this, replacing the UUID:
   ```sql
   insert into public.admins (user_id)
   values ('PASTE-ADMIN-USER-UUID-HERE');
   ```
7. Go to **Project Settings → API** (or API Keys). Copy:
   - Project URL
   - Publishable key (or legacy `anon` key)

## 3. Configure the project
1. Copy `.env.example` to `.env.local` for local development.
2. Fill in the three Supabase values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
3. Do not put the service-role key in any `NEXT_PUBLIC_` variable or commit `.env.local`.

## 4. Deploy to Vercel
1. Upload this project to a GitHub repository.
2. Open https://vercel.com/new and import that repository.
3. Vercel should detect **Next.js** automatically.
4. Before deploying, add the same three Supabase environment variables in **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Click **Deploy**.
6. After deployment, open the production URL and test the public catalog and `/admin`.

## 5. Supabase Auth URL configuration
In Supabase open **Authentication → URL Configuration**:
- Site URL: your Vercel production URL, e.g. `https://your-project.vercel.app`
- Add your Vercel production URL to Redirect URLs if needed. This project uses password login, not email redirects, but correct site URL is still recommended.

## 6. How to use
- Public shop: `/`
- Admin panel: `/admin`
- Admin signs in using the user created in Supabase Auth and added to `public.admins`.
- Admin can add, edit, and delete products, create/disable promo codes, and update order statuses.
- Product photos upload to the public `product-images` Storage bucket.
- Customer orders are created through the `place_vantrex_order` SQL function. Product prices and promo discount are recalculated server-side in Postgres. Promo usage limits are locked and updated inside the transaction.

## 7. Security notes
- The Supabase publishable/anon key is intended for browser use; Row Level Security policies protect the data.
- Do not disable RLS.
- Public visitors can read active products and submit orders through the RPC. Orders and promo codes are not publicly readable.
- This starter does not include payment gateway integration, email/Discord notifications, CAPTCHA, or order-rate limiting. Add anti-spam controls before a high-traffic public launch.
- Test with a low-value test order before sharing the shop publicly.

## 8. Troubleshooting
- `Invalid login credentials`: verify the admin email/password in Supabase Auth.
- `not registered as admin`: add the exact Auth user UUID to `public.admins`.
- Product upload denied: confirm the SQL ran successfully and the logged-in user is in `public.admins`.
- Product list empty: add an active product from `/admin`.
- Environment variable changes: redeploy the Vercel project after editing variables.
