import { SENIOR_DATA } from '../data/siteData.js';

export function initSeniorBoards() {
  const seniorGrid = document.getElementById('seniorGrid');
  const seniorNote = document.getElementById('seniorNote');
  if (!seniorGrid || !seniorNote) return;

  let activeTab = 'class10';

  const render = () => {
    const data = SENIOR_DATA[activeTab];
    seniorNote.textContent = data.note;
    seniorGrid.innerHTML = data.pillars
      .map(
        (p) => `
        <div class="senior-card">
          <strong>${p.title}</strong>
          <p>${p.text}</p>
        </div>`
      )
      .join('');
  };

  document.querySelectorAll('[data-senior-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-senior-tab');
      document.querySelectorAll('[data-senior-tab]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      render();
    });
  });

  render();
}
