import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { byOrigin, destination, hiddenSites, hostFor, sites, visibleToGuide } from '../guide/sites.mjs';
import { robot } from '../guide/robot.mjs';
import { answer, classify, retrieve } from '../guide/search.mjs';

test('UniGun limits history, follow-ups and links to student apps only', async () => {
  const turn = { id: 'team', subject: 'team', sources: [{ url: 'https://team.hachile.org/' }] };
  assert.ok(visibleToGuide('unigun', turn));
  for (const key of ['home', 'forum', 'blog', 'groups', 'dev', 'status', 'pony', 'bronymap', 'cloudsdale', 'maywind']) {
    assert.ok(!visibleToGuide('unigun', { ...turn, id: key }));
    assert.ok(!visibleToGuide('unigun', { ...turn, subject: key }));
    assert.ok(!visibleToGuide('unigun', { ...turn, sources: [{ url: 'https://' + key + '.hachile.org/' }] }));
  }
  assert.equal((await answer('cloudsdale', {id:'unigun'})).sources.length, 0);
  const blog = await answer('博客', { id: 'home' });
  assert.equal(blog.subject, 'blog');
  assert.equal((await answer('博客', { id: 'unigun' })).sources.length, 0);
  const turns = [{ id: 'home', question: '博客', ...blog }];
  assert.equal((await answer('链接呢', { id: 'unigun', turns })).subject, 'unigun');
  assert.equal((await answer('链接呢', { id: 'home', turns })).subject, 'blog');
  assert.equal((await answer('怎么创建 UniGun 账号？', { id: 'unigun' })).sources.length, 1);
});

test('Site and Home direct visitors to the right forum board or the archive', async () => {
  const cases = [
    ['论坛', 'forum.hachile.org', ''],
    ['主页留言', 'homepage messages', '#/board/home'],
    ['申请友链', 'request a link exchange', '#/board/links'],
    ['站点反馈', 'site feedback', '#/board/feedback'],
    ['自由讨论', 'forum chat', '#/board/chat'],
    ['论坛登录', 'forum guide', '#/guide'],
    ['怎么删除自己的帖子？', 'How do I delete my own post?', '#/mine'],
  ];
  for (const id of ['home', 'id', 'site']) {
    for (const [zh, en, path] of cases) {
      for (const [lang, q] of [zh, en].entries()) {
        const result = await answer(q, { id, lang });
        assert.equal(result.sources[0]?.url, 'https://forum.hachile.org/' + path, q);
      }
    }
  }
  const message = await answer('怎么留言？', { id: 'home' });
  assert.equal(message.sources[0]?.url, 'https://home.hachile.org/#discussion');
  assert.match(message.text, /Hachile Forum.*旧留言/);
  const archive = await answer('怎么删除旧留言？', { id: 'site' });
  assert.match(archive.text, /管理我的留言/);
  assert.equal(archive.sources[0]?.url, 'https://home.hachile.org/#discussion-archive');
});

test('personal pages filter guide history and links without changing the directory', async () => {
  const project = { id: 'terminal', subject: 'dev', text: 'Brony Map', sources: [{url: 'https://dev.hachile.org/#projects'}] };
  for (const id of ['home', '2', '3', 'terminal']) {
    assert.equal(visibleToGuide(id, project), id === 'terminal');
    assert.ok(!visibleToGuide(id, { ...project, id: 'sky', text: 'Earlier question' }));
    assert.ok(!visibleToGuide(id, { ...project, text: 'Discord discord.gg/R6hDRQgZ' }));
    assert.ok(!visibleToGuide(id, { ...project, text: '', sources: [{url: 'https://hachile.org/skyblue/'}] }));
    for (const site of ['gallery', 'bronymap', 'sky', 'cloudsdale']) {
      assert.equal((await answer(site, {id})).sources.length, 0);
    }
    assert.equal((await answer('博客', {id})).subject, 'blog');
  }
  assert.equal((await answer('gallery', {id: 'sky'})).subject, 'gallery');
});

test('identity cards link to the correct profile in both languages', async () => {
  for (const [fragment, zh, en] of [
    ['gunpowder', 'Gunpowder 主号', 'personal QQ'],
    ['gpddev', '开发号', 'developer account'],
    ['tjai', '同济AI管理员', 'TJAI Admin'],
    ['hachile', '官方QQ机器人', 'Hachile Bot'],
    ['xiaowu', '小五', 'Xiao Wu']
  ]) {
    for (const lang of [0, 1]) {
      const reply = await answer(lang ? en : zh, {id: 'id', lang});
      assert.equal(reply.sources[0]?.url, 'https://id.hachile.org/#' + fragment);
    }
  }
});

test('public directories only link to the Cloudsdale homepage', async () => {
  for (const id of ['site', 'status', 'groups', 'graph']) {
    const intro = await answer('Cloudsdale', { id });
    assert.equal(intro.text, '看看我的另一面……');
    assert.deepEqual(intro.sources.map(s => s.url), ['https://cloudsdale.hachile.org/']);
    for (const site of hiddenSites) {
      assert.equal((await answer(hostFor(site), { id })).sources.length, 0, site);
    }
    assert.ok(!visibleToGuide(id, { subject: 'cloudsdale', sources: [{ url: 'https://cloudsdale.hachile.org/groups/' }] }));
  }
});

test('the exhibition only links to public sites and ends with the Status index', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const data = readFileSync(new URL('../_data/showcase.html', import.meta.url), 'utf8');
  const scenes = page.match(/<section class="scene"[\s\S]*?<\/section>/g);
  const groups = [
    ['1','2','3','id','campus','cv','research','blog','dev','chat','os','terminal','museum','old'],
    ['unigun','events','tools','team','opp','club','lost','room','tjfood','relay','muscle','ai','vote','ideas','bench','tjwild','ghc','tj','tjsim','maywind'],
    ['forum','groups','graph','friends','mail','news','map','build','bot'],
  ];
  assert.equal(scenes.length, 3);
  assert.doesNotMatch(page, /class="site-link"|id="directory"|id="changelog"|type="search"/);
  assert.equal(page.split('https://status.hachile.org/').length, 2);
  assert.ok(scenes.at(-1).includes('href="https://status.hachile.org/#directory"'));
  for (const [i, scene] of scenes.entries()) {
    const related = scene.match(/<div class="places">([\s\S]+?)<\/div>/)[1];
    const urls = [...related.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(urls, groups[i].map(id => 'https://' + id + '.hachile.org/'));
    for (const url of urls) assert.ok(data.includes('class="site-link" href="' + url + '"'), url);
    const next = scene.match(/class="next" href="#([^"]+)"/)[1];
    assert.ok(scenes[(i + 1) % 3].includes('id="' + next + '"'));
  }
  const studentApps = Object.keys(sites).filter(id => visibleToGuide('unigun', { id, subject: id, sources: [] }));
  assert.deepEqual(new Set(groups[1]), new Set([...studentApps, 'maywind']));
  for (const topic of sites.site.topics) assert.ok(page.includes('id="' + topic.path.slice(1) + '"'));
});

test('the directory defines the allowed origins, with a unique costume for each', () => {
  const html = readFileSync(new URL('../_data/showcase.html', import.meta.url), 'utf8');
  const origins = [...html.matchAll(/class="site-link" href="(.*?)"/g)].map(match => new URL(match[1]).origin);
  const hidden = Object.keys(JSON.parse(readFileSync(new URL('../_data/hidden-sites.json', import.meta.url))));
  assert.deepEqual(new Set(hidden), hiddenSites);
  const counts = [...html.matchAll(/data-hidden-count="(\d+)">已隐藏 \1 个站点/g)].map(m => Number(m[1]));
  assert.equal(counts.reduce((a,b) => a+b, 0), hidden.length);
  assert.ok(html.includes((origins.length + hidden.length) + ' 个站点，'));
  for (const site of hidden) assert.ok(!html.includes('href="https://' + hostFor(site) + '/'));
  assert.deepEqual(new Set(byOrigin.keys()), new Set(['https://site.hachile.org', ...origins, ...hidden.map(id => 'https://' + hostFor(id))]));
  const costumes = new Set();
  for (const [id, site] of Object.entries(sites)) {
    const svg = robot(site.outfit);
    assert.ok(site.topics.length, 'Add a suggested question for ' + id);
    assert.doesNotMatch(svg, /undefined|<script/);
    costumes.add(svg);
    for (const topic of site.topics) {
      assert.ok(byOrigin.has(new URL(destination(id, topic.path)).origin));
    }
  }
  assert.equal(costumes.size, byOrigin.size);
  const hash = createHash('sha384').update(readFileSync(new URL('../guide/embed-v1.js', import.meta.url), 'utf8').replaceAll('\r\n', '\n')).digest('base64');
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(page.includes('integrity="sha384-' + hash + '"'));
});

test('all bilingual suggested questions resolve to their own topic', async () => {
  for (const [id, profile] of Object.entries(sites)) {
    for (const lang of [0, 1]) {
      const intro = await answer(lang ? 'What is this site?' : '这个网站是做什么的？', { id, lang });
      assert.equal(intro.text, profile.about[lang], id);
      for (const topic of profile.topics) {
        const text = topic.questions[lang];
        assert.equal(classify(text, id)?.topic, topic, text);
      }
    }
  }
});

test('paraphrases and cross-site followups keep their subject and language', async () => {
  const turns = [];
  const exchange = async (id, question, lang = 0) => {
    const turn = { id, question, ...await answer(question, { id, turns, lang }) };
    turns.push(turn);
    return turn;
  };
  await exchange('home', '我叫小七');
  await exchange('blog', '我喜欢轨道交通');
  assert.match((await exchange('portal', '我叫什么？')).text, /小七/);
  assert.match((await exchange('sky', '我对什么感兴趣？')).text, /轨道交通/);
  const paper = await exchange('tjai', '想读论文进哪个群');
  assert.match(paper.text, /689315680/);
  assert.match((await exchange('dev', 'What did I ask on the previous site?', 1)).text, /想读论文/);
  assert.match((await exchange('dev', "What's the group number?", 1)).text, /689315680/);
  assert.equal((await exchange('dev', '链接呢')).sources[0].url, paper.sources[0].url);
  assert.match((await exchange('bronymap', '别人能看到我的精确位置吗？')).text, /原始选点/);
  assert.doesNotMatch((await answer('我叫什么', { id: 'home' })).text, /小七/);
});

test('Site and Home distinguish the nationwide directory from the Shanghai archives', async () => {
  for (const id of ['site', 'home']) {
    for (const [zh, en, expected] of [
      ['区划图志', 'Hachile Atlas', [/跨城.*全国/, /across cities.*name or code/]],
      ['卫星图', 'satellite imagery', [/卫星影像.*虚线/, /Satellite.*Dashed/]],
      ['港澳台收录到哪一级？', 'Hong Kong districts', [/香港、澳门和台湾/, /Hong Kong, Macao and Taiwan/]],
      ['上海自然村', 'Shanghai planning documents', [/上海.*部分乡村档案/, /Shanghai.*selected village archives/]],
    ]) {
      for (const [lang, question] of [zh, en].entries()) {
        const result = await answer(question, { id, lang });
        assert.equal(result.sources[0]?.url, 'https://map.hachile.org/');
        assert.match(result.text, expected[lang]);
      }
    }
  }
});

test('Graph explains the overlap threshold and links to participation controls', async () => {
  const overlap = await answer('共同参与', { id: 'graph', lang: 0 });
  assert.match(overlap.text, /3 个不同的浏览器密钥/);
  assert.equal(overlap.sources[0].url, 'https://graph.hachile.org/#graph');
  const withdraw = await answer('withdraw my contribution', { id: 'graph', lang: 1 });
  assert.match(withdraw.text, /same browser/);
  assert.equal(withdraw.sources[0].url, 'https://graph.hachile.org/#join');
});

test('use the active article and refuse unrelated results', () => {
  const doc = { path: 'posts/demo', url: 'https://blog.hachile.org/posts/demo/', title: '哲人王', text: '摘要 这篇文章讨论柏拉图的理想国，以及哲人王思想。' };
  assert.match(retrieve([doc], '这篇讲了什么', 'blog', '/posts/demo/', false)[0].text, /理想国/);
  assert.equal(retrieve([doc], '微积分', 'blog', '/', false).length, 0);
});

test('fetches only public indexes, never the query, personal history or an off-site link', async () => {
  const before = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push([url, options.credentials]);
    return Response.json([{ title: 'Example', text: '秘密测试词', url: 'https://example.org/', path: 'bad' }]);
  };
  try {
    const result = await answer('秘密测试词', { id: 'gallery', turns: [{ question: 'private', name: 'Bob', sources: [] }] });
    assert.deepEqual(result.sources, []);
    assert.deepEqual(requests, [['https://terminal.hachile.org/data/gallery.json', 'omit']]);
  } finally {
    globalThis.fetch = before;
  }
});
