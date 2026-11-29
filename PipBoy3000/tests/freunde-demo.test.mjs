import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const file = name => readFileSync(new URL('../'+name, import.meta.url),'utf8');
const flush = () => new Promise(resolve => setTimeout(resolve, 0));

test('Demo zeigt echte Freunde-Ansicht und ermöglicht zwei lokale Testkonten', async () => {
  const dom = new JSDOM(file('dev/freunde-demo.html'),{runScripts:'outside-only',url:'https://example.test/dev/freunde-demo.html'});
  const w=dom.window;
  w.fetch=async()=>({text:async()=>file('templates/friends.html')});
  w.eval(file('shell/pip-dialog.js'));
  const append=w.document.body.appendChild.bind(w.document.body);
  w.document.body.appendChild = el => {
    if (el.tagName === 'SCRIPT' && el.src.endsWith('/src/ui/ui_friends.js')) {
      w.eval(file('src/ui/ui_friends.js'));
      queueMicrotask(() => el.onload());
      return el;
    }
    return append(el);
  };
  const inline=[...w.document.querySelectorAll('script')].find(s=>s.textContent.includes('pipboy-freunde-demo-v1'));
  w.eval(inline.textContent);
  await flush();
  w.document.getElementById('friends-register').click(); await flush();
  const select=w.document.getElementById('demo-user'); select.value='bob'; select.dispatchEvent(new w.Event('change'));
  await flush(); w.document.getElementById('friends-register').click(); await flush();
  select.value='alice'; select.dispatchEvent(new w.Event('change')); await flush();
  w.document.getElementById('friends-name').value='BEA';
  w.document.getElementById('friends-search').dispatchEvent(new w.Event('submit',{cancelable:true})); await flush();
  assert.match(w.document.getElementById('friends-list').textContent,/ANFRAGE GESENDET/);
  select.value='bob'; select.dispatchEvent(new w.Event('change')); await flush();
  const list=w.document.getElementById('friends-list');
  assert.match(list.textContent,/FREUNDSCHAFTSANFRAGE/);
  [...list.querySelectorAll('button')].find(b=>b.textContent==='ANNEHMEN').click(); await flush();
  assert.match(list.textContent,/ONLINE/);
  dom.window.close();
});
