// A small Markdown renderer for the documents in this repository, so the build needs no packages.
export const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Colours tags and strings in HTML examples. Other languages are only escaped.
export function code(text, lang = '') {
  let body = escapeHtml(text.trimEnd());
  if (lang === 'html') {
    body = body.replace(/(&lt;\/?)([\w-]+)/g, '$1<b>$2</b>').replace(/=&quot;(.*?)&quot;/g, '=<i>&quot;$1&quot;</i>');
  }
  return `<div class="code"><button class="naya-btn naya-btn--sm naya-btn--secondary code__copy" data-copy>Copy</button><pre tabindex="0"><code>${body}</code></pre></div>`;
}

export function markdown(text, link = (href) => href) {
  const inline = (s) => {
    const codes = [];
    return escapeHtml(s)
      .replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => `<a href="${link(href)}">${t}</a>`)
      .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
  };
  const lines = text.split('\n');
  const isItem = (l) => /^\s*([-*]|\d+\.) /.test(l ?? '');
  const indent = (l) => l.match(/^\s*/)[0].length;
  let i = 0;
  const list = (depth) => {
    const tag = /^\s*\d/.test(lines[i]) ? 'ol' : 'ul';
    // A list goes on counting after a code block.
    const first = Number(lines[i].match(/^\s*(\d+)/)?.[1] ?? 1);
    let out = first > 1 ? `<ol start="${first}">` : `<${tag}>`;
    while (isItem(lines[i]) && indent(lines[i]) >= depth) {
      out += `<li>${inline(lines[i++].replace(/^\s*([-*]|\d+\.) /, ''))}`;
      if (isItem(lines[i]) && indent(lines[i]) > depth) out += list(indent(lines[i]));
      out += '</li>';
    }
    return `${out}</${tag}>`;
  };
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));
  const out = [];
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      const body = [];
      while (++i < lines.length && !lines[i].startsWith('```')) body.push(lines[i]);
      i++;
      out.push(code(body.join('\n'), l.slice(3).trim()));
    } else if (/^#{1,6} /.test(l)) {
      const level = l.match(/^#+/)[0].length;
      out.push(`<h${level}>${inline(l.slice(level + 1))}</h${level}>`);
      i++;
    } else if (l.startsWith('|')) {
      const head = cells(l);
      i += 2;
      const rows = [];
      while (lines[i]?.startsWith('|')) rows.push(cells(lines[i++]));
      out.push(`<div class="table naya-card" tabindex="0"><table><thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (l.startsWith('> ')) {
      const body = [];
      while (lines[i]?.startsWith('>')) body.push(lines[i++].replace(/^> ?/, ''));
      out.push(`<blockquote class="naya-card"><p>${inline(body.join(' '))}</p><button class="naya-btn naya-btn--sm naya-btn--soft" data-copy="${escapeHtml(body.join(' '))}">Copy</button></blockquote>`);
    } else if (isItem(l)) {
      out.push(list(indent(l)));
    } else {
      const body = [];
      while (lines[i]?.trim() && !/^(#|```|\||> )/.test(lines[i]) && !isItem(lines[i])) body.push(lines[i++]);
      out.push(`<p>${inline(body.join(' '))}</p>`);
    }
  }
  return out.join('\n');
}

// The text under one heading, without the heading itself.
export function section(text, heading) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.replace(/^#+ /, '') === heading && l.startsWith('#'));
  if (start < 0) throw new Error(`Heading not found: ${heading}`);
  const level = lines[start].match(/^#+/)[0].length;
  let fence = false;
  let end = start + 1;
  for (; end < lines.length; end++) {
    if (lines[end].startsWith('```')) fence = !fence;
    const m = !fence && lines[end].match(/^(#+) /);
    if (m && m[1].length <= level) break;
  }
  return lines.slice(start + 1, end).join('\n');
}
