import { byOrigin, sites, visibleToGuide } from './sites.mjs';
import { robot } from './robot.mjs';

const get = id => document.getElementById(id);
const panel = get('panel');
const field = get('question');
const history = get('history');
const scroll = get('conversation');
const launch = get('launch');
const storageKey = 'hachile.guide.v1';
const lifetime = 30 * 86400000;
const limit = 24;
let durable = true;
let turns = [];
let id;
let lang;
let page;
let origin;
let request = 0;
let busy = false;
const local = (zh, en) => lang ? en : zh;

function label(element, text) {
  element.setAttribute('aria-label', text);
  element.title = text;
}
function node(parent, type, text, className = '') {
  const el = document.createElement(type);
  el.className = className;
  el.textContent = text;
  parent.append(el);
  return el;
}
function notice() {
  get('notice').textContent = durable
    ? local('仅在本浏览器跨站保存最近 24 轮，最长 30 天', 'Shared in this browser only, up to 24 turns for 30 days')
    : local('浏览器存储不可用，仅在当前页面记忆', 'Storage unavailable. Memory lasts on this page only.');
}
function readTurns() {
  if (!durable) return turns;
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(data)) return [];
    const current = data.filter(row => row?.at > Date.now() - lifetime &&
      Object.hasOwn(sites, row.id) && Object.hasOwn(sites, row.subject) &&
      typeof row.question === 'string' && typeof row.text === 'string' && Array.isArray(row.sources)).slice(-limit);
    if (current.length !== data.length) save(current);
    return current;
  } catch {
    durable = false;
    notice();
    return turns;
  }
}
function save(rows) {
  turns = rows.slice(-limit);
  if (!durable) return;
  try {
    if (turns.length) localStorage.setItem(storageKey, JSON.stringify(turns));
    else localStorage.removeItem(storageKey);
  } catch {
    durable = false;
    notice();
  }
}
function bottom() { scroll.scrollTop = scroll.scrollHeight; }
function draw() {
  history.replaceChildren();
  let previous;
  for (const turn of turns) {
    if (!visibleToGuide(id, turn)) continue;
    if (previous !== turn.id) node(history, 'div', sites[turn.id].name, 'place');
    previous = turn.id;
    node(history, 'div', turn.question, 'bubble mine');
    node(history, 'div', turn.text, 'bubble');
    for (const source of turn.sources) {
      let url;
      try { url = new URL(source.url); } catch { continue; }
      if (!byOrigin.has(url.origin) || url.username || url.password) continue;
      const link = node(history, 'a', local('查看 ', 'View ') + source.title, 'source');
      if ((id === 'home' || id === 'portal') && url.origin === 'https://home.hachile.org' && url.pathname === '/' &&
          /^\/(?:m\/)?(?:(?:fz|en|ja|ko|de|fr|it)\/)?$/.test(page)) {
        url.pathname = page;
      }
      if (id === 'id' && url.origin === 'https://id.hachile.org' && url.pathname === '/' &&
          /^\/(?:(?:fz|en|ja|ko|de|fr|it)\/)?$/.test(page)) {
        url.pathname = page;
      }
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
  }
  const welcome = get('welcome');
  welcome.replaceChildren();
  if (!previous) {
    node(welcome, 'span', '', 'portrait').innerHTML = robot(sites[id].outfit);
    node(welcome, 'strong', local('你好，我是 Hachi！', 'Hi, I’m Hachi!'));
    node(welcome, 'p', sites[id].about[lang]);
    node(welcome, 'p', local('换个站，也能接着聊。', 'Pick up where you left off on any listed site.'));
  } else if (previous !== id) {
    node(welcome, 'div', sites[id].name, 'place');
    node(welcome, 'div', local('我们到了' + sites[id].name + '。可以接着聊，也可以问我这个站的事。',
      'Welcome to ' + sites[id].name + '. Continue our conversation or ask about this site.'), 'bubble');
  }
  const prompts = get('prompts');
  prompts.replaceChildren();
  const questions = sites[id].topics.map(topic => topic.questions[lang]);
  if (previous && previous !== id) questions.unshift(local('上个站我问了什么？', 'What did I ask on the previous site?'));
  for (const text of questions.slice(0, 3)) {
    const button = node(prompts, 'button', text);
    button.onclick = () => ask(text);
  }
  bottom();
}

function configure(data, sender) {
  page = typeof data.path === 'string' ? data.path.slice(0, 500) : '/';
  if (data.fragment?.startsWith('#/')) page += data.fragment.slice(0, 240);
  const language = /^(en|de|fr|ja|ko|it)\b/i.test(data.lang) ? 1 : 0;
  if (id && language === lang) return;
  origin = sender;
  id = byOrigin.get(origin);
  lang = language;
  document.documentElement.lang = lang ? 'en' : 'zh-CN';
  const profile = sites[id];
  document.documentElement.style.setProperty('--accent', profile.color);
  launch.innerHTML = get('avatar').innerHTML = robot(profile.outfit);
  launch.hidden = !panel.hidden;
  label(launch, local('和 Hachi 聊聊', 'Ask Hachi'));
  label(get('close'), local('收起对话', 'Minimize chat'));
  label(get('reset'), local('清空跨站记忆', 'Clear shared memory'));
  label(get('send'), local('发送', 'Send'));
  label(scroll, local('聊天记录', 'Conversation'));
  get('site').textContent = profile.name;
  get('confirm').firstElementChild.textContent = local('清空本浏览器所有站点的对话？', 'Clear all Hachi chats in this browser?');
  get('cancel').textContent = local('取消', 'Cancel');
  get('clear').textContent = local('清空', 'Clear');
  field.placeholder = local('问问这个站点…', 'Ask about this site…');
  label(field, field.placeholder);
  turns = readTurns();
  notice();
  if (!panel.hidden && !busy) draw();
}
function resize() {
  if (panel.hidden || innerWidth < 160) return;
  field.style.height = 'auto';
  field.style.height = (field.value ? Math.min(102, field.scrollHeight) : 36) + 'px';
  get('send').disabled = busy || !field.value.trim();
}
window.addEventListener('resize', () => {
  if (panel.hidden) return;
  resize();
  bottom();
});
function minimize() {
  if (panel.hidden) return;
  get('confirm').hidden = panel.hidden = true;
  launch.hidden = false;
  parent.postMessage('hachi:close', origin);
  launch.focus({ preventScroll: true });
}
launch.onclick = () => {
  parent.postMessage('hachi:open', origin);
  launch.hidden = true;
  panel.hidden = false;
  if (!busy) {
    turns = readTurns();
    draw();
  }
  requestAnimationFrame(() => {
    resize();
    bottom();
    if (matchMedia('(pointer:fine)').matches) field.focus({ preventScroll: true });
    else get('close').focus({ preventScroll: true });
  });
};
get('close').onclick = minimize;
get('reset').onclick = () => {
  get('confirm').hidden = false;
  get('cancel').focus();
};
get('cancel').onclick = () => { get('confirm').hidden = true; get('reset').focus(); };
function cancelRequest() {
  ++request;
  busy = false;
  get('pending').textContent = '';
  get('announce').textContent = '';
  field.value = '';
  resize();
}
get('clear').onclick = () => {
  cancelRequest();
  save([]);
  get('confirm').hidden = true;
  draw();
  field.focus();
};
async function ask(value) {
  const question = value.trim().slice(0, 400);
  if (!question || busy || !id) return;
  const token = ++request;
  busy = true;
  get('confirm').hidden = true;
  turns = readTurns();
  field.value = '';
  resize();
  node(history, 'div', question, 'bubble mine');
  get('welcome').replaceChildren();
  get('pending').textContent = local('正在查找站点资料…', 'Checking site information…');
  bottom();
  let result;
  try {
    const { answer } = await import('./search.mjs');
    result = await answer(question, { id, lang, path: page, turns });
  } catch {
    result = { text: local('暂时无法回答，请稍后重试。', 'Please try again in a moment.'), sources: [], subject: id };
  }
  if (token !== request) return;
  save([...readTurns(), { id, question, at: Date.now(), ...result }]);
  busy = false;
  get('pending').textContent = '';
  resize();
  draw();
  get('announce').textContent = result.text;
}
field.oninput = resize;
field.form.onsubmit = event => { event.preventDefault(); ask(field.value); };
document.addEventListener('keydown', event => {
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key === 'Escape') {
    if (get('confirm').hidden) minimize();
    else get('cancel').click();
  } else if (event.target === field && event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    ask(field.value);
  }
});
window.addEventListener('storage', event => {
  if (!id || (event.key && event.key !== storageKey)) return;
  if (!event.newValue) cancelRequest();
  turns = readTurns();
  if (!busy && !panel.hidden) draw();
});
window.addEventListener('message', event => {
  if (event.source !== parent || parent !== top || parent === window || !byOrigin.has(event.origin)) return;
  if (event.data?.type === 'hachi:page') configure(event.data, event.origin);
  else if (event.data === 'hachi:minimize') minimize();
});
if (parent !== window) parent.postMessage('hachi:ready', '*');
