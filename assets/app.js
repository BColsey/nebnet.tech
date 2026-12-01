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
  grid.innerHTML = projects.map((p, i) => {
    const look = { bd: { mark: 'bd', tile: '#171C26' }, keyhole: { mark: 'nebnet', mode: 'keyhole', tile: '#0F4C5C' } }[p.mark] || { mark: 'nebnet' };
    const visual = p.image
      ? `<img class="emblem" src="${esc(p.image)}" alt="" width="56" height="56" loading="lazy">`
      : `<canvas class="mark" data-mark="${look.mark}"${look.mode ? ` data-mode="${look.mode}"` : ''} data-n="600" data-span="60" data-seed="${(look.mark === 'bd' ? 11 : 7) + i}" aria-hidden="true"></canvas>`;
    const tile = look.tile ? ` style="background:${look.tile}"` : '';
    const links = [{ label: 'Read more', url: p.page }, ...(p.links || [])].filter((l) => l.url).map((l) =>
      `<a href="${esc(l.url)}"${/^https?:/i.test(l.url) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`).join('');
    return `<li class="card reveal" data-tags="${(p.tags || []).map(norm).map(esc).join(' ')}">
      <div class="card-top">
        <div class="emblem-tile"${tile}>${visual}</div>
        <div class="card-meta">${p.year ? `<span class="year">${esc(p.year)}</span>` : ''}${p.status ? `<span class="status status-${esc(p.status)}">${STATUS[p.status] || esc(p.status)}</span>` : ''}</div>
      </div>
      <h3 class="card-title">${p.page ? `<a href="${esc(p.page)}">${esc(p.name)}</a>` : esc(p.name)}</h3>
      <p class="card-tagline">${esc(p.tagline)}</p>
      ${p.description ? `<p class="card-desc">${esc(p.description)}</p>` : ''}
      ${(p.tags || []).length ? `<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${links ? `<div class="links">${links}</div>` : ''}
    </li>`;
  }).join('');

  // Filters: "All" plus one button per tag in use (every tag matches at least one card)
  const tags = [...new Set(projects.flatMap((p) => p.tags || []))].sort();
  if (!projects.length) {
    filters.hidden = true;
    empty.textContent = 'No projects yet — add them in assets/data.js.';
    empty.hidden = false;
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
