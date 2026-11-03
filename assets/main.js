const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
const names={chairs:'Massage Chairs',cushions:'Massage Cushions',pillows:'Massage Pillows',compression:'Air Compression',foot:'Foot Massagers',mats:'Massage Mattresses'};
const chosen=names[new URLSearchParams(location.search).get('product')];
if(chosen)document.querySelectorAll('select[name=product]').forEach(s=>s.value=chosen);
document.querySelector('#inquiry-form')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget,status=document.querySelector('#form-status'),button=form.querySelector('button[type=submit]');
  if(button)button.disabled=true;
  if(status){status.textContent='Sending your inquiry…';status.className=''}
  const fd=new FormData(form),data={};
  fd.forEach((v,k)=>{const val=String(v).trim();if(val&&k!=='website')data[k]=val});
  data._subject='LEMESY Website Inquiry — '+(data.product||'General');
  data._template='table';
  try{
    const res=await fetch('https://formsubmit.co/ajax/cynthiasu@lemesy.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    let j={};try{j=await res.json()}catch{}
    if(!res.ok)throw new Error(j.message||'Unable to send. Please try again later.');
    if(status){status.textContent='Thank you — your inquiry has been sent. We reply within 1 business day.';status.className='ok'}
    form.reset();
  }catch(err){
    if(status){status.textContent='Submission failed. Please email cynthiasu@lemesy.com directly.';status.className='err'}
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

  function behavior() { return reduce.matches ? 'auto' : 'smooth' }
  function step() { return items[1].offsetLeft - items[0].offsetLeft }
  function current() {
    var i = Math.round(rail.scrollLeft / step());
    return Math.max(0, Math.min(total - 1, i));
  }
  function sync() {
    var i = current();
    if (idxEl) { idxEl.textContent = (i + 1 < 10 ? '0' : '') + (i + 1) }
    for (var d = 0; d < dots.length; d++) {
      dots[d].setAttribute('aria-current', d === i ? 'true' : 'false');
    }
    if (prev) { prev.disabled = rail.scrollLeft <= 2 }
    if (next) { next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2 }
  }
  function to(i) {
    i = Math.max(0, Math.min(total - 1, i));
    rail.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: behavior() });
  }

  if (prev) { prev.addEventListener('click', function () { to(current() - 1) }) }
  if (next) { next.addEventListener('click', function () { to(current() + 1) }) }
  for (var d = 0; d < dots.length; d++) {
    (function (k) {
      dots[k].addEventListener('click', function () { to(k) });
    })(d);
  }
  rail.addEventListener('scroll', function () {
    window.clearTimeout(rail._t);
    rail._t = window.setTimeout(sync, 70);
  }, { passive: true });
  rail.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); to(current() + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); to(current() - 1) }
  });
  window.addEventListener('resize', sync);
  sync();
})();
