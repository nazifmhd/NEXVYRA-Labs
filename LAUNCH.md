# Launch guide — nexvyralabs.com

Domain **nexvyralabs.com** · hosting **Vercel** · mailboxes **Google Workspace** · website form email **Resend**.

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
   | `NEXT_PUBLIC_SITE_URL` | `https://nexvyralabs.com` |
   | `ANTHROPIC_API_KEY` | your Claude API key (same as `.env.local`) |
   | `RESEND_API_KEY` | from step 5 (add it then, and redeploy) |
   | `CONTACT_TO_EMAIL` | `hello@nexvyralabs.com` |
   | `CONTACT_FROM_EMAIL` | `NEXVYRA Labs <website@nexvyralabs.com>` |

4. **Deploy.** You get a preview address like `nexvyra-labs.vercel.app` — check it works.

## 3. Connect the domain to Vercel

1. Vercel project → **Settings → Domains** → add `nexvyralabs.com`, then add `www.nexvyralabs.com` and set it to **redirect** to `nexvyralabs.com`.
2. Vercel shows the DNS records to create. In Cloudflare → **DNS → Records**, add exactly what Vercel shows. Typically:

   | Type | Name | Value | Proxy |
   |---|---|---|---|
   | A | `@` | `76.76.21.21` | **DNS only** (grey cloud) |
   | CNAME | `www` | `cname.vercel-dns.com` | **DNS only** (grey cloud) |

   Keep these records **DNS only** — Vercel provides HTTPS and its own network.
3. Wait for Vercel to show **Valid Configuration** (minutes, occasionally up to an hour). HTTPS certificates are issued automatically.

## 4. Google Workspace mailboxes

1. Sign up at workspace.google.com with the domain `nexvyralabs.com`. One user is enough to start (e.g. your own address).
2. **Verify the domain**: Google gives a TXT record (`google-site-verification=…`). Add it in Cloudflare DNS (Name `@`).
3. **Mail routing** — add Google's MX record (Google shows it during setup; for new setups it is):

   | Type | Name | Mail server | Priority |
   |---|---|---|---|
   | MX | `@` | `smtp.google.com` | 1 |

4. **SPF** (who may send as your domain):

   | Type | Name | Value |
   |---|---|---|
   | TXT | `@` | `v=spf1 include:_spf.google.com ~all` |

5. **DKIM**: Google Admin → **Apps → Google Workspace → Gmail → Authenticate email** → generate a key → add the `google._domainkey` TXT record it shows → click **Start authentication**.
6. **Aliases (free)**: Admin → your user → **Add alternate email** → `hello@`, `careers@`, `dmarc@`. Aliases deliver to your mailbox without paying for extra users.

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

- [ ] `https://nexvyralabs.com` loads with a padlock; `www.` and `http://` redirect to it
- [ ] Contact form: send a real enquiry → it arrives at hello@ → the visitor lands on the thank-you page
- [ ] Talent-pool form: submit → arrives at hello@
- [ ] Assistant: ask "What services do you offer?" → it answers
- [ ] Share a page link in LinkedIn's **Post Inspector** → the branded preview image appears
- [ ] Send a test email from Gmail to an outside address → check the headers show **SPF, DKIM and DMARC: pass**
- [ ] Google Search Console: add the domain, submit `https://nexvyralabs.com/sitemap.xml`
- [ ] Privacy Policy and Terms reviewed by a qualified person → set `legal.reviewed = true` in `src/config/site.ts`
- [ ] Decide on analytics (optional) — Plausible or Umami; update the CSP in `next.config.ts` when added
- [ ] Someone named owns: the enquiry inbox, domain/Workspace/Vercel renewals and monitoring (blueprint §19)

## After launch

- Every push to `main` runs the GitHub **CI** checks (typecheck, build, 64 tests) and Vercel deploys it.
- Before changing the assistant, run `npm run eval:assistant` locally (about 1 cent).
- **Rate limiting** is in-memory per server instance. If traffic grows or the forms see abuse, move it to a shared store (e.g. Upstash Redis).
- Renewals to track: domain (yearly), Google Workspace (monthly/yearly), Anthropic API usage.
