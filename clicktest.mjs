import puppeteer from 'puppeteer';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox']});
const p = await b.newPage();
await p.setViewport({width:1500, height:950});
await p.goto('http://127.0.0.1:7787/', {waitUntil:'networkidle2', timeout:60000});
const input = await p.$('input[aria-label="Import book"]');
await input.uploadFile('/downloads/file-93cc0475.epub');
await p.waitForSelector('.section-hit', {timeout:180000});
await new Promise(r=>setTimeout(r,3000));
const stats = await p.evaluate(() => {
  const hits = document.querySelectorAll('.section-hit');
  const btns = [...document.querySelectorAll('button')].filter(x => /edit image/i.test(x.textContent||''));
  return {hits: hits.length, editBtns: btns.length, hitPE: hits[0] ? getComputedStyle(hits[0]).pointerEvents : 'n/a'};
});
console.log('overlay stats:', JSON.stringify(stats));
if (stats.editBtns) {
  await p.evaluate(() => { [...document.querySelectorAll('button')].find(x => /edit image/i.test(x.textContent||'')).click(); });
  await new Promise(r=>setTimeout(r,1500));
  const after = await p.evaluate(() => {
    const sel = document.querySelector('[data-selected="true"], .selected, [aria-selected="true"], .row.selected, .content-row.selected');
    const activeTab = document.querySelector('[role="tab"][aria-selected="true"], .tab.active');
    return {selectedFound: !!sel, selText: sel ? (sel.textContent||'').slice(0,60) : null, activeTab: activeTab ? activeTab.textContent : null};
  });
  console.log('after Edit image click:', JSON.stringify(after));
}
await b.close();
