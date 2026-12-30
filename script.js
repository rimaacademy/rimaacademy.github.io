// Müraciətin surəti RİMA panelinə (Supabase) yazılır. Açar açıqdır, yalnız crm_giris funksiyasını çağıra bilir.
window.rimaCrm = async (d) => {
  const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => /^utm_(source|medium|campaign|content|term)$/.test(k)));
  const govde = { sehife: location.href.split(/[?#]/)[0], utm, ...d };
  if (/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)) { (window.__crmSinaq = window.__crmSinaq || []).push(govde); return true; }
  try {
    const r = await fetch('https://awmbxktektjeaqlmfhzh.supabase.co/rest/v1/rpc/crm_giris', { method: 'POST', keepalive: true, headers: { apikey: 'sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM', 'content-type': 'application/json' }, body: JSON.stringify({ d: govde }) });
    return r.ok && (await r.json()) === true;
  } catch { return false; }
};

// Menyu menyu.js faylındadır

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  const icon = button?.querySelector('b');

  button?.addEventListener('click', () => {
    const willOpen = !item.classList.contains('is-open');

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove('is-open');
      const otherButton = otherItem.querySelector('.faq-question');
      const otherIcon = otherButton?.querySelector('b');
      otherButton?.setAttribute('aria-expanded', 'false');
      if (otherIcon) otherIcon.textContent = '+';
    });

    if (willOpen) {
      item.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      if (icon) icon.textContent = '−';
    }
  });
});

// Lead form: two directions (marketing service / academy)
const registrationForm = document.querySelector('#registration-form');
const formMessage = document.querySelector('#form-message');
const submitButton = registrationForm?.querySelector('.submit-btn');
const leadRadios = document.querySelectorAll('input[name="lead_type"]');
const formGroups = document.querySelectorAll('.form-group[data-group]');
const serviceSelect = document.querySelector('#service-select');
const courseSelect = document.querySelector('#course-select');
const selectedLabel = document.querySelector('#selected-label');
const selectedName = document.querySelector('#selected-program-name');

window.dataLayer = window.dataLayer || [];

function currentLeadType() {
  return document.querySelector('input[name="lead_type"]:checked')?.value || 'service';
}

function updateSelectedBox() {
  const type = currentLeadType();
  if (selectedLabel) selectedLabel.textContent = type === 'academy' ? 'Seçilmiş proqram' : 'Seçilmiş xidmət';
  if (selectedName) selectedName.textContent = type === 'academy' ? courseSelect?.value : serviceSelect?.value;
}

function setLeadType(type) {
  leadRadios.forEach((radio) => { radio.checked = radio.value === type; });
  formGroups.forEach((group) => {
    const active = group.dataset.group === type;
    group.hidden = !active;
    group.disabled = !active;
  });
  updateSelectedBox();
}

function selectOption(select, value) {
  if (!select || !value) return;
  const match = Array.from(select.options).find((option) => option.value === value || option.text === value);
  if (match) select.value = match.value;
}

leadRadios.forEach((radio) => radio.addEventListener('change', () => setLeadType(radio.value)));
serviceSelect?.addEventListener('change', updateSelectedBox);
courseSelect?.addEventListener('change', updateSelectedBox);

document.querySelectorAll('.choose-course').forEach((button) => {
  button.addEventListener('click', () => {
    setLeadType('academy');
    selectOption(courseSelect, button.dataset.course);
    updateSelectedBox();
    window.dataLayer.push({ event: 'select_program', lead_type: 'academy', interest: courseSelect?.value || button.dataset.course });
  });
});

document.querySelectorAll('.choose-service').forEach((button) => {
  button.addEventListener('click', () => {
    setLeadType('service');
    selectOption(serviceSelect, button.dataset.service);
    updateSelectedBox();
    window.dataLayer.push({ event: 'select_program', lead_type: 'service', interest: serviceSelect?.value || button.dataset.service });
  });
});

document.querySelectorAll('[data-lead]').forEach((link) => {
  link.addEventListener('click', () => setLeadType(link.dataset.lead));
});

document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
  link.addEventListener('click', () => window.dataLayer.push({ event: 'whatsapp_click' }));
});

setLeadType(currentLeadType());

// Formaya keçid. Yaxındırsa yumşaq sürüşür, uzaqdırsa birbaşa açılır ki, onlarla ekran gözləmək lazım olmasın
window.rimaForma = () => {
  const c = document.querySelector('#contact');
  c?.scrollIntoView({ behavior: Math.abs(c.getBoundingClientRect().top) > innerHeight * 2 ? 'instant' : 'smooth' });
};
document.querySelectorAll('a[href="#contact"]').forEach((link) => link.addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  history.pushState(null, '', '#contact');
  window.rimaForma();
}));

// Daxili səhifədən seçimlə gələndə (./?sec=...#contact) formanı əvvəlcədən doldur
const secim = registrationForm && new URLSearchParams(location.search).get('sec');
if (secim) {
  const kurs = Array.from(courseSelect?.options || []).some((o) => o.text === secim);
  setLeadType(kurs ? 'academy' : 'service');
  selectOption(kurs ? courseSelect : serviceSelect, secim);
  updateSelectedBox();
}

registrationForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  formMessage?.classList.remove('is-success', 'is-error');

  if (!registrationForm.checkValidity()) {
    registrationForm.reportValidity();

    if (formMessage) {
      formMessage.textContent =
        'Zəhmət olmasa bütün məcburi xanaları düzgün doldurun.';
      formMessage.classList.add('is-error');
    }

    return;
  }

  const formData = new FormData(registrationForm);
  const originalButtonContent = submitButton?.innerHTML;
  const leadType = currentLeadType();
  const interest = leadType === 'academy' ? courseSelect?.value : serviceSelect?.value;

  formData.append('_subject', leadType === 'academy'
    ? `RİMA Academy — Yeni qeydiyyat: ${interest}`
    : `RİMA Agency — Yeni xidmət müraciəti: ${interest}`);
  formData.append('_replyto', formData.get('email'));

  try {
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML =
        'Göndərilir... <span aria-hidden="true">↗</span>';
    }

    if (formMessage) {
      formMessage.textContent = 'Müraciətiniz göndərilir...';
    }

    formData.append('page', window.location.href.split('#')[0]);

    const partnyor = document.querySelector('.el-h [data-hub="partner"][aria-pressed="true"]');
    const crm = window.rimaCrm({
      menbe: 'sayt', website: formData.get('website') || '', ad: formData.get('name'), telefon: formData.get('phone'), email: formData.get('email'),
      sirket: formData.get('company') || '', budce: formData.get('budget') || '', maraq: interest || '', metn: formData.get('message') || '', reklam: formData.get('reklam') ? 'true' : '',
      istiqamet: leadType === 'academy' ? 'akademiya' : partnyor ? 'partner' : 'biznes'
    });

    // 1) Google Sheets (Apps Script) — əsas kanal
    let sent = false;
    try {
      const response = await fetch(registrationForm.action, {
        method: 'POST',
        body: new URLSearchParams(formData)
      });
      const result = await response.json();
      sent = response.ok && result.ok === true;
    } catch (sheetError) {
      console.warn('Sheets göndərilmədi, ehtiyat kanala keçilir', sheetError);
    }

    // 2) Formspree — ehtiyat kanal
    if (!sent && registrationForm.dataset.fallback) {
      try {
        const fallback = await fetch(registrationForm.dataset.fallback, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });
        sent = fallback.ok;
      } catch (fallbackError) {
        console.warn('Ehtiyat kanal cavab vermədi', fallbackError);
      }
    }

    // 3) Hər iki kanal düşübsə, panelə yazılması kifayətdir
    if (!sent) sent = await crm;

    if (!sent) {
      throw new Error('Form göndərilmədi');
    }

    if (formMessage) {
      formMessage.textContent =
        'Müraciətiniz uğurla göndərildi. Tezliklə sizinlə əlaqə saxlanılacaq.';
      formMessage.classList.add('is-success');
    }

    window.dataLayer.push({ event: 'generate_lead', lead_type: leadType, interest });

    registrationForm.reset();
    setLeadType(leadType);
  } catch (error) {
    console.error(error);

    if (formMessage) {
      formMessage.textContent =
        'Müraciət göndərilmədi. Zəhmət olmasa yenidən cəhd edin.';
      formMessage.classList.add('is-error');
    }
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.innerHTML =
        originalButtonContent ||
        'Müraciəti göndər <span aria-hidden="true">↗</span>';
    }
  }
});

// External footer links from config.js
const cfg = window.RIMA_CONFIG || {};
document.querySelectorAll('[data-config-link]').forEach((link) => {
  const key = link.dataset.configLink;
  const value = cfg[key];
  if (!value || value === '#') return;
  link.href = key === 'contactEmail' ? `mailto:${value}` : value;
});

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();
