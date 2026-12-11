import { PROGRAMS } from '../data/siteData.js';
import { showToast } from './toast.js';

export function initPrograms() {
  const programGrid = document.getElementById('programGrid');
  const programCount = document.getElementById('programCount');
  if (!programGrid || !programCount) return;

  let activeFilter = 'all';

  const render = () => {
    const filtered = activeFilter === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeFilter);

    programCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'programme' : 'programmes'}`;
    programGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="program-card ${item.tagTone === 'gold' ? 'gold-accent' : ''}">
          <div>
            <span class="program-tag ${item.tagTone === 'gold' ? 'gold' : ''}">${item.tag}</span>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
          <div class="program-meta">
            <span>${item.meta}</span>
            <button type="button" class="inline-action" data-enquire-program="${item.title}">Enquire &uarr;</button>
          </div>
        </article>`
      )
      .join('');
  };

  document.querySelectorAll('[data-program-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-program-filter');
      document.querySelectorAll('[data-program-filter]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      render();
    });
  });

  programGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-enquire-program]');
    if (!btn) return;
    const label = btn.getAttribute('data-enquire-program');
    const boardSelect = document.getElementById('board');
    const programmeSelect = document.getElementById('programme');

    if (boardSelect && programmeSelect) {
      if (label.includes('CBSE')) boardSelect.value = 'CBSE';
      else if (label.includes('ICSE')) boardSelect.value = 'ICSE';
      else if (label.includes('IGCSE')) boardSelect.value = 'IGCSE';
      else if (label.includes('State Board')) boardSelect.value = 'Tamil Nadu State Board';
      else if (label.includes('NIOS')) boardSelect.value = 'NIOS';
      else if (label.includes('NEET')) programmeSelect.value = 'NEET / JEE Foundation';
      else if (label.includes('Crash')) programmeSelect.value = 'Board Exam Crash Course';
      else if (label.includes('Summer')) programmeSelect.value = 'Summer Camp';
      else programmeSelect.value = 'Regular Classroom Tuition';
    }

    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('parentName')?.focus(), 400);
    showToast(`Pre-selected "${label}" in the enquiry form.`);
  });

  render();
}
