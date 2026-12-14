# Orcky-Courses

Python and Git learning courses with invite-only access, synchronized lesson completion, and an admin progress dashboard.

## Set up Supabase

1. Create a Supabase project. Run [supabase/schema.sql](supabase/schema.sql) in its SQL Editor. The schema creates the enrollment list, completion records, and signed-in account, save, and admin report functions.
2. In the Auth settings, turn off public signups. Provision the admin and each learner in Authentication → Users. Use your approved email delivery or identity setup for invitations. Supabase's default SMTP sends only to project team addresses, so use custom SMTP for learner invitations and password resets. For a small pilot, you can provision accounts manually using private credentials and an approved delivery channel.
3. Enroll existing Auth users from the SQL Editor. Replace the sample addresses with the actual accounts and verify each query returns the expected user.

```sql
-- Enroll one course admin.
insert into public.orcky_members (user_id, is_admin)
select id, true from auth.users where email = 'admin@example.com'
on conflict (user_id) do update set is_admin = true;

-- Enroll a learner.
insert into public.orcky_members (user_id)
select id from auth.users where email = 'learner@example.com'
on conflict (user_id) do nothing;

-- Review current enrollment.
select u.email, m.is_admin
from public.orcky_members m join auth.users u on u.id = m.user_id;
```

To revoke course access, delete only that person's enrollment row from `public.orcky_members`. Completion records remain for future re-enrollment. An authenticated account without an enrollment cannot access its course account data or save progress.

## Deploy with GitHub Pages

1. In the GitHub repository, choose **Settings → Pages → Source → GitHub Actions**.
2. Under **Settings → Secrets and variables → Actions → Variables**, create `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. Use the project HTTPS URL ending in `.supabase.co` and its public `sb_publishable_` key. Never put the Supabase secret key, service-role key, or account passwords in these variables or in the repository.
3. Run **Deploy Orcky-Courses to GitHub Pages** from the Actions tab, or push to `main`. The workflow validates the app, creates its public config, and deploys only `dist/`. Use the Pages URL shown by the workflow. During Supabase Auth setup, set the deployed URL as the Site URL and allow only relevant redirect URLs.
4. Sign in with an enrolled test learner. Mark a lesson complete, reload, and confirm that the saved percentage appears in **My progress**. Sign in as an admin to verify the **Admin** table shows the learner and the updated course percentage. Confirm a learner does not have access to the admin report.

## How progress works

Marking or unmarking a lesson updates a private database row immediately. The admin dashboard refreshes on open and when you choose **Refresh progress**. Completion is the number of marked lessons divided by the current course lesson count. Existing progress recorded anonymously in a browser is not assigned to newly created accounts.

The Pages deployment is public and serves the static curriculum files. Sign-in and database permissions protect accounts and progress. Restrict the hosting layer separately if the curriculum itself must be private.

Run `node scripts/check.mjs` to validate the app and configuration structure. If you add lessons, update the lesson counts in the schema. Append lessons or migrate saved lesson indices if an existing lesson must move.
