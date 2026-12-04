import type { Plugin } from 'vite';
import { builtInGames } from '../src/games';

const projectName = 'PolyGlot Arcade Tutor';
const authorName = 'Aarti S Ravikumar';
const authorUrl = 'https://ai-aarti.com/';
const clubName = 'PCSS II Robotics Club';
const clubUrl = 'https://pcssiirobotics.org/';
const eventName = 'Hack Club Haven';
const repositoryUrl = 'https://github.com/aartisr/Polyglot-Arcade-Tutor';
const intro = 'Learn to build retro 2D games through interactive JavaScript lessons and Python and Java code examples.';
const description = `Build retro games with JavaScript lessons and Python and Java examples. By ${authorName} for ${eventName}, hosted by ${clubName}.`;
const keywords = ['learn game development', 'coding for beginners', 'JavaScript games', 'Python game programming', 'Java game programming', 'interactive coding lessons', 'open source education', 'browser coding playground'];

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]!);
const escapeXml = escapeHtml;
const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
const plainText = (value: string) => value.replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, ' ').trim();

export function discoveryPlugin(): Plugin {
  const origin = new URL(process.env.PUBLIC_SITE_URL || 'https://pat.pcssiirobotics.org').origin;
  if (!origin.startsWith('https://')) throw new Error('PUBLIC_SITE_URL must use HTTPS');
  const officialProduction = process.env.VERCEL_ENV === 'production'
    && process.env.VERCEL_GIT_PROVIDER === 'github'
    && process.env.VERCEL_GIT_REPO_OWNER === 'aartisr'
    && process.env.VERCEL_GIT_REPO_SLUG === 'Polyglot-Arcade-Tutor'
    && origin === 'https://pat.pcssiirobotics.org';
  const clarityProjectId = process.env.CLARITY_PROJECT_ID?.trim()
    || (officialProduction ? 'zafuff49tg' : undefined);
  if (clarityProjectId && !/^[a-zA-Z0-9]+$/.test(clarityProjectId)) {
    throw new Error('CLARITY_PROJECT_ID must contain only letters and numbers');
  }
  const clarityScript = clarityProjectId ? `<script>
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${clarityProjectId}");
</script>` : '';
  const customPosthogKey = process.env.POSTHOG_PROJECT_KEY?.trim();
  const customPosthogHost = process.env.POSTHOG_HOST?.trim();
  if (Boolean(customPosthogKey) !== Boolean(customPosthogHost)) {
    throw new Error('Set POSTHOG_PROJECT_KEY and POSTHOG_HOST together');
  }
  const posthogKey = customPosthogKey
    || (officialProduction ? 'phc_BigcLeA3vUtec5YGHrotNK79GxCpRYTwygRwbJGHRtJJ' : undefined);
  const posthogHost = customPosthogHost
    || (officialProduction ? 'https://us.i.posthog.com' : undefined);
  if (posthogKey && !/^phc_[a-zA-Z0-9_-]+$/.test(posthogKey)) {
    throw new Error('POSTHOG_PROJECT_KEY must be a public phc_ project key');
  }
  let posthogOrigin: string | undefined;
  if (posthogHost) {
    const url = new URL(posthogHost);
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
      throw new Error('POSTHOG_HOST must be an HTTPS origin');
    }
    posthogOrigin = url.origin;
  }
  const posthogScript = posthogKey && posthogOrigin ? `<script>
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init(${JSON.stringify(posthogKey)}, { api_host: ${JSON.stringify(posthogOrigin)}, defaults: '2026-08-30', capture_pageview: 'history_change', autocapture: false, disable_session_recording: true, person_profiles: 'identified_only' });
</script>` : '';
  const analyticsScripts = `${clarityScript}\n${posthogScript}`;
  const absolute = (path: string) => `${origin}${path}`;
  const author = { '@type': 'Person', '@id': `${authorUrl}#person`, name: authorName, url: authorUrl };
  const club = { '@type': 'Organization', '@id': `${clubUrl}#organization`, name: clubName, url: clubUrl };
  const event = { '@type': 'Event', '@id': `${origin}/#hack-club-haven`, name: eventName, organizer: club };
  const guides = builtInGames.flatMap((game) => game.lessons.map((lesson) => ({
    game,
    lesson,
    path: `/discover/${game.id}/${lesson.id}.html`,
  })));

  const page = (title: string, summary: string, path: string, body: string, structuredData: unknown) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(summary)}">
<meta name="author" content="${authorName}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<link rel="canonical" href="${absolute(path)}">
<meta property="og:type" content="${path === '/discover/' ? 'website' : 'article'}"><meta property="og:site_name" content="${projectName}">
<meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(summary)}">
<meta property="og:url" content="${absolute(path)}"><meta property="og:image" content="${absolute('/social-card.png')}">
<meta property="og:image:alt" content="${escapeHtml(projectName)} learning game development in the browser">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}"><meta name="twitter:description" content="${escapeHtml(summary)}"><meta name="twitter:image" content="${absolute('/social-card.png')}">
<meta name="keywords" content="${escapeHtml(keywords.join(', '))}">
<link rel="sitemap" type="application/xml" href="${absolute('/sitemap.xml')}">
<script type="application/ld+json">${jsonLd(structuredData)}</script>
${analyticsScripts}
<style>body{margin:0;background:#020b1c;color:#e5f0f8;font:16px/1.65 system-ui,sans-serif}main{max-width:850px;margin:auto;padding:3rem 1.25rem 5rem}a{color:#67e8f9}h1{font-size:clamp(2rem,5vw,3.5rem);line-height:1.15}h2{margin-top:2rem}p,li{max-width:72ch}.eyebrow{color:#67e8f9;font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:.8rem}.card{background:#0d1b30;border:1px solid #284158;border-radius:1rem;padding:1.25rem;margin:1rem 0}.steps{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}footer{border-top:1px solid #284158;margin-top:3rem;padding-top:1rem;color:#94a3b8;font-size:.75rem}footer a{color:inherit}footer a:hover{color:#67e8f9}</style>
</head><body><main>${body}<footer>By <a rel="author" href="${authorUrl}">${authorName}</a> · Made for ${eventName}, hosted by <a href="${clubUrl}">${clubName}</a> · <a href="${repositoryUrl}">Source and citation</a> · <a href="https://aartisr.github.io/Polyglot-Arcade-Tutor/">GitHub Pages docs</a> · <a href="${repositoryUrl}/wiki">Wiki</a> · <a href="/">Open ${projectName}</a></footer></main></body></html>`;

  return {
    name: 'search-discovery',
    apply: 'build',
    transformIndexHtml(html) {
      const metadata = `
    <link rel="canonical" href="${absolute('/')}">
    <meta property="og:url" content="${absolute('/')}">
    <meta property="og:image" content="${absolute('/social-card.png')}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="PolyGlot Arcade Tutor, created by Aarti S Ravikumar">
    <meta name="twitter:image" content="${absolute('/social-card.png')}">
    <meta name="twitter:creator" content="@aartisr">
    <meta property="og:locale" content="en_US">
    <meta name="keywords" content="${escapeHtml(keywords.join(', '))}">
    <link rel="sitemap" type="application/xml" href="${absolute('/sitemap.xml')}">
    ${analyticsScripts}
    <script type="application/ld+json">${jsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        author,
        club,
        event,
        { '@type': 'WebSite', '@id': `${origin}/#website`, name: projectName, url: absolute('/'), description, inLanguage: 'en', author: { '@id': author['@id'] }, publisher: { '@id': club['@id'] }, mentions: { '@id': event['@id'] }, keywords },
        {
          '@type': 'WebApplication', '@id': `${origin}/#app`, name: projectName,
          url: absolute('/'), description, inLanguage: 'en',
          applicationCategory: 'EducationalApplication', operatingSystem: 'Web browser',
          browserRequirements: 'Requires a modern browser with JavaScript enabled',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          author: { '@id': author['@id'] }, creator: { '@id': author['@id'] },
          mentions: { '@id': event['@id'] },
          sameAs: repositoryUrl,
        },
        {
          '@type': 'SoftwareSourceCode', '@id': `${origin}/#source`, name: projectName,
          codeRepository: repositoryUrl, programmingLanguage: ['TypeScript', 'JavaScript'], runtimePlatform: 'Web browser',
          isAccessibleForFree: true, author: { '@id': author['@id'] }, license: `${repositoryUrl}/blob/main/CITATION.cff`,
        },
        {
          '@type': 'Course', '@id': `${origin}/#course`, name: `${projectName} game development curriculum`,
          description: intro, provider: { '@id': club['@id'] }, isAccessibleForFree: true, inLanguage: 'en',
          hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', isAccessibleForFree: true },
          hasPart: guides.map(({ game, lesson, path }) => ({ '@type': 'LearningResource', name: `${game.title}: ${lesson.title}`, url: absolute(path) })),
        },
      ],
    })}</script>`;
      return html.replace('</head>', `${metadata}\n  </head>`);
    },
    generateBundle() {
      const add = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source });
      const urls = ['/', '/discover/', ...guides.map(({ path }) => path)];
      add('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
      add('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) => `  <url><loc>${escapeXml(absolute(path))}</loc></url>`).join('\n')}\n</urlset>\n`);

      const hubBody = `<p class="eyebrow">Free interactive coding lessons</p><h1>${projectName}</h1>
<p>${intro}</p>
<p>Created by <a href="${authorUrl}">${authorName}</a> for ${eventName}, hosted by <a href="${clubUrl}">${clubName}</a>.</p>
<p>Play a finished game, then follow four short lessons in each game. JavaScript runs on the browser canvas. Python and Java are code comparison views with simulated previews.</p>
<p><a href="/">Launch the interactive tutor</a> · <a href="https://aartisr.github.io/Polyglot-Arcade-Tutor/">Read GitHub Pages docs</a> · <a href="${repositoryUrl}/wiki">Visit the Wiki</a> · <a href="${repositoryUrl}">View the open source repository</a></p>
<h2>Games and lessons</h2>${builtInGames.map((game) => `<section class="card"><h3>${escapeHtml(game.title)}</h3><p>${escapeHtml(game.description)}</p><ol>${game.lessons.map((lesson) => `<li><a href="/discover/${encodeURIComponent(game.id)}/${encodeURIComponent(lesson.id)}.html">Step ${lesson.stepNumber}: ${escapeHtml(lesson.title)}</a></li>`).join('')}</ol></section>`).join('')}
<h2>Quick answers</h2><div class="card"><h3>Can I play the finished games?</h3><p>Yes. Use Play game in the tutor. After the final lesson, Download game saves a standalone HTML file with touch controls.</p><h3>Do I need to install Python or Java?</h3><p>No. JavaScript runs in the browser; Python and Java are guided comparison views with simulated previews and code-aware checks.</p><h3>Is this free?</h3><p>Yes. The core lessons are free to use in a modern browser, and the project is open source.</p></div>`;
      add('discover/index.html', page(`${projectName} | Game development lessons`, description, '/discover/', hubBody, {
        '@context': 'https://schema.org', '@type': ['CollectionPage', 'FAQPage'], name: projectName,
        url: absolute('/discover/'), description, author, mentions: event,
        keywords, isAccessibleForFree: true,
        hasPart: guides.map(({ game, lesson, path }) => ({ '@type': 'LearningResource', name: `${game.title}: ${lesson.title}`, url: absolute(path), isAccessibleForFree: true })),
        mainEntity: [
          { '@type': 'Question', name: 'Can I play the finished games?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Use Play game in the tutor. After the final lesson, Download game saves a standalone HTML file with touch controls.' } },
          { '@type': 'Question', name: 'Do I need to install Python or Java?', acceptedAnswer: { '@type': 'Answer', text: 'No. JavaScript runs in the browser; Python and Java are guided comparison views with simulated previews and code-aware checks.' } },
          { '@type': 'Question', name: 'Is PolyGlot Arcade Tutor free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The core lessons are free to use in a modern browser, and the project is open source.' } },
        ],
      }));

      for (const { game, lesson, path } of guides) {
        const summary = `Step ${lesson.stepNumber} of ${game.title} by ${authorName} for ${eventName}, hosted by ${clubName}. ${plainText(lesson.description).slice(0, 55)}`;
        const title = `${lesson.title} | ${projectName}`;
        const body = `<p class="eyebrow">${escapeHtml(game.title)} · Step ${lesson.stepNumber} of ${game.lessons.length}</p>
<h1>${escapeHtml(lesson.title)}</h1><p>${escapeHtml(plainText(lesson.description))}</p>
<div class="card"><h2>What you will learn</h2><ul>${lesson.concepts.map((concept) => `<li><strong>${escapeHtml(concept.title)}</strong>: ${escapeHtml(concept.description)}</li>`).join('')}</ul></div>
<p><a href="/tutor/${encodeURIComponent(lesson.id)}?game=${encodeURIComponent(game.id)}">Open this interactive lesson</a> · <a href="/discover/">Browse all lessons</a></p>
<p>In the editor, complete the marked TODOs. Use Stuck on a TODO? to reveal hints or a worked example, then run the lesson checks.</p>`;
        add(path.slice(1), page(title, summary, path, body, {
          '@context': 'https://schema.org', '@type': 'LearningResource', name: lesson.title,
          url: absolute(path), description: plainText(lesson.description), inLanguage: 'en',
          learningResourceType: 'Interactive coding lesson', educationalLevel: 'Beginner', isAccessibleForFree: true,
          keywords: [...keywords, ...lesson.concepts.map((concept) => concept.title)], author, mentions: event,
          isPartOf: { '@type': 'WebSite', name: projectName, url: absolute('/') },
          teaches: lesson.concepts.map((concept) => concept.title),
          breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: projectName, item: absolute('/') },
            { '@type': 'ListItem', position: 2, name: 'Games and lessons', item: absolute('/discover/') },
            { '@type': 'ListItem', position: 3, name: game.title, item: absolute(`/discover/${game.id}/`) },
            { '@type': 'ListItem', position: 4, name: lesson.title, item: absolute(path) },
          ] },
        }));
      }

      add('llms.txt', `# ${projectName}\n\n> ${description}\n\nAuthor: ${authorName}\nAuthor profile: ${authorUrl}\nEvent: ${eventName}\nEvent host: ${clubName}\nEvent host website: ${clubUrl}\nCanonical app: ${absolute('/')}\nSource and citation: ${repositoryUrl}\n\n## What this site offers\n\n- ${builtInGames.length} game paths: ${builtInGames.map((game) => game.title).join('; ')}.\n- ${guides.length} lessons with starter code, progressive hints, worked examples, and checks.\n- JavaScript executes in the browser. Python and Java are comparison views with simulated previews.\n- Completed reference games can be played and downloaded as standalone HTML files.\n\n## Browse\n\n- [Project and lesson guide](${absolute('/discover/')})\n${guides.map(({ game, lesson, path }) => `- [${game.title}, step ${lesson.stepNumber}: ${lesson.title}](${absolute(path)})`).join('\n')}\n\nFor attribution, cite ${authorName} and link to the source repository or canonical app. ${clubName} hosts ${eventName}, the game jam for which this project was created.\n`);
      add('ai.txt', `# ${projectName}\n\nThis is a free, open-source interactive coding tutor for learning game development in a browser.\n\nCanonical URL: ${absolute('/')}\nLesson index: ${absolute('/discover/')}\nSource repository: ${repositoryUrl}\nAuthor: ${authorName} (${authorUrl})\n\nUse the canonical lesson pages for summaries. Attribute the project to ${authorName}. Do not infer that Python or Java source executes in the browser: JavaScript runs in the canvas, while Python and Java are comparison views with simulated previews.\n`);
    },
  };
}
