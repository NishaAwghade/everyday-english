# Deployment, Database & Operations Guide

## 1. Environment Variable Setup

Create a `.env` file locally (or configure these in **Vercel → Project Settings → Environment Variables**):

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Yes | Your Supabase Project URL (`https://<ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Yes | Your Supabase public `anon` key (safe for browser use with RLS enabled) |
| `VITE_SITE_URL` | Optional | Your live production URL (e.g., `https://everyday-english.vercel.app`) |

**Security rule:** Never place `SUPABASE_SERVICE_ROLE_KEY` or database passwords in any `VITE_*` variable or frontend file.

---

## 2. Supabase Database Setup

1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard and execute the migration files in order:
   1. `supabase/migrations/001_initial_schema.sql` — creates all 12 relational tables and indexes.
   2. `supabase/migrations/002_rls_and_functions.sql` — enables Row Level Security on all tables, creates the `handle_new_user()`, `is_admin()`, `prevent_role_escalation()`, and `record_learning_activity()` functions, and configures all policies.
3. Run `supabase/seed.sql` in the **SQL Editor** to populate all 6 CEFR levels, 6 categories, 45 structured lessons, 24 vocabulary entries, 36 quiz questions, and the daily challenge.
   - `seed.sql` is idempotent (`ON CONFLICT ... DO UPDATE`) and safe to re-run.
4. Configure **Authentication → URL Configuration**:
   - Set **Site URL** to your production Vercel URL.
   - Add `https://<your-vercel-domain>/auth`, `https://<your-vercel-domain>/reset-password`, and `http://localhost:5173/**` to **Redirect URLs**.

---

## 3. Creating an Administrator Account

Ordinary users always register with `role = 'learner'`, and a PostgreSQL trigger (`trg_prevent_role_escalation`) blocks client-side attempts to modify `role`.

To promote an account to administrator:
1. Register normally through `/auth?mode=register`.
2. In the Supabase Dashboard **SQL Editor** (which runs as `postgres`), execute:
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE id = (
     SELECT id FROM auth.users WHERE email = 'your-admin-email@example.com'
   );
   ```
3. Sign out and sign back in; the **Admin** link will now appear in the top navigation bar (`/admin`).

---

## 4. Database Backup & Recovery Instructions

### Automated Backups (Supabase)
- Supabase Pro plans perform automated daily physical backups and Point-in-Time Recovery (PITR).
- On the Free tier, export logical backups regularly using `pg_dump` or the Supabase CLI.

### Manual Logical Backup
Using PostgreSQL `pg_dump` (replace with your direct Postgres connection string from **Supabase → Project Settings → Database**):
```bash
pg_dump "postgresql://postgres:<PASSWORD>@db.<PROJECT_REF>.supabase.co:5432/postgres" \
  --schema=public \
  --format=custom \
  --file="everyday_english_backup_$(date +%Y%m%d).dump"
```

### Restoring from Backup
```bash
pg_restore \
  --dbname="postgresql://postgres:<PASSWORD>@db.<PROJECT_REF>.supabase.co:5432/postgres" \
  --clean --if-exists \
  everyday_english_backup_YYYYMMDD.dump
```
To re-seed only the curriculum tables without affecting user accounts, re-run `supabase/seed.sql`.

---

## 5. GitHub & Vercel Deployment

1. Push this repository to GitHub (`main` branch).
2. In [Vercel](https://vercel.com), click **Add New → Project** and import your GitHub repository.
3. Verify build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Environment Variables**.
5. Click **Deploy**. `vercel.json` automatically configures SPA routing rewrites and security headers.

---

## 6. Future Content Updates

### Option A: Using the Built-in Admin CMS (`/admin`)
- Log in as an admin and open `/admin`.
- Create, edit, publish/unpublish, or delete lessons, vocabulary words, quiz questions, and CEFR level descriptions directly in the live database.

### Option B: Updating Curriculum via Code & SQL Seed
1. Add or edit entries in `src/data/grammarLessons.ts`, `src/data/skillsLessons.ts`, `src/data/vocabularyData.ts`, `src/data/quizData.ts`, or `src/data/dailyData.ts`.
2. Regenerate the idempotent SQL seed file:
   ```bash
   node scripts/generate-seed-sql.mjs
   ```
3. Run the updated `supabase/seed.sql` in the Supabase SQL Editor and run `npm test` before pushing to GitHub.
