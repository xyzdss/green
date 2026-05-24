/* ============================================================
   数商兴农·云上新农人 — 共享脚本
   ============================================================ */

// ---------- Scroll progress bar ----------
(function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = Math.min(progress, 100) + '%';
  });
})();

// ---------- Navbar scroll effect ----------
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
})();

// ---------- Mobile menu toggle ----------
function toggleMenu() {
  document.querySelector('.nav-links')?.classList.toggle('active');
}
document.addEventListener('click', function(e) {
  const links = document.querySelector('.nav-links');
  if (!links || !links.classList.contains('active')) return;
  if (!e.target.closest('.navbar')) {
    links.classList.remove('active');
  }
});
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.querySelector('.nav-links')?.classList.remove('active');
  });
});

// ---------- Smooth anchor scroll (fallback) ----------
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var targetId = this.getAttribute('href');
    if (targetId === '#') return;
    var target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---------- Active nav link via Intersection Observer ----------
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function(link) { link.classList.remove('active'); });
        var active = document.querySelector('.nav-links a[href="#' + entry.target.id + '"]');
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-50% 0px -45% 0px' });

  sections.forEach(function(s) { observer.observe(s); });
})();

// ---------- Reveal on scroll ----------
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(function(el) { observer.observe(el); });
})();

// ---------- Count-up animation ----------
function countUp(el, target, duration, suffix) {
  var start = 0;
  var startTime = null;
  suffix = suffix || '';

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    var current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(step);
}

(function initCounters() {
  var counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length === 0) return;

  var started = new Set();
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !started.has(entry.target)) {
        started.add(entry.target);
        var target = parseFloat(entry.target.getAttribute('data-target'));
        var duration = parseInt(entry.target.getAttribute('data-duration') || '2000');
        var suffix = entry.target.getAttribute('data-suffix') || '';
        countUp(entry.target, target, duration, suffix);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(c) { observer.observe(c); });
})();

// ---------- Hero particles ----------
(function createParticles() {
  var container = document.querySelector('.hero-particles');
  if (!container) return;

  var emojis = ['🍎', '🥝', '🍑', '🌾', '🍂', '⬡', '✦', '◆', '●'];
  var fragment = document.createDocumentFragment();

  for (var i = 0; i < 22; i++) {
    var span = document.createElement('span');
    span.className = 'particle';
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = Math.random() * 100 + '%';
    span.style.animationDelay = Math.random() * 12 + 's';
    span.style.animationDuration = (10 + Math.random() * 14) + 's';
    span.style.fontSize = (14 + Math.random() * 18) + 'px';
    fragment.appendChild(span);
  }

  container.appendChild(fragment);
})();

// ---------- Form submit ----------
function handleSubmit(event) {
  event.preventDefault();
  var form = event.target;
  var btn = form.querySelector('button[type="submit"]');
  var originalText = btn ? btn.textContent : '';
  if (btn) {
    btn.textContent = '✓ 提交成功';
    btn.style.background = 'linear-gradient(135deg, #4CAF50, #66BB6A)';
    btn.disabled = true;
    setTimeout(function() {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }
  form.reset();
}

// ---------- Traceability query simulation ----------
function handleTraceQuery(event) {
  if (event) event.preventDefault();
  var input = document.querySelector('.trace-input-group input');
  var results = document.getElementById('traceResults');
  var code = input ? input.value.trim() : '';

  if (!code) {
    alert('请输入溯源码');
    return;
  }

  // Simulate loading
  var btn = document.querySelector('.trace-input-group .btn');
  if (btn) {
    btn.textContent = '查询中...';
    btn.disabled = true;
  }

  setTimeout(function() {
    if (results) {
      results.classList.add('visible');
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // Fill in mock data with the query code
    var codeSpans = document.querySelectorAll('.trace-code-display');
    codeSpans.forEach(function(span) { span.textContent = code; });

    if (btn) {
      btn.textContent = '立即溯源';
      btn.disabled = false;
    }
  }, 800);
}

// ---------- Digital Human Livestream Simulation ----------
(function initLivestream() {
  var danmakuLayer = document.getElementById('danmakuLayer');
  if (!danmakuLayer) return;

  var danmakuTexts = [
    '这个猕猴桃看着真不错！', '已下单，支持家乡农产品！', '陕西苹果最好吃！',
    '溯源码扫出来是真的果园哎', '买买买！', '主播讲得好实在',
    '产地直发就是放心', '这价格比超市便宜多了', '给爸妈也买一箱',
    '翠香猕猴桃yyds！', '花果村我去过，环境真好', '有溯源就是放心',
    '支持新农人！', '刚收到货，品质超好', '果断回购！',
    '👍👍👍', '直播间的家人们冲！', '原产地直发太香了'
  ];

  function spawnDanmaku() {
    var el = document.createElement('div');
    el.className = 'danmaku-item';
    el.textContent = danmakuTexts[Math.floor(Math.random() * danmakuTexts.length)];
    el.style.top = (5 + Math.random() * 55) + '%';
    el.style.animationDuration = (6 + Math.random() * 6) + 's';
    el.style.color = ['#fff', '#FFEB3B', '#80D8FF', '#FF8A80'][Math.floor(Math.random() * 4)];
    el.style.fontSize = (12 + Math.random() * 5) + 'px';
    danmakuLayer.appendChild(el);
    el.addEventListener('animationend', function() { el.remove(); });
  }

  setInterval(spawnDanmaku, 1500);
  for (var i = 0; i < 4; i++) { setTimeout(spawnDanmaku, i * 400); }

  // Scene cycling
  var scenes = [
    { label: '🍎 陕西苹果园 · 丰收采摘现场', bg: 'linear-gradient(160deg, #3E2723 0%, #4E342E 40%, #1A1A2E 80%)' },
    { label: '🥝 安康猕猴桃基地 · 实时分拣直播', bg: 'linear-gradient(160deg, #2D5A27 0%, #1B5E20 40%, #1A1A2E 80%)' },
    { label: '🏭 汉阴智慧云仓 · 冷链打包中', bg: 'linear-gradient(160deg, #1A237E 0%, #283593 40%, #1A1A2E 80%)' },
    { label: '📦 溯源码贴标 · 即将发出', bg: 'linear-gradient(160deg, #BF360C 0%, #E65100 30%, #1A1A2E 80%)' }
  ];
  var sceneIdx = 0;
  var sceneLabel = document.getElementById('liveSceneLabel');
  var liveScreen = document.querySelector('.live-screen');

  setInterval(function() {
    sceneIdx = (sceneIdx + 1) % scenes.length;
    if (sceneLabel) sceneLabel.textContent = scenes[sceneIdx].label;
    if (liveScreen) liveScreen.style.background = scenes[sceneIdx].bg;
  }, 6000);

  // Viewer count fluctuation
  var viewerEl = document.getElementById('liveViewers');
  var baseViewers = 3852;
  if (viewerEl) {
    setInterval(function() {
      var delta = Math.floor(Math.random() * 200) - 100;
      baseViewers = Math.max(3000, Math.min(5000, baseViewers + delta));
      viewerEl.textContent = '👁️ ' + baseViewers.toLocaleString() + ' 观看';
    }, 3000);
  }

  // Likes counter
  var likesEl = document.getElementById('liveLikes');
  var baseLikes = 12.8;
  if (likesEl) {
    setInterval(function() {
      baseLikes += Math.random() * 0.2;
      likesEl.textContent = (Math.floor(baseLikes * 10) / 10).toFixed(1) + '万';
    }, 4000);
  }

  // Duration counter
  var durationEl = document.getElementById('liveDuration');
  var startTime = Date.now() - (2 * 3600 + 35 * 60 + 18) * 1000;
  if (durationEl) {
    setInterval(function() {
      var elapsed = Math.floor((Date.now() - startTime) / 1000);
      var h = Math.floor(elapsed / 3600);
      var m = Math.floor((elapsed % 3600) / 60);
      var s = elapsed % 60;
      durationEl.textContent = '⏱️ ' + String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    }, 1000);
  }

  // Simulated chat messages
  var chatUsers = ['果果妈', '老陕味道', '北京张姐', '上海李哥', '吃货小王', '西安刘叔', '深圳吃货团'];
  var chatTexts = [
    '这猕猴桃看着真新鲜！', '已下单两箱支持家乡！', '扫码能看到产地信息吗？',
    '昨天买的今天都吃上了', '草莓什么时候上架？', '支持溯源！买得放心',
    '咱陕西苹果就是好', '给个链接呗', '包装很用心，好评！',
    '这个主播是AI数字人吗？好逼真啊', '666666', '从哪发货？几天能到？'
  ];
  var chatContainer = document.getElementById('chatMessages');
  if (chatContainer) {
    setInterval(function() {
      var user = chatUsers[Math.floor(Math.random() * chatUsers.length)];
      var text = chatTexts[Math.floor(Math.random() * chatTexts.length)];
      var msg = document.createElement('div');
      msg.className = 'chat-msg';
      msg.innerHTML = '<span class="chat-user">' + user + '：</span>' + text;
      chatContainer.appendChild(msg);
      if (chatContainer.children.length > 20) {
        chatContainer.removeChild(chatContainer.firstChild);
      }
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 2500);
  }
})();

// ---------- FAQ toggle ----------
function toggleFaq(el) {
  var answer = el.querySelector('.faq-answer, p');
  var icon = el.querySelector('.faq-icon');
  var isOpen = el.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(function(item) {
    item.classList.remove('open');
    var ans = item.querySelector('.faq-answer, p');
    var ic = item.querySelector('.faq-icon');
    if (ans) ans.style.maxHeight = '0';
    if (ic) ic.style.transform = 'rotate(0deg)';
  });

  if (!isOpen) {
    el.classList.add('open');
    if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
    if (icon) icon.style.transform = 'rotate(180deg)';
  }
}

// ---------- Initialize on DOM ready ----------
document.addEventListener('DOMContentLoaded', function() {
  // Set current year in footer
  var yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
