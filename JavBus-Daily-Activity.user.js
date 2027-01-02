// ==UserScript==
// @name         JavBus 每日活跃
// @namespace    https://github.com/MinCheng7
// @version      1.2.0(build1)
// @description  每天只运行一次：在后台标签页访问 JavBus 论坛（触发每日登录 +1 里程）并随机浏览 5 个帖子，完整记录运行过程、时间和结果。任意网页开着即可触发；依赖浏览器已有的登录状态，不保存账号密码。
// @author       Sky
// @icon         https://raw.githubusercontent.com/MinCheng7/JavPlus/main/icon.png
// @updateURL    https://raw.githubusercontent.com/MinCheng7/JavPlus/dev/JavBus-Daily-Activity.user.js
// @downloadURL  https://raw.githubusercontent.com/MinCheng7/JavPlus/dev/JavBus-Daily-Activity.user.js
// @match        *://*/*
// @run-at       document-idle
// @grant        GM_openInTab
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
  'use strict';
  if (window.top !== window.self) return; // 只在顶层页面运行

  // ---------- 可调参数 ----------
  const BOARD_FID = 2;    // 浏览哪个版块的帖子（2 = 综合交流区）
  const THREAD_COUNT = 5; // 每天浏览几个帖子
  const STAY_MIN = 25;    // 每个帖子最少停留秒数
  const STAY_MAX = 50;    // 每个帖子最多停留秒数
  const LOG_KEEP = 60;    // 日志最多保留多少次运行记录
  // ------------------------------

  const KEY = 'jbDailyActivity.v1'; // 论坛页内的运行状态（localStorage）
  const FORUM_HOME = 'https://www.javbus.com/forum/';
  const BOARD_URL = 'https://www.javbus.com/forum/forum.php?mod=forumdisplay&fid=' + BOARD_FID;

  const today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  const nowStr = () => new Date().toLocaleString('zh-CN', { hour12: false });
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (s) => localStorage.setItem(KEY, JSON.stringify(s));
  const rand = (min, max) => min + Math.random() * (max - min);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // 跨站共享状态（油猴存储）：今天是否已成功运行、上次打开论坛的时间
  const doneToday = () => GM_getValue('doneDate', '') === today();
  const markDone = () => GM_setValue('doneDate', today());

  // ---------- 运行日志 ----------
  // 每条记录: { date, startAt, endAt, result, steps: [{ t, msg }] }
  const getLogs = () => GM_getValue('logs', []);
  function currentRun(create) {
    const logs = getLogs();
    let run = logs[logs.length - 1];
    if (!run || run.date !== today() || run.result) {
      if (!create) return null;
      run = { date: today(), startAt: nowStr(), startTs: Date.now(), endAt: '', result: '', steps: [] };
      logs.push(run);
      while (logs.length > LOG_KEEP) logs.shift();
      GM_setValue('logs', logs);
    }
    return run;
  }
  function logStep(msg) {
    const logs = getLogs();
    let run = logs[logs.length - 1];
    if (!run || run.date !== today() || run.result) run = currentRun(true);
    else run = logs[logs.length - 1];
    run.steps.push({ t: nowStr(), msg });
    GM_setValue('logs', logs);
    console.log('[JavBus每日活跃]', msg);
  }
  function finishRun(result) {
    const logs = getLogs();
    const run = logs[logs.length - 1];
    if (run && run.date === today() && !run.result) {
      run.endAt = nowStr();
      run.result = result;
      run.durationSec = Math.round((Date.now() - (run.startTs || Date.now())) / 1000);
      GM_setValue('logs', logs);
    }
    console.log('[JavBus每日活跃] 结果:', result);
  }
  function showLogs() {
    const logs = getLogs().slice().reverse();
    const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let html = '<meta charset="utf-8"><title>JavBus 每日活跃 - 运行日志</title>' +
      '<style>body{font-family:system-ui,sans-serif;max-width:900px;margin:24px auto;padding:0 16px;line-height:1.7}' +
      'h2{margin:28px 0 4px}.meta{color:#666}table{border-collapse:collapse;width:100%;margin:8px 0 16px}' +
      'td{border-bottom:1px solid #eee;padding:4px 8px;vertical-align:top}td:first-child{white-space:nowrap;color:#666;width:170px}' +
      '.ok{color:#0a7d2c;font-weight:600}.fail{color:#c0392b;font-weight:600}</style>' +
      '<h1>JavBus 每日活跃 - 运行日志</h1>';
    if (!logs.length) html += '<p>暂无记录。</p>';
    for (const run of logs) {
      const cls = run.result && run.result.startsWith('成功') ? 'ok' : 'fail';
      html += '<h2>' + esc(run.date) + '</h2><div class="meta">开始: ' + esc(run.startAt) +
        (run.endAt ? '　结束: ' + esc(run.endAt) : '') +
        (run.durationSec != null ? '　耗时: ' + run.durationSec + ' 秒' : '') +
        '　结果: <span class="' + cls + '">' + esc(run.result || '运行中/未完成') + '</span></div><table>';
      for (const s of run.steps) html += '<tr><td>' + esc(s.t) + '</td><td>' + esc(s.msg) + '</td></tr>';
      html += '</table>';
    }
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    GM_openInTab(url, { active: true });
  }
  // ------------------------------

  function toast(msg) {
    if (!document.body) return;
    const el = document.createElement('div');
    el.textContent = msg;
    el.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:999999;background:#222;color:#fff;' +
      'padding:10px 14px;border-radius:8px;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.3);opacity:.95';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  }

  const isJavBus = location.hostname === 'www.javbus.com';
  const isForum = isJavBus && location.pathname.startsWith('/forum');
  const params = new URLSearchParams(location.search);
  const mod = params.get('mod');
  const isForumHome = isForum && (location.pathname === '/forum/' || location.pathname === '/forum' ||
    (location.pathname.endsWith('forum.php') && (!mod || mod === 'index')));
  const isBoard = isForum && mod === 'forumdisplay';
  const isThread = isForum && mod === 'viewthread';
  const loggedIn = () => !!document.querySelector('a[href*="action=logout"]');

  // 非论坛页面：今天没成功运行过，就在后台标签页打开论坛；每 10 分钟复查（跨天、长开页面也能触发）
  function maybeOpenForum() {
    if (doneToday()) return;
    if (Date.now() - GM_getValue('lastOpenAt', 0) < 30 * 60 * 1000) return;
    GM_setValue('lastOpenAt', Date.now());
    setTimeout(() => {
      if (doneToday()) return;
      logStep('在 ' + location.hostname + ' 触发，后台打开论坛');
      GM_openInTab(FORUM_HOME, { active: false });
    }, rand(3000, 10000));
  }

  function startRun() {
    if (doneToday()) { toast('JavBus 每日活跃：今天已运行过，不再重复'); return; }
    const s = load();
    if ((s.stage === 'collect' || s.stage === 'browse') && Date.now() - (s.startedAt || 0) < 60 * 60 * 1000) {
      logStep('检测到已有运行中的任务，本次跳过（防重复）');
      return;
    }
    if (!loggedIn()) {
      logStep('到达论坛首页，但未检测到登录状态');
      finishRun('失败：未登录（登录后打开任意网页会自动重试）');
      toast('JavBus 每日活跃：未检测到登录状态，请先手动登录一次');
      return;
    }
    currentRun(true);
    logStep('到达论坛首页，已登录，每日登录 +1 已触发；前往综合交流区选帖');
    save({ stage: 'collect', startedAt: Date.now(), queue: [], idx: 0 });
    toast('JavBus 每日活跃：开始今日浏览');
    setTimeout(() => { location.href = BOARD_URL; }, rand(2000, 4000));
  }

  async function collectThreads() {
    const s = load();
    if (s.stage !== 'collect') return;
    await sleep(rand(2000, 4000));
    const seen = new Set();
    const links = [];
    document.querySelectorAll('a[href*="mod=viewthread"]').forEach((a) => {
      const m = a.href.match(/tid=(\d+)/);
      if (!m || seen.has(m[1]) || !a.textContent.trim()) return;
      seen.add(m[1]);
      links.push(a.href);
    });
    if (!links.length) {
      logStep('综合交流区没找到帖子链接');
      finishRun('失败：没找到帖子链接');
      markDone(); // 避免当天反复重试刷屏，次日再跑
      toast('JavBus 每日活跃：没找到帖子链接，已停止');
      return;
    }
    for (let i = links.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [links[i], links[j]] = [links[j], links[i]];
    }
    const queue = links.slice(0, THREAD_COUNT);
    const boardName = document.title.replace(/\s*-\s*.*$/, '').trim();
    logStep('进入版块《' + boardName + '》（fid=' + BOARD_FID + '），共 ' + links.length + ' 个帖子，随机抽 ' + queue.length + ' 个');
    save({ stage: 'browse', startedAt: s.startedAt, queue, idx: 0 });
    location.href = queue[0];
  }

  async function browseThread() {
    const s = load();
    if (s.stage !== 'browse' || !Array.isArray(s.queue)) return;
    if (Date.now() - (s.startedAt || 0) > 60 * 60 * 1000) {
      logStep('运行超过 60 分钟未完成，判定超时');
      finishRun('失败：超时未完成（已浏览 ' + s.idx + '/' + s.queue.length + '）');
      save({ stage: 'idle' });
      return;
    }
    const title = document.title.replace(/\s*-\s*.*$/, '').trim();
    const tid = params.get('tid') || '';
    // 面包屑里最后一个版块链接即帖子所属版块
    const crumbs = document.querySelectorAll('#pt .z a[href*="forumdisplay"], .bm .z a[href*="forumdisplay"]');
    const board = crumbs.length ? crumbs[crumbs.length - 1].textContent.trim() : '';
    const staySec = Math.round(rand(STAY_MIN, STAY_MAX));
    logStep('浏览帖子 ' + (s.idx + 1) + '/' + s.queue.length + '：' +
      (board ? '版块《' + board + '》' : '') + '帖子《' + title + '》' +
      (tid ? ' tid=' + tid : '') + ' 计划停留 ' + staySec + ' 秒' +
      (document.hidden ? '（后台标签页）' : '') + ' ' + location.href);
    toast('JavBus 每日活跃：浏览帖子 ' + (s.idx + 1) + '/' + s.queue.length);
    const t0 = Date.now();
    const end = t0 + staySec * 1000;
    if (document.hidden) {
      await sleep(Math.max(0, end - Date.now()));
    } else {
      while (Date.now() < end) {
        await sleep(rand(2000, 4000));
        const back = Math.random() < 0.15;
        window.scrollBy({ top: back ? -rand(100, 300) : rand(300, 700), behavior: 'smooth' });
      }
    }
    logStep('帖子 ' + (s.idx + 1) + ' 停留结束，实际 ' + Math.round((Date.now() - t0) / 1000) + ' 秒');
    const next = s.idx + 1;
    if (next < s.queue.length) {
      save({ stage: 'browse', startedAt: s.startedAt, queue: s.queue, idx: next });
      location.href = s.queue[next];
    } else {
      save({ stage: 'done' });
      markDone();
      finishRun('成功：浏览 ' + s.queue.length + '/' + s.queue.length + ' 个帖子，每日登录 +1 已触发');
      toast('JavBus 每日活跃：今日完成，里程 +1 已触发');
    }
  }

  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('查看运行日志', showLogs);
    if (isJavBus) {
      GM_registerMenuCommand('立即运行今日浏览', () => {
        if (!isForum) { GM_openInTab(FORUM_HOME, { active: true }); return; }
        startRun();
      });
      GM_registerMenuCommand('停止并标记今日完成', () => {
        markDone();
        finishRun('手动停止');
        toast('JavBus 每日活跃：已停止，今日不再自动运行');
      });
      GM_registerMenuCommand('重置今日状态（测试用）', () => {
        GM_setValue('doneDate', '');
        GM_setValue('lastOpenAt', 0);
        save({ stage: 'idle' });
        toast('JavBus 每日活跃：今日状态已重置，刷新论坛首页可重新运行');
      });
    }
  }

  if (!isForum) {
    maybeOpenForum();
    setInterval(maybeOpenForum, 10 * 60 * 1000);
    return;
  }

  if (doneToday() && load().stage !== 'browse' && load().stage !== 'collect') return;
  if (isForumHome) {
    setTimeout(startRun, rand(1500, 3000));
  } else if (isBoard) {
    collectThreads();
  } else if (isThread) {
    browseThread();
  }
})();
