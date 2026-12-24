{
  const $ = (id) => document.getElementById(id);
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const data = JSON.parse($('data').textContent);
  const views = all('.view');
  const links = all('.menu nav a');
  const narrow = matchMedia('(max-width:900px)');

  // Menu on phones
  const menu = (open) => {
    $('menu').classList.toggle('open', open);
    $('shade').hidden = !open;
    $('menu-open').setAttribute('aria-expanded', open);
    if (open) $('menu-search').focus();
  };
  $('menu-open').addEventListener('click', () => menu(true));
  $('shade').addEventListener('click', () => menu(false));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('menu').classList.contains('open')) { menu(false); $('menu-open').focus(); }
  });

  // Pages: the part of the address after # names the page
  const show = (moveFocus) => {
    const view = views.find((v) => v.dataset.view === location.hash.slice(1)) ?? views[0];
    for (const v of views) v.hidden = v !== view;
    for (const a of links) {
      if (a.hash.slice(1) === view.dataset.view) { a.setAttribute('aria-current', 'page'); a.scrollIntoView({ block: 'nearest' }); }
      else a.removeAttribute('aria-current');
    }
    $('bar-title').textContent = view.dataset.title;
    if (narrow.matches) menu(false);
    scrollTo(0, 0);
    if (moveFocus) view.querySelector('h1').focus({ preventScroll: true });
  };
  addEventListener('hashchange', () => show(true));
  show(false);

  // Search: every word must match the page's name, group or keywords
  $('menu-search').addEventListener('input', (e) => {
    const words = e.target.value.toLowerCase().split(/\s+/).filter(Boolean);
    let found = 0;
    for (const a of links) found += !(a.hidden = !words.every((w) => a.dataset.find.includes(w)));
    for (const a of links) a.style.display = a.hidden ? 'none' : '';
    for (const g of all('.menu__group')) g.hidden = all('a', g).every((a) => a.hidden);
    $('menu-none').hidden = found > 0;
  });
  $('menu-search').addEventListener('keydown', (e) => {
    const first = links.find((a) => !a.hidden);
    if (e.key === 'Enter' && first) location.hash = first.hash;
  });
  $('icon-search').addEventListener('input', (e) => {
    const word = e.target.value.trim().toLowerCase();
    const buttons = all('button', $('icon-grid'));
    for (const b of buttons) b.hidden = !b.dataset.name.includes(word);
    $('icon-none').hidden = buttons.some((b) => !b.hidden);
  });

  // Copy
  let timer;
  const toast = (text) => {
    $('toast').textContent = text;
    $('toast').classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => $('toast').classList.remove('on'), 1800);
  };
  const copy = async (button) => {
    const block = button.closest('.code')?.querySelector('code');
    try {
      await navigator.clipboard.writeText(button.dataset.copy || block.textContent);
      toast('Copied');
    } catch {
      if (block) getSelection().selectAllChildren(block);
      toast(block ? 'Selected. Press Ctrl or Cmd and C' : 'Your browser blocked copying');
    }
  };

  // Sample behaviour, so the examples respond the way they would in an app
  const choose = (item, siblings, attribute, on, off) => {
    for (const s of siblings) off === null ? s.removeAttribute(attribute) : s.setAttribute(attribute, off);
    item.setAttribute(attribute, on);
  };
  document.addEventListener('click', (e) => {
    const target = e.target.closest('a,button');
    if (!target) return;
    if (target.matches('[data-copy]')) return void copy(target);
    if (target.matches('[data-skip]')) { e.preventDefault(); return views.find((v) => !v.hidden).querySelector('h1').focus(); }
    if (target.matches('[data-jump]')) {
      e.preventDefault();
      if (target.hash !== location.hash) { history.pushState(null, '', target.hash); show(false); }
      $(target.dataset.jump).scrollIntoView();
      return $(target.dataset.jump).querySelector('h2').focus({ preventScroll: true });
    }
    if (target.matches('[data-open-dialog]')) {
      const dialog = target.parentElement.querySelector('dialog').cloneNode(true);
      dialog.removeAttribute('open');
      document.body.append(dialog);
      dialog.addEventListener('click', (ev) => { if (ev.target === dialog || ev.target.closest('button')) dialog.close(); });
      dialog.addEventListener('close', () => dialog.remove());
      return dialog.showModal();
    }
    if (target.getAttribute('href') === '#') e.preventDefault();
    if (!target.closest('.stage,.phone,.desk,.state,#play-pick,#screen-filter')) return;
    const place = ['.naya-nav__item', '.naya-sidebar__item', '.naya-pagination .naya-btn[aria-label]'].find((x) => target.matches(x));
    if (place) choose(target, all(place, target.parentElement), 'aria-current', 'page', null);
    else if (target.matches('.naya-tabs__item,.naya-chip')) {
      const attribute = target.hasAttribute('aria-selected') ? 'aria-selected' : 'aria-pressed';
      choose(target, [...target.parentElement.children], attribute, 'true', 'false');
    }
  });
  document.addEventListener('change', (e) => {
    const box = e.target.closest('.naya-upload');
    if (box && e.target.files.length) {
      box.dataset.state = 'done';
      box.querySelector('b').textContent = e.target.files[0].name;
    }
  });
  document.addEventListener('submit', (e) => e.preventDefault());

  // App screens
  let shots = [];
  let current = 0;
  const open = (i) => {
    const visible = shots.filter((s) => !s.hidden);
    current = (i + visible.length) % visible.length;
    const { src, title } = visible[current].dataset;
    $('viewer-image').src = src;
    $('viewer-image').alt = $('viewer-title').textContent = title;
    $('viewer').classList.toggle('viewer--wide', Boolean(visible[current].closest('.shots--wide')));
    $('viewer-image').parentElement.scrollTop = 0;
    if (!$('viewer').open) $('viewer').showModal();
  };
  // The viewer goes through the screens of the page it was opened from.
  for (const s of all('.shot')) s.addEventListener('click', () => { shots = all('.shot', s.parentElement); open(shots.filter((x) => !x.hidden).indexOf(s)); });
  $('viewer-prev').addEventListener('click', () => open(current - 1));
  $('viewer-next').addEventListener('click', () => open(current + 1));
  $('viewer-close').addEventListener('click', () => $('viewer').close());
  $('viewer').addEventListener('click', (e) => { if (e.target === $('viewer')) $('viewer').close(); });
  $('viewer').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') open(current - 1);
    if (e.key === 'ArrowRight') open(current + 1);
  });
  for (const b of all('#screen-filter button')) {
    b.addEventListener('click', () => { for (const s of all('.shot', b.closest('.view'))) s.hidden = b.dataset.country !== 'All' && s.dataset.country !== b.dataset.country; });
  }

  // Playground. Each entry has settings, as [name, label, start value, options], and the code they make.
  const icon = (name, extra = '') => `<svg class="naya-icon${extra}" aria-hidden="true"><use href="icons.svg#${name}"/></svg>`;
  const styles = (first, names) => [['', first], ...names.map((n) => [n, n[0].toUpperCase() + n.slice(1)])];
  const cls = (base, ...mods) => [base, ...mods.filter(Boolean).map((m) => `${base}--${m}`)].join(' ');
  const playground = {
    Button: {
      settings: [['text', 'Text', 'Continue'], ['style', 'Style', '', styles('Primary', data.buttonStyles)], ['size', 'Size', 'lg', [['lg', 'Large'], ['', 'Medium'], ['sm', 'Small']]],
        ['icon', 'Icon', '', [['', 'None'], ...data.icons.map((i) => [i, i])]], ['state', 'State', '', [['', 'Default'], ['disabled', 'Disabled'], ['loading', 'Loading']]], ['block', 'Full width', true]],
      code: (v) => `<button class="${cls('naya-btn', v.size, v.style, v.block && 'block')}"${v.state === 'disabled' ? ' disabled' : v.state === 'loading' ? ' aria-busy="true"' : ''}>${v.state === 'loading' ? `${icon('loader-circle', ' naya-spinner')} ` : v.icon ? `${icon(v.icon)} ` : ''}${esc(v.text)}</button>`,
    },
    'Text field': {
      settings: [['label', 'Label', 'Full name'], ['value', 'Value', ''], ['placeholder', 'Placeholder', 'As on your ID'], ['message', 'Message', 'We use this for your contract.'], ['state', 'State', '', [['', 'Default'], ['readonly', 'Locked'], ['error', 'Error']]], ['caps', 'Capital label', false], ['compact', 'Compact', false]],
      code: (v) => `<label class="${cls('naya-field', v.caps && 'caps')}">\n  <span class="naya-field__label">${esc(v.label)}</span>\n  <input class="${cls('naya-input', v.compact && 'compact')}"${v.value ? ` value="${esc(v.value)}"` : ''} placeholder="${esc(v.placeholder)}"${v.state === 'readonly' ? ' readonly' : v.state === 'error' ? ' aria-invalid="true"' : ''}>${v.message ? `\n  <span class="naya-field__${v.state === 'error' ? 'error' : 'hint'}">${esc(v.message)}</span>` : ''}\n</label>`,
    },
    'Summary card': {
      settings: [['label', 'Label', 'Label'], ['amount', 'Number', '1,234.00'], ['note', 'Note', 'Short note about the number'], ['details', 'Details', true], ['action', 'Action', 'See details']],
      code: (v) => `<section class="naya-summary">\n  <div class="naya-summary__top">\n    <div class="naya-overline">${esc(v.label)}</div>\n    <div class="naya-amount">${esc(v.amount)}</div>${v.note ? `\n    <p class="naya-summary__note">${esc(v.note)}</p>` : ''}\n  </div>${v.details ? '\n  <div class="naya-summary__details">\n    <div>Detail one<b>Value</b></div>\n    <div>Detail two<b>Value</b></div>\n  </div>' : ''}${v.action ? `\n  <button class="naya-summary__action">${esc(v.action)}</button>` : ''}\n</section>`,
    },
    Pill: {
      settings: [['text', 'Text', 'In progress'], ['style', 'Style', 'info', styles('Neutral', data.pills)], ['icon', 'Icon', '', [['', 'None'], ...data.icons.map((i) => [i, i])]]],
      code: (v) => `<span class="${cls('naya-pill', v.style)}">${v.icon ? `<svg class="naya-icon" style="width:12px;height:12px" aria-hidden="true"><use href="icons.svg#${v.icon}"/></svg> ` : ''}${esc(v.text)}</span>`,
    },
    Notice: {
      settings: [['text', 'Text', 'One short message about this screen.'], ['style', 'Style', '', styles('Information', data.notices)]],
      code: (v) => `<div class="${cls('naya-notice', v.style)}">${esc(v.text)}</div>`,
    },
    Progress: {
      settings: [['style', 'Style', 'bar', [['bar', 'Bar'], ['ring', 'Ring'], ['steps', 'Form steps']]], ['value', 'Value', 60, 'range']],
      code: (v) => (v.style === 'ring' ? `<div class="naya-ring" style="--value:${v.value}" role="img" aria-label="${v.value}%"><div class="naya-ring__inner"><b>${v.value}</b>of 100</div></div>`
        : v.style === 'steps' ? `<div class="naya-stepbar" role="img" aria-label="Step ${Math.round(v.value / 20)} of 5">${[1, 2, 3, 4, 5].map((n) => (n <= Math.round(v.value / 20) ? '<i data-state="done"></i>' : '<i></i>')).join('')}</div>`
          : `<div class="naya-progress" style="--value:${v.value}" role="progressbar" aria-label="Progress" aria-valuenow="${v.value}" aria-valuemin="0" aria-valuemax="100"></div>`),
    },
  };
  let picked = 'Button';
  const values = Object.fromEntries(Object.entries(playground).map(([name, p]) => [name, Object.fromEntries(p.settings.map(([k, , start]) => [k, start]))]));
  const render = () => {
    const html = playground[picked].code(values[picked]);
    $('play-stage').innerHTML = html.replaceAll('icons.svg#', '#');
    $('play-code').querySelector('code').textContent = html;
  };
  const controls = () => {
    $('play-pick').innerHTML = Object.keys(playground).map((n) => `<button class="naya-chip" aria-pressed="${n === picked}">${n}</button>`).join('');
    $('play-controls').innerHTML = playground[picked].settings.map(([key, label, , options]) => {
      const now = values[picked][key];
      const id = `play-${key}`;
      if (typeof now === 'boolean') return `<label class="naya-check"><input type="checkbox" id="${id}" name="${key}"${now ? ' checked' : ''}><span>${label}</span></label>`;
      const input = options === 'range' ? `<input class="naya-slider" type="range" id="${id}" name="${key}" min="0" max="100" value="${now}">`
        : options ? `<select class="naya-input naya-input--compact" id="${id}" name="${key}">${options.map(([v, t]) => `<option value="${v}"${v === now ? ' selected' : ''}>${t}</option>`).join('')}</select>`
          : `<input class="naya-input naya-input--compact" id="${id}" name="${key}" value="${esc(now)}">`;
      return `<label class="naya-field"><span class="naya-field__label">${label}</span>${input}</label>`;
    }).join('');
    render();
  };
  $('play-pick').addEventListener('click', (e) => {
    const chip = e.target.closest('button');
    if (chip) { picked = chip.textContent; controls(); all('button', $('play-pick')).find((b) => b.textContent === picked).focus(); }
  });
  $('play-controls').addEventListener('input', (e) => {
    values[picked][e.target.name] = e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? Number(e.target.value) : e.target.value;
    render();
  });

  // On claude.ai a new version reloads the page. Keep what someone was trying in the playground.
  const hot = self.claude?.hot;
  hot?.snapshot(() => ({ picked, values }));
  const start = (saved = {}) => {
    if (saved.picked in playground) picked = saved.picked;
    for (const name in values) for (const key in values[name]) values[name][key] = saved.values?.[name]?.[key] ?? values[name][key];
    controls();
  };
  if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
}
