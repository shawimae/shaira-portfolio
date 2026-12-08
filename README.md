# Shaira Mae S. Umayam Portfolio

A single-page React and TypeScript portfolio with Vite, local fonts, CSS motion, and static hosting support.

## Local development

Use Node.js 20.19+ or Node.js 22.12+. Run these commands from the project directory.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The dev server prints its local URL. The build type-checks the project and creates `dist/`. The preview server serves that production output.

## Updating content

Edit `src/content.ts` for public content. Store media in `public/` and reference it with a URL beginning with `/`. For example, `public/images/profile/shaira.webp` becomes `/images/profile/shaira.webp`.

| Content | Edit | Asset location |
| --- | --- | --- |
| Name, bio, availability, strengths, education | `profile` | `public/images/profile/` for the professional portrait |
| CV | `profile.cv` | `public/documents/` |
| Email, WhatsApp, LinkedIn | `contact` | Use an international WhatsApp number and a full LinkedIn URL |
| Design, content, and admin services | `services` | |
| Project roles, descriptions, goals, contributions, tools, and outcomes | `projects` | Set `cover` to an approved cover image and add groups for each kind of work |
| Certificates | `certificates` | `public/images/certificates/` for images or `public/documents/` for PDFs |
| Client messages and feedback | `testimonials` | `public/images/testimonials/` for approved feedback screenshots |
| Technologies and FAQs | `technologies`, `faqs` | Tool marks are mapped in `src/main.tsx` |
| Industry niches | `niches` | Describe the industries represented in the portfolio projects |

The portrait, CV, and social links are optional. An empty CV uses the email request link on the Hero. The footer links directly to email and any configured social accounts.

For each approved client message, add an `id`, your project `role`, and the original `quote` to `testimonials`. Set `image` to the approved conversation screenshot path, such as `/images/testimonials/shopify-wordpress.webp`. **View Message** opens that screenshot. Until a screenshot is provided, the popup displays the excerpt and marks the screenshot as pending. Redact private information before uploading.

The header’s theme switch starts in dark mode and remembers the selected light or dark theme in the visitor’s browser.
Add `?style=coquette` to the preview URL to view the optional rose-and-ivory design. The preview starts in light mode and saves its light or dark preference separately.
Add `?style=butter-pink` to preview the butter-yellow and soft-pink design. It uses Fraunces and DM Sans and saves its own light or dark preference.

### Adding project media

Use each project slug as the folder name in `public/images/projects/`. A sample group accepts images, videos, PDFs, and image comparisons. Choose a layout such as `browser`, `grid`, `masonry`, `phone`, `calendar`, or `analytics`. For a browser preview, set `url` to a public site and provide device-specific screenshots using `deviceMedia`. Tall website screenshots scroll within the preview. Gallery thumbnails open in the lightbox.

```ts
{
  label: 'Homepage',
  layout: 'browser',
  url: 'https://example.com/',
  deviceMedia: {
    Desktop: {
      kind: 'image',
      src: '/images/projects/aeryve/desktop.webp',
      title: 'Desktop homepage',
      alt: 'AERYVE storefront with its main navigation and featured collection',
    },
    Mobile: {
      kind: 'image',
      src: '/images/projects/aeryve/mobile.webp',
      title: 'Mobile homepage',
    },
  },
}
```

- For image sets, add `media: [{ kind: 'image', src, title, alt }]`. Use `srcSet` for multiple image resolutions.
- For videos, place a web-optimized MP4 or WebM in `public/videos/`. Set `kind: 'video'`, `src`, `title`, and a local image URL for `poster`. Set `captions` to a WebVTT file when the clip includes speech.
- For PDFs, use `kind: 'pdf'`, `src`, and `title`. The viewer also provides a direct PDF link.
- For a before-and-after comparison, use `kind: 'comparison'` with `src`, `after`, `title`, `alt`, and `afterAlt`. Use matching crops of the two authentic screenshots.
- To add a certificate preview, assign that certificate an image or PDF object as its `media`.

## Static deployment

Push the project files and `package-lock.json` to your repository. In Cloudflare Pages or Vercel, select the **Vite** preset, use `npm run build` as the build command, and use `dist` as the output directory. Set `PORTFOLIO_SITE_URL` to the final public HTTPS URL. The build uses it for the canonical URL, Open Graph image URL, sitemap, and robots.txt. Cloudflare or Vercel host variables provide a fallback when available. Rebuild after changing the public domain.

The Hero and About sections share Shaira’s supplied portrait. If `profile.portrait` is empty, the Hero uses an abstract illustration and About displays the portrait upload status.

The House of Brands, AERYVE, and JDMT public website previews use screenshots of the live sites. These can be replaced with approved, project-era screenshots.

## Assets to upload or confirm

- [ ] Approved public CV with private details removed.
- [ ] Approved WhatsApp number and LinkedIn URL.
- [ ] Project-era House of Brands and AERYVE screenshots, if preferred over the current public website captures.
- [ ] ELNARÍS, Positive Nation, and Zengit graphics, videos with posters, calendars, and approved analytics.
- [ ] SCROLL dashboard, search, mobile, flows, wireframes, and design system files.
- [ ] JDMT ticketing and feedback management captures with private company and customer data removed.
- [ ] Three certificate images or PDFs, and genuine testimonials if available.
- [ ] Confirm any project tools and evidence-backed outcomes.

