const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
const names={chairs:'Massage Chairs',cushions:'Massage Cushions',pillows:'Massage Pillows',compression:'Air Compression',foot:'Foot Massagers',mats:'Massage Mattresses'};
const chosen=names[new URLSearchParams(location.search).get('product')];
if(chosen)document.querySelectorAll('[name=product]').forEach(s=>s.value=chosen);
function fileToBase64(file){
  return new Promise(function(resolve,reject){
    var r=new FileReader();
    r.onload=function(){var s=String(r.result||'');resolve(s.slice(s.indexOf(',')+1))};
    r.onerror=reject;
    r.readAsDataURL(file);
  });
}
document.querySelector('#inquiry-form')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const status=document.querySelector('#form-status');
  const button=form.querySelector('button[type=submit]');
  const fileInput=form.querySelector('input[type=file]');
  const file=fileInput&&fileInput.files&&fileInput.files[0];
  if(button)button.disabled=true;
  if(status){status.textContent='Sending your inquiry…';status.className=''}
  const data={};
  new FormData(form).forEach(function(v,k){
    if(k==='attachment')return;
    const val=String(v).trim();
    if(val)data[k]=val;
  });
  try{
    if(file){
      if(file.size>5*1024*1024)throw new Error('FILE_TOO_BIG');
      data.attachment={filename:file.name,content:await fileToBase64(file)};
    }
    const res=await fetch('/api/inquiry',{
      method:'POST',
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify(data)
    });
    let j={};try{j=await res.json()}catch(err){}
    if(!res.ok||!j.ok)throw new Error(j.error||'Unable to send.');
    if(status){status.textContent='Thank you — your inquiry has been sent. We reply within 1 business day.';status.className='ok'}
    lemesyTrack('inquiry_submit',{product:data.product||'none',page:location.pathname});
    form.reset();
    if(fileInput)fileInput.value='';
  }catch(err){
    const note=(err&&err.message==='FILE_TOO_BIG')?'The reference image is over 5 MB - remove it, or attach it to the email. ':'';
    if(status){
      const lines=[
        'Name: '+(data.name||''),
        'Company: '+(data.company||''),
        'Email: '+(data.email||''),
        'WhatsApp / Phone: '+(data.phone||''),
        'Product type: '+(data.product||''),
        'Estimated quantity: '+(data.quantity||''),
        '',
        'Requirements:',
        (data.message||data.requirements||'')
      ].join(String.fromCharCode(10));
      const subj='Website inquiry - '+(data.product||'')+' - '+(data.name||'');
      const href='mailto:cynthiasu@lemesy.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines);
      status.innerHTML=note+'Sending failed automatically. <a href="'+href+'">Click here to send the same details by email</a> - your message is already filled in. We reply within 1 business day.';
      status.className='err';
    }
  }finally{if(button)button.disabled=false}
});

// OEM video: fall back to the still image if no video file is available
const oemVideo = document.querySelector('.oem-video');
if (oemVideo) {
  const v = oemVideo.querySelector('video');
  let failed = false;
  const fail = () => { if (failed) { return } failed = true; oemVideo.classList.add('video-missing') };
  v.addEventListener('error', fail);
  v.querySelectorAll('source').forEach((s) => s.addEventListener('error', () => {
    if (v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) fail();
  }));
}

/* A CLOSER LOOK — factory gallery carousel */
(function () {
  var rail = document.getElementById('closer-rail');
  if (!rail) { return }
  var items = rail.querySelectorAll('.closer-item');
  var total = items.length;
  if (total < 2) { return }
  var dots = document.querySelectorAll('.closer-dots button');
  var idxEl = document.getElementById('closer-idx');
  var prev = document.getElementById('closer-prev');
  var next = document.getElementById('closer-next');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var target = 0;
  var lock = 0;

  function behavior() { return reduce.matches ? 'auto' : 'smooth' }
  function step() { return items[1].offsetLeft - items[0].offsetLeft }
  function maxScroll() { return Math.max(0, rail.scrollWidth - rail.clientWidth) }

  function paint() {
    if (idxEl) { idxEl.textContent = (target + 1 < 10 ? '0' : '') + (target + 1) }
    for (var d = 0; d < dots.length; d++) {
      dots[d].setAttribute('aria-current', d === target ? 'true' : 'false');
    }
    if (prev) { prev.disabled = target <= 0 }
    if (next) { next.disabled = target >= total - 1 }
  }

  function to(i) {
    target = Math.max(0, Math.min(total - 1, i));
    var left = Math.min(items[target].offsetLeft - items[0].offsetLeft, maxScroll());
    lock = Date.now() + 800;
    rail.scrollTo({ left: left, behavior: behavior() });
    paint();
  }

  function fromScroll() {
    if (Date.now() < lock) { return }
    var i = Math.round(rail.scrollLeft / step());
    if (rail.scrollLeft >= maxScroll() - 4) { i = total - 1 }
    i = Math.max(0, Math.min(total - 1, i));
    if (i !== target) { target = i; paint() }
  }

  if (prev) { prev.addEventListener('click', function () { to(target - 1) }) }
  if (next) { next.addEventListener('click', function () { to(target + 1) }) }
  for (var d = 0; d < dots.length; d++) {
    (function (k) {
      dots[k].addEventListener('click', function () { to(k) });
    })(d);
  }
  rail.addEventListener('scroll', function () {
    window.clearTimeout(rail._t);
    rail._t = window.setTimeout(fromScroll, 90);
  }, { passive: true });
  rail.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); to(target + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); to(target - 1) }
  });
  window.addEventListener('resize', function () {
    rail.scrollTo({ left: Math.min(items[target].offsetLeft - items[0].offsetLeft, maxScroll()), behavior: 'auto' });
  });
  paint();
})();

/* consolidated nav — product categories dropdown */
(function () {
  var drop = document.querySelector('.nav-drop');
  if (!drop) { return }
  var toggle = drop.querySelector('.nav-drop-toggle');
  if (!toggle) { return }
  function close() {
    drop.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var open = drop.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) {
    if (!drop.contains(e.target)) { close() }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { close() }
  });
})();

/* product gallery + listing search */
(function () {
  var shot = document.getElementById('pdp-shot');
  var thumbs = document.querySelectorAll('.pdp-thumb');
  if (shot && thumbs.length) {
    for (var i = 0; i < thumbs.length; i++) {
      (function (b) {
        b.addEventListener('click', function () {
          var src = b.getAttribute('data-src');
          if (!src) { return }
          shot.src = src;
          for (var k = 0; k < thumbs.length; k++) { thumbs[k].classList.remove('is-active') }
          b.classList.add('is-active');
        });
      })(thumbs[i]);
    }
  }

  var input = document.getElementById('prod-search');
  var grid = document.getElementById('prod-grid');
  if (!input || !grid) { return }
  var cards = grid.querySelectorAll('.pcard');
  var count = document.getElementById('prod-count');
  var countLine = document.getElementById('prod-count-line');
  function renderCount(n) {
    if (countLine) {
      countLine.innerHTML = '<b id="prod-count">' + n + '</b> product selection' + (n === 1 ? '' : 's');
      count = document.getElementById('prod-count');
    } else if (count) {
      count.textContent = String(n);
    }
  }
  renderCount(cards.length);
  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    for (var j = 0; j < cards.length; j++) {
      var hay = (cards[j].getAttribute('data-name') || '') + ' ' + (cards[j].textContent || '');
      var hit = !q || hay.toLowerCase().indexOf(q) !== -1;
      cards[j].style.display = hit ? '' : 'none';
      if (hit) { shown++ }
    }
    renderCount(shown);
  });
})();

/* certificates carousel — autoplay */
(function () {
  var rail = document.getElementById('certs-rail');
  if (!rail) { return }
  var items = rail.querySelectorAll('.cert-card');
  var total = items.length;
  if (total < 2) { return }
  var dotBox = document.querySelector('.certs-dots');
  var idxEl = document.getElementById('certs-idx');
  var totalEl = document.getElementById('certs-total');
  var prev = document.getElementById('certs-prev');
  var next = document.getElementById('certs-next');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var target = 0;
  var pages = 1;
  var lock = 0;
  var timer = null;
  var paused = false;

  function behavior() { return reduce.matches ? 'auto' : 'smooth' }
  function step() { return items[1].offsetLeft - items[0].offsetLeft }
  function maxScroll() { return Math.max(0, rail.scrollWidth - rail.clientWidth) }
  function maxPage() { return Math.max(0, Math.round(maxScroll() / step())) }

  function buildDots() {
    pages = maxPage() + 1;
    if (!dotBox) { return }
    var html = '';
    for (var i = 0; i < pages; i++) {
      html += '<button type="button" aria-label="Go to page ' + (i + 1) + '" aria-current="false"></button>';
    }
    dotBox.innerHTML = html;
    var btns = dotBox.querySelectorAll('button');
    for (var k = 0; k < btns.length; k++) {
      (function (n) { btns[n].addEventListener('click', function () { to(n); restart() }) })(k);
    }
    if (totalEl) { totalEl.textContent = pages < 10 ? '0' + pages : String(pages) }
  }

  function paint() {
    if (idxEl) { idxEl.textContent = (target + 1 < 10 ? '0' : '') + (target + 1) }
    var dots = dotBox ? dotBox.querySelectorAll('button') : [];
    for (var d = 0; d < dots.length; d++) {
      dots[d].setAttribute('aria-current', d === target ? 'true' : 'false');
    }
    if (prev) { prev.disabled = target <= 0 }
    if (next) { next.disabled = target >= pages - 1 }
  }

  function to(i) {
    target = Math.max(0, Math.min(pages - 1, i));
    var left = Math.min(target * step(), maxScroll());
    lock = Date.now() + 800;
    rail.scrollTo({ left: left, behavior: behavior() });
    paint();
  }

  function fromScroll() {
    if (Date.now() < lock) { return }
    var i = Math.round(rail.scrollLeft / step());
    i = Math.max(0, Math.min(pages - 1, i));
    if (i !== target) { target = i; paint() }
  }

  function tick() {
    if (paused || document.hidden) { return }
    to(target >= pages - 1 ? 0 : target + 1);
  }
  function start() {
    if (reduce.matches || pages < 2) { return }
    window.clearInterval(timer);
    timer = window.setInterval(tick, 4500);
  }
  function restart() { window.clearInterval(timer); start() }
  function stop() { window.clearInterval(timer); timer = null }

  buildDots();
  paint();
  start();

  if (prev) { prev.addEventListener('click', function () { to(target - 1); restart() }) }
  if (next) { next.addEventListener('click', function () { to(target + 1); restart() }) }
  rail.addEventListener('scroll', function () {
    window.clearTimeout(rail._t);
    rail._t = window.setTimeout(fromScroll, 90);
  }, { passive: true });
  rail.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); to(target + 1); restart() }
    if (e.key === 'ArrowLeft') { e.preventDefault(); to(target - 1); restart() }
  });
  rail.addEventListener('mouseenter', function () { paused = true });
  rail.addEventListener('mouseleave', function () { paused = false });
  rail.addEventListener('focusin', function () { paused = true });
  rail.addEventListener('focusout', function () { paused = false });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { stop() } else { start() } });
  window.addEventListener('resize', function () {
    buildDots();
    target = Math.min(target, pages - 1);
    rail.scrollTo({ left: target * step(), behavior: 'auto' });
    paint();
    restart();
  });
})();

/* header shadow on scroll */
(function () {
  var hdr = document.querySelector('header');
  if (!hdr) { return }
  function onScroll() {
    if (window.scrollY > 8) { hdr.classList.add('is-stuck') }
    else { hdr.classList.remove('is-stuck') }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- interaction events: WhatsApp clicks + inquiry submits ----
   Destinations: Microsoft Clarity (clarity('event')), GA4 (gtag) when enabled,
   and always a beacon to /api/track for end-to-end verification.
   Clarity has no event properties, so the placement is folded into the event
   name (whatsapp_click_float / _footer / _card / _page) to keep counts split. */
function lemesyTrack(name, props) {
  props = props || {};
  var clarityName = name + (props.location ? '_' + props.location : '');
  try { if (typeof window.clarity === 'function') window.clarity('event', clarityName) } catch (e) {}
  try { if (typeof window.gtag === 'function') window.gtag('event', name, props) } catch (e) {}
  try {
    var payload = JSON.stringify({ n: name, p: props, u: location.pathname, t: Date.now() });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', new Blob([payload], { type: 'application/json' }));
    } else if (window.fetch) {
      fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
    }
  } catch (e) {}
}
window.lemesyTrack = lemesyTrack;

/* Delegated capture-phase click listener: catches every wa.me link, including
   the floating button, the footer link, the OEM/ODM cards and inline links. */
document.addEventListener('click', function (e) {
  var t = e.target;
  var a = t && t.closest ? t.closest('a[href*="wa.me"]') : null;
  if (!a) return;
  var where = 'page';
  if (a.closest('.wa-float')) where = 'float';
  else if (a.closest('.footer-wa')) where = 'footer';
  else if (a.closest('.path-card')) where = 'card';
  else if (a.closest('.inq-touch')) where = 'contact';
  lemesyTrack('whatsapp_click', { location: where });
}, true);

/* Mark inquiry form engagement without sending anything personal. */
(function () {
  var f = document.querySelector('#inquiry-form');
  if (!f) return;
  var started = false;
  f.addEventListener('input', function () {
    if (started) return;
    started = true;
    lemesyTrack('inquiry_start', {});
  }, { once: false });
})();
