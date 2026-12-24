// Builds the showcase website from the files in this repository. Nothing about the design is written here:
// tokens, components, icons, guides, screens and versions are all read from their source.
import { code, escapeHtml as esc, markdown, section } from './markdown.mjs';

const REPO = 'https://github.com/mandycheong-naya/naya-design-system';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const icon = (name, cls = '') => `<svg class="naya-icon${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;

// "## Name", an optional "Category: X" and "For: X" (the only product that uses it), text, then examples, each with an optional "### Title" and text.
export function parseExamples(text) {
  return text.split(/^## /m).slice(1).map((part) => {
    const name = part.split('\n')[0].trim();
    const examples = [];
    let intro = '';
    let last = 0;
    const body = part.slice(part.indexOf('\n'));
    for (const m of body.matchAll(/```html\n([\s\S]*?)```/g)) {
      const before = body.slice(last, m.index);
      last = m.index + m[0].length;
      const title = before.match(/^### (.+)$/m);
      if (!examples.length) intro = title ? before.slice(0, title.index) : before;
      examples.push({ title: title?.[1] ?? '', text: title ? before.slice(title.index + title[0].length).trim() : '', html: m[1].trimEnd() });
    }
    const category = intro.match(/^Category: (.+)$/m)?.[1] ?? 'Other';
    const only = intro.match(/^For: (.+)$/m)?.[1] ?? '';
    return { name, slug: slug(name), category, only, text: intro.replace(/^(Category|For): .+$/gm, '').trim(), examples };
  });
}

const rules = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]]);

// Copies the hover and focus rules onto classes, so those states can be shown side by side.
const stateCss = (css) => rules(css)
  .filter(([s]) => /:hover|:focus/.test(s) && !s.startsWith('@'))
  .map(([s, body]) => `${s.replaceAll(':hover', '.is-hover').replace(/:focus(-visible|-within)?/g, '.is-focus')}{${body}}`).join('\n');

let instance = 0;
// Makes an example safe to show many times on one page.
const live = (html) => {
  const n = ++instance;
  return html.replaceAll('icons.svg#', '#')
    .replace(/ (id|name|for|aria-describedby|aria-labelledby)="([^"]+)"/g, ` $1="$2-x${n}"`)
    .replace(/<(\/?)main\b/g, '<$1div').replace(/<(\/?)h1\b/g, '<$1h2');
};
const preview = (html) => html.includes('<dialog')
  ? `${live(html).replace('<dialog ', '<dialog open ')}<button class="naya-btn naya-btn--soft naya-btn--sm open-dialog" data-open-dialog>Open it full size</button>`
  : live(html);

const luminance = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (hex) => 1.05 / (luminance(hex) + 0.05);

/** @returns {Record<string, string>} the text files of the website, by path */
export function showcase({ tokens, componentsCss, nayaCss, icons, sprite, version, docs, screens, siteCss, siteJs, commit }) {
  const components = parseExamples(docs.components);
  const patterns = parseExamples(docs.patterns);
  const adminComponents = parseExamples(docs.adminComponents).map((c) => ({ ...c, admin: true }));
  const adminPatterns = parseExamples(docs.adminPatterns);
  const shared = components.filter((c) => !c.only);
  const workerOnly = components.filter((c) => c.only === 'Worker App');
  const modifiers = (base) => [...new Set([...componentsCss.matchAll(new RegExp(`\\.${base}--([\\w-]+)`, 'g'))].map((m) => m[1]))];
  const buttonStyles = modifiers('naya-btn').filter((m) => !['lg', 'sm', 'block'].includes(m));
  const cssRules = rules(componentsCss);

  const link = (href) => {
    if (/^https?:|^#/.test(href)) return href;
    const [path] = href.replace(/^(\.\.\/|\.\/)+/, '').split('#');
    const pages = { 'docs/quick-start.md': '#quick-start', 'docs/developer-guide.md': '#developer-guide', 'docs/maintenance-guide.md': '#maintenance-guide', 'CHANGELOG.md': '#changelog', 'plugins/naya-design/skills/naya-design/references/components.md': '#components',
      'components.md': '#components', 'admin-components.md': '#admin-components', 'foundations.md': '#colours', 'principles.md': '#design-principles', 'admin-principles.md': '#admin-dos-and-donts', 'mobile.md': '#worker-guidelines', 'desktop.md': '#admin-guidelines' };
    return pages[path] ?? `${REPO}/blob/main/${path}`;
  };
  const md = (text) => `<div class="prose">${markdown(text, link)}</div>`;
  const vars = (group) => Object.entries(tokens[group]).map(([name, t]) => ({ name, cssVar: `--naya-${group}-${name}`, ...t }));
  const copyVar = (t) => `<button class="copy" data-copy="var(${t.cssVar})" title="Copy var(${t.cssVar})"><code>${t.cssVar}</code></button>`;

  const pages = [];
  const page = (group, name, id, iconName, lead, body, keywords = '') => pages.push({ group, name, id, iconName, lead, body, keywords });

  // Design quality
  const number = (i) => `<span class="naya-pill naya-pill--info">${i + 1}</span>`;
  const principles = parseExamples(docs.principles).map((p) => {
    const [rule, avoid, question] = p.text.replace(/^Picture: .+$/m, '').split(/\*\*(?:Avoid|Review question:)\*\*/).map((s) => s.trim());
    return { ...p, rule, avoid, question };
  });
  page('Design quality', 'Design principles', 'design-principles', 'shield-check', `${principles.length} principles that make a NAYA screen look good, not only correct.`, `
    ${md('A screen can use every token and component as intended and still look crowded, uneven or decorated. These principles describe the look NAYA already has, and apply to both products. See each one done well and badly [on a phone](#dos-and-donts) and [on a desktop page](#admin-dos-and-donts).')}
    <ol class="principles">${principles.map((p, i) => `<li class="naya-card naya-card--roomy">${number(i)}<h2 class="naya-title">${esc(p.name)}</h2><small>${esc(p.category)}</small>${md(p.rule)}<p class="naya-notice"><b>Ask:</b> ${esc(p.question)}</p><a class="naya-link" href="#dos-and-donts" data-jump="principle-${p.slug}">Worker App examples</a><a class="naya-link" href="#admin-dos-and-donts" data-jump="admin-principle-${p.slug}">Admin Portal examples</a></li>`).join('')}</ol>
    <h2>Design review</h2>${md(`Claude and Codex must do this before they show you any design. You can use the same steps for a design made by hand.\n\n${section(docs.skill, 'Design review').split('\n').filter((l) => /^\d\. /.test(l)).join('\n')}`)}`, 'quality hierarchy composition alignment spacing proportion colour icon density decoration review checklist');

  const verdict = (e) => (e.title === 'Do' ? `<b class="naya-pill naya-pill--success">${icon('check')}Do</b>` : `<b class="naya-pill naya-pill--danger">${icon('x')}Don’t</b>`);
  const examples = (list, prefix, wide) => `
    <p>${list.map((p) => `<a class="naya-chip jump" href="#${prefix}dos-and-donts" data-jump="${prefix}principle-${p.slug}">${esc(p.name)}</a>`).join(' ')}</p>
    ${list.map((p, i) => `<section class="principle" id="${prefix}principle-${p.slug}"><h2 tabindex="-1">${i + 1}. ${esc(p.name)}</h2><p class="naya-muted">${esc(principles[i].category)}</p>${wide ? md(p.text.replace(/^Picture: .+$/m, '')) : ''}
      <div class="pairs${wide ? ' pairs--wide' : ''}" data-picture="${prefix}${p.slug}">${p.examples.map((e) => `<figure><figcaption>${verdict(e)}<span>${esc(e.text)}</span></figcaption><div class="stage${wide ? ' stage--wide' : ''}" inert>${live(e.html)}</div></figure>`).join('')}</div>
      ${wide ? '' : `<h3>Avoid</h3>${md(p.avoid)}`}</section>`).join('')}`;
  const doKeywords = `do dont good bad example anti-pattern ghost watermark cropped shadow card ${principles.map((p) => p.category).join(' ')}`;

  // Foundations
  page('Foundations', 'Brand', 'brand', 'shield-check', 'The logo, the balance of colour, and the rules that keep every NAYA product looking like one family.', `
    <div class="logos">
      <figure class="naya-card naya-card--roomy"><img src="naya-logo.png" alt="NAYA logo" width="1000" height="502"><figcaption>On white</figcaption></figure>
      <figure class="on-blue"><img src="naya-logo-white.png" alt="NAYA logo in white" width="1000" height="502"><figcaption>On blue, all white</figcaption></figure>
    </div>
    <h2>Colour balance</h2>
    <div class="balance" role="img" aria-label="60% neutral, 30% white and dark text, 10% blue"><span>60% neutral</span><span>30% white and dark text</span><span>10%</span></div>
    <h2>Rules</h2>${md(section(docs.skill, 'Rules'))}`, 'logo identity rules');

  const groupOf = (n) => (/^(primary|on-primary|brand)/.test(n) ? 'Brand and action' : /^(success|warning|danger)/.test(n) ? 'Status' : 'Neutral');
  const swatch = (t) => `<div class="swatch naya-card"><button class="swatch__chip" style="background:var(${t.cssVar})" data-copy="${esc(t.value)}" aria-label="Copy ${esc(t.value)}"></button>
      <b>${t.name}</b><button class="copy" data-copy="${esc(t.value)}"><code>${esc(t.value)}</code></button><p>${esc(t.use ?? '')}</p>${copyVar(t)}
      ${contrast(t.value) >= 4.5 ? `<small>${contrast(t.value).toFixed(1)}:1 on white, readable as text</small>` : ''}</div>`;
  page('Foundations', 'Colours', 'colours', 'sliders-horizontal', 'Blue is for actions. Green, amber and red are for status. Select a colour to copy its value.',
    ['Brand and action', 'Neutral', 'Status'].map((g) => `<h2>${g}</h2><div class="grid swatches">${vars('color').filter((t) => groupOf(t.name) === g).map(swatch).join('')}</div>`).join(''),
    vars('color').map((t) => `${t.name} ${t.value}`).join(' ') + ' color');

  page('Foundations', 'Gradients', 'gradients', 'coins', 'Three gradients, each with one job.',
    `<div class="gradients">${vars('gradient').map((t) => `<article class="naya-card"><div class="gradient" style="background:var(${t.cssVar})"></div><h2>${t.name}</h2><p class="naya-muted">${esc(t.use)}</p>${copyVar(t)}${code(t.value)}</article>`).join('')}</div>`);

  page('Foundations', 'Typography', 'typography', 'languages', 'Inter for everything, including large amounts and numbers.', `
    <div class="fonts">${vars('font').filter((t) => t.name !== 'display').map((t) => `<article class="naya-card naya-card--roomy"><div class="font" style="font-family:var(${t.cssVar})">Aa 123</div><b>${esc(t.value.split(',')[0].replace(/"/g, ''))}</b><p class="naya-muted">${esc(t.use)}</p>${copyVar(t)}</article>`).join('')}</div>
    <h2>Type scale</h2><div class="naya-card naya-card--list">${vars('text').map((t) => `<div class="type"><div class="type__sample" style="font-size:var(${t.cssVar});font-weight:${t.use.match(/Weight (\d+)/)?.[1] ?? 400};">${t.name === 'amount' ? '1,234.00' : 'Your work, your pay'}</div><div><b>${t.name}, ${t.value}</b><p class="naya-small naya-muted">${esc(t.use)}</p>${copyVar(t)}</div></div>`).join('')}</div>
    <h2>Sizes and weights in use</h2>${md(section(docs.foundations, 'Type'))}`, 'font inter text size');

  page('Foundations', 'Spacing and layout', 'spacing', 'id-card', 'One small set of steps for both products.', `
    <div class="naya-card naya-card--list">${vars('space').map((t) => `<div class="measure"><b>${t.value}</b><span class="measure__bar" style="width:var(${t.cssVar})"></span><span class="naya-small naya-muted">${esc(t.use ?? '')}</span>${copyVar(t)}</div>`).join('')}</div>
    <h2>Control sizes</h2><div class="naya-card naya-card--list">${vars('size').map((t) => `<div class="measure"><b>${t.value}</b><span class="measure__bar measure__bar--tall" style="height:var(${t.cssVar})"></span><span class="naya-small naya-muted">${esc(t.use ?? '')}</span>${copyVar(t)}</div>`).join('')}</div>
    <h2>Layout rules</h2>${md('How a page is laid out depends on the product. See the [Worker App guidelines](#worker-guidelines) and the [Admin Portal guidelines](#admin-guidelines).')}`, 'space margin padding size height');

  page('Foundations', 'Shape and motion', 'shape', 'bookmark', 'Soft corners, one light shadow, and quick, quiet movement.', `
    <h2>Corners</h2><div class="grid">${vars('radius').map((t) => `<article class="naya-card"><div class="corner" style="border-top-left-radius:min(var(${t.cssVar}),64px)"></div><b>${t.name}, ${t.value}</b><p>${esc(t.use)}</p>${copyVar(t)}</article>`).join('')}</div>
    <h2>Shadows</h2><div class="grid">${vars('shadow').map((t) => `<article><div class="shadow" style="box-shadow:var(${t.cssVar})"></div><b>${t.name}</b><p>${esc(t.use)}</p>${copyVar(t)}</article>`).join('')}</div>
    <h2>Motion</h2><div class="naya-card naya-card--list">${vars('motion').map((t) => `<div class="type"><code>${esc(t.value)}</code><div><b>${t.name}</b><p class="naya-small naya-muted">${esc(t.use)}</p>${copyVar(t)}</div></div>`).join('')}</div>
    <h2>Rules</h2>${md(section(docs.foundations, 'Shape and depth'))}`, 'radius shadow corner animation');

  page('Foundations', 'Icons', 'icons', 'search', `${icons.length} outline icons from Lucide. Select one to copy its code.`, `
    <label class="naya-search find"><span class="hidden">Find an icon</span>${icon('search')}<input class="naya-input naya-input--compact" id="icon-search" type="search" placeholder="Find an icon"></label>
    <div class="icons" id="icon-grid">${icons.map((n) => `<button data-copy="${esc(`<svg class="naya-icon" aria-hidden="true"><use href="icons.svg#${n}"/></svg>`)}" data-name="${n}">${icon(n)}<span>${n}</span></button>`).join('')}</div>
    <p class="naya-muted" id="icon-none" hidden>No icon has that name. Any other Lucide icon can be added to the set.</p>
    <h2>Rules</h2>${md(section(docs.foundations, 'Icons'))}`, icons.join(' '));

  // Components
  const tiles = (list) => [...new Set(list.map((c) => c.category))].map((c) => `<h2>${esc(c)}</h2><div class="grid cards">${list.filter((x) => x.category === c).map((x) => `<div class="naya-card tile"><div class="tile__view${x.admin ? ' tile__view--wide' : ''}" inert>${live(x.examples[0].html).replace('<dialog ', '<dialog open ')}</div><b><a href="#${x.slug}">${esc(x.name)}</a></b><small>${x.examples.length === 1 ? '1 example' : `${x.examples.length} examples`}</small></div>`).join('')}</div>`).join('');
  page('Shared components', 'All shared components', 'components', 'plus', `${shared.length} components for the Worker App and the Admin Portal. Everything here is live.`, tiles(shared), 'gallery');

  page('Shared components', 'Playground', 'playground', 'sliders-horizontal', 'Choose a component, change its settings, and copy the code.', `
    <div class="naya-chips" id="play-pick" role="group" aria-label="Component"></div>
    <div class="play"><form class="naya-card naya-card--roomy" id="play-controls" aria-label="Settings"></form>
    <div><div class="stage" id="play-stage"></div><div id="play-code">${code('', 'html')}</div></div></div>`, 'interactive try customise');

  const spinner = `${icon('loader-circle', ' naya-spinner')} `;
  const button = (kind) => {
    const b = (cls, attr, text) => `<button class="naya-btn naya-btn--block${kind ? ` naya-btn--${kind}` : ''}${cls}"${attr}>${text}</button>`;
    return { name: `${kind ? kind[0].toUpperCase() + kind.slice(1) : 'Primary'} button`, items: [['Default', b('', '', 'Continue')], ['Hover', b(' is-hover', '', 'Continue')], ['Focus', b(' is-focus', '', 'Continue')], ['Disabled', b('', ' disabled', 'Continue')], ['Loading', b('', ' aria-busy="true"', `${spinner}Saving…`)]] };
  };
  const field = (cls, attr, extra = '') => `<label class="naya-field"><span class="naya-field__label">Label</span><input class="naya-input${cls}"${attr}>${extra}</label>`;
  const upload = (cls, state, title, text, glyph) => `<label class="naya-upload${cls}"${state}><span class="naya-tile">${icon(glyph)}</span><span class="naya-row__main"><b class="naya-row__title">${title}</b><span class="naya-row__text">${text}</span></span><input type="file"></label>`;
  const states = [
    ...['', ...buttonStyles].map(button),
    { name: 'Text field', items: [['Default', field('', ' placeholder="Placeholder"')], ['Hover', field(' is-hover', ' placeholder="Placeholder"')], ['Focus', field(' is-focus', ' value="Typing"')], ['Disabled', field('', ' value="Can\'t change" disabled')], ['Error', field('', ' value="Wrong value" aria-invalid="true"', '<span class="naya-field__error">Say how to fix it.</span>')]] },
    { name: 'Icon button', items: ['Default', 'Hover', 'Focus'].map((s) => [s, `<button class="naya-iconbtn${s === 'Default' ? '' : ` is-${s.toLowerCase()}`}" aria-label="Search">${icon('search')}</button>`]) },
    { name: 'Choice card', items: [['Default', ''], ['Selected', ' checked']].map(([s, a]) => [s, `<label class="naya-choice"><input type="radio" name="s-${s}"${a}><span><b>Option</b></span></label>`]) },
    { name: 'File upload', items: [['Default', upload('', '', 'Add a file', 'Photo or PDF', 'upload')], ['Hover', upload(' is-hover', '', 'Add a file', 'Photo or PDF', 'upload')], ['Done', upload('', ' data-state="done"', 'File added', 'Tap to replace', 'check')]] },
    { name: 'Card content', items: [
      ['Loading', `<section class="naya-card naya-empty" aria-busy="true"><span class="naya-tile">${spinner}</span><p class="naya-empty__text">Loading…</p></section>`],
      ['Empty', `<section class="naya-card naya-empty"><span class="naya-tile">${icon('file-text')}</span><p class="naya-empty__text">Nothing here yet</p></section>`],
      ['Error', '<section class="naya-card"><div class="naya-notice naya-notice--danger" role="alert">We could not load this. Check your connection.</div><div class="naya-card__actions"><button class="naya-btn naya-btn--soft naya-btn--block">Try again</button></div></section>']] },
  ];
  const source = (html) => html.replace(/ is-(hover|focus)/g, '').replace(/href="#(?=[a-z])/g, 'href="icons.svg#');
  page('Shared components', 'States', 'states', 'refresh-cw', 'How each control looks when it is touched, busy, unavailable or wrong. Hover and focus are held still here so you can compare them.',
    states.map((s) => `<h2>${s.name}</h2><div class="states">${s.items.map(([label, html]) => `<div class="state naya-card"><div class="state__head"><b>${label}</b><button class="copy" data-copy="${esc(source(html))}">Copy</button></div><div class="state__view">${live(html)}</div></div>`).join('')}</div>`).join(''),
    'default hover focus disabled loading error empty selected');

  const glyphs = { Dashboards: 'wallet', Data: 'file-text', 'Forms and dialogs': 'file-text', Actions: 'send', Forms: 'file-text', 'Cards and lists': 'wallet', Navigation: 'map-pin', 'Status and feedback': 'info' };
  const componentPage = (c, group) => {
    const classes = [...new Set(c.examples.flatMap((e) => [...e.html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/))))].filter((x) => x.startsWith('naya-') && x !== 'naya-icon');
    const used = new Set(cssRules.filter(([s]) => classes.some((k) => new RegExp(`\\.${k}(?![\\w-])`).test(s))).flatMap(([, b]) => [...b.matchAll(/var\((--naya-[\w-]+)/g)].map((m) => m[1])));
    page(group, c.name, c.slug, glyphs[c.category] ?? 'plus', '', `${md(c.text)}
      ${c.examples.map((e) => `<section class="example">${e.title ? `<h2>${esc(e.title)}</h2>` : ''}${e.text ? md(e.text) : ''}<div class="example__body${c.admin ? ' example__body--wide' : ''}"><div class="stage${c.admin ? ' stage--wide' : ''}">${preview(e.html)}</div>${code(e.html, 'html')}</div></section>`).join('')}
      <h2>Tokens it uses</h2><div class="used">${[...used].sort().map((v) => `<button class="copy" data-copy="var(${v})">${v.startsWith('--naya-color') ? `<i style="background:var(${v})"></i>` : ''}<code>${v}</code></button>`).join('')}</div>`,
    `${c.category} ${classes.join(' ')} ${c.examples.map((e) => e.title).join(' ')}`);
  };
  for (const c of shared) componentPage(c, 'Shared components');

  const guide = (text) => {
    const body = text.replace(/^# .+\n+/, '');
    const [lead] = body.split('\n', 1);
    return [lead.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), md(body.slice(lead.length))];
  };

  // Worker App
  page('Worker App', 'Mobile guidelines', 'worker-guidelines', 'info', ...guide(docs.mobile), 'phone layout worker app rules');
  for (const c of workerOnly) componentPage(c, 'Worker App');
  const phone = (html) => `<div class="phone"><div class="phone__screen">${live(html)}</div></div>`;
  page('Worker App', 'Phone layouts', 'patterns', 'briefcase', 'How the components fit together on a phone, without any country’s content.', `
    <p>${patterns.map((p) => `<a class="naya-chip jump" href="#patterns" data-jump="pattern-${p.slug}">${esc(p.name)}</a>`).join(' ')}</p>
    ${patterns.map((p) => `<section class="pattern" id="pattern-${p.slug}">${phone(p.examples[0].html)}<div><h2 tabindex="-1">${esc(p.name)}</h2>${md(p.text)}${code(p.examples[0].html, 'html')}</div></section>`).join('')}`, 'template screen form detail settings');

  page('Worker App', 'Do’s and Don’ts', 'dos-and-donts', 'check', 'Each design principle on a phone, done well and done badly with the same content.', examples(principles, '', false), doKeywords);

  const captions = Object.fromEntries([...docs.skill.matchAll(/^\s+- (`[^:]+`): (.+)$/gm)].flatMap((m) => [...m[1].matchAll(/`([^`]+)`/g)].map((f) => [f[1], m[2]])));
  const shots = screens.map((file) => {
    const admin = file.includes('-admin-');
    const [country, ...rest] = file.replace('.png', '').replace('-admin-', '-').split('-');
    const name = rest.join(' ');
    return { file, admin, country: country.toUpperCase(), name: name[0].toUpperCase() + name.slice(1), caption: (captions[file] ?? '').replace(/^./, (c) => c.toUpperCase()) };
  });
  const workerShots = shots.filter((s) => !s.admin);
  const adminShots = shots.filter((s) => s.admin);
  const gallery = (list) => list.map((s) => `<button class="shot" data-country="${s.country}" data-src="screens/${s.file}" data-title="${s.country}, ${esc(s.name)}"><span class="shot__image"><img src="screens/${s.file}" alt="${s.country} ${esc(s.name)} screen" loading="lazy"></span><b>${esc(s.name)}</b><span class="naya-pill naya-pill--info">${s.country}</span><small>${esc(s.caption)}</small></button>`).join('');
  const shotWords = (list) => `${list.map((s) => `${s.country} ${s.name}`).join(' ')} indonesia philippines`;
  const countries = [...new Set(workerShots.map((s) => s.country))];
  page('Worker App', 'App screens', 'screens', 'camera', 'Screens from the IND and PH Worker App prototypes, shown with the current design system font and colours. They show the style, not what the other country has to build.', `
    <div class="naya-tabs naya-tabs--inline" id="screen-filter" role="group" aria-label="Country">${['All', ...countries].map((c, i) => `<button class="naya-tabs__item" aria-pressed="${!i}" data-country="${c}">${c}</button>`).join('')}</div>
    <div class="shots">${gallery(workerShots)}</div>`, shotWords(workerShots));

  // Admin Portal
  page('Admin Portal', 'Desktop guidelines', 'admin-guidelines', 'info', ...guide(docs.desktop), 'desktop layout admin portal rules back office');
  page('Admin Portal', 'All admin components', 'admin-components', 'plus', `${adminComponents.length} components that only the Admin Portal needs. It uses the shared components for everything else.`, tiles(adminComponents), 'gallery table sidebar dashboard');
  for (const c of adminComponents) componentPage(c, 'Admin Portal');
  page('Admin Portal', 'Page layouts', 'admin-patterns', 'briefcase', 'Whole desktop pages, without any country’s content. They answer to the space they get, so on a narrow window you see their narrow layout.', `
    <p>${adminPatterns.map((p) => `<a class="naya-chip jump" href="#admin-patterns" data-jump="admin-pattern-${p.slug}">${esc(p.name)}</a>`).join(' ')}</p>
    ${adminPatterns.map((p) => `<section class="principle" id="admin-pattern-${p.slug}"><h2 tabindex="-1">${esc(p.name)}</h2>${md(p.text)}<div class="desk">${live(p.examples[0].html)}</div>${code(p.examples[0].html, 'html')}</section>`).join('')}`, 'template page dashboard queue list report form');
  page('Admin Portal', 'Do’s and Don’ts', 'admin-dos-and-donts', 'check', 'What each design principle means on a desktop page, done well and done badly with the same content.', examples(parseExamples(docs.adminPrinciples), 'admin-', true), doKeywords);
  page('Admin Portal', 'Portal screens', 'admin-screens', 'camera', 'Screens from the PH Admin Portal prototype, shown with the design system’s font, colours and shapes. The prototype itself is unchanged. They show the style, not what another country has to build.', `<div class="shots shots--wide">${gallery(adminShots)}</div>`, shotWords(adminShots));

  // Guides, straight from docs/
  page('Guides', 'Quick start', 'quick-start', 'graduation-cap', ...guide(docs.quickStart), 'install claude pro team code codex chatgpt plugin marketplace skill update sync');
  page('Guides', 'Developer guide', 'developer-guide', 'file-text', ...guide(docs.developer), 'npm react tailwind shadcn html css terminal command install use in code');
  page('Guides', 'Maintenance guide', 'maintenance-guide', 'refresh-cw', ...guide(docs.maintenance), 'contribute change version admin team organisation hosting cloudflare private public');
  page('Releases', 'Version and changelog', 'changelog', 'clock', '', `
    <section class="naya-summary version"><div class="naya-summary__top"><div class="naya-overline">Current version</div><div class="naya-amount">${version}</div>${commit ? `<p class="naya-summary__note">Built from change ${esc(commit.hash)} of ${esc(commit.date)}</p>` : ''}</div></section>
    ${md(docs.changelog.replace(/^# .+$/m, ''))}<p><a class="naya-btn naya-btn--secondary" href="${REPO}">Open the repository</a></p>`, 'release history');

  // Overview is written last because it counts the rest, and shown first.
  const main = patterns[0].examples[0].html;
  pages.unshift({ group: '', name: 'Overview', id: 'overview', iconName: 'house', keywords: 'home start', body: `
    <div class="intro"><div class="intro__text"><h1 tabindex="-1">NAYA Design System</h1><p>One look for the NAYA Worker App and Admin Portal, in every country. See every colour, component and screen, try them live, and copy what you need.</p>
      <div class="intro__actions"><a class="naya-btn naya-btn--lg naya-btn--secondary" href="#quick-start">Install the Design Skill</a><a class="intro__link" href="#components">See the components</a></div></div>
      <div class="intro__phone">${phone(main)}</div></div>
    <div class="body"><div class="products">${[
      ['Worker App', 'For workers, on a phone.', live(patterns[1].examples[0].html), 'products__phone', [['worker-guidelines', 'Mobile guidelines'], ['patterns', 'Phone layouts'], ['screens', 'App screens']]],
      ['Admin Portal', 'For staff, on a desktop.', '<img src="screens/ph-admin-overview.png" alt="">', 'products__desk', [['admin-guidelines', 'Desktop guidelines'], ['admin-components', 'Admin components'], ['admin-patterns', 'Page layouts'], ['admin-screens', 'Portal screens']]],
    ].map(([t, d, html, cls, links]) => `<section class="naya-card product"><div class="product__view ${cls}" inert aria-hidden="true"><div>${html}</div></div><h2 class="naya-title">${t}</h2><p class="naya-muted">${d}</p><p>${links.map(([h, l]) => `<a class="naya-link" href="#${h}">${l}</a>`).join('')}</p></section>`).join('')}</div>
    <div class="facts">${[[shared.length, 'shared components', 'components'], [workerOnly.length, 'only for the Worker App', 'worker-guidelines'], [adminComponents.length, 'only for the Admin Portal', 'admin-components'], [Object.keys(tokens.color).length, 'colours', 'colours'], [icons.length, 'icons', 'icons']].map(([n, t, h]) => `<a href="#${h}"><b>${n}</b>${t}</a>`).join('')}</div>
    <h2>Where to start</h2><div class="grid starts">${[
      ['graduation-cap', 'Design with Claude or Codex', 'Install the skill once and ask for a NAYA screen.', 'quick-start'],
      ['shield-check', 'Know what good looks like', 'Design principles, with good and bad examples.', 'design-principles'],
      ['briefcase', 'Start from a whole page', 'Admin dashboards, queues, lists and forms.', 'admin-patterns'],
      ['file-text', 'Build with it', 'Add the tokens and components to an app.', 'developer-guide'],
    ].map(([g, t, d, h]) => `<a class="naya-card naya-card--roomy start" href="#${h}"><span class="naya-tile">${icon(g)}</span><b class="naya-card__title">${t}</b><p class="naya-card__text">${d}</p></a>`).join('')}</div>
    <h2>New in ${version}</h2>${md(section(docs.changelog, version))}<p><a class="naya-link" href="#changelog">See all changes</a></p></div>` });

  const ids = pages.map((p) => p.id);
  const twice = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (twice.length) throw new Error(`Two showcase pages have the same address: ${twice.join(', ')}`);

  const groups = ['', 'Guides', 'Design quality', 'Foundations', 'Shared components', 'Worker App', 'Admin Portal', 'Releases'];
  const stray = pages.filter((p) => !groups.includes(p.group));
  if (stray.length) throw new Error(`These showcase pages are in no menu group: ${stray.map((p) => p.name).join(', ')}`);
  const nav = groups.map((g) => `<div class="menu__group">${g ? `<h2>${esc(g)}</h2>` : ''}${pages.filter((p) => p.group === g)
    .map((p) => `<a href="#${p.id}" data-find="${esc(`${p.name} ${g} ${p.keywords}`.toLowerCase())}">${esc(p.name)}</a>`).join('')}</div>`).join('');
  const views = pages.map((p) => `<article class="view${p.id === 'overview' ? ' view--overview' : ''}" data-view="${p.id}" data-title="${esc(p.name)}"${p.id === 'overview' ? '' : ' hidden'}>${p.id === 'overview' ? p.body : `<header class="head"><h1 tabindex="-1">${esc(p.name)}</h1>${p.lead ? `<p>${esc(p.lead)}</p>` : ''}</header><div class="body">${p.body}</div>`}</article>`).join('\n');
  const data = JSON.stringify({ icons, buttonStyles, pills: modifiers('naya-pill'), notices: modifiers('naya-notice') }).replace(/</g, '\\u003c');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>NAYA Design System</title>
<meta name="claude:search" content="Live showcase of the NAYA Design System. Read the design principles with do's and don'ts, browse colours, gradients, type, spacing and icons, try each UI component and its states, copy code, and see the Worker App's phone layouts and the Admin Portal's sidebar, data tables, filters, dashboards, forms and page layouts. Style guide, component library and pattern library with a sidebar, in blue and white.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<!-- Generated by scripts/build.mjs. Do not edit. -->
<link rel="icon" href="naya-logo.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="naya.css">
<link rel="stylesheet" href="showcase.css">
<noscript><style>.view[hidden]{display:block!important}</style></noscript>
</head>
<body class="naya">
${sprite.replace(/^<!--.*-->\n/, '').replace('<svg ', '<svg style="display:none" ')}
<a class="skip" href="#overview" data-skip>Skip to content</a>
<div class="bar naya-topbar"><button class="naya-iconbtn" id="menu-open" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><svg class="naya-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><b class="naya-topbar__title" id="bar-title">Overview</b></div>
<aside class="menu" id="menu"><div class="menu__top"><a class="menu__brand" href="#overview"><img src="naya-logo.png" alt="NAYA" width="1000" height="502"><span>Design System</span></a><a class="naya-pill" href="#changelog">${version}</a></div>
<label class="naya-search"><span class="hidden">Search</span>${icon('search')}<input class="naya-input naya-input--compact" id="menu-search" type="search" placeholder="Search"></label>
<nav aria-label="Design system">${nav}</nav><p class="menu__none" id="menu-none" hidden>Nothing found.</p></aside>
<div class="shade" id="shade" hidden></div>
<main id="content">
${views}
</main>
<dialog class="viewer" id="viewer" aria-labelledby="viewer-title"><div class="viewer__bar"><button class="naya-iconbtn" id="viewer-prev" aria-label="Previous screen">${icon('chevron-left')}</button><b id="viewer-title"></b><button class="naya-iconbtn" id="viewer-next" aria-label="Next screen">${icon('chevron-right')}</button><button class="naya-iconbtn" id="viewer-close" aria-label="Close">${icon('x')}</button></div><div class="viewer__image" tabindex="0"><img id="viewer-image" alt=""></div></dialog>
<div class="toast" id="toast" role="status"></div>
<script type="application/json" id="data">${data}</script>
<script src="showcase.js"></script>
</body>
</html>
`;
  return { 'index.html': html, 'naya.css': nayaCss, 'showcase.css': `${siteCss}\n/* Hover and focus, held still for the States page. Made from components/*.css. */\n${stateCss(componentsCss)}\n`, 'showcase.js': siteJs };
}
