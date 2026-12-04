# JobPulse Web & Admin Portal

React + Vite + Tailwind CSS v4 + React Router + Supabase.

## 1. Requirements

- Node.js LTS
- npm
- A Supabase project

## 2. Install and run

```bash
npm install
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Edit `.env` with your Supabase Project URL and publishable key, then:

```bash
npm run dev
```

## 3. Supabase setup

1. Open the Supabase SQL Editor.
2. Run the complete SQL in `supabase/schema.sql`.
3. In Supabase Authentication, create an administrator user with email and password.
4. Copy that user's UUID from Authentication > Users.
5. Run this query with the real UUID:

```sql
insert into public.admin_users (user_id)
values ('PASTE-ADMIN-USER-UUID-HERE');
```

6. Create a Storage bucket named `job-media` and set it to **Public**.
7. Run the Storage policies section in `supabase/storage-policies.sql`.

Do not put the service-role key in `.env` or browser code. Use the publishable key only.

## 4. Routes

- `/` public landing page
- `/admin/login` administrator login
- `/admin/dashboard` protected dashboard
- `/admin/jobs` protected job list
- `/admin/jobs/add` protected add-job page
- `/admin/jobs/edit/:id` protected edit-job page

## 5. Production

```bash
npm run build
npm run preview
```

For Vercel, deploy the project root, use `npm run build` and `dist` as the output directory. Add the same environment variables in Vercel settings. `vercel.json` contains the SPA route rewrite.

## Notes

- Job records are published immediately after creation.
- Public visitors can read jobs; only rows whose administrator UUID is in `admin_users` can be changed.
- `media_path` is used to remove replaced or deleted files from Storage.
- `VITE_ANDROID_APK_URL` is optional until the Android APK is ready. After adding it, rebuild and redeploy.
