const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-menu');
const menuLinks = document.querySelectorAll('.main-menu a');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
}

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
});

menuLinks.forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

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
    window.dataLayer.push({ event: 'select_program', lead_type: 'academy', interest: courseSelect?.value });
  });
});

document.querySelectorAll('.choose-service').forEach((button) => {
  button.addEventListener('click', () => {
    setLeadType('service');
    selectOption(serviceSelect, button.dataset.service);
    updateSelectedBox();
    window.dataLayer.push({ event: 'select_program', lead_type: 'service', interest: serviceSelect?.value });
  });
});

document.querySelectorAll('[data-lead]').forEach((link) => {
  link.addEventListener('click', () => setLeadType(link.dataset.lead));
});

document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
  link.addEventListener('click', () => window.dataLayer.push({ event: 'whatsapp_click' }));
});

setLeadType(currentLeadType());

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
      const fallback = await fetch(registrationForm.dataset.fallback, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });
      sent = fallback.ok;
    }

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
