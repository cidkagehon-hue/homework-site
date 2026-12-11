// live-api.js: a small "send a real request" console for my server homework pages.
// Usage in a page:
//   <div class="live" data-server="courses"
//        data-requests='[{"label":"All courses","method":"GET","path":"/api/courses"}]'></div>
(function () {
  const css = `
  .live{border:1px solid var(--line,#cbd5e1);border-radius:12px;padding:14px;background:var(--card,#fff)}
  .live-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:10px}
  .live-url{font:600 .85rem ui-monospace,Menlo,monospace;word-break:break-all}
  .live-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#94a3b8;margin-right:6px;vertical-align:middle}
  .live-dot.up{background:#16a34a}.live-dot.down{background:#dc2626}.live-dot.wait{background:#f59e0b;animation:livepulse 1s infinite}
  @keyframes livepulse{50%{opacity:.3}}
  .live-row{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:start;padding:8px 0;border-top:1px dashed var(--line,#e2e8f0)}
  .live-m{font:700 .78rem ui-monospace,Menlo,monospace;padding:3px 7px;border-radius:6px;background:#e0f2fe;color:#075985}
  .live-m.POST{background:#dcfce7;color:#166534}.live-m.PATCH{background:#fef9c3;color:#854d0e}.live-m.DELETE{background:#fee2e2;color:#991b1b}
  .live-path{font:600 .9rem ui-monospace,Menlo,monospace}
  .live-row textarea{width:100%;min-height:120px;resize:vertical;margin-top:6px;font:.82rem ui-monospace,Menlo,monospace}
  .live-row small{display:block;color:var(--mut,#64748b)}
  .live-out{grid-column:1/-1;margin:4px 0 0;background:#052e1a;color:#bbf7d0;padding:10px 12px;border-radius:8px;font:.8rem/1.45 ui-monospace,Menlo,monospace;white-space:pre-wrap;word-break:break-word;max-height:320px;overflow:auto}
  .live-out.err{background:#3b0a0a;color:#fecaca}
  .live-note{font-size:.85rem;color:var(--mut,#64748b);margin:8px 0 0}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  async function send(base, r, bodyText, out, btn) {
    btn.disabled = true;
    out.hidden = false;
    out.className = 'live-out';
    out.textContent = `${r.method} ${base}${r.path}\n… waiting (a sleeping free server can take up to a minute to wake up)`;
    const t0 = performance.now();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), (r.timeout || 90) * 1000);
    try {
      const opts = { method: r.method, signal: ctrl.signal };
      if (bodyText !== undefined) { opts.headers = { 'Content-Type': 'application/json' }; opts.body = bodyText; }
      const res = await fetch(base + r.path, opts);
      const ms = Math.round(performance.now() - t0);
      const type = res.headers.get('content-type') || '(none)';
      let text = await res.text();
      if (type.includes('json') && text) { try { text = JSON.stringify(JSON.parse(text), null, 2); } catch (e) {} }
      out.textContent = `${r.method} ${base}${r.path}\n→ HTTP ${res.status}${res.statusText ? ' ' + res.statusText : ''} · ${type} · ${ms} ms\n\n${text || '(empty body)'}`;
      if (!res.ok) out.classList.add('err');
    } catch (err) {
      const ms = Math.round(performance.now() - t0);
      out.classList.add('err');
      out.textContent = `${r.method} ${base}${r.path}\n→ no response after ${(ms / 1000).toFixed(1)} s (${err.name === 'AbortError' ? 'gave up waiting' : 'connection closed / network error'})` + (r.expectNoResponse ? '\n\nThis is the expected result: the middleware never calls next(), so the server never answers.' : '');
    } finally {
      clearTimeout(timer);
      btn.disabled = false;
    }
  }

  async function ping(base, dot, label) {
    dot.className = 'live-dot wait';
    label.textContent = 'waking the server…';
    try {
      const res = await fetch(base + '/', { cache: 'no-store' });
      dot.className = 'live-dot up';
      label.textContent = `online (HTTP ${res.status})`;
    } catch (e) {
      dot.className = 'live-dot down';
      label.textContent = 'not reachable right now';
    }
  }

  function mount(el) {
    const base = (window.SERVERS || {})[el.dataset.server] || el.dataset.base;
    const reqs = JSON.parse(el.dataset.requests);
    el.innerHTML = `<div class="live-head"><span><span class="live-dot"></span><span class="live-state">checking…</span></span>
      <a class="live-url" href="${esc(base)}/" target="_blank" rel="noopener">${esc(base)}</a></div>`;
    reqs.forEach((r) => {
      const row = document.createElement('div');
      row.className = 'live-row';
      const hasBody = r.body !== undefined;
      row.innerHTML = `<span class="live-m ${esc(r.method)}">${esc(r.method)}</span>
        <div><span class="live-path">${esc(r.path)}</span><small>${esc(r.label || '')}</small>
        ${hasBody ? `<textarea aria-label="Request body for ${esc(r.method)} ${esc(r.path)}">${esc(JSON.stringify(r.body, null, 1))}</textarea>` : ''}</div>
        <button type="button">Send</button><pre class="live-out" hidden></pre>`;
      const btn = row.querySelector('button');
      const out = row.querySelector('pre');
      btn.addEventListener('click', () => send(base, r, hasBody ? row.querySelector('textarea').value : undefined, out, btn));
      el.appendChild(row);
    });
    const note = document.createElement('p');
    note.className = 'live-note';
    note.textContent = 'These buttons send real requests from your browser to my running server. It is on a free plan, so after 15 minutes without visitors it sleeps and the first request can take up to a minute.';
    el.appendChild(note);
    ping(base, el.querySelector('.live-dot'), el.querySelector('.live-state'));
  }

  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('.live[data-requests]').forEach(mount));
})();
