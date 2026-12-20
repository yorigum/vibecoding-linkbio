# Google Analytics 4 & Search Console Setup Guide (`yorigum.xyz`)

This repo is pre-configured for **Google Tag Manager (`GTM-NQF7BN43`)**, **Google Analytics 4 (GA4)** (`@next/third-parties/google`), and **Google Search Console** verification.

## 1. Set Up Google Analytics 4 (GA4)
1. Open [Google Analytics](https://analytics.google.com/) and go to **Admin** -> **Create Property**.
2. Name the property `yorigum.xyz`, set the reporting time zone to **Indonesia (GMT+07:00)**, and finish creating the property.
3. Under **Choose a platform**, select **Web**.
4. Enter `https://yorigum.xyz` as the Website URL and `yorigum.xyz` as the Stream name, then click **Create stream**.
5. Copy the **Measurement ID** (`G-XXXXXXXXXX`).

## 2. Add Environment Variables in Vercel (and Local)
1. Open your Vercel dashboard -> project **`vibecoding-linkbio`** -> **Settings** -> **Environment Variables**.
2. Add:
   - **Key**: `NEXT_GA_MEASUREMENT_ID`
   - **Value**: `G-XXXXXXXXXX`
   - **Environments**: Production (and Preview if desired).
3. *(Optional for local testing)* Add `NEXT_GA_MEASUREMENT_ID=G-XXXXXXXXXX` to `my-links/.env.local`.
4. Merge/push your branch and redeploy on Vercel so `NEXT_PUBLIC_*` values are baked into the build.

## 3. Connect Google Search Console & Submit Sitemap
1. Open [Google Search Console](https://search.google.com/search-console) -> **Add property**.
2. Choose **Domain** (`yorigum.xyz`) — recommended because it covers all subdomains and `https`:
   - Copy the **TXT record** provided by Google.
   - Add the TXT record in your DNS provider (e.g., Cloudflare, Namecheap, or Vercel DNS).
   - Click **Verify**.
   - *(Alternative: choose **URL prefix** `https://yorigum.xyz`, select **HTML tag**, copy the `content="..."` token, set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel, redeploy, and click **Verify**.)*
3. Open **Sitemaps** in the left sidebar:
   - Submit `sitemap.xml` (`https://yorigum.xyz/sitemap.xml`).
4. Open **URL Inspection** at the top:
   - Inspect `https://yorigum.xyz/en` and click **Request Indexing**.
   - Inspect `https://yorigum.xyz/id` and click **Request Indexing**.

## 4. Verify Live Setup
- **GA4**: Visit `https://yorigum.xyz/en` (with ad blockers paused) and confirm 1 active user appears under **Reports -> Realtime**.
- **Search Console**: Confirm **Sitemaps** reports `Success` with 2 discovered URLs (`/en` and `/id`).
