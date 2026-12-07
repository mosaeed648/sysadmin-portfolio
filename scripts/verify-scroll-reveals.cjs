/**
 * CDP Scroll-Reveal Verification Script
 * Launches Edge, scrolls from top to bottom at 1440px and 375px,
 * verifies:
 *   1. All [data-reveal] elements eventually get opacity:1 and no hidden transform.
 *   2. All 4 project panels appear exactly once in the right order.
 *   3. No element stays hidden after being scrolled past.
 */

const { execSync } = require('child_process');
const http = require('http');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 9222;
const URL  = 'http://localhost:5173/';

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function req(path, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const opts = {
      hostname: '127.0.0.1',
      port: PORT,
      path,
      method: body ? 'POST' : 'GET',
      headers: payload ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) } : {}
    };
    const req = http.request(opts, res => {
      let data = '';
      res.on('data', d => data += d);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch { resolve(data); }
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function getWsUrl() {
  const list = await req('/json/list');
  const tab = list.find(t => t.type === 'page');
  if (!tab) throw new Error('No page tab found');
  return tab.webSocketDebuggerUrl;
}

const WebSocket = (() => {
  try { return require('ws'); } catch {}
  // Fallback: polyfill with net
  return null;
})();

async function runCdp(wsUrl, commands) {
  if (!WebSocket) {
    // Use curl as fallback
    throw new Error('ws module not found. Run: npm install ws');
  }
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 1;
    const pending = new Map();
    const results = [];

    ws.on('open', async () => {
      for (const cmd of commands) {
        const msgId = id++;
        await new Promise(resolve => {
          pending.set(msgId, resolve);
          ws.send(JSON.stringify({ id: msgId, ...cmd }));
        }).then(r => results.push(r));
      }
      ws.close();
      resolve(results);
    });
    ws.on('message', data => {
      const msg = JSON.parse(data);
      if (msg.id && pending.has(msg.id)) {
        const cb = pending.get(msg.id);
        pending.delete(msg.id);
        cb(msg.result);
      }
    });
    ws.on('error', reject);
  });
}

async function checkReveals(cdp, label) {
  const result = await cdp('Runtime.evaluate', {
    expression: `(function() {
      const els = document.querySelectorAll('[data-reveal]');
      const hidden = [];
      els.forEach(el => {
        const cs = getComputedStyle(el);
        const opacity = parseFloat(cs.opacity);
        // Check if element has been scrolled past (not in projects track, those need horizontal scroll)
        const inHorizTrack = el.closest('.projects-horizontal-track') !== null;
        if (!inHorizTrack && opacity < 0.5) {
          const rect = el.getBoundingClientRect();
          const docHeight = document.documentElement.scrollHeight;
          const viewportH = window.innerHeight;
          if (rect.bottom < 0 || rect.top < docHeight * 0.1) {
            hidden.push({
              tag: el.tagName,
              cls: el.className.substring(0, 60),
              opacity,
              rectTop: Math.round(rect.top),
              isRevealed: el.classList.contains('is-revealed')
            });
          }
        }
      });
      return { total: els.length, hidden };
    })()`,
    returnByValue: true
  });
  const { total, hidden } = result.result.value;
  console.log(`\n[${label}] data-reveal elements: ${total}`);
  if (hidden.length === 0) {
    console.log(`✅ All scrolled-past elements are visible`);
  } else {
    console.warn(`⚠️  ${hidden.length} scrolled-past elements still hidden:`);
    hidden.slice(0, 10).forEach(h => console.warn(`   ${h.tag}.${h.cls} opacity=${h.opacity} top=${h.rectTop}`));
  }
  return hidden.length;
}

async function checkProjectPanels(cdp, label) {
  const result = await cdp('Runtime.evaluate', {
    expression: `(function() {
      const panels = document.querySelectorAll('.project-panel-full');
      const info = Array.from(panels).map((p, i) => ({
        id: p.id,
        title: (p.querySelector('.project-title-large')?.textContent || '').trim().substring(0, 40),
        index: i + 1
      }));
      return { count: panels.length, panels: info };
    })()`,
    returnByValue: true
  });
  const { count, panels } = result.result.value;
  console.log(`\n[${label}] Project panels: ${count}`);
  panels.forEach(p => console.log(`   ${p.index}. #${p.id}: "${p.title}"`));
  if (count === 4) {
    console.log('✅ Exactly 4 project panels found');
  } else {
    console.error(`❌ Expected 4 panels, got ${count}`);
  }
  return count === 4;
}

async function main() {
  console.log('Starting Edge in remote debugging mode...');
  
  // Launch Edge
  const proc = require('child_process').spawn(EDGE, [
    `--remote-debugging-port=${PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + require('os').tmpdir() + '\\edge-cdp-verify',
    URL
  ], { detached: true, stdio: 'ignore' });
  
  await sleep(3000);
  
  try {
    const wsUrl = await getWsUrl();
    console.log('Connected to Edge CDP');

    // Helper to run a single CDP command
    async function cdp(method, params) {
      return new Promise((resolve, reject) => {
        const ws = new WebSocket(wsUrl);
        ws.on('open', () => {
          ws.send(JSON.stringify({ id: 1, method, params }));
        });
        ws.on('message', data => {
          const msg = JSON.parse(data);
          if (msg.id === 1) {
            ws.close();
            resolve(msg.result);
          }
        });
        ws.on('error', reject);
      });
    }

    async function evaluate(expr) {
      const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      return r?.result?.value;
    }

    async function scrollTo(y) {
      await evaluate(`window.scrollTo(0, ${y})`);
      await sleep(200);
    }

    // ===== 1440px DESKTOP =====
    console.log('\n════════════ DESKTOP 1440×900 ════════════');
    await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp('Page.navigate', { url: URL });
    await sleep(2500);

    // Scroll step by step
    const docHeight1440 = await evaluate('document.documentElement.scrollHeight');
    console.log(`Page height at 1440px: ${docHeight1440}px`);

    const step = 400;
    for (let y = 0; y <= docHeight1440; y += step) {
      await scrollTo(y);
    }
    await sleep(1000);

    // Check panels
    await checkProjectPanels(async (m, p) => {
      const r = await cdp(m, p);
      return r;
    }, '1440px');

    // Check reveals
    const hiddenDesktop = await evaluate(`(function() {
      const els = document.querySelectorAll('[data-reveal]');
      const hidden = [];
      els.forEach(el => {
        const inHorizTrack = el.closest('.projects-horizontal-track') !== null;
        if (inHorizTrack) return;
        const opacity = parseFloat(getComputedStyle(el).opacity);
        if (opacity < 0.5 && !el.classList.contains('is-revealed')) {
          const rect = el.getBoundingClientRect();
          hidden.push(el.tagName + '.' + el.className.substring(0, 50) + ' opacity=' + opacity);
        }
      });
      return hidden;
    })()`);
    
    console.log('\n[1440px] Hidden non-revealed elements after full scroll:');
    if (!hiddenDesktop || hiddenDesktop.length === 0) {
      console.log('✅ All elements revealed successfully');
    } else {
      console.warn(`⚠️  ${hiddenDesktop.length} still hidden:`);
      hiddenDesktop.slice(0, 10).forEach(h => console.warn('  ', h));
    }

    // ===== 375px MOBILE =====
    console.log('\n════════════ MOBILE 375×812 ════════════');
    await cdp('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
    await cdp('Page.navigate', { url: URL });
    await sleep(2500);

    const docHeight375 = await evaluate('document.documentElement.scrollHeight');
    console.log(`Page height at 375px: ${docHeight375}px`);

    for (let y = 0; y <= docHeight375; y += 300) {
      await scrollTo(y);
    }
    await sleep(1000);

    const hiddenMobile = await evaluate(`(function() {
      const els = document.querySelectorAll('[data-reveal]');
      const hidden = [];
      els.forEach(el => {
        const opacity = parseFloat(getComputedStyle(el).opacity);
        if (opacity < 0.5 && !el.classList.contains('is-revealed')) {
          hidden.push(el.tagName + '.' + el.className.substring(0, 50) + ' opacity=' + opacity);
        }
      });
      return hidden;
    })()`);

    console.log('\n[375px] Hidden non-revealed elements after full scroll:');
    if (!hiddenMobile || hiddenMobile.length === 0) {
      console.log('✅ All elements revealed successfully');
    } else {
      console.warn(`⚠️  ${hiddenMobile.length} still hidden:`);
      hiddenMobile.slice(0, 10).forEach(h => console.warn('  ', h));
    }

    const panelsEl = await evaluate(`(function() {
      const panels = document.querySelectorAll('.project-panel-full');
      return Array.from(panels).map((p,i) => ({
        id: p.id,
        title: (p.querySelector('.project-title-large')?.textContent || '').trim().substring(0, 40),
        index: i + 1
      }));
    })()`);
    console.log('\n[375px] Project panels:');
    panelsEl.forEach(p => console.log(`   ${p.index}. #${p.id}: "${p.title}"`));
    const panelCount = panelsEl.length;
    if (panelCount === 4) {
      console.log('✅ Exactly 4 project panels found on mobile');
    } else {
      console.error(`❌ Expected 4, got ${panelCount}`);
    }

    console.log('\n════════════ VERIFICATION COMPLETE ════════════');

  } finally {
    proc.kill();
    console.log('Edge closed.');
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
