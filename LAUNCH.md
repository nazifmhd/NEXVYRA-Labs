# Launch guide — nexvyralabs.com

Domain **nexvyralabs.com** (main address **www.nexvyralabs.com**) · hosting **Vercel** · mailboxes **Google Workspace** · website form email **Resend**.

The steps below are in order. Each takes a few minutes. Values shown inside the provider dashboards (Vercel, Google, Resend) always take precedence over the examples here.

> **Before buying:** the brand name is provisional until trademark clearance (blueprint §21). Search the trademark registers in the markets you serve — for example WIPO Global Brand Database, USPTO and UK IPO — for "NEXVYRA". Note: `nexvyra.com` is registered by someone else (Namecheap, since March 2026).

---

## 1. Buy the domain

**Recommended: Cloudflare Registrar** — sells domains at cost, with free DNS and no renewal mark-ups.

1. Create a Cloudflare account → **Domain Registration → Register Domains**.
2. Search `nexvyralabs.com` and buy it. Turn on **auto-renew**.
3. Cloudflare becomes your DNS provider automatically (you'll add records there in steps 3–5).

Alternative: Namecheap or Porkbun. The steps are the same; you add the DNS records in their dashboard instead.

## 2. Deploy the website on Vercel

1. Sign up at vercel.com with your GitHub account.
2. **Add New → Project → Import** the `NEXVYRA-Labs` repository. Framework: Next.js (detected automatically). Leave the build settings as they are.
3. Under **Environment Variables**, add (Production):

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://www.nexvyralabs.com` |
   | `ANTHROPIC_API_KEY` | your Claude API key (same as `.env.local`) |
   | `RESEND_API_KEY` | from step 5 (add it then, and redeploy) |
   | `CONTACT_TO_EMAIL` | `hello@nexvyralabs.com` |
   | `CONTACT_FROM_EMAIL` | `NEXVYRA Labs <website@nexvyralabs.com>` |
   | `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Umami website ID (step 9) |

4. **Deploy.** You get a preview address like `nexvyra-labs.vercel.app` — check it works.

## 3. Connect the domain to Vercel

1. Vercel project → **Settings → Domains** → add `nexvyralabs.com`. Vercel's default (used here) makes **`www.nexvyralabs.com` the main address** and `nexvyralabs.com` a **308 redirect** to it. Keep `NEXT_PUBLIC_SITE_URL` matching the main address.
2. Vercel shows the DNS records to create. In Cloudflare → **DNS → Records**, add exactly what Vercel shows. Typically:

   | Type | Name | Value | Proxy |
   |---|---|---|---|
   | A | `@` | `76.76.21.21` | **DNS only** (grey cloud) |
   | CNAME | `www` | `cname.vercel-dns.com` | **DNS only** (grey cloud) |

   Keep these records **DNS only** — Vercel provides HTTPS and its own network.
3. Wait for Vercel to show **Valid Configuration** (minutes, occasionally up to an hour). HTTPS certificates are issued automatically.

## 4. Google Workspace email

**The plan:** **1 paid user** (you) + **5 free group addresses**. Every email sent to a group address lands in your inbox. Add more people to a group (or more paid users) later — no website change needed.

| Address | Kind | Who receives it now | Cost |
|---|---|---|---|
| `nazif@nexvyralabs.com` (or your choice) | User (your login) | you | ~US$7–8.40 / month |
| `hello@nexvyralabs.com` | Group | you | free |
| `sales@nexvyralabs.com` | Group | you | free |
| `support@nexvyralabs.com` | Group | you | free |
| `careers@nexvyralabs.com` | Group | you | free |
| `dmarc@nexvyralabs.com` | Group | you (automatic reports only) | free |

Where you add DNS records below: **Cloudflare → nexvyralabs.com → DNS → Records → Add record**.

### 4.1 Sign up
1. Go to **workspace.google.com → Get started**.
2. Business name: `NEXVYRA Labs`. Number of employees: **Just you**.
3. When asked *"Does your business have a domain?"* → **Yes, I have one I can use** → enter `nexvyralabs.com`.
4. Create your user — this is your login, e.g. `nazif@nexvyralabs.com`.
5. Choose **Business Starter**. Billing starts after the 14-day trial.

### 4.2 Verify you own the domain
1. Google shows a TXT value starting with `google-site-verification=…`. Copy it.
2. In Cloudflare, add:

   | Type | Name | Content | TTL |
   |---|---|---|---|
   | TXT | `@` | `google-site-verification=…` (paste exactly) | Auto |

3. Back in Google, click **Verify** (it can take a few minutes — retry if it fails first time).

### 4.3 Route email to Google (MX)
In Cloudflare, add (Google shows this during setup — use its value if different):

| Type | Name | Mail server | Priority | TTL |
|---|---|---|---|---|
| MX | `@` | `smtp.google.com` | `1` | Auto |

Delete any other MX records on `@` if Cloudflare created some. Then click **Activate Gmail** in Google.

### 4.4 SPF — who may send email as your domain
In Cloudflare, add:

| Type | Name | Content |
|---|---|---|
| TXT | `@` | `v=spf1 include:_spf.google.com ~all` |

There must be only **one** TXT record starting with `v=spf1` on `@`.

### 4.5 DKIM — signs your email so it isn't marked as spam
1. Open **admin.google.com → Apps → Google Workspace → Gmail → Authenticate email**.
2. Click **Generate new record** (keep 2048-bit) → Google shows a name `google._domainkey` and a long value starting `v=DKIM1;…`.
3. In Cloudflare, add:

   | Type | Name | Content |
   |---|---|---|
   | TXT | `google._domainkey` | the long `v=DKIM1;…` value (paste exactly) |

4. Wait ~10 minutes, then click **Start authentication** in Google. The status should become *"Authenticating email"*.

### 4.6 Allow the groups to receive outside email
By default groups may reject mail from outside the company — clients and the website form must be able to reach them.

1. **admin.google.com → Apps → Google Workspace → Groups for Business**.
2. Make sure **Service status** is **On**.
3. Open **Sharing settings** and tick:
   - **Group owners can allow incoming email from outside the organization**
   - **Group owners can allow external members** (lets you add a teammate's personal Gmail to a group later, if needed)
4. **Save**.

### 4.7 Create the 5 groups
Repeat for each of `hello`, `sales`, `support`, `careers`, `dmarc`:

1. **admin.google.com → Directory → Groups → Create group**.
2. Fill in:
   - **Group name:** e.g. `NEXVYRA Hello` (`Sales`, `Support`, `Careers`, `DMARC Reports`)
   - **Group email:** `hello` (then `sales`, `support`, `careers`, `dmarc`) @ `nexvyralabs.com`
   - **Group owners:** you
3. **Access settings** → Access type **Custom** → in the **Who can post** row tick **External** (plus Group members/Managers/Owners). Leave **Who can join** as *Only invited users*.
4. **Create group** → then **Add members** → add your own address. Under **Subscription**, keep **Each email** so every message arrives in your inbox.

### 4.8 Reply *from* hello@, sales@ etc.
So clients see replies from the address they wrote to:

1. In Gmail → **⚙ Settings → See all settings → Accounts → Send mail as → Add another email address**.
2. Enter e.g. `hello@nexvyralabs.com`, keep **Treat as an alias** ticked → **Next** → Google sends a confirmation email, which arrives in your inbox through the group → click the link.
3. Repeat for `sales@`, `support@`, `careers@`.
4. Tip: choose **"Reply from the same address the message was sent to"** on the same settings page.

### 4.9 Test
From a **personal** email (not your company one), send one email each to `hello@`, `sales@`, `support@` and `careers@`. All four should arrive in your inbox within a minute. Reply to one and check it shows as from the group address.

**Adding a team member later:** either add their personal Gmail to the right groups (free, needs 4.6), or create them a paid user (Admin → **Directory → Users → Add new user**) and add that to the groups.

## 5. Resend (website form email)

The contact and talent-pool forms send their notifications through Resend from `website@nexvyralabs.com` to `hello@nexvyralabs.com`.

1. Sign up at resend.com → **Domains → Add domain** → `nexvyralabs.com`.
2. Add the records Resend shows in Cloudflare DNS. They live on a **`send`** subdomain plus a DKIM key, so they don't conflict with Google's records. Typically:

   | Type | Name | Value |
   |---|---|---|
   | MX | `send` | `feedback-smtp.<region>.amazonses.com` (priority 10) |
   | TXT | `send` | `v=spf1 include:amazonses.com ~all` |
   | TXT | `resend._domainkey` | the long DKIM key Resend shows |

3. Click **Verify** in Resend. Then **API Keys → Create** (sending access only) and put it in Vercel as `RESEND_API_KEY`. **Redeploy** the project.

## 6. DMARC (protects your domain from spoofing)

Add once Google and Resend are both verified:

| Type | Name | Value |
|---|---|---|
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:dmarc@nexvyralabs.com` |

After 2–4 weeks of clean reports, tighten it to `p=quarantine`.

## 7. Publish the contact email on the site

Once `hello@nexvyralabs.com` receives mail, set it in `src/config/site.ts` → `contact.email`, and add your LinkedIn/GitHub in `social`. (Or ask Claude to do it.) Push — Vercel redeploys automatically.

## 8. Go-live checks

Run through these on the live domain:

- [ ] `https://www.nexvyralabs.com` loads with a padlock; `nexvyralabs.com` and `http://` redirect to it
- [ ] Contact form: send a real enquiry → it arrives at hello@ → the visitor lands on the thank-you page
- [ ] Talent-pool form: submit → arrives at hello@
- [ ] Assistant: ask "What services do you offer?" → it answers
- [ ] Share a page link in LinkedIn's **Post Inspector** → the branded preview image appears
- [ ] Emails from a personal address to hello@, sales@, support@ and careers@ all arrive
- [ ] Send a test email from Gmail to an outside address → check the headers show **SPF, DKIM and DMARC: pass**
- [ ] Google Search Console: add the domain, submit `https://www.nexvyralabs.com/sitemap.xml`
- [ ] Privacy Policy and Terms reviewed by a qualified person → set `legal.reviewed = true` in `src/config/site.ts`
- [ ] Analytics: Umami dashboard shows your own visit (step 9)
- [ ] Someone named owns: the enquiry inbox, domain/Workspace/Vercel renewals and monitoring (blueprint §19)

## 9. Analytics (Umami Cloud)

Cookieless and privacy-friendly — no cookie banner needed. Free Hobby plan.

1. Sign up at **cloud.umami.is** (use your company account).
2. **Settings → Websites → Add website** → Name `NEXVYRA Labs`, Domain `www.nexvyralabs.com` → **Save**.
3. Open the website → **Edit** → copy the **Website ID** (looks like `a1b2c3d4-…`).
4. Vercel → **Settings → Environment Variables** → add `NEXT_PUBLIC_UMAMI_WEBSITE_ID` = that ID (Production; it is public, not a secret) → **Redeploy**.
5. Visit the live site, then check Umami → **Realtime**: your visit appears.

Besides page views, the site records these actions (no personal data): `contact_form_start`, `contact_form_submit_success`, `contact_form_error`, `talent_pool_submit_success`, `service_detail_view`, `project_case_study_view`, `assistant_open`, `assistant_feedback`, `primary_cta_click`. See them under **Events**.

## After launch

- Every push to `main` runs the GitHub **CI** checks (typecheck, build, 64 tests) and Vercel deploys it.
- Before changing the assistant, run `npm run eval:assistant` locally (about 1 cent).
- **Rate limiting** is in-memory per server instance. If traffic grows or the forms see abuse, move it to a shared store (e.g. Upstash Redis).
- Renewals to track: domain (yearly), Google Workspace (monthly/yearly), Anthropic API usage.
