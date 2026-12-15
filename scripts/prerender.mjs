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

  const staticLangScript = `<script>(function(){try{var p=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('natds-lang');var l=(p==='en'||p==='ne')?p:(s==='en'||s==='ne')?s:'ne';document.documentElement.lang=l;document.documentElement.dataset.lang=l;document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-natds-lang-toggle]');if(!b)return;var n=document.documentElement.dataset.lang==='en'?'ne':'en';document.documentElement.dataset.lang=n;document.documentElement.lang=n;try{localStorage.setItem('natds-lang',n)}catch(_){}})}catch(_){}})()</script>`;

  const galleryLightboxScript = `<script>(function(){var btns=[].slice.call(document.querySelectorAll('[data-gallery-preview]'));if(!btns.length)return;var idx=-1,ov=null,img=null,cap=null,cnt=null,prevFocus=null;function show(i){idx=(i+btns.length)%btns.length;var b=btns[idx];img.src=b.getAttribute('data-src')||'';img.alt=b.getAttribute('data-alt')||'';cap.textContent=img.alt;cnt.textContent=String(idx+1).padStart(2,'0')+' / '+String(btns.length).padStart(2,'0');}function close(){if(!ov)return;ov.remove();ov=null;document.body.style.overflow='';if(prevFocus&&prevFocus.focus)prevFocus.focus();}function open(i){prevFocus=document.activeElement;if(!ov){ov=document.createElement('div');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.style.cssText='position:fixed;inset:0;z-index:120;background:rgba(10,25,30,.95);display:flex;align-items:center;justify-content:center;padding:16px;color:#F7F9F8';ov.innerHTML='<div style="position:relative;max-width:1040px;width:100%;background:#12272F;border-radius:12px;overflow:hidden;border:1px solid #1E363E"><div style="background:#061216;display:flex;align-items:center;justify-content:center;padding:16px;position:relative"><img style="max-height:70vh;max-width:100%;object-fit:contain" /><button type="button" data-g-prev aria-label="Previous" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:999px;border:0;background:rgba(10,25,30,.85);color:#F7F9F8;font-size:20px;cursor:pointer">&#8249;</button><button type="button" data-g-next aria-label="Next" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:999px;border:0;background:rgba(10,25,30,.85);color:#F7F9F8;font-size:20px;cursor:pointer">&#8250;</button></div><div style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 20px"><p data-g-cap style="margin:0;font-size:.92rem;color:#C2DDD8"></p><div style="display:flex;align-items:center;gap:14px;shrink:0"><span data-g-cnt style="font-size:.85rem;font-weight:700;color:#C2DDD8"></span><button type="button" data-g-close aria-label="Close" style="width:44px;height:44px;border-radius:8px;border:1px solid #1E363E;background:#0A191E;color:#F7F9F8;font-size:18px;cursor:pointer">&times;</button></div></div></div>';img=ov.querySelector('img');cap=ov.querySelector('[data-g-cap]');cnt=ov.querySelector('[data-g-cnt]');ov.addEventListener('click',function(e){if(e.target===ov)close();});ov.querySelector('[data-g-prev]').addEventListener('click',function(){show(idx-1);});ov.querySelector('[data-g-next]').addEventListener('click',function(){show(idx+1);});ov.querySelector('[data-g-close]').addEventListener('click',close);document.body.appendChild(ov);document.body.style.overflow='hidden';ov.querySelector('[data-g-close]').focus();}show(i);}btns.forEach(function(b,i){b.addEventListener('click',function(){open(i);});});document.addEventListener('keydown',function(e){if(!ov)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(idx+1);else if(e.key==='ArrowLeft')show(idx-1);});var vp=document.querySelector('.filmstrip-viewport');if(vp){var back=document.querySelector('[aria-label="Scroll filmstrip backward"]');var fwd=document.querySelector('[aria-label="Scroll filmstrip forward"]');if(back)back.addEventListener('click',function(){vp.scrollBy({left:-280,behavior:'smooth'});});if(fwd)fwd.addEventListener('click',function(){vp.scrollBy({left:280,behavior:'smooth'});});}})()</script>`;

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
      <script type="application/ld+json">${json(structured)}</script>
      ${staticLangScript}`;
    const directory = `dist/training/${page.slug}`;
    await mkdir(directory, {recursive: true});
    await writeFile(`${directory}/index.html`, `<!doctype html><html lang="ne" data-lang="ne"><head>${head}</head><body>${renderTraining(page.slug)}</body></html>`);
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
      <script type="application/ld+json">${json(galleryStructured)}</script>
      ${staticLangScript}`;
  await mkdir('dist/gallery', {recursive: true});
  await writeFile('dist/gallery/index.html', `<!doctype html><html lang="ne" data-lang="ne"><head>${galleryHead}</head><body>${renderGallery()}${galleryLightboxScript}</body></html>`);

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
      <script type="application/ld+json">${json(fieldNotesStructured)}</script>
      ${staticLangScript}`;
  await mkdir('dist/field-notes', {recursive: true});
  await writeFile('dist/field-notes/index.html', `<!doctype html><html lang="ne" data-lang="ne"><head>${fieldNotesHead}</head><body>${renderFieldNotesIndex()}</body></html>`);

  const sitemap = await readFile('public/sitemap.xml', 'utf8');
  const entries = TRAINING_PAGES.map((page) => `  <url><loc>${BRAND.url}/training/${page.slug}/</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', sitemap.replace('</urlset>', `${entries}\n</urlset>`));
  console.log(`Prerendered homepage, ${TRAINING_PAGES.length} training pages, the gallery (${galleryVideos.length} VideoObjects) and the field notes index.`);
} finally {
  await server.close();
}
