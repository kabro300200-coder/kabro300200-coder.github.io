# Abro Law Chamber website

Static, dependency-free website for Abro Law Chamber in Dera Murad Jamali, District Nasirabad, Balochistan, Pakistan. It is designed for GitHub Pages and uses ordinary HTML, CSS and JavaScript.

## Audit and implementation

The repository's actual runtime was a static HTML/CSS/JS site; the old README and `package.json` incorrectly described a Next.js/Firebase application that was not present. The home page also contained named client case narratives with outcomes expressly marked unverified, while the contact section and privacy link were placeholders or broken. Its sitemap listed fragment links instead of indexable pages, and the mobile menu and theme controls added complexity without improving the core visitor journey.

The updated site keeps the chamber name, service area, advocate names and practice information in the existing site, and adds focused pages for criminal litigation, civil litigation, bail, property disputes, family law, constitutional matters and service matters. It uses a restrained navy, ivory and gold palette, responsive layouts, keyboard focus styles, reduced-motion support, breadcrumbs, internal links, Urdu RTL switching and mobile navigation. Legal articles are educational; no case outcome, testimonial, court citation or credential has been invented. The unverified client case narratives were removed from public pages pending source and consent verification.

Technical SEO includes page-specific titles, descriptions, canonicals, Open Graph metadata, JSON-LD for the chamber and service pages, a clean XML sitemap and permissive crawler rules. The existing Google site-verification file was retained. The phone number published on the site was confirmed by the owner for this update.

## Local preview and checks

No packages are required. With Node.js installed:

```sh
npm run check
python3 -m http.server 8000
```

Open `http://localhost:8000/`. The check verifies page metadata, internal file and fragment links, structured-data JSON, image alt text and sitemap entries.

## GitHub Pages deployment

1. Push the site files to the repository's `main` branch.
2. In GitHub, open **Settings → Pages** and select **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Wait for the Pages deployment, then visit `https://kabro300200-coder.github.io/`.
4. In Google Search Console, add the URL-prefix property and use the retained `google9c9e645fe2de2c71.html` verification file if it matches the property. After verification, submit `https://kabro300200-coder.github.io/sitemap.xml`.

## Custom domain

The owner must first choose and control the domain. In **Settings → Pages**, enter that exact domain and follow GitHub's current DNS instructions: configure the requested `A`/`AAAA` records for an apex domain or a `CNAME` for a subdomain, and add the exact matching `CNAME` file at the repository root. Do not add a placeholder domain. Once DNS has propagated, enable **Enforce HTTPS** in Pages settings and update canonical, Open Graph, JSON-LD and sitemap hostnames together before deployment. Keep redirects and Search Console properties consistent with the chosen canonical host.

## Owner setup still needed

- Confirm the public office address and a precise Google Maps / Business Profile location URL before adding an embedded map or map pin. The current site uses only the locality already shown in the existing page.
- The confirmed phone number powers click-to-call and WhatsApp enquiry links. A public email address was not provided, so none is shown.
- The contact form opens WhatsApp with the visitor's message; it does not send to a server or retain form submissions. WhatsApp is an external service.
- The retained Google verification file should be checked in Search Console. Google Business Profile ownership, exact business details, hours and authentic customer reviews must be maintained by the chamber; no review or ranking is promised.
- Google Analytics is not active because no measurement ID or consent requirements were supplied. If used, obtain the chamber's GA4 measurement ID, review local privacy obligations, update the privacy notice and add the approved Google tag only after that review. No paid form, map, font or analytics service is required to run this site.
- Verify each advocate's current bar enrolment, role and approved public biography. The site labels profiles as based on the existing website and avoids unverified education, years of practice or photo attribution.
- Publish any case note or judgment only after checking the primary court record, citation, client confidentiality and consent.

SEO improvements support discoverability but cannot guarantee first-page or top organic placement. Sustainable local visibility also depends on accurate Business Profile information, useful content, site performance, legitimate citations and ongoing maintenance.
