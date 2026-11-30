// Site behaviour: header, menu, mobile call bar, conversion tracking, before/after, estimator, booking form.
declare global { interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] } }

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

function track(event: string, params: Record<string, unknown> = {}) {
  window.gtag?.('event', event, params);
  window.dataLayer?.push({ event, ...params });
}

// Header shadow once the page scrolls
const header = $('[data-header]');
if (header) {
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Mobile menu
const menuBtn = $<HTMLButtonElement>('[data-menu]');
const mobileNav = $('#mobile-nav');
if (menuBtn && mobileNav) {
  const set = (open: boolean) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileNav.dataset.open = String(open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => set(menuBtn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
  $$('a', mobileNav).forEach((a) => a.addEventListener('click', () => set(false)));
}

// Mobile call bar: hide it while a booking form or the hero buttons are on screen
const callbar = $('[data-callbar]');
const watch = $$('[data-hide-callbar], form[data-booking]');
if (callbar && watch.length && 'IntersectionObserver' in window) {
  const visible = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    callbar.dataset.hidden = String(visible.size > 0);
  }, { threshold: 0.15 });
  watch.forEach((el) => io.observe(el));
}

// Conversion tracking: every call / text tap
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="tel:"], a[href^="sms:"], a[href^="mailto:"]');
  if (!a) return;
  const kind = a.href.startsWith('tel:') ? 'phone_call_click' : a.href.startsWith('sms:') ? 'sms_click' : 'email_click';
  track(kind, { link_location: a.dataset.where || 'page', page_path: location.pathname });
});

// Before / after slider
$$('[data-ba]').forEach((ba) => {
  const input = $<HTMLInputElement>('input[type=range]', ba)!;
  const set = () => ba.style.setProperty('--pos', `${input.value}%`);
  input.addEventListener('input', set);
  set();
});

// Estimator
const money = (n: number) => '$' + n.toLocaleString('en-US');
$$<HTMLFormElement>('[data-estimator]').forEach((form) => {
  const data = JSON.parse(form.dataset.estimator || '{}');
  const out = $('[data-est-price]', form)!;
  const detail = $('[data-est-detail]', form)!;
  const val = (n: string) => (form.elements.namedItem(n) as RadioNodeList | null)?.value || '';
  const update = () => {
    const service = val('service');
    $$<HTMLFieldSetElement>('fieldset[data-show]', form).forEach((fs) => {
      fs.hidden = !(service === 'both' || fs.dataset.show === service);
    });
    let lo = 0, hi = 0, plus = false;
    if (service !== 'solar') {
      const [a, b] = data.gutter[val('stories') || '2'][val('trees') || 'heavy'];
      lo += a; hi += b; plus = plus || val('stories') === '3';
    }
    if (service !== 'gutter') {
      const [a, b] = data.solar[val('panels') || 'm'];
      lo += a; hi += b; plus = plus || val('panels') === 'l';
    }
    out.textContent = `${money(lo)}–${money(hi)}${plus ? '+' : ''}`;
    detail.textContent =
      service === 'solar' ? 'Panels washed with purified water and soft brushes, no soap residue.'
      : service === 'both' ? 'Gutters, downspouts and panels in one visit, one trip charge.'
      : 'Gutters cleared, downspouts flushed, debris hauled away.';
  };
  form.addEventListener('change', update);
  form.addEventListener('submit', () => {
    track('estimate_to_booking', { service: val('service'), price: out.textContent });
    const est = document.createElement('input');
    est.type = 'hidden'; est.name = 'estimate'; est.value = out.textContent || '';
    form.appendChild(est);
  });
  update();
});

// Booking form
const today = new Date();
const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$$<HTMLInputElement>('[data-min-today]').forEach((i) => (i.min = iso));

$$<HTMLFormElement>('form[data-booking]').forEach((form) => {
  // Prefill from the estimator (/book?service=…&stories=…&area=…&estimate=…)
  const q = new URLSearchParams(location.search);
  const svc = q.get('service');
  const svcMap: Record<string, string> = { gutter: 'Gutter cleaning', solar: 'Solar panel cleaning', both: 'Gutters + solar' };
  if (svc && svcMap[svc]) {
    const r = form.querySelector<HTMLInputElement>(`input[name=service][value="${svcMap[svc]}"]`);
    if (r) r.checked = true;
  }
  const st = q.get('stories');
  const storiesSel = form.querySelector<HTMLSelectElement>('select[name=stories]');
  if (st && storiesSel) storiesSel.value = st === '1' ? '1 story' : st === '3' ? '3+ stories or steep roof' : '2 stories';
  const area = q.get('area');
  const areaSel = form.querySelector<HTMLSelectElement>('select[name=area]');
  if (area && areaSel && Array.from(areaSel.options).some((o) => o.value === area)) areaSel.value = area;
  const estField = form.querySelector<HTMLInputElement>('[data-estimate-field]');
  if (estField && q.get('estimate')) estField.value = q.get('estimate')!;

  const status = $('[data-status]', form)!;
  const btn = $<HTMLButtonElement>('[data-submit]', form)!;
  const errors: Record<string, string> = {
    name: 'Write your name so we know who to ask for.',
    phone: 'Add a phone number we can text, like 805-555-0123.',
    area: 'Choose your city or neighborhood.',
  };
  const validate = () => {
    let ok = true;
    for (const name of Object.keys(errors)) {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
      const msg = $(`[data-err="${name}"]`, form)!;
      let bad = !el.value.trim();
      if (name === 'phone' && !bad) bad = el.value.replace(/\D/g, '').length < 10;
      el.setAttribute('aria-invalid', String(bad));
      msg.textContent = bad ? errors[name] : '';
      if (bad && ok) el.focus();
      ok = ok && !bad;
    }
    return ok;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const fd = new FormData(form);
    if (fd.get('_gotcha')) return;
    const done = () => {
      form.dataset.sent = 'true';
      $('[data-done]', form)?.focus();
      track('generate_lead', { method: form.action ? 'formspree' : 'sms', service: String(fd.get('service')) });
    };
    // No Formspree ID configured: hand the request to the phone's messages app, pre-written.
    if (!form.getAttribute('action')) {
      const body = [
        `${form.dataset.kind || 'Booking'} request: ${fd.get('service')}`,
        `Name: ${fd.get('name')}`,
        `Area: ${fd.get('area')}${fd.get('street') ? ', ' + fd.get('street') : ''}`,
        fd.get('stories') ? `Home: ${fd.get('stories')}` : '',
        fd.get('date') ? `Day: ${fd.get('date')} ${fd.get('time') || ''}` : fd.get('time') ? `Time: ${fd.get('time')}` : '',
        fd.get('estimate') ? `Estimate seen: ${fd.get('estimate')}` : '',
        fd.get('notes') ? `Notes: ${fd.get('notes')}` : '',
      ].filter(Boolean).join('\n');
      location.href = `${form.dataset.sms}?&body=${encodeURIComponent(body)}`;
      status.dataset.state = 'ok';
      status.textContent = 'Your messages app is opening with the request filled in. Press send and we’ll text you back.';
      track('generate_lead', { method: 'sms', service: String(fd.get('service')) });
      return;
    }
    btn.disabled = true;
    status.dataset.state = '';
    status.textContent = 'Sending your request…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      status.textContent = '';
      done();
    } catch {
      status.dataset.state = 'err';
      status.textContent = 'That did not send. Check your connection and try again, or call us.';
    } finally {
      btn.disabled = false;
    }
  });
});

export {};
