import { FAQS } from '../data/siteData.js';

export function initFaq() {
  const faqList = document.getElementById('faqList');
  if (!faqList) return;

  let openIndex = 0;

  const render = () => {
    faqList.innerHTML = FAQS.map((item, idx) => {
      const isOpen = openIndex === idx;
      return `
        <div class="faq-item ${isOpen ? 'open' : ''}">
          <button type="button" class="faq-trigger" data-faq-index="${idx}" aria-expanded="${String(isOpen)}">
            <span>${item.q}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-content">${item.a}</div>
        </div>`;
    }).join('');
  };

  faqList.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-faq-index]');
    if (!trigger) return;
    const idx = Number(trigger.getAttribute('data-faq-index'));
    openIndex = openIndex === idx ? -1 : idx;
    render();
  });

  render();
}
