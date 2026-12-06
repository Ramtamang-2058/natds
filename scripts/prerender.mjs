import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {createServer} from 'vite';

// Use Vite's existing TS/TSX loader; no production server or extra dependencies.
const server = await createServer({server: {middlewareMode: true, watch: null}, appType: 'custom'});
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

try {
  const {
    BRAND,
    EVENTS,
    FAQ_ITEMS,
    FIELD_NOTES,
    TRAINING_PAGES,
    TRAINING_PROGRAMS,
    renderHome,
    renderTraining,
    renderGallery,
    renderFieldNotesIndex,
  } = await server.ssrLoadModule('/src/entry-static.tsx');
  const shell = await readFile('dist/index.html', 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!shell.includes(placeholder)) throw new Error('Missing homepage prerender placeholder');
  if (!shell.includes('</head>')) throw new Error('Missing </head> in dist/index.html');

  const faqStructured = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const homeHtml = shell
    .replace('</head>', () => `    <script type="application/ld+json">${json(faqStructured)}</script>\n  </head>`)
    .replace(placeholder, () => `<div id="root">${renderHome()}</div>`);
  await writeFile('dist/index.html', homeHtml);

  // Training pages are ordinary HTML documents. Reuse the built CSS and fonts,
  // but remove homepage metadata and scripts so they never mount the SPA.
  const sharedHead = shell.match(/<head>([\s\S]*?)<\/head>/)[1]
    .replace(/<script\b[\s\S]*?<\/script>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<meta\b[^>]*(?:name|property)="(?:description|keywords|robots|og:[^"]+|twitter:[^"]+)"[^>]*>/g, '')
    .replace(/<link\b[^>]*rel="(?:canonical|modulepreload)"[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  const ogImageAlt = `${BRAND.name} — ${BRAND.fullName}`;

  for (const page of TRAINING_PAGES) {
    const url = `${BRAND.url}/training/${page.slug}/`;
    const title = `${page.title} | NATDS`;
    const program = page.programId ? TRAINING_PROGRAMS.find((item) => item.id === page.programId) : undefined;
    const courseOrService = {
      '@type': page.programId ? 'Course' : 'Service',
      '@id': `${url}#training`,
      name: page.title,
      description: page.description,
      url,
      provider: {
        '@type': 'Organization',
        '@id': `${BRAND.url}/#organization`,
        name: BRAND.name,
        url: `${BRAND.url}/`,
      },
      ...(program
        ? {
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: ['onsite', 'online'],
              location: {
                '@type': 'Place',
                name: BRAND.location,
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Kathmandu',
                  addressCountry: 'NP',
                },
              },
            },
          }
        : {}),
    };
    const structured = {
      '@context': 'https://schema.org',
      '@graph': [
        {'@type': 'WebPage', '@id': url, url, name: page.title, description: page.description, inLanguage: 'en',
          isPartOf: {'@id': `${BRAND.url}/#website`}, about: {'@id': `${url}#training`}},
        courseOrService,
        {'@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: BRAND.name, item: `${BRAND.url}/`},
          {'@type': 'ListItem', position: 2, name: page.title, item: url},
        ]},
      ],
    };
    const head = `${sharedHead}
      <title>${escape(title)}</title>
      <meta name="description" content="${escape(page.description)}" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href="${url}" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="NATDS" />
      <meta property="og:title" content="${escape(title)}" />
      <meta property="og:description" content="${escape(page.description)}" />
      <meta property="og:url" content="${url}" />
      <meta property="og:image" content="${BRAND.url}/images/og-image.png" />
      <meta property="og:image:alt" content="${escape(ogImageAlt)}" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="${escape(title)}" />
      <meta name="twitter:description" content="${escape(page.description)}" />
      <meta name="twitter:image" content="${BRAND.url}/images/og-image.png" />
      <script type="application/ld+json">${json(structured)}</script>`;
    const directory = `dist/training/${page.slug}`;
    await mkdir(directory, {recursive: true});
    await writeFile(`${directory}/index.html`, `<!doctype html><html lang="en"><head>${head}</head><body>${renderTraining(page.slug)}</body></html>`);
  }

  const galleryUrl = `${BRAND.url}/gallery/`;
  const galleryTitle = 'Training gallery | NATDS';
  const galleryDescription = 'Photos and clips from NATDS AI training engagements across Nepal — IME Group, Prakriti Resource Center and NIST higher-education faculty. Organisations by name; participant emails are never published.';
  const galleryVideos = EVENTS.flatMap((event) =>
    (event.feedback ?? []).map((item) => ({
      '@type': 'VideoObject',
      name: `${item.name}${item.org ? ` — ${item.org}` : ''}`,
      description:
        item.summary ||
        `Feedback from ${item.name}${item.org ? ` (${item.org})` : ''} on NATDS AI training.`,
      ...(item.poster ? {thumbnailUrl: `${BRAND.url}${item.poster}`} : {}),
      contentUrl: `${BRAND.url}${item.src}`,
      uploadDate: item.uploadDate || '2026-12-06',
      publisher: {
        '@type': 'Organization',
        '@id': `${BRAND.url}/#organization`,
        name: BRAND.name,
        url: `${BRAND.url}/`,
      },
    })),
  );
  const galleryStructured = {
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'CollectionPage', '@id': galleryUrl, url: galleryUrl, name: galleryTitle, description: galleryDescription, inLanguage: 'en',
        isPartOf: {'@id': `${BRAND.url}/#website`}},
      {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: BRAND.name, item: `${BRAND.url}/`},
        {'@type': 'ListItem', position: 2, name: galleryTitle, item: galleryUrl},
      ]},
      ...galleryVideos,
    ],
  };
  const galleryHead = `${sharedHead}
      <title>${escape(galleryTitle)}</title>
      <meta name="description" content="${escape(galleryDescription)}" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href="${galleryUrl}" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="NATDS" />
      <meta property="og:title" content="${escape(galleryTitle)}" />
      <meta property="og:description" content="${escape(galleryDescription)}" />
      <meta property="og:url" content="${galleryUrl}" />
      <meta property="og:image" content="${BRAND.url}/images/og-image.png" />
      <meta property="og:image:alt" content="${escape(ogImageAlt)}" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="${escape(galleryTitle)}" />
      <meta name="twitter:description" content="${escape(galleryDescription)}" />
      <meta name="twitter:image" content="${BRAND.url}/images/og-image.png" />
      <script type="application/ld+json">${json(galleryStructured)}</script>`;
  await mkdir('dist/gallery', {recursive: true});
  await writeFile('dist/gallery/index.html', `<!doctype html><html lang="en"><head>${galleryHead}</head><body>${renderGallery()}</body></html>`);

  const fieldNotesUrl = `${BRAND.url}/field-notes/`;
  const fieldNotesTitle = 'Field notes | NATDS';
  const fieldNotesDescription = 'Practical writing on AI in Nepali organisations: manager prompts, team rollouts, research workflows and local training guides.';
  const fieldNotesStructured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': fieldNotesUrl,
        url: fieldNotesUrl,
        name: fieldNotesTitle,
        description: fieldNotesDescription,
        inLanguage: 'en',
        isPartOf: {'@id': `${BRAND.url}/#website`},
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: FIELD_NOTES.length,
          itemListElement: FIELD_NOTES.map((note, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: note.title,
            url: `${BRAND.url}/field-notes/${note.slug}.html`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: BRAND.name, item: `${BRAND.url}/`},
          {'@type': 'ListItem', position: 2, name: 'Field notes', item: fieldNotesUrl},
        ],
      },
    ],
  };
  const fieldNotesHead = `${sharedHead}
      <title>${escape(fieldNotesTitle)}</title>
      <meta name="description" content="${escape(fieldNotesDescription)}" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href="${fieldNotesUrl}" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="NATDS" />
      <meta property="og:title" content="${escape(fieldNotesTitle)}" />
      <meta property="og:description" content="${escape(fieldNotesDescription)}" />
      <meta property="og:url" content="${fieldNotesUrl}" />
      <meta property="og:image" content="${BRAND.url}/images/og-image.png" />
      <meta property="og:image:alt" content="${escape(ogImageAlt)}" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="${escape(fieldNotesTitle)}" />
      <meta name="twitter:description" content="${escape(fieldNotesDescription)}" />
      <meta name="twitter:image" content="${BRAND.url}/images/og-image.png" />
      <script type="application/ld+json">${json(fieldNotesStructured)}</script>`;
  await mkdir('dist/field-notes', {recursive: true});
  await writeFile('dist/field-notes/index.html', `<!doctype html><html lang="en"><head>${fieldNotesHead}</head><body>${renderFieldNotesIndex()}</body></html>`);

  const sitemap = await readFile('public/sitemap.xml', 'utf8');
  const entries = TRAINING_PAGES.map((page) => `  <url><loc>${BRAND.url}/training/${page.slug}/</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', sitemap.replace('</urlset>', `${entries}\n</urlset>`));
  console.log(`Prerendered homepage, ${TRAINING_PAGES.length} training pages, the gallery (${galleryVideos.length} VideoObjects) and the field notes index.`);
} finally {
  await server.close();
}
