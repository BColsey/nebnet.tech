/* Renders the project grid from assets/data.js, adds tag filters and the footer year. */
(() => {
  document.documentElement.classList.add('js'); // lets CSS hold reveal animations until JS is running

  const projects = window.NEBNET_PROJECTS || [];
  const grid = document.getElementById('project-grid');
  const filters = document.querySelector('.filters');
  const empty = document.getElementById('project-empty');
  const STATUS = { live: 'Live', building: 'In progress', experiment: 'Experiment', archived: 'Archived' };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (t) => String(t).toLowerCase().trim().replace(/\s+/g, '-');

  // Cards
  const card = (p) => {
    const look = { bd: { mark: 'bd', seed: 11, tile: '#171C26' }, keyhole: { mark: 'keyhole', seed: 13, tile: '#0F4C5C' }, folding: { mark: 'folding', seed: 15, tile: '#1C1440' } }[p.mark] || { mark: 'nebnet', seed: 7 };
    const visual = p.image
      ? `<img class="emblem" src="${esc(p.image)}" alt="" width="56" height="56" loading="lazy">`
      : `<canvas class="mark" data-mark="${look.mark}" data-n="900" data-span="68" data-seed="${look.seed}" aria-hidden="true"></canvas>`;
    const tile = look.tile ? ` style="background:${look.tile}"` : '';
    const links = [{ label: `Explore ${p.name}`, url: p.page }, ...(p.links || [])].filter((l) => l.url).map((l) =>
      `<a href="${esc(l.url)}"${/^https?:/i.test(l.url) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`).join('');
    const preview = !links && !p.description && !p.tags && !p.year && !p.credit && p.status === 'building';
    return `<li class="card reveal${preview ? ' preview' : ''}${p.credit ? ' related' : ''}" data-tags="${(p.tags || []).map(norm).map(esc).join(' ')}">
      <div class="card-top">
        ${p.credit ? `<span class="credit">Related · ${esc(p.credit)}</span>` : `<div class="emblem-tile"${tile}>${visual}</div>`}
        <div class="card-meta">${p.year ? `<span class="year">${esc(p.year)}</span>` : ''}${p.status ? `<span class="status status-${esc(p.status)}">${STATUS[p.status] || esc(p.status)}</span>` : ''}</div>
      </div>
      <h3 class="card-title">${p.page ? `<a href="${esc(p.page)}">${esc(p.name)}</a>` : esc(p.name)}</h3>
      <p class="card-tagline">${esc(p.tagline)}</p>
      ${p.description ? `<p class="card-desc">${esc(p.description)}</p>` : ''}
      ${(p.tags || []).length ? `<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${links ? `<div class="links">${links}</div>` : ''}
    </li>`;
  };
  if (window.NEBNET_PROJECTS) grid.innerHTML = projects.map(card).join('');

  // Filters: "All" plus one button per tag in use (every tag matches at least one card)
  const tags = [...new Set(projects.flatMap((p) => p.tags || []))].sort();
  if (!projects.length) {
    filters.hidden = true;
    empty.hidden = !!grid.children.length;
  } else {
    filters.hidden = !tags.length; // teasers carry no tags; an "All"-only bar is noise
    filters.innerHTML = ['', ...tags].map((t) => `<button type="button" data-tag="${esc(t)}" aria-pressed="${!t}">${t ? esc(t) : 'All'}</button>`).join('');
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const tag = b.dataset.tag;
      filters.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.tag === tag)));
      grid.querySelectorAll('.card').forEach((li) => {
        li.hidden = !!tag && !li.dataset.tags.split(' ').includes(norm(tag));
      });
    });
  }

  // The log — links, notes and photos from assets/feed.js, newest first, 10 at a time
  const feed = (window.NEBNET_FEED || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const logSection = document.getElementById('log'), logList = document.getElementById('log-list'), logMore = document.getElementById('log-more');
  const fmt = (d) => { const t = new Date(d + 'T00:00:00'); return isNaN(t) ? d : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
  const ext = (url) => /^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : '';
  const item = (e) => {
    const date = `<time datetime="${esc(e.date || '')}">${esc(fmt(e.date || ''))}</time>`;
    if (e.image) {
      const img = `<img src="${esc(e.image)}" alt="${esc(e.alt || '')}" loading="lazy">`;
      return `<li class="log-item log-item--photo">${date}<figure>${e.url ? `<a href="${esc(e.url)}"${ext(e.url)}>${img}</a>` : img}${e.text ? `<figcaption>${esc(e.text)}</figcaption>` : ''}</figure></li>`;
    }
    if (e.url) return `<li class="log-item log-item--link">${date}<div><a class="log-title" href="${esc(e.url)}"${ext(e.url)}>${esc(e.title || e.url)}</a>${e.source ? `<span class="log-source">${esc(e.source)}</span>` : ''}${e.note ? `<p class="log-note">${esc(e.note)}</p>` : ''}</div></li>`;
    return `<li class="log-item log-item--text">${date}<p class="log-text">${esc(e.text || '')}</p></li>`;
  };
  if (feed.length) {
    logSection.hidden = false;
    document.querySelector('nav a[href="#log"]').hidden = false;
    logList.innerHTML = feed.slice(0, 10).map(item).join('');
    if (feed.length > 10) {
      logMore.textContent = `Show ${feed.length - 10} more`;
      logMore.hidden = false;
      logMore.addEventListener('click', () => {
        logList.insertAdjacentHTML('beforeend', feed.slice(10).map(item).join(''));
        logMore.hidden = true;
        const first = logList.children[10];
        first.tabIndex = -1;
        first.focus();
      }, { once: true });
    }
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  // Reveal on scroll (CSS respects prefers-reduced-motion)
  const targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('in'));
  }
})();
