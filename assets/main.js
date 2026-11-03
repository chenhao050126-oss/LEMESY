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
  window.setTimeout(() => { if (!failed && v.readyState === 0 && !v.videoWidth) fail(); }, 8000);
}
