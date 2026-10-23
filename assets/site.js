// LEMESY B2B site — navigation, product prefill, and RFQ form delivery
document.querySelector('.menu')?.addEventListener('click', () => {
  document.querySelector('.links')?.classList.toggle('open');
});

document.querySelectorAll('[data-product]').forEach((a) => {
  a.addEventListener('click', () => sessionStorage.setItem('lemesy-product', a.dataset.product));
});

const product =
  new URLSearchParams(location.search).get('product') ||
  sessionStorage.getItem('lemesy-product');
if (product) {
  const el = document.querySelector('[name="product"]');
  if (el) el.value = product;
}

const form = document.querySelector('#rfq');
if (form) {
  const status = document.querySelector('#status');
  const btn = form.querySelector('button[type="submit"]');

  const setStatus = (msg, cls) => {
    if (!status) return;
    status.textContent = msg;
    status.className = cls === 'ok' ? 'ok' : cls === 'err' ? 'err' : 'muted';
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const data = {};
    f.forEach((v, k) => { data[k] = String(v).trim(); });

    // FormSubmit AJAX endpoint (already activated for cynthiasu@lemesy.com)
    data._subject = 'LEMESY Website Inquiry — ' + (data.product || 'General');
    data._template = 'table';
    data._captcha = 'false';

    if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'SENDING…'; }
    setStatus('Sending your inquiry…', '');

    try {
      const res = await fetch('https://formsubmit.co/ajax/cynthiasu@lemesy.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === 'false') throw new Error(json.message || 'failed');
      setStatus('Thank you — your inquiry has been sent. We will reply within 1 business day.', 'ok');
      form.reset();
    } catch (err) {
      setStatus('Submission failed. Please email cynthiasu@lemesy.com directly and we will follow up.', 'err');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'SEND INQUIRY ↗'; }
    }
  });
}
