// Count clicks on free printables, book links and email sign-ups (GoatCounter: no cookies, no personal data).
{
  const send = (kind, name) => {
    if (!window.goatcounter || !window.goatcounter.count) return;
    name = name.trim().replace(/\s+/g, ' ');
    window.goatcounter.count({ path: (kind + ': ' + name).slice(0, 120), title: name.slice(0, 120), event: true });
  };
  const page = () => document.querySelector('h1').textContent;

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const u = new URL(a.href, location.href);
    if (!/^https?:$/.test(u.protocol)) return;
    if (u.host === location.host) {
      if (/\.pdf$/i.test(u.pathname)) send('print', decodeURIComponent(u.pathname.split('/').pop()).replace(/\.pdf$/i, ''));
      return;
    }
    if (/amazon/.test(u.host)) {
      const asin = (u.pathname.match(/\/dp\/(\w+)/) || [])[1] || '';
      const book = a.closest('article.book');
      const from = book ? book.querySelector('h3').textContent : page();
      send('shop', from + ' ' + asin);
    } else {
      send('link', a.textContent + ' ' + u.host.replace(/^www\./, ''));
    }
  }, true);

  // The email form is added by Kit, so listen for it being sent.
  document.addEventListener('submit', e => {
    if (/kit\.com|convertkit/.test(e.target.action || '')) send('signup', page());
  }, true);
}
