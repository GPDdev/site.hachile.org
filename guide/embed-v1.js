(() => {
  'use strict';
  if (window !== window.top || document.getElementById('hachile-guide')) return;
  const origin = 'https://site.hachile.org';
  const frame = document.createElement('iframe');
  frame.id = 'hachile-guide';
  frame.title = 'Hachi';
  frame.src = origin + '/guide/';
  frame.referrerPolicy = 'origin';
  if (window.LanguageModel) frame.allow = 'language-model';
  const host = location.hostname.split('.')[0];
  const inset = { blog: 122, sky: 88, bronymap: 72, terminal: 72, tools: 74, os: 58 };
  const viewport = window.visualViewport;
  let expanded = false;

  function place() {
    const width = viewport?.width || innerWidth;
    const height = viewport?.height || innerHeight;
    const narrow = width < 560;
    const gap = expanded ? (narrow ? 6 : 18) : (narrow ? 8 : 17);
    const offset = Math.max(0, innerHeight - height - (viewport?.offsetTop || 0));
    const lift = expanded ? 0 : Math.min(inset[host] || 0, Math.max(0, height - 106));
    const size = narrow ? 62 : 70;
    const style = {
      position: 'fixed', margin: '0', padding: '0', border: '0', display: 'block',
      top: 'auto', left: 'auto', transform: 'none', background: 'transparent',
      'z-index': '2147483000', 'max-width': 'none', 'max-height': 'none', 'color-scheme': 'light dark',
      width: (expanded ? Math.min(390, width - gap * 2) : size) + 'px',
      height: (expanded ? Math.min(528, height - gap * 2) : size) + 'px',
      right: 'max(' + gap + 'px, env(safe-area-inset-right, 0px))',
      bottom: 'max(' + (gap + offset + lift) + 'px, env(safe-area-inset-bottom, 0px))',
      'border-radius': expanded ? '21px' : '0',
      'box-shadow': expanded ? '0 12px 52px #101c3030,0 2px 9px #101c301a' : 'none',
      visibility: frame.dataset.ready ? 'visible' : 'hidden'
    };
    for (const [key, value] of Object.entries(style)) frame.style.setProperty(key, value, 'important');
  }

  // No form fields, user text, query parameters or session keys cross this boundary.
  function sendPage() {
    frame.contentWindow?.postMessage({
      type: 'hachi:page', lang: document.documentElement.lang, path: location.pathname,
      fragment: host === 'ghc' && location.hash.startsWith('#/') ? location.hash : ''
    }, origin);
  }

  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.origin !== origin) return;
    if (event.data === 'hachi:ready') {
      expanded = false;
      frame.dataset.ready = '1';
      frame.title = document.documentElement.lang.startsWith('zh') ? 'Hachi 站点助手' : 'Hachi site assistant';
      sendPage();
    } else if (event.data === 'hachi:open') {
      expanded = true;
      sendPage();
    } else if (event.data === 'hachi:close') {
      expanded = false;
    } else return;
    place();
  });
  window.addEventListener('resize', place, { passive: true });
  viewport?.addEventListener('resize', place, { passive: true });
  window.addEventListener('pageshow', sendPage);
  window.addEventListener('hashchange', sendPage);
  window.addEventListener('popstate', sendPage);
  document.addEventListener('astro:page-load', sendPage);
  document.addEventListener('swup:page:view', sendPage);
  new MutationObserver(sendPage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('pointerdown', () => {
    if (expanded) frame.contentWindow.postMessage('hachi:minimize', origin);
  }, true);
  place();
  document.body.append(frame);
})();
